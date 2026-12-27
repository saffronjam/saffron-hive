package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// CreateDevice inserts a new device and returns it.
func (s *DB) CreateDevice(ctx context.Context, params CreateDeviceParams) (device.Device, error) {
	return writeTx(s, ctx, func(s *DB) (device.Device, error) {
		capsJSON, err := marshalCapabilities(params.Capabilities)
		if err != nil {
			return device.Device{}, fmt.Errorf("create device: %w", err)
		}
		roles := device.DefaultDeviceRoles(device.Device{Type: params.Type, Capabilities: params.Capabilities})
		if err := s.q.CreateDevice(ctx, sqlite.CreateDeviceParams{
			ID:                 params.ID,
			FriendlyName:       params.FriendlyName,
			Source:             params.Source,
			Type:               params.Type,
			Capabilities:       capsJSON,
			ControlledLoadRole: controlledLoadRoleString(roles.ControlledLoad),
			ContactRole:        contactRoleString(roles.Contact),
		}); err != nil {
			return device.Device{}, fmt.Errorf("create device: %w", err)
		}
		return s.GetDevice(ctx, params.ID)
	})
}

// UpsertDevice inserts a device or refreshes its adapter-owned fields if it already exists.
// It also clears the removed flag on conflict so devices become active when seen again.
func (s *DB) UpsertDevice(ctx context.Context, params CreateDeviceParams) error {
	return s.atomic(ctx, func(s *DB) error {
		capsJSON, err := marshalCapabilities(params.Capabilities)
		if err != nil {
			return fmt.Errorf("upsert device: %w", err)
		}
		roles := device.DefaultDeviceRoles(device.Device{Type: params.Type, Capabilities: params.Capabilities})
		if err := s.q.UpsertDevice(ctx, sqlite.UpsertDeviceParams{
			ID:                 params.ID,
			FriendlyName:       params.FriendlyName,
			Source:             params.Source,
			Type:               params.Type,
			Capabilities:       capsJSON,
			ControlledLoadRole: controlledLoadRoleString(roles.ControlledLoad),
			ContactRole:        contactRoleString(roles.Contact),
		}); err != nil {
			return fmt.Errorf("upsert device: %w", err)
		}
		return nil
	})
}

// GetDevice retrieves a device by its ID.
func (s *DB) GetDevice(ctx context.Context, id device.DeviceID) (device.Device, error) {
	row, err := s.q.GetDevice(ctx, id)
	if err != nil {
		return device.Device{}, fmt.Errorf("get device: %w", err)
	}
	return device.Device{
		ID:                row.ID,
		Revision:          row.Revision,
		Name:              row.Name,
		FriendlyName:      row.FriendlyName,
		Icon:              row.Icon,
		DisplayColor:      row.DisplayColor,
		DisplayBrightness: row.DisplayBrightness,
		Source:            row.Source,
		Type:              row.Type,
		Roles:             deviceRolesFromStrings(row.ControlledLoadRole, row.ContactRole),
		Capabilities:      unmarshalCapabilities(row.Capabilities),
		Available:         row.Available,
		Removed:           row.Removed,
		Disabled:          row.Disabled,
		Deleted:           row.Deleted,
		Seen:              row.Seen,
		LastSeen:          derefTime(row.LastSeen),
	}, nil
}

// ListDevices returns all devices.
func (s *DB) ListDevices(ctx context.Context) ([]device.Device, error) {
	rows, err := s.q.ListDevices(ctx)
	if err != nil {
		return nil, fmt.Errorf("list devices: %w", err)
	}
	var devices []device.Device
	for _, r := range rows {
		devices = append(devices, device.Device{
			ID:                r.ID,
			Revision:          r.Revision,
			Name:              r.Name,
			FriendlyName:      r.FriendlyName,
			Icon:              r.Icon,
			DisplayColor:      r.DisplayColor,
			DisplayBrightness: r.DisplayBrightness,
			Source:            r.Source,
			Type:              r.Type,
			Roles:             deviceRolesFromStrings(r.ControlledLoadRole, r.ContactRole),
			Capabilities:      unmarshalCapabilities(r.Capabilities),
			Available:         r.Available,
			Removed:           r.Removed,
			Disabled:          r.Disabled,
			Deleted:           r.Deleted,
			Seen:              r.Seen,
			LastSeen:          derefTime(r.LastSeen),
		})
	}
	return devices, nil
}

