package lightfield

import (
	"cmp"
	"errors"
	"math"
	"slices"
	"strconv"
	"strings"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
)

type PatternStop struct {
	Position   float64 `json:"position"`
	Color      string  `json:"color"`
	Brightness float64 `json:"brightness"`
}

type Pattern struct {
	Stops       []PatternStop `json:"stops"`
	Motion      string        `json:"motion"`
	Arrangement string        `json:"arrangement"`
	Angle       float64       `json:"angle"`
	Reverse     bool          `json:"reverse"`
	Mirror      bool          `json:"mirror"`
	Repeat      int           `json:"repeat"`
	Speed       float64       `json:"speed"`
	Width       float64       `json:"width"`
	Brightness  float64       `json:"brightness"`
}

func (p *Pattern) Validate() error {
	if p == nil || len(p.Stops) < 2 || len(p.Stops) > 4096 {
		return errors.New("a pattern requires 2 to 4096 stops")
	}
	if !slices.Contains([]string{"static", "flow", "chase", "fill", "bounce", "breathe", "wave", "expand"}, p.Motion) {
		return errors.New("unknown pattern motion")
	}
	if p.Arrangement != "path" && p.Arrangement != "sweep" {
		return errors.New("unknown pattern arrangement")
	}
	if !(p.Angle >= 0 && p.Angle <= 360 && p.Speed >= 0.1 && p.Speed <= 3600 && p.Width > 0 && p.Width <= 1 && p.Brightness >= 0 && p.Brightness <= 1 && p.Repeat >= 1 && p.Repeat <= 128) {
		return errors.New("invalid pattern controls")
	}
	prev := 0.0
	for _, s := range p.Stops {
		_, err := strconv.ParseUint(strings.TrimPrefix(s.Color, "#"), 16, 24)
		if err != nil || len(s.Color) != 7 || s.Color[0] != '#' || !(s.Position >= prev && s.Position <= 1 && s.Brightness >= 0 && s.Brightness <= 1) {
			return errors.New("invalid gradient stop")
		}
		prev = s.Position
	}
	return nil
}

// Fixture keeps the physical device as a single unit during spatial ordering.
type Fixture struct {
	Device device.Device
	Points []Point
}

func NewFixture(d device.Device, center Point, path []Point) Fixture {
	count := d.ZoneCount()
	if count < 2 {
		return Fixture{d, []Point{center}}
	}
	if len(path) < 2 {
		path = []Point{{X: center.X - .125, Y: center.Y}, {X: center.X + .125, Y: center.Y}}
	}
	lengths := make([]float64, len(path))
	for i := 1; i < len(path); i++ {
		lengths[i] = lengths[i-1] + math.Hypot(path[i].X-path[i-1].X, path[i].Y-path[i-1].Y)
	}
	points := make([]Point, count)
	j := 1
	for i := range points {
		v := lengths[len(path)-1] * float64(i) / float64(count-1)
		for j < len(path)-1 && lengths[j] <= v {
			j++
		}
		fraction := (v - lengths[j-1]) / max(1e-12, lengths[j]-lengths[j-1])
		points[i] = Point{X: clamp(mix(path[j-1].X, path[j].X, fraction), 0, 1), Y: clamp(mix(path[j-1].Y, path[j].Y, fraction), 0, 1)}
	}
	return Fixture{d, points}
}

func PatternEligible(d device.Device) bool {
	if !fieldEligible(d) {
		return false
	}
	for _, k := range []string{device.CapColor, device.CapColorTemp, device.CapBrightness} {
		if _, ok := writableCapability(d, k); ok {
			return true
		}
	}
	return false
}

type Distribution map[device.DeviceID][]float64

func (p Pattern) Distribute(fixtures []Fixture) Distribution {
	out := Distribution{}
	var devices []Fixture
	total := 0
	for _, f := range fixtures {
		if len(f.Points) > 0 && PatternEligible(f.Device) {
			devices = append(devices, f)
			total += len(f.Points)
			out[f.Device.ID] = make([]float64, len(f.Points))
		}
	}
	if p.Arrangement == "sweep" {
		lo, hi := math.Inf(1), math.Inf(-1)
		theta := p.Angle * math.Pi / 180
		for _, f := range devices {
			for i, pt := range f.Points {
				v := pt.X*math.Cos(theta) + pt.Y*math.Sin(theta)
				lo = min(lo, v)
				hi = max(hi, v)
				out[f.Device.ID][i] = v
			}
		}
		for _, values := range out {
			for i, v := range values {
				if hi-lo < 1e-9 {
					values[i] = .5
				} else {
					values[i] = (v - lo) / (hi - lo)
				}
			}
		}
		return out
	}
	slices.SortFunc(devices, func(a, b Fixture) int { return cmp.Compare(a.Device.ID, b.Device.ID) })
	index := 0
	var last Point
	for len(devices) > 0 {
		best, distance, backwards := 0, math.Inf(1), false
		for i, f := range devices {
			for _, end := range []int{0, len(f.Points) - 1} {
				pt := f.Points[end]
				dist := math.Hypot(pt.X-last.X, pt.Y-last.Y)
				if index == 0 {
					dist = pt.X + pt.Y*1e-6
				}
				if dist < distance {
					best, distance, backwards = i, dist, end > 0
				}
			}
		}
		f := devices[best]
		devices = slices.Delete(devices, best, best+1)
		if len(out) == 1 {
			backwards = false
		}
		for i := range f.Points {
			j := i
			if backwards {
				j = len(f.Points) - 1 - i
			}
			t := float64(index) / float64(max(total-1, 1))
			if total == 1 {
				t = .5
			}
			out[f.Device.ID][j] = t
			last = f.Points[j]
			index++
		}
	}
	return out
}

