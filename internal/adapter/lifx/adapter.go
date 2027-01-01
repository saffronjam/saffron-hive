package lifx

import (
	"context"
	_ "embed"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"math"
	"math/rand/v2"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
)

// Refresh from https://github.com/LIFX/products at a reviewed commit and run the LAN tests.
// Snapshot 6bf0f423f4a79b9f58d5be127a179ee00d123191.
//
//go:embed products.json
var registry []byte

type features struct {
	Color, Matrix, Multizone, Relays, Buttons bool
	Extended                                  bool  `json:"extended_multizone"`
	Temperature                               []int `json:"temperature_range"`
}
type product struct {
	PID      uint32
	Name     string
	Features json.RawMessage
	Upgrades []struct {
		Major, Minor uint16
		Features     json.RawMessage
	}
}

var catalog = sync.OnceValue(func() map[[2]uint32]product {
	var vendors []struct {
		VID      uint32
		Products []product
	}
	if err := json.Unmarshal(registry, &vendors); err != nil {
		panic(err)
	}
	products := map[[2]uint32]product{}
	for _, v := range vendors {
		for _, p := range v.Products {
			products[[2]uint32{v.VID, p.PID}] = p
		}
	}
	return products
})

func identify(vendor, pid uint32, major, minor uint16) (string, features, error) {
	var f features
	p, ok := catalog()[[2]uint32{vendor, pid}]
	if !ok {
		return fmt.Sprintf("%d/%d", vendor, pid), f, errors.New("unknown LIFX product")
	}
	if err := json.Unmarshal(p.Features, &f); err != nil {
		return "", f, err
	}
	for _, u := range p.Upgrades {
		if major > u.Major || major == u.Major && minor >= u.Minor {
			if err := json.Unmarshal(u.Features, &f); err != nil {
				return "", f, err
			}
		}
	}
	if f.Matrix || f.Relays || f.Buttons {
		return p.Name, f, errors.New("unsupported LIFX layout")
	}
	return p.Name, f, nil
}

type observer interface {
	ObserveState(device.DeviceID, device.DeviceState) device.OutputObservation
	ForgetDevice(device.DeviceID)
}
type lamp struct {
	mu sync.Mutex
	endpoint
	features
	id          device.DeviceID
	zones       device.ZoneFrame
	pending     device.ZoneFrame
	readAfter   time.Time
	missedPolls int
	sampleAfter time.Time
	power       bool
	expected    *device.Playback
	settled     time.Time
	interrupted string
}
type Adapter struct {
	bus       eventbus.Publisher
	state     *device.MemoryStore
	admit     device.AdmitFunc
	observer  observer
	hints     []string
	mu        sync.RWMutex
	lamps     map[device.DeviceID]*lamp
	refresh   sync.Mutex
	cancel    context.CancelFunc
	done      chan struct{}
	ready     chan struct{}
	discovery *connection.Link
	probeCtx  context.Context
	probes    sync.WaitGroup
}

func New(bus eventbus.Publisher, state *device.MemoryStore, admit device.AdmitFunc, o observer, hints []string) *Adapter {
	return &Adapter{bus: bus, state: state, admit: admit, observer: o, hints: hints, lamps: map[device.DeviceID]*lamp{}, done: make(chan struct{}), ready: make(chan struct{})}
}

func (a *Adapter) Start(parent context.Context) {
	ctx, cancel := context.WithCancel(parent)
	a.cancel = cancel
	a.probeCtx = ctx
	a.discovery = connection.New(ctx, "lifx", func(ctx context.Context, _ func(error)) error { return a.Refresh(ctx) })
	go func() {
		defer close(a.done)
		scan := time.NewTicker(2 * time.Minute)
		defer scan.Stop()
		poll := time.NewTicker(500 * time.Millisecond)
		defer poll.Stop()
		_ = a.discovery.Apply()
		close(a.ready)
		for {
			select {
			case <-ctx.Done():
				return
			case <-scan.C:
				if a.discovery.Status().Phase == connection.Connected {
					_ = a.discovery.Check(func() error { return a.Refresh(ctx) })
				}
			case <-poll.C:
				a.mu.RLock()
				var lamps []*lamp
				for _, l := range a.lamps {
					lamps = append(lamps, l)
				}
				a.mu.RUnlock()
				for _, l := range lamps {
					if !l.mu.TryLock() {
						continue
					}
					if time.Now().After(l.readAfter) {
						_ = a.read(ctx, l)
					}
					l.mu.Unlock()
				}
			}
		}
	}()
}

func (a *Adapter) Discovery() *connection.Link { return a.discovery }

