package automation

import (
	"context"
	"testing"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/store"
)

func TestReloadPicksUpNewAutomation(t *testing.T) {
	reader := newMockStateReader()
	s := newMockStore()

	bus := eventbus.NewChannelBus()
	engine := NewEngine(bus, reader, s, s, nil, nil, nil, nil)
	engine.now = func() time.Time { return time.Date(2025, 1, 1, 12, 0, 0, 0, time.UTC) }

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	go func() { _ = engine.Run(ctx) }()
	time.Sleep(20 * time.Millisecond)

	ch := bus.Subscribe(eventbus.EventCommandRequested)
	defer bus.Unsubscribe(ch)

	bus.Publish(eventbus.Event{Type: eventbus.EventDeviceStateChanged, DeviceID: "x", Timestamp: time.Now()})
	select {
	case <-ch:
		t.Fatal("expected no command before adding automation")
	case <-time.After(100 * time.Millisecond):
	}

	s.addAutomationGraph(
		store.Automation{ID: "auto-1", Name: "new", Enabled: true},
		[]store.AutomationNode{
			{ID: "t1", AutomationID: "auto-1", Type: "trigger", Config: `{"event_type":"device.state_changed","filter_expr":"true"}`},
			{ID: "a1", AutomationID: "auto-1", Type: "action", Config: `{"action_type":"set_device_state","target_type":"device","target_id":"light-1","payload":"{\"brightness\":100}"}`},
		},
		[]store.AutomationEdge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
		},
	)

	if err := engine.Reload(ctx); err != nil {
		t.Fatal(err)
	}

	bus.Publish(eventbus.Event{Type: eventbus.EventDeviceStateChanged, DeviceID: "x", Timestamp: time.Now()})
	select {
	case <-ch:
	case <-time.After(time.Second):
		t.Fatal("expected command after reload picks up new automation")
	}
}

func TestReloadRemovesDeletedAutomation(t *testing.T) {
	reader := newMockStateReader()
	s := newMockStore()
	s.addAutomationGraph(
		store.Automation{ID: "auto-1", Name: "deleteme", Enabled: true},
		[]store.AutomationNode{
			{ID: "t1", AutomationID: "auto-1", Type: "trigger", Config: `{"event_type":"device.state_changed","filter_expr":"true"}`},
			{ID: "a1", AutomationID: "auto-1", Type: "action", Config: `{"action_type":"set_device_state","target_type":"device","target_id":"light-1","payload":"{\"brightness\":100}"}`},
		},
		[]store.AutomationEdge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
		},
	)

	bus := eventbus.NewChannelBus()
	engine := NewEngine(bus, reader, s, s, nil, nil, nil, nil)
	engine.now = func() time.Time { return time.Date(2025, 1, 1, 12, 0, 0, 0, time.UTC) }

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	go func() { _ = engine.Run(ctx) }()
	time.Sleep(20 * time.Millisecond)

	ch := bus.Subscribe(eventbus.EventCommandRequested)
	defer bus.Unsubscribe(ch)

	bus.Publish(eventbus.Event{Type: eventbus.EventDeviceStateChanged, DeviceID: "x", Timestamp: time.Now()})
	select {
	case <-ch:
	case <-time.After(time.Second):
		t.Fatal("expected command before removal")
	}

	s.removeAutomation("auto-1")
	if err := engine.Reload(ctx); err != nil {
		t.Fatal(err)
	}

	bus.Publish(eventbus.Event{Type: eventbus.EventDeviceStateChanged, DeviceID: "x", Timestamp: time.Now()})
	select {
	case <-ch:
		t.Fatal("expected no command after automation removed and reloaded")
	case <-time.After(100 * time.Millisecond):
	}
}

func TestReplacementFailureRetainsRulesAndTimeZone(t *testing.T) {
	s := newMockStore()
	s.addAutomationGraph(
		store.Automation{ID: "auto-1", Name: "new", Enabled: true},
		[]store.AutomationNode{
			{ID: "t1", AutomationID: "auto-1", Type: "trigger", Config: `{"event_type":"device.state_changed","filter_expr":"true"}`},
			{ID: "a1", AutomationID: "auto-1", Type: "action", Config: `{"action_type":"set_device_state","target_type":"device","target_id":"light-1","payload":"{\"brightness\":100}"}`},
		},
		[]store.AutomationEdge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
		},
	)
	engine := NewEngine(eventbus.NewChannelBus(), newMockStateReader(), s, s, nil, nil, nil, nil)
	defer engine.Stop()
	if err := engine.ReloadInLocation(t.Context(), time.UTC); err != nil {
		t.Fatal(err)
	}
	original := engine.cron
	s.addAutomationGraph(store.Automation{ID: "broken", Enabled: true}, []store.AutomationNode{{ID: "broken", Type: "trigger", Config: "{"}}, nil)
	if err := engine.ReloadInLocation(t.Context(), time.FixedZone("other", 3600)); err == nil {
		t.Fatal("invalid replacement accepted")
	}
	if engine.cron != original || engine.location.Load() != time.UTC || len(engine.graphs) != 1 {
		t.Fatal("running scheduler was changed")
	}
}

func TestInvalidStateReadIsIsolatedOnLoadAndReload(t *testing.T) {
	s := newMockStore()
	add := func(id, trigger string) {
		s.addAutomationGraph(store.Automation{ID: id, Enabled: true}, []store.AutomationNode{
			{ID: "t", AutomationID: id, Type: "trigger", Config: trigger},
			{ID: "a", AutomationID: id, Type: "action", Config: `{"action_type":"set_device_state","target_type":"device","target_id":"lamp","payload":"{\"on\":true}"}`},
		}, []store.AutomationEdge{{AutomationID: id, FromNodeID: "t", ToNodeID: "a"}})
	}
	add("broken", `{"event_type":"device.state_changed","filter_expr":"trigger.payload.state.action != nil"}`)
	add("valid", `{"event_type":"device.action_fired","filter_expr":"trigger.payload.action == \"single\""}`)
	bus := eventbus.NewChannelBus()
	engine := NewEngine(bus, newMockStateReader(), s, s, nil, nil, nil, nil)
	defer engine.Stop()
	ch := bus.Subscribe(eventbus.EventCommandRequested)
	defer bus.Unsubscribe(ch)
	for _, id := range []string{"valid", "edited"} {
		if id == "edited" {
			s.removeAutomation("valid")
			add(id, `{"event_type":"device.action_fired","filter_expr":"trigger.device_id == \"office\" && trigger.payload.action == \"double\""}`)
		}
		if err := engine.Reload(t.Context()); err != nil {
			t.Fatal(err)
		}
		if _, ok := engine.graphs[id]; !ok || len(engine.graphs) != 1 {
			t.Fatalf("only %s should run, got %d loaded graphs", id, len(engine.graphs))
		}
		select {
		case <-ch:
			t.Fatal("reload issued a command")
		default:
		}
	}
	if err := engine.FireTrigger(t.Context(), "broken", "t"); err == nil {
		t.Fatal("broken automation ran")
	}
	press := func(id, value string) {
		engine.handleEvent(eventbus.Event{Type: eventbus.EventDeviceActionFired, DeviceID: id, Payload: device.Action{Action: value}})
	}
	press("office", "single")
	press("bedroom", "double")
	select {
	case <-ch:
		t.Fatal("wrong press or device issued a command")
	default:
	}
	press("office", "double")
	select {
	case <-ch:
	case <-time.After(time.Second):
		t.Fatal("edited automation did not run")
	}
	select {
	case <-ch:
		t.Fatal("one press issued multiple commands")
	default:
	}
}