func (p Pattern) sample(t, phase float64) device.Zone {
	if p.Reverse {
		t = 1 - t
	}
	t *= float64(p.Repeat)
	if t > 0 && math.Trunc(t) == t {
		t = 1
	} else {
		t -= math.Floor(t)
	}
	if p.Mirror {
		t = 1 - math.Abs(2*t-1)
	}
	gain := p.Brightness
	switch p.Motion {
	case "flow":
		t = math.Mod(t-phase+1, 1)
	case "chase":
		d := math.Abs(t - phase)
		gain *= max(0, 1-min(d, 1-d)/p.Width)
	case "fill":
		if t > phase {
			gain = 0
		}
	case "bounce":
		gain *= max(0, 1-math.Abs(t-(1-math.Abs(2*phase-1)))/p.Width)
	case "breathe":
		gain *= .5 - .5*math.Cos(2*math.Pi*phase)
	case "wave":
		gain *= .5 + .5*math.Cos(2*math.Pi*(t-phase))
	case "expand":
		gain *= max(0, 1-math.Abs(math.Abs(2*t-1)-phase)/p.Width)
	}
	right, _ := slices.BinarySearchFunc(p.Stops, t, func(s PatternStop, x float64) int { return cmp.Compare(s.Position, x) })
	a, b := p.Stops[max(0, right-1)], p.Stops[min(right, len(p.Stops)-1)]
	u := clamp((t-a.Position)/max(1e-12, b.Position-a.Position), 0, 1)
	x, _ := strconv.ParseUint(a.Color[1:], 16, 24)
	y, _ := strconv.ParseUint(b.Color[1:], 16, 24)
	channel := func(shift uint) int { return int(math.Round(mix(float64(x>>shift&255), float64(y>>shift&255), u))) }
	rgb := device.Color{R: channel(16), G: channel(8), B: channel(0)}
	z := device.Zone{Kelvin: 3500, Brightness: gain * mix(a.Brightness, b.Brightness, u) * float64(max(rgb.R, rgb.G, rgb.B)) / 255}
	z.SetRGB(rgb)
	return z
}

func (p Pattern) Command(d device.Device, positions []float64, elapsed time.Duration, fade float64) device.Command {
	cmd := device.Command{DeviceID: d.ID}
	if len(positions) == 0 {
		return cmd
	}
	phase := elapsed.Seconds() / p.Speed
	phase -= math.Floor(phase)
	frame := make(device.ZoneFrame, len(positions))
	for i, t := range positions {
		frame[i] = p.sample(t, phase)
	}
	if _, ok := writableCapability(d, device.CapOnOff); ok {
		cmd.On = device.Ptr(true)
	}
	cmd.Transition = &fade
	if d.ZoneCount() > 0 {
		cmd.Zones = &frame
		return cmd
	}
	z := frame[0]
	rgb := z.RGB()
	if _, ok := writableCapability(d, device.CapColor); ok {
		rgb.X, rgb.Y = RGBToXY(RGB{R: float64(rgb.R) / 255, G: float64(rgb.G) / 255, B: float64(rgb.B) / 255})
		cmd.Color = &rgb
	} else if c, ok := writableCapability(d, device.CapColorTemp); ok {
		lo, hi := capabilityRange(c, 153, 500)
		cmd.ColorTemp = device.Ptr(int(math.Round(mix(lo, hi, .5+float64(rgb.R-rgb.B)/510))))
	}
	if c, ok := writableCapability(d, device.CapBrightness); ok {
		lo, hi := capabilityRange(c, 1, 254)
		cmd.Brightness = device.Ptr(int(math.Round(mix(lo, hi, z.Brightness))))
		if z.Brightness == 0 && cmd.On != nil {
			cmd.On = device.Ptr(false)
		}
	}
	return cmd
}
