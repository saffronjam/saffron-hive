package store

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"net/netip"
	"slices"
	"strings"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

type Discovery struct {
	ExternalID, FriendlyName, Model, Type string
	Capabilities                          []device.Capability
	Device                                *device.Device
}
type Inventory struct {
	Revision int64
	AutoAdd  bool
	Devices  []Discovery
}
type LifxConfig struct {
	Revision  int64
	Enabled   bool
	Addresses []string
}

func validProvider(source device.Source) bool {
	switch source {
	case device.SourceLIFX, device.SourceTuya, device.SourceDreame, device.SourceZigbee2MQTT:
		return true
	}
	return false
}

func (s *DB) preferences(ctx context.Context, provider string) (Inventory, error) {
	if !validProvider(device.Source(provider)) {
		return Inventory{}, errors.New("unknown device provider")
	}
	p, err := s.q.GetPreference(ctx, provider)
	if errors.Is(err, sql.ErrNoRows) {
		return Inventory{AutoAdd: true}, nil
	}
	return Inventory{Revision: p.Revision, AutoAdd: p.AutoAdd}, err
}

func (s *DB) Inventory(ctx context.Context, provider string) (Inventory, error) {
	inv, err := s.preferences(ctx, provider)
	if err != nil {
		return inv, err
	}
	rows, err := s.q.ListInventory(ctx, provider)
	if err != nil {
		return inv, err
	}
	devices, err := s.ListDevicesBySource(ctx, device.Source(provider))
	if err != nil {
		return inv, err
	}
	byID := map[string]*device.Device{}
	for i := range devices {
		byID[string(devices[i].ID)] = &devices[i]
	}
	for _, r := range rows {
		inv.Devices = append(inv.Devices, Discovery{ExternalID: r.ExternalID, FriendlyName: r.FriendlyName, Model: r.Model, Type: r.Type, Capabilities: unmarshalCapabilities(r.Capabilities), Device: byID[textValue(r.DeviceID)]})
	}
	return inv, nil
}

func (s *DB) SetAutoAdd(ctx context.Context, provider string, enabled bool, revision int64) error {
	if !validProvider(device.Source(provider)) {
		return errors.New("unknown device provider")
	}
	return s.atomic(ctx, func(tx *DB) error {
		n, err := tx.q.SetPreference(ctx, sqlite.SetPreferenceParams{Provider: provider, AutoAdd: enabled, ExpectedRevision: revision})
		if err == nil && n == 0 {
			return ErrRevisionConflict
		}
		return err
	})
}

// Discover records only provider-owned inventory before deciding admission.
func (s *DB) Discover(ctx context.Context, d device.Device, model string) (bool, error) {
	provider, id := string(d.Source), string(d.ID)
	if id == "" || !validProvider(d.Source) {
		return false, errors.New("invalid provider identity")
	}
	caps, err := marshalCapabilities(d.Capabilities)
	if err != nil {
		return false, err
	}
	key := sqlite.GetInventoryParams{Provider: provider, ExternalID: id}
	if row, e := s.q.GetInventory(ctx, key); e == nil && row.DeviceID == nil && row.FriendlyName == d.FriendlyName && row.Model == model && row.Type == string(d.Type) && row.Capabilities == caps {
		return false, nil
	}
	return writeTx(s, ctx, func(tx *DB) (bool, error) {
		row, e := tx.q.GetInventory(ctx, key)
		fresh := errors.Is(e, sql.ErrNoRows)
		if e != nil && !fresh {
			return false, e
		}
		if err := tx.q.DiscoverDevice(ctx, sqlite.DiscoverDeviceParams{Provider: provider, ExternalID: id, Model: model, FriendlyName: d.FriendlyName, Type: string(d.Type), Capabilities: caps}); err != nil {
			return false, err
		}
		if fresh {
			prefs, e := tx.preferences(ctx, provider)
			if e != nil || !prefs.AutoAdd {
				return false, e
			}
		} else if row.DeviceID == nil {
			return false, nil
		}
		current, e := tx.GetDevice(ctx, d.ID)
		if e == nil {
			if current.Source != d.Source {
				return false, errors.New("identity belongs to another provider")
			}
			if !fresh && !current.Detached && !current.Removed && device.AdapterFingerprint(current) == device.AdapterFingerprint(d) {
				return true, nil
			}
		} else if !errors.Is(e, sql.ErrNoRows) {
			return false, e
		}
		return true, tx.selectDevice(ctx, d)
	})
}