func (a *Adapter) Stop() map[device.DeviceID]device.Playback {
	a.cancel()
	a.discovery.Close()
	<-a.done
	a.refresh.Lock()
	defer a.refresh.Unlock()
	a.mu.Lock()
	defer a.mu.Unlock()
	saved := map[device.DeviceID]device.Playback{}
	for id, l := range a.lamps {
		l.mu.Lock()
		if l.expected != nil {
			saved[id] = *l.expected
		}
		l.mu.Unlock()
		a.availability(id, false)
	}
	a.probes.Wait()
	clear(a.lamps)
	return saved
}

func (a *Adapter) Connected() bool {
	a.mu.RLock()
	defer a.mu.RUnlock()
	for id := range a.lamps {
		if d, ok := a.state.GetDevice(id); ok && d.Available {
			return true
		}
	}
	return false
}

func (a *Adapter) Refresh(ctx context.Context) error {
	a.refresh.Lock()
	defer a.refresh.Unlock()
	select {
	case <-a.done:
		return errors.New("LIFX stopped")
	default:
	}
	found, err := discover(ctx, a.hints)
	if err != nil {
		return err
	}
	for _, ep := range found {
		if err := a.register(ctx, ep); err != nil && ctx.Err() == nil {
			slog.Warn("LIFX device discovery", "address", ep.address, "error", err)
		}
	}
	return ctx.Err()
}

func (a *Adapter) register(ctx context.Context, ep endpoint) error {
	version, err := ep.get(ctx, 32, 33, 12)
	if err != nil {
		return err
	}
	fw, err := ep.get(ctx, 14, 15, 20)
	if err != nil {
		return err
	}
	model, f, err := identify(le.Uint32(version), le.Uint32(version[4:]), le.Uint16(fw[18:]), le.Uint16(fw[16:]))
	if err != nil {
		return err
	}
	label, err := ep.get(ctx, 23, 25, 32)
	if err != nil {
		return err
	}
	id := device.DeviceID(fmt.Sprintf("lifx:%x", ep.serial))
	d := device.Device{ID: id, Source: device.SourceLIFX, Type: device.Light, FriendlyName: strings.TrimRight(string(label[:32]), "\x00")}
	add := func(name, kind string, lo, hi float64, values ...string) {
		cap := device.Capability{Name: name, Type: kind, Category: device.CapabilityCategoryState, Access: device.CapabilityAccessState | device.CapabilityAccessGet | device.CapabilityAccessSet, Values: values}
		if hi > 0 {
			cap.ValueMin = &lo
			cap.ValueMax = &hi
		}
		d.Capabilities = append(d.Capabilities, cap)
	}
	add(device.CapOnOff, "binary", 0, 0)
	add(device.CapBrightness, "numeric", 0, 254)
	if f.Color {
		add(device.CapColor, "composite", 0, 0)
	}
	if len(f.Temperature) == 2 && f.Temperature[0] < f.Temperature[1] {
		add(device.CapColorTemp, "numeric", math.Round(1e6/float64(f.Temperature[1])), math.Round(1e6/float64(f.Temperature[0])))
	}
	if f.Multizone {
		zones, e := ep.zones(ctx, f.Extended)
		if e != nil {
			return e
		}
		add(device.CapMultizone, "list", 1, float64(len(zones)))
		if _, e := ep.get(ctx, 507, 509, 5); e == nil {
			add(device.CapEffect, "enum", 0, 0, "MOVE", "MOVE_REVERSE", "MOVE_SLOW", "MOVE_FAST", "OFF")
		}
	}
	d.Capabilities = append(d.Capabilities, diagnosticCapabilities()...)
	admitted, err := a.admit(ctx, d, model)
	if err != nil || !admitted {
		return err
	}
	a.mu.Lock()
	l, known := a.lamps[id]
	if !known {
		l = &lamp{id: id}
		a.lamps[id] = l
	}
	l.mu.Lock()
	a.mu.Unlock()
	defer l.mu.Unlock()
	l.features = f
	l.endpoint = ep
	previous, had := a.state.GetDevice(id)
	d.Available = previous.Available
	d.LastSeen = previous.LastSeen
	a.state.Register(d)
	if !known || !had || device.AdapterFingerprint(previous) != device.AdapterFingerprint(d) {
		kind := eventbus.EventDeviceSynced
		if !had || previous.Removed {
			kind = eventbus.EventDeviceAdded
		}
		a.publish(kind, id, d)
	}
	if time.Now().Before(l.readAfter) {
		return nil
	}
	return a.read(ctx, l)
}