// ListDevicesBySource returns all devices matching a given source.
func (s *DB) ListDevicesBySource(ctx context.Context, source device.Source) ([]device.Device, error) {
	rows, err := s.q.ListDevicesBySource(ctx, source)
	if err != nil {
		return nil, fmt.Errorf("list devices by source: %w", err)
	}
	var devices []device.Device
	for _, r := range rows {
		devices = append(devices, device.Device{
			ID:                r.ID,
			Revision:          r.Revision,
			Name:              r.Name,
			FriendlyName:      r.FriendlyName,
			Icon:              r.Icon,
			DisplayColor:      r.DisplayColor,
			DisplayBrightness: r.DisplayBrightness,
			Source:            r.Source,
			Type:              r.Type,
			Roles:             deviceRolesFromStrings(r.ControlledLoadRole, r.ContactRole),
			Capabilities:      unmarshalCapabilities(r.Capabilities),
			Available:         r.Available,
			Removed:           r.Removed,
			Disabled:          r.Disabled,
			Deleted:           r.Deleted,
			Seen:              r.Seen,
			LastSeen:          derefTime(r.LastSeen),
		})
	}
	return devices, nil
}

// UpdateDevice updates a device's mutable fields and returns the updated device.
// The icon column is intentionally not part of this update path; user-set icons
// must persist across MQTT-driven re-syncs. Use UpdateDeviceIcon for icon changes.
func (s *DB) UpdateDevice(ctx context.Context, params UpdateDeviceParams) (device.Device, error) {
	if params.SetRoles {
		current, err := s.GetDevice(ctx, params.ID)
		if err != nil {
			return device.Device{}, fmt.Errorf("get device for role update: %w", err)
		}
		if err := device.ValidateDeviceRoles(current, params.Roles); err != nil {
			return device.Device{}, fmt.Errorf("set device roles: %w", err)
		}
		if params.Roles.Contact == nil || *params.Roles.Contact != device.ContactRoleDoor {
			if _, err := s.q.GetFloorplanDoorBindingByDevice(ctx, string(params.ID)); err == nil {
				return device.Device{}, fmt.Errorf("Detach this sensor from its map door before changing its contact role.")
			} else if !errors.Is(err, sql.ErrNoRows) {
				return device.Device{}, fmt.Errorf("get floorplan door binding for role update: %w", err)
			}
		}
	}
	lastSeen := params.LastSeen
	var lastSeenArg *time.Time
	if !lastSeen.IsZero() {
		lastSeenArg = &lastSeen
	}
	var result device.Device
	err := s.atomic(ctx, func(tx *DB) error {
		q := tx.q
		if err := q.UpdateDevice(ctx, sqlite.UpdateDeviceParams{
			Available: params.Available,
			Removed:   params.Removed,
			LastSeen:  lastSeenArg,
			ID:        params.ID,
		}); err != nil {
			return fmt.Errorf("update device: %w", err)
		}
		if params.SetRoles {
			if err := q.SetDeviceRoles(ctx, sqlite.SetDeviceRolesParams{
				ControlledLoadRole: controlledLoadRoleString(params.Roles.ControlledLoad),
				ContactRole:        contactRoleString(params.Roles.Contact),
				ID:                 params.ID,
			}); err != nil {
				return fmt.Errorf("set device roles: %w", err)
			}
		}
		var readErr error
		result, readErr = tx.GetDevice(ctx, params.ID)
		return readErr
	})
	if err != nil {
		return device.Device{}, err
	}
	return result, nil
}

func deviceRolesFromStrings(controlledLoad, contact *string) device.DeviceRoles {
	var roles device.DeviceRoles
	if controlledLoad != nil {
		role := device.ControlledLoadRole(*controlledLoad)
		roles.ControlledLoad = &role
	}
	if contact != nil {
		role := device.ContactRole(*contact)
		roles.Contact = &role
	}
	return roles
}

func controlledLoadRoleString(role *device.ControlledLoadRole) *string {
	if role == nil {
		return nil
	}
	value := string(*role)
	return &value
}

func contactRoleString(role *device.ContactRole) *string {
	if role == nil {
		return nil
	}
	value := string(*role)
	return &value
}

