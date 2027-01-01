package server

import (
	"context"

	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/device"
)

func (m *adapterManager) initConnections() {
	m.links = make(map[device.Source]*connection.Link)
	for source, start := range map[device.Source]connection.Attempt{
		device.SourceZigbee2MQTT: m.startZigbee2MQTT,
		device.SourceTuya:        m.startTuya,
		device.SourceDreame:      m.startDreame,
		device.SourceLIFX:        m.startLIFX,
	} {
		m.links[source] = connection.New(m.ctx, string(source), func(ctx context.Context, lost func(error)) error {
			m.inventoryMu.RLock()
			defer m.inventoryMu.RUnlock()
			return start(ctx, lost)
		})
	}
}

func (m *adapterManager) ReconnectZigbee2MQTT(context.Context) error {
	return m.links[device.SourceZigbee2MQTT].Apply()
}
func (m *adapterManager) ReconnectTuya(context.Context) error {
	return m.links[device.SourceTuya].Apply()
}
func (m *adapterManager) ReconnectDreame(context.Context) error {
	return m.links[device.SourceDreame].Apply()
}
func (m *adapterManager) ReconnectLIFX(context.Context) error {
	return m.links[device.SourceLIFX].Apply()
}

func (m *adapterManager) link(source device.Source) *connection.Link {
	link := m.links[source]
	if source == device.SourceLIFX && link.Status().Phase == connection.Connected {
		m.mu.Lock()
		defer m.mu.Unlock()
		if m.lifx != nil {
			return m.lifx.Discovery()
		}
	}
	return link
}

func (m *adapterManager) RetryIntegration(provider string) bool {
	link := m.link(device.Source(provider))
	return link != nil && link.Retry()
}

func (m *adapterManager) ConnectionStatus(provider string) connection.Status {
	link := m.link(device.Source(provider))
	if link == nil {
		return connection.Status{Phase: connection.Disabled}
	}
	s := link.Status()
	if device.Source(provider) == device.SourceTuya && (s.Phase == connection.Attention || s.Phase == connection.Retrying) {
		m.mu.Lock()
		if m.tuya != nil && m.tuya.LocalConnected() {
			s.Phase = connection.LocalOnly
		}
		m.mu.Unlock()
	}
	if s.Phase == connection.Connected {
		switch device.Source(provider) {
		case device.SourceZigbee2MQTT:
			m.mu.Lock()
			if m.adapter == nil || !m.adapter.BridgeConnected() {
				s.Phase = connection.WaitingBridge
			} else if !m.adapter.InventoryReady() {
				s.Phase = connection.Discovering
			}
			m.mu.Unlock()
		case device.SourceDreame:
			if !m.DreameConnected() {
				s.Phase = connection.Discovering
			}
		case device.SourceLIFX:
			if !m.LifxConnected() {
				s.Phase = connection.Discovering
			}
		}
	}
	return s
}