func (s *DB) selectDevice(ctx context.Context, d device.Device) error {
	if err := s.writeDevice(ctx, CreateDeviceParams{ID: d.ID, Source: d.Source, Type: d.Type, FriendlyName: d.FriendlyName, Capabilities: d.Capabilities}); err != nil {
		return err
	}
	id := string(d.ID)
	return s.q.SelectDiscovery(ctx, sqlite.SelectDiscoveryParams{Provider: string(d.Source), ExternalID: id, DeviceID: &id})
}

func (s *DB) AddDevices(ctx context.Context, provider string, ids []string) ([]device.Device, error) {
	return writeTx(s, ctx, func(tx *DB) ([]device.Device, error) {
		var added []device.Device
		for _, id := range ids {
			item, err := tx.q.GetInventory(ctx, sqlite.GetInventoryParams{Provider: provider, ExternalID: id})
			if err != nil {
				return nil, err
			}
			if item.DeviceID != nil {
				continue
			}
			d := device.Device{ID: device.DeviceID(id), FriendlyName: item.FriendlyName, Source: device.Source(provider), Type: device.DeviceType(item.Type), Capabilities: unmarshalCapabilities(item.Capabilities)}
			if _, err := tx.GetDevice(ctx, d.ID); !errors.Is(err, sql.ErrNoRows) {
				return nil, ErrRevisionConflict
			}
			if err := tx.selectDevice(ctx, d); err != nil {
				return nil, err
			}
			d, err = tx.GetDevice(ctx, d.ID)
			if err != nil {
				return nil, err
			}
			added = append(added, d)
		}
		return added, nil
	})
}

func (s *DB) GetLifxConfig(ctx context.Context) (LifxConfig, error) {
	r, e := s.q.GetLifxConfig(ctx)
	if errors.Is(e, sql.ErrNoRows) {
		return LifxConfig{}, nil
	}
	if e != nil {
		return LifxConfig{}, e
	}
	cfg := LifxConfig{Enabled: r.Enabled, Revision: r.Revision}
	e = json.Unmarshal([]byte(r.Addresses), &cfg.Addresses)
	return cfg, e
}
func (s *DB) SetLifxConfig(ctx context.Context, c LifxConfig) error {
	if len(c.Addresses) > 64 {
		return errors.New("too many LIFX addresses")
	}
	for i, v := range c.Addresses {
		addr, e := netip.ParseAddr(strings.TrimSpace(v))
		if e != nil || !addr.Is4() || !addr.IsPrivate() {
			return fmt.Errorf("invalid local IPv4 address %q", v)
		}
		c.Addresses[i] = addr.String()
	}
	slices.Sort(c.Addresses)
	raw, err := json.Marshal(slices.Compact(c.Addresses))
	if err != nil {
		return err
	}
	return s.atomic(ctx, func(tx *DB) error {
		n, err := tx.q.SetLifxConfig(ctx, sqlite.SetLifxConfigParams{Enabled: c.Enabled, Addresses: string(raw), ExpectedRevision: c.Revision})
		if err == nil && n == 0 {
			return ErrRevisionConflict
		}
		return err
	})
}

func (s *DB) SavePlayback(ctx context.Context, id device.DeviceID, p device.Playback) error {
	return s.atomic(ctx, func(tx *DB) error {
		return tx.q.SavePlayback(ctx, sqlite.SavePlaybackParams{ID: id, Playback: encodeLighting(p)})
	})
}

func (s *DB) ReadPlayback(ctx context.Context, id device.DeviceID) (*device.Playback, error) {
	raw, err := s.q.ReadPlayback(ctx, id)
	if err != nil {
		return nil, err
	}
	return decodeLighting[device.Playback](raw), nil
}