// SetDeviceDisabled toggles the user-owned disabled flag and returns the updated
// device. Deliberately separate from UpdateDevice, which overwrites every column
// it names and is called with an otherwise zero-value struct by the
// device-removal path.
func (s *DB) SetDeviceDisabled(ctx context.Context, id device.DeviceID, disabled bool) (device.Device, error) {
	return writeTx(s, ctx, func(s *DB) (device.Device, error) {
		if !disabled {
			current, err := s.GetDevice(ctx, id)
			if err != nil {
				return device.Device{}, err
			}
			if current.Deleted {
				return device.Device{}, fmt.Errorf("enable device: restore %q before enabling it", current.DisplayName())
			}
		}
		if err := s.q.SetDeviceDisabled(ctx, sqlite.SetDeviceDisabledParams{
			Disabled: disabled,
			ID:       id,
		}); err != nil {
			return device.Device{}, fmt.Errorf("set device disabled: %w", err)
		}
		return s.GetDevice(ctx, id)
	})
}

// MarkDeviceDeleted hides and disables a device in Hive while retaining its
// stored row and references.
func (s *DB) MarkDeviceDeleted(ctx context.Context, id device.DeviceID) (device.Device, error) {
	return writeTx(s, ctx, func(s *DB) (device.Device, error) {
		changed, err := s.BatchMarkDevicesDeleted(ctx, []device.DeviceID{id})
		if err != nil {
			return device.Device{}, err
		}
		if len(changed) > 0 {
			return changed[0], nil
		}
		return s.GetDevice(ctx, id)
	})
}

// RestoreDevice makes a deleted device visible while leaving it disabled.
func (s *DB) RestoreDevice(ctx context.Context, id device.DeviceID) (device.Device, error) {
	return writeTx(s, ctx, func(s *DB) (device.Device, error) {
		changed, err := s.BatchRestoreDevices(ctx, []device.DeviceID{id})
		if err != nil {
			return device.Device{}, err
		}
		if len(changed) > 0 {
			return changed[0], nil
		}
		return s.GetDevice(ctx, id)
	})
}

// BatchMarkDevicesDeleted hides and disables existing non-deleted devices and
// returns the rows that changed.
func (s *DB) BatchMarkDevicesDeleted(ctx context.Context, ids []device.DeviceID) ([]device.Device, error) {
	return writeTx(s, ctx, func(s *DB) ([]device.Device, error) {
		return s.setDevicesDeleted(ctx, ids, true)
	})
}

// BatchRestoreDevices restores existing deleted devices and returns the rows
// that changed. Their disabled flag remains set.
func (s *DB) BatchRestoreDevices(ctx context.Context, ids []device.DeviceID) ([]device.Device, error) {
	return writeTx(s, ctx, func(s *DB) ([]device.Device, error) {
		return s.setDevicesDeleted(ctx, ids, false)
	})
}

func (s *DB) setDevicesDeleted(ctx context.Context, ids []device.DeviceID, deleted bool) ([]device.Device, error) {
	if len(ids) == 0 {
		return []device.Device{}, nil
	}
	raw := make([]string, len(ids))
	for i, id := range ids {
		raw[i] = string(id)
	}
	js, err := marshalStringArray(raw)
	if err != nil {
		return nil, fmt.Errorf("set devices deleted: %w", err)
	}
	var changedIDs []device.DeviceID
	if deleted {
		changedIDs, err = s.q.MarkDevicesDeleted(ctx, js)
	} else {
		changedIDs, err = s.q.RestoreDevices(ctx, js)
	}
	if err != nil {
		return nil, fmt.Errorf("set devices deleted: %w", err)
	}
	changed := make([]device.Device, 0, len(changedIDs))
	for _, id := range changedIDs {
		d, getErr := s.GetDevice(ctx, id)
		if getErr != nil {
			return nil, getErr
		}
		changed = append(changed, d)
	}
	return changed, nil
}

// MarkDevicesSeen clears the new-device flag for the given ids and returns how
// many rows changed. The device list calls it with everything it just rendered,
// so an empty slice is the common case and does no work.
func (s *DB) MarkDevicesSeen(ctx context.Context, ids []device.DeviceID) (int64, error) {
	return writeTx(s, ctx, func(s *DB) (int64, error) {
		if len(ids) == 0 {
			return 0, nil
		}
		raw := make([]string, len(ids))
		for i, id := range ids {
			raw[i] = string(id)
		}
		js, err := marshalStringArray(raw)
		if err != nil {
			return 0, fmt.Errorf("mark devices seen: %w", err)
		}
		n, err := s.q.MarkDevicesSeen(ctx, js)
		if err != nil {
			return 0, fmt.Errorf("mark devices seen: %w", err)
		}
		return n, nil
	})
}

