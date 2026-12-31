package activity

import (
	"context"
	"encoding/json"
	"reflect"
	"time"

	"github.com/saffronjam/saffron-hive/internal/automation"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/logging"
	"github.com/saffronjam/saffron-hive/internal/scene"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/webhook"
)

var logger = logging.Named("activity")

// activityStore is the narrow subset of store methods the activity recorder
// and retention loop need. *store.DB satisfies it implicitly.
type activityStore interface {
	GetRoom(ctx context.Context, id string) (store.Room, error)
	GetScene(ctx context.Context, id string) (store.Scene, error)
	GetAutomation(ctx context.Context, id string) (store.Automation, error)
	InsertActivityEvent(ctx context.Context, params store.InsertActivityEventParams) (store.ActivityEvent, error)
	PruneActivityEventsOlderThan(ctx context.Context, cutoff time.Time) (int64, error)
	GetSetting(ctx context.Context, key string) (store.Setting, error)
}

// roomLookup is the narrow surface the recorder needs from a RoomCache.
// *RoomCache satisfies it; tests substitute a fake.
type roomLookup interface {
	Room(deviceID string) (id, name string, ok bool)
}

// Recorder subscribes to every event type on the bus, enriches each event with
// device/scene/automation names, persists it to SQLite, and republishes the
// enriched row onto a Buffer for live GraphQL subscribers.
type Recorder struct {
	bus         eventbus.Subscriber
	store       activityStore
	stateReader device.StateReader
	rooms       roomLookup
	buffer      *Buffer
	last        map[string]device.DeviceState
	continuous  map[string]time.Time
}

// NewRecorder wires a recorder to its dependencies. Call Run in a goroutine
// to start it. The roomLookup is consulted on every device-scoped event in
// place of a per-event three-table JOIN; pass a *RoomCache populated via
// its own Run/Refresh path.
func NewRecorder(bus eventbus.Subscriber, s activityStore, stateReader device.StateReader, rooms roomLookup, buffer *Buffer) *Recorder {
	return &Recorder{bus: bus, store: s, stateReader: stateReader, rooms: rooms, buffer: buffer, last: make(map[string]device.DeviceState), continuous: make(map[string]time.Time)}
}

// Run blocks until ctx is done, consuming events and writing them to the store.
func (r *Recorder) Run(ctx context.Context) {
	ch := r.bus.Subscribe(
		eventbus.EventDeviceStateChanged,
		eventbus.EventDeviceActionFired,
		eventbus.EventDeviceAvailabilityChanged,
		eventbus.EventDeviceAdded,
		eventbus.EventDeviceRemoved,
		eventbus.EventCommandDispatched,
		eventbus.EventCommandConfirmed,
		eventbus.EventCommandFailed,
		eventbus.EventSceneApplied,
		eventbus.EventEffectStarted, eventbus.EventEffectEnded,
		eventbus.EventAutomationTriggered,
		eventbus.EventAutomationNodeActivated,
		eventbus.EventWebhookReceived,
	)
	defer r.bus.Unsubscribe(ch)

	for {
		select {
		case <-ctx.Done():
			return
		case evt, ok := <-ch:
			if !ok {
				return
			}
			r.handle(ctx, evt)
		}
	}
}

