package lightfield

import (
	"testing"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
)

func TestPatternGeometryAndPlayback(t *testing.T) {
	cap := writable(device.CapMultizone)
	cap.ValueMax = device.Ptr(5.0)
	strip := testLight("strip", cap, writable(device.CapColor), writable(device.CapBrightness))
	bulb := testLight("lamp", writable(device.CapColorTemp), writable(device.CapBrightness))
	switchOnly := testLight("switch", writable(device.CapOnOff))
	fixture := NewFixture(strip, Point{}, []Point{{}, {X: .5}, {X: .5, Y: .5}})
	if fixture.Points[2] != (Point{X: .5}) || fixture.Points[3] != (Point{X: .5, Y: .25}) {
		t.Fatalf("bend: %v", fixture.Points)
	}
	p := Pattern{Stops: []PatternStop{{0, "#ff0000", 1}, {1, "#0000ff", 1}}, Arrangement: "path", Motion: "static", Repeat: 1, Speed: 8, Width: .15, Brightness: 1}
	fixtures := []Fixture{NewFixture(bulb, Point{X: 1}, nil), fixture, NewFixture(switchOnly, Point{}, nil)}
	positions := p.Distribute(fixtures)
	if len(positions) != 2 || positions["lamp"][0] != 1 || positions["strip"][4] != .8 {
		t.Fatalf("path %v", positions)
	}
	if cmd := p.Command(bulb, positions["lamp"], 0, .25); cmd.ColorTemp == nil || cmd.Brightness == nil || cmd.Color != nil {
		t.Fatalf("white output %+v", cmd)
	}
	p.Arrangement = "sweep"
	positions = p.Distribute(fixtures)
	if positions["strip"][4] != .5 || positions["strip"][2] != .5 {
		t.Fatalf("sweep %v", positions)
	}
	for _, motion := range []string{"static", "flow", "chase", "expand", "fill", "wave", "bounce", "breathe"} {
		p.Motion = motion
		if err := p.Validate(); err != nil {
			t.Fatal(err)
		}
		a := p.Command(strip, positions["strip"], 0, .25)
		b := p.Command(strip, positions["strip"], 2*time.Second, .25)
		if a.Zones == nil || len(*a.Zones) != 5 || a.Zones.Validate() != nil || b.Zones.Validate() != nil || a.Zones.Matches(b.Zones) != (motion == "static") {
			t.Fatalf("%s: %+v %+v", motion, a.Zones, b.Zones)
		}
	}
	p.Stops[1].Color = "#00000X"
	if p.Validate() == nil {
		t.Fatal("invalid color accepted")
	}
}