// ListRuntimeDisabledDeviceIDs returns the ids of devices excluded from command
// and monitoring paths.
func (s *DB) ListRuntimeDisabledDeviceIDs(ctx context.Context) ([]device.DeviceID, error) {
	ids, err := s.q.ListRuntimeDisabledDeviceIDs(ctx)
	if err != nil {
		return nil, fmt.Errorf("list runtime-disabled device ids: %w", err)
	}
	return ids, nil
}

// SetDeviceName sets the user's name override and returns the updated device. A
// nil name clears the override, so the device falls back to the name its
// integration reports. Deliberately separate from UpdateDevice for the same
// reason SetDeviceDisabled is: UpdateDevice overwrites every column it names and
// the device-removal path calls it with an otherwise zero-value struct.
func (s *DB) SetDeviceName(ctx context.Context, id device.DeviceID, name *string) (device.Device, error) {
	return writeTx(s, ctx, func(s *DB) (device.Device, error) {
		if err := s.q.SetDeviceName(ctx, sqlite.SetDeviceNameParams{
			Name: name,
			ID:   id,
		}); err != nil {
			return device.Device{}, fmt.Errorf("set device name: %w", err)
		}
		return s.GetDevice(ctx, id)
	})
}

// UpdateDeviceIcon sets a device's user-overridable icon and returns the updated
// device. A nil params.Icon clears the column (frontend then falls back to the
// type-based icon). SetIcon must be true; this is a dedicated entry point and
// the bool exists for parity with UpdateRoomParams / UpdateGroupParams callers.
func (s *DB) UpdateDeviceIcon(ctx context.Context, params UpdateDeviceIconParams) (device.Device, error) {
	return writeTx(s, ctx, func(s *DB) (device.Device, error) {
		if params.SetIcon {
			if params.Icon == nil {
				if err := s.q.ClearDeviceIcon(ctx, params.ID); err != nil {
					return device.Device{}, fmt.Errorf("clear device icon: %w", err)
				}
			} else {
				if err := s.q.UpdateDeviceIcon(ctx, sqlite.UpdateDeviceIconParams{
					Icon: params.Icon,
					ID:   params.ID,
				}); err != nil {
					return device.Device{}, fmt.Errorf("update device icon: %w", err)
				}
			}
		}
		return s.GetDevice(ctx, params.ID)
	})
}

// UpdateDeviceDisplayColor sets the colour the floor plan gives a device that
// reports none of its own, and returns the updated device. A nil params.Color
// clears the column. SetColor must be true, matching UpdateDeviceIcon.
func (s *DB) UpdateDeviceDisplayColor(ctx context.Context, params UpdateDeviceDisplayColorParams) (device.Device, error) {
	return writeTx(s, ctx, func(s *DB) (device.Device, error) {
		if params.SetColor {
			if params.Color == nil {
				if err := s.q.ClearDeviceDisplayColor(ctx, params.ID); err != nil {
					return device.Device{}, fmt.Errorf("clear device display color: %w", err)
				}
			} else {
				if err := s.q.UpdateDeviceDisplayColor(ctx, sqlite.UpdateDeviceDisplayColorParams{
					DisplayColor: params.Color,
					ID:           params.ID,
				}); err != nil {
					return device.Device{}, fmt.Errorf("update device display color: %w", err)
				}
			}
		}
		return s.GetDevice(ctx, params.ID)
	})
}

// UpdateDeviceDisplayBrightness sets how bright a device shows on the floor
// plan when it reports no brightness of its own, and returns the updated
// device. A nil params.Brightness clears the column.
func (s *DB) UpdateDeviceDisplayBrightness(ctx context.Context, params UpdateDeviceDisplayBrightnessParams) (device.Device, error) {
	return writeTx(s, ctx, func(s *DB) (device.Device, error) {
		if params.SetBrightness {
			if params.Brightness == nil {
				if err := s.q.ClearDeviceDisplayBrightness(ctx, params.ID); err != nil {
					return device.Device{}, fmt.Errorf("clear device display brightness: %w", err)
				}
			} else {
				if err := s.q.UpdateDeviceDisplayBrightness(ctx, sqlite.UpdateDeviceDisplayBrightnessParams{
					DisplayBrightness: params.Brightness,
					ID:                params.ID,
				}); err != nil {
					return device.Device{}, fmt.Errorf("update device display brightness: %w", err)
				}
			}
		}
		return s.GetDevice(ctx, params.ID)
	})
}

