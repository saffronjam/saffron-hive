package lifx

import (
	"context"
	"math"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
)

func diagnosticCapabilities() []device.Capability {
	return []device.Capability{
		{Name: "wifi_signal", Type: "numeric", Unit: "dBm", Category: device.CapabilityCategoryDiagnostic, Access: device.CapabilityAccessState},
		{Name: "device_uptime", Type: "numeric", Unit: "s", Category: device.CapabilityCategoryDiagnostic, Access: device.CapabilityAccessState},
		{Name: device.CapMissedPolls, Type: "numeric", Category: device.CapabilityCategoryDiagnostic, Access: device.CapabilityAccessState},
		{Name: "last_poll", Type: "text", Category: device.CapabilityCategoryDiagnostic, Access: device.CapabilityAccessState},
	}
}

func (a *Adapter) report(id device.DeviceID, values ...device.AttributeValue) {
	a.state.UpdateDeviceAttributes(id, values)
	a.publish(eventbus.EventDeviceAttributesChanged, id, device.AttributeChange{Values: values})
}

// Some firmware reports a relative quality score. Only negative RSSI readings have dBm units.
func wifiRSSI(signal float32) (float64, bool) {
	if signal <= 0 || signal >= 1 || math.IsNaN(float64(signal)) {
		return 0, false
	}
	rssi := math.Floor(10*math.Log10(float64(signal)) + .5)
	return rssi, rssi < 0
}

// Optional requests use their own sockets and never hold the lamp lock.
func (a *Adapter) sampleDiagnostics(ctx context.Context, ep endpoint, id device.DeviceID) {
	if b, err := ep.get(ctx, 16, 17, 14); err == nil && ctx.Err() == nil {
		if rssi, ok := wifiRSSI(math.Float32frombits(le.Uint32(b))); ok {
			a.report(id, device.AttributeValue{Capability: "wifi_signal", NumberValue: &rssi, SampledAt: device.Ptr(time.Now())})
		}
	}
	if b, err := ep.get(ctx, 34, 35, 24); err == nil && ctx.Err() == nil {
		seconds := float64(le.Uint64(b[8:])) / float64(time.Second)
		a.report(id, device.AttributeValue{Capability: "device_uptime", NumberValue: &seconds, SampledAt: device.Ptr(time.Now())})
	}
}
