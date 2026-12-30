package device

// MergeDeviceState merges a partial update into an existing DeviceState.
// Non-nil pointer fields in update overwrite the corresponding fields in
// current; nil fields in update leave current untouched. This preserves the
// convention that "absent field" means "no change reported," so the store
// always holds the most recent known value for every capability a device has
// ever reported.
func MergeDeviceState(current, update DeviceState) DeviceState {
	if update.Zones != nil {
		current.Zones = update.Zones
	}
	if update.On != nil {
		current.On = update.On
	}
	if update.Brightness != nil {
		current.Brightness = update.Brightness
	}
	if update.ColorTemp != nil {
		current.ColorTemp = update.ColorTemp
	}
	if update.Color != nil {
		current.Color = update.Color
	}
	if update.Transition != nil {
		current.Transition = update.Transition
	}
	if update.Temperature != nil {
		current.Temperature = update.Temperature
	}
	if update.Humidity != nil {
		current.Humidity = update.Humidity
	}
	if update.Pressure != nil {
		current.Pressure = update.Pressure
	}
	if update.Illuminance != nil {
		current.Illuminance = update.Illuminance
	}
	if update.Occupancy != nil {
		current.Occupancy = update.Occupancy
	}
	if update.Presence != nil {
		current.Presence = update.Presence
	}
	if update.Contact != nil {
		current.Contact = update.Contact
	}
	if update.Orientation != nil {
		current.Orientation = update.Orientation
	}
	if update.DevicePosture != nil {
		current.DevicePosture = update.DevicePosture
	}
	if update.LinkQuality != nil {
		current.LinkQuality = update.LinkQuality
	}
	if update.Battery != nil {
		current.Battery = update.Battery
	}
	if update.Power != nil {
		current.Power = update.Power
	}
	if update.Voltage != nil {
		current.Voltage = update.Voltage
	}
	if update.Current != nil {
		current.Current = update.Current
	}
	if update.Energy != nil {
		current.Energy = update.Energy
	}
	if update.TargetTemperature != nil {
		current.TargetTemperature = update.TargetTemperature
	}
	if update.HvacMode != nil {
		current.HvacMode = update.HvacMode
	}
	if update.FanMode != nil {
		current.FanMode = update.FanMode
	}
	if update.CleaningStatus != nil {
		current.CleaningStatus = update.CleaningStatus
	}
	if update.Swing != nil {
		current.Swing = update.Swing
	}
	return current
}