// PurgeDevice deletes a device and its polymorphic floorplan placement atomically.
func (s *DB) PurgeDevice(ctx context.Context, id device.DeviceID) error {
	return s.execTx(ctx, func(q *sqlite.Queries) error {
		if err := q.DeleteFloorplanPlacementsByMember(ctx, sqlite.DeleteFloorplanPlacementsByMemberParams{
			MemberType: device.TargetDevice,
			MemberID:   string(id),
		}); err != nil {
			return fmt.Errorf("delete floorplan placement for device: %w", err)
		}
		if err := q.DeleteFloorplanDoorBindingsByDevice(ctx, string(id)); err != nil {
			return fmt.Errorf("delete floorplan door binding for device: %w", err)
		}
		if err := q.PurgeDevice(ctx, id); err != nil {
			return fmt.Errorf("purge device: %w", err)
		}
		return nil
	})
}

func derefTime(t *time.Time) time.Time {
	if t == nil {
		return time.Time{}
	}
	return *t
}

// UpdateDeviceMetadata commits user-owned fields without overwriting device telemetry.
func (s *DB) UpdateDeviceMetadata(ctx context.Context, p UpdateDeviceMetadataParams) (result device.Device, err error) {
	if p.Color != nil && *p.Color != "" {
		color := *p.Color
		if len(color) != 7 || color[0] != '#' {
			return result, fmt.Errorf("display color must be #RRGGBB")
		}
		for _, c := range color[1:] {
			if !(c >= '0' && c <= '9' || c >= 'a' && c <= 'f' || c >= 'A' && c <= 'F') {
				return result, fmt.Errorf("display color must be #RRGGBB")
			}
		}
	}
	if p.Brightness != nil && (*p.Brightness < 0 || *p.Brightness > 254) {
		return result, fmt.Errorf("display brightness must be between 0 and 254")
	}
	err = s.atomic(ctx, func(s *DB) error {
		changed, err := s.q.ClaimDeviceRevision(ctx, sqlite.ClaimDeviceRevisionParams{ID: p.ID, ExpectedRevision: p.ExpectedRevision})
		if err != nil {
			return err
		}
		if changed != 1 {
			return ErrRevisionConflict
		}

		current, err := s.GetDevice(ctx, p.ID)
		if err != nil {
			return err
		}
		if p.SetRoles {
			if err := device.ValidateDeviceRoles(current, p.Roles); err != nil {
				return err
			}
			if p.Roles.Contact == nil || *p.Roles.Contact != device.ContactRoleDoor {
				if _, err := s.q.GetFloorplanDoorBindingByDevice(ctx, string(p.ID)); err == nil {
					return fmt.Errorf("detach this sensor from its map door before changing its contact role")
				} else if !errors.Is(err, sql.ErrNoRows) {
					return err
				}
			}
			if err := s.q.SetDeviceRoles(ctx, sqlite.SetDeviceRolesParams{ID: p.ID, ControlledLoadRole: controlledLoadRoleString(p.Roles.ControlledLoad), ContactRole: contactRoleString(p.Roles.Contact)}); err != nil {
				return err
			}
		}
		if p.SetName {
			if _, err := s.SetDeviceName(ctx, p.ID, p.Name); err != nil {
				return err
			}
		}
		if p.SetIcon {
			if _, err := s.UpdateDeviceIcon(ctx, UpdateDeviceIconParams{ID: p.ID, SetIcon: true, Icon: p.Icon}); err != nil {
				return err
			}
		}
		if p.SetColor {
			if _, err := s.UpdateDeviceDisplayColor(ctx, UpdateDeviceDisplayColorParams{ID: p.ID, SetColor: true, Color: p.Color}); err != nil {
				return err
			}
		}
		if p.SetBrightness {
			if p.Brightness != nil && (*p.Brightness < 0 || *p.Brightness > 254) {
				return fmt.Errorf("display brightness must be between 0 and 254")
			}
			if _, err := s.UpdateDeviceDisplayBrightness(ctx, UpdateDeviceDisplayBrightnessParams{ID: p.ID, SetBrightness: true, Brightness: p.Brightness}); err != nil {
				return err
			}
		}
		if p.Disabled != nil {
			if _, err := s.SetDeviceDisabled(ctx, p.ID, *p.Disabled); err != nil {
				return err
			}
		}
		result, err = s.GetDevice(ctx, p.ID)
		return err
	})
	return result, err
}
