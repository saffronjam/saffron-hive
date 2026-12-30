package device

// DefaultLightTransitionSeconds is the fade for interactive light controls.
const DefaultLightTransitionSeconds = 0.6

// Command represents a desired state to push to a device. It is the payload
// for eventbus.EventCommandRequested. Each field is a pointer so that only
// explicitly set attributes are applied — unset fields leave the target's
// current state untouched.
//
// A light typically uses On/Brightness/ColorTemp/Color/Transition. A plug
// uses only On. Sensors and buttons are read-only and are not commanded.
//
// Origin tags the source that produced the command (scene apply, automation,
// effect run, or direct user action). The adapter forwards the origin onto
// the resulting EventDeviceStateChanged echo so consumers can match echoes
// back to their producing source.
type Command struct {
	DeviceID          DeviceID      `json:"deviceId"`
	On                *bool         `json:"on,omitempty"`
	Zones             *ZoneFrame    `json:"zones,omitempty"`
	Brightness        *int          `json:"brightness,omitempty"`
	ColorTemp         *int          `json:"colorTemp,omitempty"`
	Color             *Color        `json:"color,omitempty"`
	Transition        *float64      `json:"transition,omitempty"`
	TargetTemperature *float64      `json:"targetTemperature,omitempty"`
	HvacMode          *string       `json:"hvacMode,omitempty"`
	FanMode           *string       `json:"fanMode,omitempty"`
	Swing             *string       `json:"swing,omitempty"`
	Origin            CommandOrigin `json:"origin,omitzero"`
}
