package lifx

import (
	"context"
	"net"
	"slices"
	"testing"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
)

type events []eventbus.Event

func (e *events) Publish(evt eventbus.Event) { *e = append(*e, evt) }

func TestLocalStrip(t *testing.T) {
	conn, err := net.ListenUDP("udp4", &net.UDPAddr{IP: net.IPv4(127, 0, 0, 1)})
	if err != nil {
		t.Fatal(err)
	}
	ep := endpoint{address: conn.LocalAddr().(*net.UDPAddr).AddrPort(), serial: [6]byte{0xd0, 0x73, 0xd5, 1, 2, 3}}
	writes := make(chan uint16, 16)
	type write struct {
		ms    uint32
		first device.Zone
	}
	frames := make(chan write, 16)
	done := make(chan struct{})
	go func() {
		defer close(done)
		var buffer [1500]byte
		frame := make([]byte, 661)
		le.PutUint16(frame, 24)
		frame[4] = 24
		for i := range 24 {
			encode(frame[5+8*i:], device.Zone{Hue: float64(i * 10), Saturation: 1, Brightness: .7, Kelvin: 3500})
		}
		power := make([]byte, 2)
		move := make([]byte, 59)
		for {
			n, addr, err := conn.ReadFromUDP(buffer[:])
			if err != nil {
				return
			}
			if n < 36 {
				continue
			}
			kind := le.Uint16(buffer[32:])
			resp := uint16(45)
			p := buffer[36:n]
			var b []byte
			switch kind {
			case 32:
				resp = 33
				b = make([]byte, 12)
				le.PutUint32(b, 1)
				le.PutUint32(b[4:], 32)
			case 14:
				resp = 15
				b = make([]byte, 20)
				le.PutUint16(b[16:], 90)
				le.PutUint16(b[18:], 2)
			case 23:
				resp = 25
				b = make([]byte, 32)
				copy(b, "Strip")
			case 511:
				resp = 512
				b = frame
			case 116:
				resp = 118
				b = power
			case 507:
				resp = 509
				b = move
			case 510:
				if len(p) != 664 || p[4] != 1 || le.Uint16(p[5:]) != 0 || p[7] != 24 {
					t.Errorf("invalid extended write %x", p)
					return
				}
				frames <- write{le.Uint32(p), decode(p[8:])}
				copy(frame[5:], p[8:])
			case 117:
				copy(power, p[:2])
			case 508:
				copy(move, p)
			default:
				t.Errorf("unexpected packet %d", kind)
				return
			}
			if resp == 45 {
				if buffer[22] != 2 {
					t.Error("missing ACK request")
				}
				writes <- kind
			}
			msg := packet(resp, ep.serial, b, false)
			copy(msg[4:8], buffer[4:8])
			msg[23] = buffer[23]
			if _, err := conn.WriteToUDP(msg, addr); err != nil {
				return
			}
		}
	}()
	defer func() { _ = conn.Close(); <-done }()
	ctx := context.Background()
	mem := device.NewMemoryStore()
	var bus events
	allowed := false
	var id device.DeviceID
	a := New(&bus, mem, func(_ context.Context, d device.Device, model string) (bool, error) {
		id = d.ID
		if d.ZoneCount() != 24 || model != "LIFX Z" || d.FriendlyName != "Strip" {
			t.Fatalf("inventory %s %+v", model, d)
		}
		return allowed, nil
	}, nil, nil)
	if err := a.register(ctx, ep); err != nil {
		t.Fatal(err)
	}
	if _, ok := mem.GetDevice(id); ok {
		t.Fatal("unselected strip was registered")
	}
	allowed = true
	if err := a.register(ctx, ep); err != nil {
		t.Fatal(err)
	}
	if err := a.register(ctx, ep); err != nil {
		t.Fatal(err)
	}
	if d, ok := mem.GetDevice(id); !ok || d.LastSeen.IsZero() {
		t.Fatal("rediscovery cleared last seen")
	}
	if len(writes) != 0 {
		t.Fatal("discovery changed physical state")
	}
	state, ok := mem.GetDeviceState(id)
	if !ok || state.Zones == nil || len(*state.Zones) != 24 || *state.On {
		t.Fatalf("strip read %+v", state)
	}
	f := slices.Clone(*state.Zones)
	slices.Reverse(f)
	cmd := device.Command{DeviceID: id, Zones: &f, On: device.Ptr(true), Transition: device.Ptr(.75)}
	if err := a.DispatchState(ctx, cmd); err != nil {
		t.Fatal(err)
	}
	if len(writes) != 2 || <-writes != 510 || <-writes != 117 || (<-frames).ms != 750 {
		t.Fatal("expected one frame and one power command")
	}
	if err := a.read(ctx, a.lamps[id]); err != nil {
		t.Fatal(err)
	}
	state, _ = mem.GetDeviceState(id)
	if !*state.On || !f.Matches(state.Zones) {
		t.Fatal("readback mismatch")
	}
	if err := a.DispatchNativeEffect(ctx, device.NativeEffectRequest{DeviceID: id, Name: "MOVE_REVERSE"}); err != nil {
		t.Fatal(err)
	}
	if len(writes) != 1 || <-writes != 508 || bus[len(bus)-1].Payload.(device.NativeEffectResult).Status != device.NativeEffectRunConfirmed {
		t.Fatal("MOVE readback")
	}
	for _, tt := range []struct {
		command device.Command
		ms      uint32
	}{
		{device.Command{Origin: device.OriginUser(), Color: &device.Color{R: 255}}, 600},
		{device.Command{Origin: device.OriginUser(), Brightness: device.Ptr(127)}, 600},
		{device.Command{Origin: device.OriginUser(), ColorTemp: device.Ptr(250), Transition: device.Ptr(0.0)}, 0},
		{device.Command{Origin: device.OriginEffect("test"), Zones: &f}, 0},
	} {
		tt.command.DeviceID = id
		if err := a.DispatchState(ctx, tt.command); err != nil {
			t.Fatal(err)
		}
		if len(writes) != 1 || <-writes != 510 {
			t.Fatal("expected a single strip frame")
		}
		got := <-frames
		if got.ms != tt.ms {
			t.Errorf("%+v: duration %d ms, want %d", tt.command, got.ms, tt.ms)
		}
		if tt.command.Brightness != nil && (got.first.Hue != 0 || got.first.Saturation != 1) {
			t.Errorf("brightness edit lost the requested red during its fade: %+v", got.first)
		}
	}
	f = f[:23]
	if err := a.DispatchState(ctx, cmd); err == nil {
		t.Fatal("short frame accepted")
	}
	d, _ := mem.GetDevice(id)
	d.Disabled = true
	mem.UpdateUserFields(d)
	if err := a.DispatchState(ctx, device.Command{DeviceID: id, On: device.Ptr(false)}); err == nil || len(writes) != 0 {
		t.Fatal("disabled strip received command")
	}
}
