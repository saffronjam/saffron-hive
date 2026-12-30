package infra

import (
	"context"
	"errors"
	"time"

	"github.com/saffronjam/saffron-hive/internal/adapter/zigbee"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/store"
)

// zigbeeController satisfies graph.Zigbee2MQTTController against the test
// app's always-running adapter: the connection lifecycle is fixed by the
// harness, so only the scan operations do real work.
type zigbeeController struct {
	adapter *zigbee.ZigbeeAdapter
	store   *store.DB
}

func (c *zigbeeController) ReconnectZigbee2MQTT(context.Context) error { return nil }

func (c *zigbeeController) UpdateZigbee2MQTTCommandRates(int64, int, int) bool { return true }

func (c *zigbeeController) TestZigbee2MQTT(context.Context, store.Zigbee2MQTTConfig) error {
	return nil
}

func (c *zigbeeController) Zigbee2MQTTConnected() bool { return true }

func (c *zigbeeController) Zigbee2MQTTEnabled() bool { return true }

func (c *zigbeeController) ScanZigbee2MQTTNetwork(context.Context) error {
	return c.adapter.RequestNetworkmap()
}

func (c *zigbeeController) Zigbee2MQTTScanStartedAt(ctx context.Context) *time.Time {
	topo, err := c.store.GetNetworkTopology(ctx, device.SourceZigbee2MQTT)
	if err != nil || topo != nil {
		return nil
	}
	at := time.Now()
	return &at
}

type integrationHarness struct {
	store *store.DB
	mem   *device.MemoryStore
}

func (h *integrationHarness) AddDevices(ctx context.Context, p string, ids []string) (int, error) {
	ds, err := h.store.AddDevices(ctx, p, ids)
	if err == nil {
		for _, d := range ds {
			h.mem.Register(d)
		}
	}
	return len(ds), err
}
func (h *integrationHarness) RemoveDevices(ctx context.Context, ids []string, confirmation, snapshot string) (int, error) {
	ds, err := h.store.RemoveDevices(ctx, ids, confirmation, snapshot)
	if err == nil {
		for _, d := range ds {
			h.mem.Forget(d.ID)
		}
	}
	return len(ds), err
}
func (*integrationHarness) DeleteIntegration(context.Context, string, bool, string, string) (int, error) {
	return 0, errors.ErrUnsupported
}
func (*integrationHarness) ReconnectLIFX(context.Context) error { return errors.ErrUnsupported }
func (*integrationHarness) LifxConnected() bool                 { return false }
func (*integrationHarness) RefreshLifx(context.Context) error   { return errors.ErrUnsupported }
