package tuya

import (
	"context"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"testing"
	"time"

	"github.com/saffronjam/saffron-hive/internal/adapter/tuya/local"
	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/store"
)

type savedDevices struct {
	confirmed chan string
	devices   []store.TuyaDevice
	writes    []store.TuyaDevice
}

func (s *savedDevices) ListTuyaDevices(context.Context) ([]store.TuyaDevice, error) {
	return s.devices, nil
}
func (s *savedDevices) UpsertTuyaDevice(_ context.Context, d store.TuyaDevice) error {
	s.writes = append(s.writes, d)
	return nil
}

func (s *savedDevices) UpdateTuyaAddress(_ context.Context, _, ip, _ string) error {
	s.confirmed <- ip
	return nil
}

type testLAN struct {
	record   store.TuyaDevice
	reports  chan map[string]any
	commands chan map[string]any
	closed   chan struct{}
}

func (d *testLAN) SendHeartbeat() error   { return nil }
func (d *testLAN) SendStatusQuery() error { return nil }
func (d *testLAN) ReadMessage(time.Duration) (map[string]any, error) {
	select {
	case <-d.closed:
		return nil, io.EOF
	case report := <-d.reports:
		return report, nil
	}
}
func (d *testLAN) SendControl(cmd map[string]any) error { d.commands <- cmd; return nil }
func (d *testLAN) Close() error                         { close(d.closed); return nil }

func receive[T any](t *testing.T, ch <-chan T) T {
	t.Helper()
	select {
	case value := <-ch:
		return value
	case <-time.After(2 * time.Second):
		t.Fatal("timed out waiting for LAN activity")
		panic("unreachable")
	}
}

func TestLocalOperationAcrossCloudExpiryAndRecovery(t *testing.T) {
	ctx := t.Context()
	record := store.TuyaDevice{DeviceID: "ac", ProductID: acProduct, LANIP: "192.0.2.1", LocalKey: "saved", ProtocolVersion: "3.3"}
	db := &savedDevices{confirmed: make(chan string, 8), devices: []store.TuyaDevice{record}}
	state := device.NewMemoryStore()
	ac := device.Device{ID: "ac", Source: device.SourceTuya, Type: device.Climate, Capabilities: []device.Capability{{Name: device.CapOnOff}}}
	state.Register(ac)
	for _, other := range []device.Device{
		{ID: "disabled", Source: device.SourceTuya, Disabled: true},
		{ID: "detached", Source: device.SourceTuya, Detached: true},
		{ID: "removed", Source: device.SourceTuya, Removed: true},
		{ID: "foreign", Source: device.SourceLIFX},
	} {
		state.Register(other)
		r := record
		r.DeviceID = string(other.ID)
		db.devices = append(db.devices, r)
	}
	bus := eventbus.NewChannelBus()
	changes := bus.Subscribe(eventbus.EventDeviceStateChanged)
	defer bus.Unsubscribe(changes)
	opened := make(chan *testLAN, 8)
	a := NewAdapter(bus, state, db)
	a.dial = func(_ context.Context, cr store.TuyaDevice) (lanDevice, error) {
		dev := &testLAN{cr, make(chan map[string]any, 1), make(chan map[string]any, 2), make(chan struct{})}
		opened <- dev
		return dev, nil
	}
	if err := a.Start(ctx); err != nil {
		t.Fatal(err)
	}
	defer a.Stop()
	saved := receive(t, opened)
	if saved.record != record || a.LocalConnected() {
		t.Fatal("saved LAN settings or initial availability incorrect")
	}
	var expired atomic.Bool
	expired.Store(true)
	cloud := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if expired.Load() {
			_, _ = io.WriteString(w, `{"success":false,"code":28841002}`)
			return
		}
		switch r.URL.Path {
		case "/v2.0/cloud/thing/device":
			_, _ = io.WriteString(w, `{"success":true,"result":[{"id":"ac","category":"kt","name":"AC"}]}`)
		case "/v1.0/devices/ac/functions":
			_, _ = io.WriteString(w, `{"success":true,"result":{"functions":[{"code":"switch"}]}}`)
		case "/v1.0/devices/ac":
			_, _ = fmt.Fprintf(w, `{"success":true,"result":{"product_id":%q,"local_key":"saved"}}`, acProduct)
		default:
			t.Errorf("unexpected cloud request %q", r.URL.Path)
			w.WriteHeader(404)
		}
	}))
	defer cloud.Close()
	cfg := Config{AccessID: "test", AccessSecret: "test", Region: "eu", Enabled: true}
	a.client = &CloudClient{cfg: cfg, host: cloud.URL, http: cloud.Client(), token: "test"}
	checkExpired := func() {
		t.Helper()
		_, err := a.Sync(ctx, cfg)
		if err == nil || connection.Classify(err).Reason != connection.Subscription {
			t.Fatalf("expected expired plan, got %v", err)
		}
	}
	checkExpired()
	saved.reports <- map[string]any{"1": true}
	if receive(t, db.confirmed) != record.LANIP {
		t.Fatal("incorrect saved address")
	}
	if receive(t, changes).DeviceID != "ac" || !a.LocalConnected() {
		t.Fatal("LAN reports unavailable")
	}
	checkExpired()
	if err := a.DispatchState(ctx, device.Command{DeviceID: "ac", On: device.Ptr(false)}); err != nil {
		t.Fatal(err)
	}
	if cmd := receive(t, saved.commands); cmd["1"] != false {
		t.Fatal("command did not reach the saved session")
	}
	expired.Store(false)
	if _, err := a.Sync(ctx, cfg); err != nil {
		t.Fatal(err)
	}
	if !a.LocalConnected() || len(opened) != 0 || len(db.writes) != 0 {
		t.Fatal("cloud recovery disrupted an existing session")
	}
	a.discovered(local.Discovered{GwID: "unknown", IP: "192.0.2.5"})
	if len(db.writes) != 0 {
		t.Fatal("LAN discovery enrolled an unknown device")
	}
	if err := a.enroll(ctx, ac.ID, "rotated", acProduct); err != nil {
		t.Fatal(err)
	}
	receive(t, saved.closed)
	rotated := receive(t, opened)
	if rotated.record.LocalKey != "rotated" || rotated.record.LANIP != record.LANIP || len(rotated.commands) > 0 {
		t.Fatal("re-pairing did not replace just the key")
	}
	a.discovered(local.Discovered{GwID: "ac", IP: "192.0.2.5", Version: "3.4"})
	receive(t, rotated.closed)
	moved := receive(t, opened)
	if moved.record.LANIP != "192.0.2.5" || moved.record.LocalKey != "rotated" || moved.record.ProtocolVersion != "3.4" {
		t.Fatal("address refresh lost the current credentials")
	}
	if len(db.confirmed) != 0 {
		t.Fatal("unconfirmed LAN broadcast reached storage")
	}
	moved.reports <- map[string]any{"1": false}
	if receive(t, db.confirmed) != "192.0.2.5" {
		t.Fatal("incorrect confirmed address")
	}
	receive(t, changes)
	ac.Disabled = true
	bus.Publish(eventbus.Event{Type: eventbus.EventDeviceUpdated, DeviceID: "ac", Payload: ac})
	receive(t, moved.closed)
	ac.Disabled = false
	bus.Publish(eventbus.Event{Type: eventbus.EventDeviceUpdated, DeviceID: "ac", Payload: ac})
	again := receive(t, opened)
	if again.record != moved.record {
		t.Fatal("enabling the device lost LAN settings")
	}
}
