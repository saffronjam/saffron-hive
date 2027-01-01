package main

import (
	"context"
	"database/sql"
	"encoding/json"
	"fmt"

	"github.com/saffronjam/saffron-hive/internal/adapter/zigbee"
	"github.com/saffronjam/saffron-hive/internal/config"
	"github.com/saffronjam/saffron-hive/internal/logging"
	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/store"
	_ "modernc.org/sqlite"
)

// printMQTT subscribes to topic using the broker credentials stored by the
// Zigbee2MQTT integration and prints each message until ctx is cancelled.
func printMQTT(ctx context.Context, topic string) error {
	key, err := secrets.Load()
	if err != nil {
		return err
	}
	if topic == "" {
		topic = "zigbee2mqtt/#"
	}

	appCfg := config.Parse()

	db, err := sql.Open("sqlite", appCfg.DBPath+"?_pragma=journal_mode(WAL)&_pragma=busy_timeout(5000)")
	if err != nil {
		return fmt.Errorf("open database: %w", err)
	}
	defer func() { _ = db.Close() }()

	st := store.New(db, key)
	if err := st.VerifySecrets(ctx); err != nil {
		return err
	}
	cfg, err := st.GetZigbee2MQTTConfig(ctx)
	if err != nil {
		return fmt.Errorf("read zigbee2mqtt config: %w", err)
	}
	if cfg == nil || cfg.Broker == "" {
		return fmt.Errorf("the Zigbee2MQTT integration is not configured; add it from the Integrations page first")
	}

	client, err := zigbee.NewPahoClient(zigbee.PahoConfig{
		AutoReconnect: true,
		Broker:        cfg.Broker,
		BrokerIP:      cfg.BrokerIP,
		Username:      cfg.Username,
		Password:      cfg.Password,
		Transport:     cfg.Transport,
		ClientID:      config.SubClientID(appCfg.MQTTClientID, "mqttprint"),
	})
	if err != nil {
		return err
	}

	// Subscriptions must be registered before Connect so they are issued from
	// inside paho's post-CONNACK callback.
	if err := client.Subscribe(topic, 0, func(msg zigbee.Message) {
		fmt.Printf("%s\n  %s\n\n", msg.Topic(), prettyJSON(msg.Payload()))
	}); err != nil {
		return fmt.Errorf("subscribe to %s: %w", topic, err)
	}

	if err := client.Connect(); err != nil {
		return fmt.Errorf("connect to %s: %w", cfg.Broker, err)
	}
	defer client.Disconnect(250)

	logging.Named("mqttprint").Info("subscribed", "broker", cfg.Broker, "topic", topic)
	<-ctx.Done()
	return nil
}

// prettyJSON indents payloads that parse as JSON and passes anything else
// through unchanged.
func prettyJSON(payload []byte) string {
	var raw json.RawMessage
	if json.Unmarshal(payload, &raw) != nil {
		return string(payload)
	}
	indented, err := json.MarshalIndent(raw, "  ", "  ")
	if err != nil {
		return string(payload)
	}
	return string(indented)
}
