package lifx

import (
	"context"
	"math"
	"net"
	"sync/atomic"
	"testing"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
)

func TestPollHealth(t *testing.T) {
	conn, err := net.ListenUDP("udp4", &net.UDPAddr{IP: net.IPv4(127, 0, 0, 1)})
	if err != nil {
		t.Fatal(err)
	}
	ep := endpoint{address: conn.LocalAddr().(*net.UDPAddr).AddrPort(), serial: [6]byte{1, 2, 3, 4, 5, 6}}
	var drop atomic.Uint32
	done := make(chan struct{})
	go func() {
		defer close(done)
		var buf [1024]byte
		for {
			n, addr, err := conn.ReadFromUDP(buf[:])
			if err != nil {
				return
			}
			if n < 36 {
				continue
			}
			kind := le.Uint16(buf[32:])
			var reply uint16
			var p []byte
			switch kind {
			case 116:
				reply = 118
				p = []byte{255, 255}
			case 511:
				reply = 512
				p = make([]byte, 661)
				le.PutUint16(p, 2)
				p[4] = 2
				if drop.Load() == 511 {
					p[4] = 1
				}
				for _, offset := range []int{5, 13} {
					encode(p[offset:], device.Zone{Brightness: 1, Kelvin: 3500})
				}
			case 16:
				reply = 17
				p = make([]byte, 14)
				le.PutUint32(p, math.Float32bits(1e-7))
			case 34:
				reply = 35
				p = make([]byte, 24)
				le.PutUint64(p[8:], uint64(90*time.Minute))
			default:
				t.Errorf("unexpected packet %d", kind)
				continue
			}
			if kind != 511 && uint32(kind) == drop.Load() {
				continue
			}
			b := packet(reply, ep.serial, p, false)
			copy(b[4:8], buf[4:8])
			b[23] = buf[23]
			if _, err := conn.WriteToUDP(b, addr); err != nil {
				return
			}
		}
	}()
	defer func() { _ = conn.Close(); <-done }()
	mem := device.NewMemoryStore()
	var bus events
	a := New(&bus, mem, nil, nil, nil)
	l := &lamp{endpoint: ep, id: "cloud", features: features{Multizone: true, Extended: true}}
	caps := append(diagnosticCapabilities(), device.Capability{Name: device.CapOnOff, Access: device.CapabilityAccessSet})
	mem.Register(device.Device{ID: l.id, Capabilities: caps})
	val := func(key string) device.AttributeValue {
		t.Helper()
		for _, v := range mem.GetDeviceAttributes(l.id) {
			if v.Capability == key {
				return v
			}
		}
		t.Fatalf("missing %s", key)
		return device.AttributeValue{}
	}
	ctx := t.Context()
	if err := a.read(ctx, l); err != nil {
		t.Fatal(err)
	}
	drop.Store(16)
	probe, cancel := context.WithTimeout(ctx, 60*time.Millisecond)
	a.sampleDiagnostics(probe, ep, l.id)
	cancel()
	if !device.ResponsivePowerTarget(mem, l.id) || *val(device.CapMissedPolls).NumberValue != 0 {
		t.Fatal("optional timeout affected availability")
	}
	drop.Store(0)
	a.sampleDiagnostics(ctx, ep, l.id)
	if *val("wifi_signal").NumberValue != -70 || *val("device_uptime").NumberValue != 5400 || val("device_uptime").SampledAt == nil {
		t.Fatal("diagnostics", mem.GetDeviceAttributes(l.id))
	}
	last := *val("last_poll").StringValue
	bus = nil
	for i, kind := range []uint32{116, 511, 116, 116} {
		drop.Store(kind)
		if err := a.read(ctx, l); err == nil {
			t.Fatal("expected a poll failure")
		}
		d, _ := mem.GetDevice(l.id)
		if d.Available != (i < 2) || device.ResponsivePowerTarget(mem, l.id) || *val(device.CapMissedPolls).NumberValue != float64(i+1) || *val("last_poll").StringValue != last {
			t.Fatalf("miss %d: available=%v, %v", i+1, d.Available, mem.GetDeviceAttributes(l.id))
		}
	}
	drop.Store(0)
	if err := a.read(ctx, l); err != nil {
		t.Fatal(err)
	}
	if !device.ResponsivePowerTarget(mem, l.id) || *val(device.CapMissedPolls).NumberValue != 0 || *val("last_poll").StringValue == last {
		t.Fatal("incomplete recovery")
	}
	var edges []bool
	for _, evt := range bus {
		if evt.Type == eventbus.EventDeviceAvailabilityChanged {
			edges = append(edges, evt.Payload.(bool))
		}
	}
	if len(edges) != 2 || edges[0] || !edges[1] {
		t.Fatalf("unexpected transitions %v", edges)
	}
}
func TestInvalidSignal(t *testing.T) {
	for _, v := range []float32{0, -1, 1e20, 20, float32(math.NaN())} {
		if _, ok := wifiRSSI(v); ok {
			t.Errorf("invalid dBm signal: %v", v)
		}
	}
}
