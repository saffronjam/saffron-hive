package store

import (
	"context"
	"fmt"

	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// TuyaDevice holds the per-device data needed for local (LAN) control: the
// local key (fetched from the cloud), the LAN protocol version and IP (from UDP
// discovery), and the product id (for DP mapping).
type TuyaDevice struct {
	DeviceID        string
	LocalKey        string
	ProtocolVersion string
	LANIP           string
	ProductID       string
}

// UpsertTuyaDevice enrolls a device or refreshes its key and product ID.
func (s *DB) UpsertTuyaDevice(ctx context.Context, d TuyaDevice) error {
	return s.atomic(ctx, func(s *DB) error {
		if err := s.q.UpsertTuyaDevice(ctx, sqlite.UpsertTuyaDeviceParams{
			DeviceID:        d.DeviceID,
			LocalKey:        s.key.Seal("tuya.local_key:"+d.DeviceID, d.LocalKey),
			ProtocolVersion: d.ProtocolVersion,
			LanIp:           d.LANIP,
			ProductID:       d.ProductID,
		}); err != nil {
			return fmt.Errorf("upsert tuya device: %w", err)
		}
		return nil
	})
}

// ListTuyaDevices returns all stored Tuya device local-control metadata.
func (s *DB) ListTuyaDevices(ctx context.Context) ([]TuyaDevice, error) {
	rows, err := s.q.ListTuyaDevices(ctx)
	if err != nil {
		return nil, fmt.Errorf("list tuya devices: %w", err)
	}
	out := make([]TuyaDevice, len(rows))
	for i, r := range rows {
		key, err := s.key.Open("tuya.local_key:"+r.DeviceID, r.LocalKey)
		if err != nil {
			return nil, err
		}
		out[i] = TuyaDevice{
			DeviceID:        r.DeviceID,
			LocalKey:        key,
			ProtocolVersion: r.ProtocolVersion,
			LANIP:           r.LanIp,
			ProductID:       r.ProductID,
		}
	}
	return out, nil
}

// UpdateTuyaAddress records a confirmed LAN endpoint only while the device is enrolled.
func (s *DB) UpdateTuyaAddress(ctx context.Context, id, ip, version string) error {
	return s.atomic(ctx, func(s *DB) error {
		return s.q.UpdateTuyaAddress(ctx, sqlite.UpdateTuyaAddressParams{DeviceID: id, LanIp: ip, ProtocolVersion: version})
	})
}
