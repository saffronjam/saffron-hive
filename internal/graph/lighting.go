package graph

import (
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/lightfield"
)

func zoneInput(input []*model.LightZoneInput) *device.ZoneFrame {
	if input == nil {
		return nil
	}
	out := make(device.ZoneFrame, len(input))
	for i, z := range input {
		out[i] = device.Zone{Hue: z.Hue, Saturation: z.Saturation, Brightness: z.Brightness, Kelvin: z.Kelvin}
	}
	return &out
}
func mapZones(frame *device.ZoneFrame) []*model.LightZone {
	if frame == nil {
		return nil
	}
	out := make([]*model.LightZone, len(*frame))
	for i, z := range *frame {
		out[i] = &model.LightZone{Hue: z.Hue, Saturation: z.Saturation, Brightness: z.Brightness, Kelvin: z.Kelvin}
	}
	return out
}
func lightPath(input []*model.LightPointInput) []lightfield.Point {
	var path []lightfield.Point
	for _, p := range input {
		path = append(path, lightfield.Point{X: p.X, Y: p.Y})
	}
	return path
}
func mapPath(input []lightfield.Point) []*model.LightPoint {
	var path []*model.LightPoint
	for _, p := range input {
		path = append(path, &model.LightPoint{X: p.X, Y: p.Y})
	}
	return path
}
func patternInput(p *model.PatternInput) *lightfield.Pattern {
	if p == nil {
		return nil
	}
	v := &lightfield.Pattern{Motion: p.Motion, Arrangement: p.Arrangement, Reverse: p.Reverse, Mirror: p.Mirror, Repeat: p.Repeat, Angle: p.Angle, Width: p.Width, Speed: p.Speed, Brightness: p.Brightness}
	for _, s := range p.Stops {
		v.Stops = append(v.Stops, lightfield.PatternStop{Color: s.Color, Position: s.Position, Brightness: s.Brightness})
	}
	return v
}
func mapPattern(p *lightfield.Pattern) *model.Pattern {
	if p == nil {
		return nil
	}
	v := &model.Pattern{Motion: p.Motion, Arrangement: p.Arrangement, Reverse: p.Reverse, Mirror: p.Mirror, Repeat: p.Repeat, Angle: p.Angle, Width: p.Width, Speed: p.Speed, Brightness: p.Brightness}
	for _, s := range p.Stops {
		v.Stops = append(v.Stops, &model.PatternStop{Color: s.Color, Position: s.Position, Brightness: s.Brightness})
	}
	return v
}
