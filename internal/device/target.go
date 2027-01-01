package device

import "context"

// TargetType identifies what kind of entity a target refers to.
type TargetType string

const (
	TargetDevice    TargetType = "device"
	TargetGroup     TargetType = "group"
	TargetRoom      TargetType = "room"
	TargetDeviceSet TargetType = "device_set"
	// TargetExpression marks a target defined by a rule Expression rather than
	// a single device/group/room id. The resolver does not handle it; callers
	// evaluate the expression via EvaluateExpression.
	TargetExpression TargetType = "expression"
)

// TargetResolver resolves a target (device, group, or room) to a flat list of device IDs.
type TargetResolver interface {
	ResolveTargetDeviceIDs(ctx context.Context, targetType TargetType, targetID string) []DeviceID
}

// TargetCommand describes one desired operation against a structural target.
// State and NativeEffect are mutually exclusive.
type TargetCommand struct {
	TargetType     TargetType
	TargetID       string
	DeviceIDs      []DeviceID
	State          Command
	NativeEffect   string
	ResponsiveOnly bool
}

// TargetCommander sends state and native-effect operations to devices,
// groups, or rooms through the most suitable provider path.
type TargetCommander interface {
	CommandTarget(context.Context, TargetCommand) error
}

// ConfigurationCommander submits device configuration through the shared
// physical-output path.
type ConfigurationCommander interface {
	CommandConfiguration(context.Context, ConfigurationRequest) error
}

// DeviceCommander submits write-only device commands through the shared
// physical-output path.
type DeviceCommander interface {
	CommandDevice(context.Context, DeviceCommandRequest) error
}

// ProviderGroupCommand is a provider-addressed multicast operation. Adapters
// consume it at the protocol boundary while ordinary device commands continue
// to use Command.
type ProviderGroupCommand struct {
	Provider        string
	ProviderGroupID string
	FriendlyName    string
	MemberIDs       []DeviceID
	State           Command
	NativeEffect    string
}

// ResponsivePowerTarget excludes stale readings during an adapter's offline grace period.
func ResponsivePowerTarget(reader StateReader, id DeviceID) bool {
	d, ok := reader.GetDevice(id)
	if !ok || !d.Available || d.RuntimeDisabled() || d.Removed {
		return false
	}
	if cap, ok := d.Capability(CapOnOff); !ok || !cap.CanSet() {
		return false
	}
	if _, monitored := d.Capability(CapMissedPolls); !monitored {
		return true
	}
	if attrs, ok := reader.(AttributeReader); ok {
		for _, reading := range attrs.GetDeviceAttributes(id) {
			if reading.Capability == CapMissedPolls && reading.NumberValue != nil {
				return *reading.NumberValue == 0
			}
		}
	}
	return false
}