func (a *Adapter) publish(kind eventbus.EventType, id device.DeviceID, payload any) {
	a.bus.Publish(eventbus.Event{Type: kind, DeviceID: string(id), Timestamp: time.Now(), Payload: payload})
}
func (a *Adapter) availability(id device.DeviceID, value bool) {
	if d, ok := a.state.GetDevice(id); ok && d.Available != value {
		a.state.SetAvailability(id, value)
		a.publish(eventbus.EventDeviceAvailabilityChanged, id, value)
	}
}
func (a *Adapter) read(ctx context.Context, l *lamp) error {
	err := a.readState(ctx, l)
	if ctx.Err() != nil {
		return err
	}
	now := time.Now()
	l.readAfter = now.Add(10 * time.Second)
	if err != nil {
		l.missedPolls++
		a.report(l.id, device.AttributeValue{Capability: device.CapMissedPolls, NumberValue: device.Ptr(float64(l.missedPolls))})
		if l.missedPolls >= 3 {
			a.availability(l.id, false)
		}
		return err
	}
	l.missedPolls = 0
	a.report(l.id, device.AttributeValue{Capability: device.CapMissedPolls, NumberValue: device.Ptr(0.0)}, device.AttributeValue{Capability: "last_poll", StringValue: device.Ptr(now.UTC().Format(time.RFC3339Nano))})
	a.availability(l.id, true)
	if a.probeCtx != nil && a.probeCtx.Err() == nil && !now.Before(l.sampleAfter) {
		l.sampleAfter = now.Add(2 * time.Minute)
		ep, id := l.endpoint, l.id
		a.probes.Go(func() { a.sampleDiagnostics(a.probeCtx, ep, id) })
	}
	return nil
}

func (a *Adapter) readState(ctx context.Context, l *lamp) error {
	var zones device.ZoneFrame
	var on bool
	if l.Multizone {
		b, err := l.get(ctx, 116, 118, 2)
		if err != nil {
			return err
		}
		on = le.Uint16(b) != 0
		zones, err = l.endpoint.zones(ctx, l.Extended)
		if err != nil {
			return err
		}
	} else {
		b, err := l.get(ctx, 101, 107, 12)
		if err != nil {
			return err
		}
		on = le.Uint16(b[10:]) != 0
		zones = device.ZoneFrame{decode(b)}
	}
	l.power = on
	l.zones = zones
	l.pending = nil
	if l.expected != nil && !time.Now().Before(l.settled) && !l.expected.Matches(zones, on) {
		l.interrupted = l.expected.RunID
		l.expected = nil
		if a.observer != nil {
			a.observer.ForgetDevice(l.id)
		}
	}
	z := zones[0]
	for _, candidate := range zones {
		if candidate.Brightness > z.Brightness {
			z = candidate
		}
	}
	state := device.DeviceState{On: &on, Brightness: device.Ptr(int(math.Round(z.Brightness * 254)))}
	if l.Multizone {
		state.Zones = &zones
	}
	if z.Saturation > 0 && l.Color {
		state.Color = device.Ptr(z.RGB())
		a.state.ClearDeviceStateFields(l.id, device.FieldColorTemp)
	} else if z.Kelvin > 0 {
		state.ColorTemp = device.Ptr(int(math.Round(1e6 / float64(z.Kelvin))))
		a.state.ClearDeviceStateFields(l.id, device.FieldColor)
	}
	var o device.OutputObservation
	if a.observer != nil {
		o = a.observer.ObserveState(l.id, state)
	}
	a.state.UpdateDeviceState(l.id, state)
	a.publish(eventbus.EventDeviceStateChanged, l.id, device.DeviceStateChange{State: state, Origin: o.Origin})
	return nil
}

func (a *Adapter) writable(id device.DeviceID) (*lamp, error) {
	a.mu.RLock()
	l := a.lamps[id]
	a.mu.RUnlock()
	d, ok := a.state.GetDevice(id)
	if l == nil || !ok || d.RuntimeDisabled() || d.Removed || d.Source != device.SourceLIFX {
		return nil, errors.New("LIFX light unavailable")
	}
	return l, nil
}

func (l *lamp) frame(c device.Command) device.ZoneFrame {
	// A partial edit during a fade needs the last acknowledged target until the next read.
	base := l.zones
	if c.Origin.Kind == device.OriginKindUser && l.pending != nil {
		base = l.pending
	}
	if c.Zones != nil {
		base = *c.Zones
	}
	f := slices.Clone(base)
	peak := 0.0
	for _, z := range f {
		peak = max(peak, z.Brightness)
	}
	for i := range f {
		z := &f[i]
		if c.Color != nil {
			z.SetRGB(*c.Color)
		}
		if c.ColorTemp != nil && *c.ColorTemp > 0 {
			z.Saturation = 0
			z.Kelvin = int(math.Round(1e6 / float64(*c.ColorTemp)))
		}
		if len(l.Temperature) == 2 {
			z.Kelvin = max(l.Temperature[0], min(z.Kelvin, l.Temperature[1]))
		}
		if c.Brightness != nil {
			level := float64(*c.Brightness) / 254
			if peak == 0 || c.Color != nil || c.ColorTemp != nil {
				z.Brightness = level
			} else {
				z.Brightness *= level / peak
			}
		}
	}
	return f
}