func (r *Recorder) handle(ctx context.Context, evt eventbus.Event) {
	if evt.Type == eventbus.EventCommandConfirmed {
		d, ok := r.stateReader.GetDevice(device.DeviceID(evt.DeviceID))
		if !ok || d.Type != device.Vacuum {
			return
		}
	}
	params := store.InsertActivityEventParams{
		Type:      string(evt.Type),
		Timestamp: evt.Timestamp,
	}

	// Enrich device-scoped events with name/type/room from the in-memory state
	// store (no DB round-trip on the hot path) with a DB fallback for rooms.
	if run, ok := evt.Payload.(eventbus.EffectRunEvent); ok {
		params.RunID = &run.RunID
		params.EffectID = device.Ptr(run.EffectID)
		params.EffectName = device.Ptr(run.EffectName)
		if run.EffectID == "" {
			params.EffectID = device.Ptr("native:" + run.EffectName)
		}
		switch device.TargetType(run.TargetType) {
		case device.TargetDevice:
			evt.DeviceID = run.TargetID
		case device.TargetRoom:
			params.RoomID = &run.TargetID
			if room, err := r.store.GetRoom(ctx, run.TargetID); err == nil {
				params.RoomName = &room.Name
			}
		case device.TargetGroup:
			if g, ok := r.stateReader.GetGroup(device.GroupID(run.TargetID)); ok {
				params.DeviceName = &g.Name
			}
		}
	}
	if evt.DeviceID != "" {
		params.DeviceID = device.Ptr(evt.DeviceID)
		if d, ok := r.stateReader.GetDevice(device.DeviceID(evt.DeviceID)); ok {
			params.DeviceName = device.Ptr(d.DisplayName())
			dt := string(d.Type)
			params.DeviceType = device.Ptr(dt)
		}
		if r.rooms != nil {
			if rid, rname, ok := r.rooms.Room(evt.DeviceID); ok {
				params.RoomID = device.Ptr(rid)
				params.RoomName = device.Ptr(rname)
			}
		}
	}

	// For device.added the payload may carry a richer name than the state store.
	if evt.Type == eventbus.EventDeviceAdded {
		if d, ok := evt.Payload.(device.Device); ok {
			if n := d.DisplayName(); n != "" {
				params.DeviceName = device.Ptr(n)
			}
			if d.Type != "" {
				dt := string(d.Type)
				params.DeviceType = device.Ptr(dt)
			}
			if params.DeviceID == nil && d.ID != "" {
				id := string(d.ID)
				params.DeviceID = &id
			}
		}
	}

	if evt.Type == eventbus.EventSceneApplied {
		if applied, ok := evt.Payload.(scene.RunEvent); ok && applied.SceneID != "" {
			id := applied.SceneID
			params.SceneID = device.Ptr(id)
			if sc, err := r.store.GetScene(ctx, id); err == nil {
				params.SceneName = device.Ptr(sc.Name)
			}
		}
	}

	switch payload := evt.Payload.(type) {
	case device.DeviceStateChange:
		params.Detail = r.detail(evt, payload)
	case device.OutputDelivery:
		if evt.Type == eventbus.EventCommandDispatched {
			if payload.Class == device.OutputContinuous || payload.Origin.Kind == device.OriginKindEffect {
				r.continuous[evt.DeviceID] = evt.Timestamp.Add(5 * time.Second)
			} else {
				delete(r.continuous, evt.DeviceID)
			}
		}
		if payload.Origin.Kind == device.OriginKindEffect {
			params.RunID = &payload.Origin.ID
		}
	}
	if evt.Type == eventbus.EventDeviceRemoved {
		delete(r.last, evt.DeviceID)
		delete(r.continuous, evt.DeviceID)
	}
	if evt.Type == eventbus.EventAutomationNodeActivated || evt.Type == eventbus.EventAutomationTriggered {
		if na, ok := evt.Payload.(automation.NodeActivation); ok && na.AutomationID != "" {
			params.AutomationID = device.Ptr(na.AutomationID)
			if a, err := r.store.GetAutomation(ctx, na.AutomationID); err == nil {
				params.AutomationName = device.Ptr(a.Name)
			}
		}
	}

	if evt.Type == eventbus.EventWebhookReceived {
		if incoming, ok := evt.Payload.(webhook.Event); ok {
			params.WebhookID = device.Ptr(incoming.EndpointID)
			params.WebhookName = device.Ptr(incoming.EndpointName)
		}
	}

	if incoming, ok := evt.Payload.(webhook.Event); ok {
		params.PayloadJSON = marshalPayload(incoming.SafeActivityPayload())
	} else {
		params.PayloadJSON = marshalPayload(evt.Payload)
	}

	row, err := r.store.InsertActivityEvent(ctx, params)
	if err != nil {
		logger.Error("failed to insert activity event", "type", evt.Type, "error", err)
		return
	}

	if r.buffer != nil {
		r.buffer.Publish(row)
	}
}

// marshalPayload serialises the event payload to a compact JSON string. When
// marshalling fails (cyclical structures, unsupported types), "null" is
// returned so downstream consumers can still render the row.
func marshalPayload(p any) string {
	if p == nil {
		return "null"
	}
	b, err := json.Marshal(p)
	if err != nil {
		logger.Warn("failed to marshal activity payload", "error", err)
		return "null"
	}
	return string(b)
}

// Frames can arrive without a command origin. Compare the discrete fields of
// each partial report independently so a real switch or sensor change survives.
func (r *Recorder) detail(evt eventbus.Event, change device.DeviceStateChange) bool {
	prev := r.last[evt.DeviceID]
	current := device.MergeDeviceState(prev, change.State)
	current.Zones = nil
	current.Transition = nil
	r.last[evt.DeviceID] = current
	if reflect.DeepEqual(prev, current) {
		return true
	}
	if change.Origin.Kind != device.OriginKindEffect && !evt.Timestamp.Before(r.continuous[evt.DeviceID]) && change.State.Zones == nil {
		return false
	}
	prev.Brightness, prev.Color, prev.ColorTemp = current.Brightness, current.Color, current.ColorTemp
	return reflect.DeepEqual(prev, current)
}
