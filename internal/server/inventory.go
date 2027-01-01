package server

import (
	"context"
	"errors"
	"time"

	"github.com/saffronjam/saffron-hive/internal/adapter/lifx"
	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/output"
)

func (m *adapterManager) stopLifxLocked() {
	if m.lifx != nil {
		if m.output != nil {
			m.output.UnregisterActuator(device.SourceLIFX, m.lifx)
		}
		for id, v := range m.lifx.Stop() {
			if err := m.store.SavePlayback(context.Background(), id, v); err != nil {
				serveLogger.Warn("LIFX playback checkpoint failed", "device", id, "error", err)
			}
		}
		m.lifx = nil
	}
}

func (m *adapterManager) startLIFX(ctx context.Context, _ func(error)) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	cfg, err := m.store.GetLifxConfig(ctx)
	if err != nil {
		return err
	}
	m.stopLifxLocked()
	if !cfg.Enabled {
		return connection.ErrDisabled
	}
	m.lifx = lifx.New(m.bus, m.memStore, m.store.Discover, m.output, cfg.Addresses)
	if m.output != nil {
		m.output.RegisterActuator(device.SourceLIFX, m.lifx, output.Policy{InteractivePerSecond: 8, ContinuousPerSecond: 4})
	}
	m.lifx.Start(m.ctx)
	return nil
}
func (m *adapterManager) LifxConnected() bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.lifx != nil && m.lifx.Connected()
}
func (m *adapterManager) RefreshLifx(ctx context.Context) error {
	m.mu.Lock()
	a := m.lifx
	m.mu.Unlock()
	if a == nil {
		return errors.New("LIFX is disabled")
	}
	return a.Discovery().Check(func() error { return a.Refresh(ctx) })
}

func (m *adapterManager) reconnect(source device.Source) {
	if link := m.links[source]; link != nil {
		_ = link.Apply()
	}
}

func (m *adapterManager) AddDevices(ctx context.Context, provider string, ids []string) (int, error) {
	m.mu.Lock()
	ds, err := m.store.AddDevices(ctx, provider, ids)
	if err == nil {
		for _, d := range ds {
			m.memStore.Register(d)
			m.bus.Publish(eventbus.Event{Type: eventbus.EventDeviceAdded, DeviceID: string(d.ID), Timestamp: time.Now(), Payload: d})
		}
	}
	m.mu.Unlock()
	if err != nil {
		return 0, err
	}
	if len(ds) > 0 {
		m.reconnect(device.Source(provider))
	}
	return len(ds), nil
}
func (m *adapterManager) forgetDevices(ds []device.Device, remove bool) {
	for _, d := range ds {
		if m.output != nil {
			m.output.ForgetDevice(d.ID)
		}
		if remove {
			m.memStore.Forget(d.ID)
			if m.images != nil {
				if err := m.images.Forget(string(d.ID)); err != nil {
					serveLogger.Warn("Device image cleanup failed", "error", err)
				}
			}
			m.bus.Publish(eventbus.Event{Type: eventbus.EventDeviceRemoved, DeviceID: string(d.ID), Timestamp: time.Now(), Payload: device.PermanentRemoval})
		} else {
			d.Disabled = true
			d.Detached = true
			d.Available = false
			m.memStore.UpdateUserFields(d)
			m.memStore.SetAvailability(d.ID, false)
			m.bus.Publish(eventbus.Event{Type: eventbus.EventDeviceUpdated, DeviceID: string(d.ID), Timestamp: time.Now(), Payload: d})
		}
	}
	for _, kind := range []eventbus.EventType{eventbus.EventRoomMembershipChanged, eventbus.EventGroupMembershipChanged, eventbus.EventFloorplanUpdated} {
		m.bus.Publish(eventbus.Event{Type: kind, Timestamp: time.Now()})
	}
}
func (m *adapterManager) RemoveDevices(ctx context.Context, ids []string, confirmation, snapshot string) (int, error) {
	m.inventoryMu.Lock()
	m.mu.Lock()
	providers := map[device.Source]bool{}
	for _, id := range ids {
		d, err := m.store.GetDevice(ctx, device.DeviceID(id))
		if err != nil {
			m.mu.Unlock()
			m.inventoryMu.Unlock()
			return 0, err
		}
		providers[d.Source] = true
	}
	ds, err := m.store.RemoveDevices(ctx, ids, confirmation, snapshot)
	if err == nil {
		for p := range providers {
			m.stopProviderLocked(p)
		}
		m.forgetDevices(ds, true)
	}
	m.mu.Unlock()
	m.inventoryMu.Unlock()
	if err != nil {
		return 0, err
	}
	for p := range providers {
		m.reconnect(p)
	}
	return len(ds), nil
}
func (m *adapterManager) DeleteIntegration(ctx context.Context, provider string, remove bool, confirmation, snapshot string) (int, error) {
	source := device.Source(provider)
	link := m.links[source]
	if link == nil {
		return 0, errors.New("unknown integration")
	}
	var ds []device.Device
	err := link.Remove(func() error {
		m.mu.Lock()
		defer m.mu.Unlock()
		var err error
		ds, err = m.store.DeleteProviderConfiguration(ctx, source, remove, confirmation, snapshot)
		if err == nil {
			m.stopProviderLocked(source)
			m.forgetDevices(ds, remove)
		}
		return err
	})
	if err != nil || !remove {
		return 0, err
	}
	return len(ds), nil
}

func (m *adapterManager) confirmPlayback(ctx context.Context, runID string, id device.DeviceID) bool {
	d, ok := m.memStore.GetDevice(id)
	if !ok || d.RuntimeDisabled() || d.Removed {
		return false
	}
	if d.Source != device.SourceLIFX {
		return true
	}
	m.mu.Lock()
	adapter := m.lifx
	m.mu.Unlock()
	if adapter == nil {
		return false
	}
	p, err := m.store.ReadPlayback(ctx, id)
	if err != nil || p == nil || p.RunID != runID {
		return false
	}
	check, cancel := context.WithTimeout(ctx, 6*time.Second)
	defer cancel()
	return adapter.ConfirmPlayback(check, id, *p)
}
