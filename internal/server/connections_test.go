package server

import (
	"net"
	"path/filepath"
	"testing"
	"time"

	"github.com/eclipse/paho.mqtt.golang/packets"
	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/mqtt"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/testdb"
)

func TestTuyaCloudFailureRetainsAdapterUntilDisabled(t *testing.T) {
	db, err := registryAuditTemplate.Open(filepath.Join(t.TempDir(), "connect.db"), "_pragma=foreign_keys(1)")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = db.Close() }()
	ctx := t.Context()
	m := &adapterManager{ctx: ctx, store: store.New(db, testdb.Key), bus: eventbus.NewChannelBus(), memStore: device.NewMemoryStore()}
	m.initConnections()
	defer m.Stop()
	cfg := store.TuyaConfig{AccessID: "test", AccessSecret: "test", Region: "invalid", Enabled: true}
	if err := m.store.UpsertTuyaConfig(ctx, cfg); err != nil {
		t.Fatal(err)
	}
	if err := m.ReconnectTuya(ctx); err == nil || m.tuya == nil {
		t.Fatal("expected a LAN adapter despite the cloud configuration error")
	}
	if s := m.ConnectionStatus("tuya"); s.Phase != connection.Attention || s.Reason != connection.Configuration || m.TuyaConnected() {
		t.Fatalf("no devices have replied on the LAN, got %+v", s)
	}
	adapter := m.tuya
	if err := m.ReconnectTuya(ctx); err == nil || m.tuya != adapter {
		t.Fatal("cloud retry did not retain the LAN adapter")
	}
	cfg.Revision++
	cfg.Enabled = false
	if err := m.store.UpsertTuyaConfig(ctx, cfg); err != nil {
		t.Fatal(err)
	}
	if err := m.ReconnectTuya(ctx); err != nil {
		t.Fatal(err)
	}
	if m.tuya != nil || m.ConnectionStatus("tuya").Phase != connection.Disabled || m.RetryIntegration("tuya") {
		t.Fatal("disabling Tuya must stop both LAN and cloud activity")
	}
}

func TestBrokerRecoveryAcrossStartupAndDisconnect(t *testing.T) {
	db, err := registryAuditTemplate.Open(filepath.Join(t.TempDir(), "connect.db"), "_pragma=foreign_keys(1)")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = db.Close() }()
	m := &adapterManager{ctx: t.Context(), store: store.New(db, testdb.Key), bus: eventbus.NewChannelBus(), memStore: device.NewMemoryStore(), mqttClientID: "test"}
	m.initConnections()
	defer m.Stop()
	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = listener.Close() }()
	if err := listener.(*net.TCPListener).SetDeadline(time.Now().Add(15 * time.Second)); err != nil {
		t.Fatal(err)
	}
	cfg := store.Zigbee2MQTTConfig{Broker: listener.Addr().String(), Enabled: true, Transport: mqtt.TCP, InteractiveCommandsPerSecond: 10, ContinuousCommandsPerSecond: 3}
	if err := m.store.UpsertZigbee2MQTTConfig(t.Context(), cfg); err != nil {
		t.Fatal(err)
	}
	go func() { _ = m.ReconnectZigbee2MQTT(t.Context()) }()
	wait := func(phase connection.Phase) {
		t.Helper()
		until := time.Now().Add(4 * time.Second)
		for time.Now().Before(until) {
			if m.ConnectionStatus("zigbee2mqtt").Phase == phase {
				return
			}
			time.Sleep(10 * time.Millisecond)
		}
		t.Fatalf("want %s, got %+v", phase, m.ConnectionStatus("zigbee2mqtt"))
	}
	accept := func(code byte) net.Conn {
		t.Helper()
		c, err := listener.Accept()
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { _ = c.Close() })
		if err := c.SetDeadline(time.Now().Add(10 * time.Second)); err != nil {
			t.Fatal(err)
		}
		request, err := packets.ReadPacket(c)
		if err != nil {
			t.Fatal(err)
		}
		connect, ok := request.(*packets.ConnectPacket)
		if !ok || connect.ClientIdentifier != m.mqttClientID {
			t.Error("unexpected MQTT identity on reconnect")
		}
		ack := packets.NewControlPacket(packets.Connack).(*packets.ConnackPacket)
		ack.ReturnCode = code
		if err := ack.Write(c); err != nil {
			t.Fatal(err)
		}
		return c
	}
	c := accept(packets.ErrRefusedServerUnavailable)
	_ = c.Close()
	wait(connection.Retrying)
	for range 2 {
		c := accept(0)
		for range 8 {
			packet, err := packets.ReadPacket(c)
			if err != nil {
				t.Fatal(err)
			}
			sub, ok := packet.(*packets.SubscribePacket)
			if !ok {
				t.Fatalf("expected subscription, got %T", packet)
			}
			ack := packets.NewControlPacket(packets.Suback).(*packets.SubackPacket)
			ack.MessageID = sub.MessageID
			ack.ReturnCodes = []byte{0}
			if err := ack.Write(c); err != nil {
				t.Fatal(err)
			}
		}
		wait(connection.WaitingBridge)
		state := packets.NewControlPacket(packets.Publish).(*packets.PublishPacket)
		state.TopicName = "zigbee2mqtt/bridge/state"
		state.Payload = []byte(`{"state":"online"}`)
		if err := state.Write(c); err != nil {
			t.Fatal(err)
		}
		wait(connection.Discovering)
		state.TopicName = "zigbee2mqtt/bridge/devices"
		state.Payload = []byte("[]")
		if err := state.Write(c); err != nil {
			t.Fatal(err)
		}
		wait(connection.Connected)
		_ = c.Close()
		wait(connection.Retrying)
	}
	c = accept(packets.ErrRefusedBadUsernameOrPassword)
	_ = c.Close()
	wait(connection.Attention)
	if s := m.ConnectionStatus("zigbee2mqtt"); s.Reason != connection.Authentication || !s.Next.IsZero() {
		t.Fatal(s)
	}
	cfg.Revision++
	cfg.Enabled = false
	if err := m.store.UpsertZigbee2MQTTConfig(t.Context(), cfg); err != nil {
		t.Fatal(err)
	}
	if err := m.ReconnectZigbee2MQTT(t.Context()); err != nil {
		t.Fatal(err)
	}
	wait(connection.Disabled)
	if m.RetryIntegration("zigbee2mqtt") || m.RetryIntegration("unknown") {
		t.Fatal("retried disabled integration")
	}
}
