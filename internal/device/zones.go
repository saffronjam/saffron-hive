package device

import (
	"context"
	"fmt"
	"math"
)

type removalKind int

const PermanentRemoval removalKind = 1

type AdmitFunc func(context.Context, Device, string) (bool, error)

// Zone stores hue in degrees and saturation and brightness as fractions.
type Zone struct {
	Hue        float64 `json:"hue"`
	Saturation float64 `json:"saturation"`
	Brightness float64 `json:"brightness"`
	Kelvin     int     `json:"kelvin"`
}

type ZoneFrame []Zone

func (d Device) ZoneCount() int {
	cap, ok := d.Capability(CapMultizone)
	if !ok || cap.ValueMax == nil || *cap.ValueMax < 1 || *cap.ValueMax > 65535 {
		return 0
	}
	return int(*cap.ValueMax)
}

func (f ZoneFrame) Validate() error {
	if len(f) == 0 || len(f) > 65535 {
		return fmt.Errorf("invalid zone count")
	}
	for i, z := range f {
		if !(z.Hue >= 0 && z.Hue <= 360 && z.Saturation >= 0 && z.Saturation <= 1 && z.Brightness >= 0 && z.Brightness <= 1 && z.Kelvin >= 1000 && z.Kelvin <= 20000) {
			return fmt.Errorf("invalid zone %d", i+1)
		}
	}
	return nil
}

func (f *ZoneFrame) Matches(other *ZoneFrame) bool {
	if f == nil || other == nil {
		return f == other
	}
	if len(*f) != len(*other) {
		return false
	}
	for i, a := range *f {
		b := (*other)[i]
		delta := math.Abs(a.Hue - b.Hue)
		if math.Min(delta, 360-delta) > 0.009 || math.Abs(a.Saturation-b.Saturation) > 0.00002 || math.Abs(a.Brightness-b.Brightness) > 0.00002 || a.Kelvin != b.Kelvin {
			return false
		}
	}
	return true
}

func (z Zone) RGB() Color {
	h := z.Hue / 60
	c := z.Saturation
	x := c * (1 - math.Abs(math.Mod(h, 2)-1))
	rgb := [6][3]float64{{c, x, 0}, {x, c, 0}, {0, c, x}, {0, x, c}, {x, 0, c}, {c, 0, x}}[int(h)%6]
	channel := func(v float64) int { return int(math.Round((v + 1 - c) * 255)) }
	return Color{R: channel(rgb[0]), G: channel(rgb[1]), B: channel(rgb[2])}
}

func (z *Zone) SetRGB(c Color) {
	r, g, b := float64(c.R)/255, float64(c.G)/255, float64(c.B)/255
	hi := max(r, g, b)
	d := hi - min(r, g, b)
	z.Saturation = 0
	if d == 0 {
		return
	}
	z.Saturation = d / hi
	switch hi {
	case r:
		z.Hue = 60 * (g - b) / d
	case g:
		z.Hue = 120 + 60*(b-r)/d
	default:
		z.Hue = 240 + 60*(r-g)/d
	}
	if z.Hue < 0 {
		z.Hue += 360
	}
}

func (s *MemoryStore) Forget(id DeviceID) {
	s.mu.Lock()
	defer s.mu.Unlock()
	delete(s.devices, id)
	delete(s.states, id)
	delete(s.attributes, id)
}

type Playback struct {
	RunID string    `json:"runId"`
	On    bool      `json:"on"`
	Zones ZoneFrame `json:"zones"`
}

func (p Playback) Matches(zones ZoneFrame, on bool) bool {
	return p.On == on && p.Zones.Matches(&zones)
}