func (a *Adapter) DispatchState(ctx context.Context, c device.Command) error {
	l, err := a.writable(c.DeviceID)
	if err != nil {
		return err
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	managed := (c.Origin.Kind == device.OriginKindEffect || c.Origin.Kind == device.OriginKindScene) && c.Origin.ID != ""
	if managed && l.expected != nil && l.expected.RunID == c.Origin.ID && !time.Now().Before(l.settled) && !time.Now().Before(l.readAfter) {
		if err := a.read(ctx, l); err != nil {
			return err
		}
	}
	if managed && l.interrupted == c.Origin.ID {
		return errors.New("LIFX state changed outside Hive")
	}
	if d, ok := a.state.GetDevice(c.DeviceID); !ok || d.RuntimeDisabled() || d.Removed {
		return errors.New("LIFX light unavailable")
	}
	ms := uint32(0)
	if c.Transition != nil {
		ms = uint32(min(*c.Transition*1000, math.MaxUint32))
	} else if c.Origin.Kind == device.OriginKindUser {
		ms = uint32(device.DefaultLightTransitionSeconds * 1000)
	}
	frame, power := l.zones, l.power
	if managed && l.expected != nil && l.expected.RunID == c.Origin.ID {
		power = l.expected.On
	}
	if c.Brightness != nil || c.Color != nil || c.ColorTemp != nil || c.Zones != nil {
		if len(l.zones) == 0 {
			return errors.New("light has no confirmed colour")
		}
		f := l.frame(c)
		frame = f
		if len(f) != len(l.zones) {
			return errors.New("strip length changed")
		}
		if l.Multizone {
			err = l.setZones(ctx, f, l.Extended, ms)
		} else {
			b := make([]byte, 13)
			encode(b[1:], f[0])
			le.PutUint32(b[9:], ms)
			err = l.exchange(ctx, 102, 45, b, nil)
		}
		if err != nil {
			return err
		}
		l.pending = f
	}
	if c.On != nil && (!managed || *c.On != power) {
		power = *c.On
		b := make([]byte, 6)
		if *c.On {
			le.PutUint16(b, 65535)
		}
		le.PutUint32(b[2:], ms)
		if err := l.exchange(ctx, 117, 45, b, nil); err != nil {
			return err
		}
	}
	l.expected = nil
	if managed {
		l.expected = &device.Playback{RunID: c.Origin.ID, On: power, Zones: frame}
	}
	l.settled = time.Now().Add(time.Duration(ms) * time.Millisecond)
	l.readAfter = l.settled
	return nil
}

func (a *Adapter) DispatchNativeEffect(ctx context.Context, r device.NativeEffectRequest) error {
	l, err := a.writable(r.DeviceID)
	if err != nil {
		return err
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	if !l.Multizone {
		return errors.New("MOVE requires a strip")
	}
	p := make([]byte, 59)
	le.PutUint32(p, rand.Uint32())
	p[4] = 1
	p[31] = 1
	speed := uint32(5000)
	switch r.Name {
	case "OFF":
		p[4] = 0
	case "MOVE":
	case "MOVE_REVERSE":
		p[31] = 0
	case "MOVE_SLOW":
		speed = 15000
	case "MOVE_FAST":
		speed = 1500
	default:
		return errors.New("unknown LIFX effect")
	}
	le.PutUint32(p[7:], speed)
	if err := l.exchange(ctx, 508, 45, p, nil); err != nil {
		return err
	}
	l.expected = nil
	b, e := l.get(ctx, 507, 509, 5)
	result := device.NativeEffectResult{DeviceID: r.DeviceID, Name: r.Name, RunID: r.Origin.ID, Status: device.NativeEffectRunUnconfirmed}
	if e == nil && b[4] == p[4] {
		result.Status = device.NativeEffectRunConfirmed
	}
	a.publish(eventbus.EventNativeEffectResult, l.id, result)
	return e
}

var unsupported = errors.New("operation unavailable on LIFX")

func (a *Adapter) DispatchGroupState(context.Context, device.ProviderGroupCommand) error {
	return unsupported
}
func (a *Adapter) DispatchConfiguration(context.Context, device.ConfigurationRequest) error {
	return unsupported
}
func (a *Adapter) DispatchDeviceCommand(context.Context, device.DeviceCommandRequest) error {
	return unsupported
}

func (a *Adapter) ConfirmPlayback(ctx context.Context, id device.DeviceID, p device.Playback) bool {
	select {
	case <-a.ready:
	case <-a.done:
		return false
	case <-ctx.Done():
		return false
	}
	l, err := a.writable(id)
	if err != nil {
		return false
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	d, ok := a.state.GetDevice(id)
	return ok && d.Available && p.Matches(l.zones, l.power)
}
