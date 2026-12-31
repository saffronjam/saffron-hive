package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	"github.com/saffronjam/saffron-hive/internal/mqtt"
	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// GetZigbee2MQTTConfig returns the Zigbee2MQTT integration configuration.
// Returns nil when the integration has not been configured.
func (s *DB) GetZigbee2MQTTConfig(ctx context.Context) (*Zigbee2MQTTConfig, error) {
	row, err := s.q.GetZigbee2MQTTConfig(ctx)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("get zigbee2mqtt config: %w", err)
	}
	secret, err := s.key.Read(secrets.MQTT, row.Password)
	if err != nil {
		return nil, err
	}
	return &Zigbee2MQTTConfig{
		Revision:                     row.Revision,
		Broker:                       row.Broker,
		BrokerIP:                     row.BrokerIp,
		FrontendURL:                  row.FrontendUrl,
		Username:                     row.Username,
		Password:                     secret,
		Transport:                    mqtt.Transport(row.Transport),
		Enabled:                      row.Enabled,
		ScanScheduleEnabled:          row.ScanScheduleEnabled,
		ScanHour:                     row.ScanHour,
		ScanMinute:                   row.ScanMinute,
		InteractiveCommandsPerSecond: row.InteractiveCommandsPerSecond,
		ContinuousCommandsPerSecond:  row.ContinuousCommandsPerSecond,
	}, nil
}

// UpsertZigbee2MQTTConfig inserts or replaces the singleton Zigbee2MQTT
// configuration row.
func (s *DB) UpsertZigbee2MQTTConfig(ctx context.Context, cfg Zigbee2MQTTConfig) error {
	return s.atomic(ctx, func(s *DB) error {
		sealed := s.key.Write(secrets.MQTT, cfg.Password)
		n, err := s.q.UpsertZigbee2MQTTConfig(ctx, sqlite.UpsertZigbee2MQTTConfigParams{
			ExpectedRevision:             cfg.Revision,
			Broker:                       cfg.Broker,
			BrokerIp:                     cfg.BrokerIP,
			FrontendUrl:                  cfg.FrontendURL,
			Username:                     cfg.Username,
			Password:                     sealed,
			Transport:                    string(cfg.Transport),
			Enabled:                      cfg.Enabled,
			ScanScheduleEnabled:          cfg.ScanScheduleEnabled,
			ScanHour:                     cfg.ScanHour,
			ScanMinute:                   cfg.ScanMinute,
			InteractiveCommandsPerSecond: cfg.InteractiveCommandsPerSecond,
			ContinuousCommandsPerSecond:  cfg.ContinuousCommandsPerSecond,
		})
		if err != nil {
			return fmt.Errorf("upsert zigbee2mqtt config: %w", err)
		}
		if n != 1 {
			return ErrRevisionConflict
		}
		return nil
	})
}

// DeleteZigbee2MQTTConfig removes the Zigbee2MQTT integration configuration.
func (s *DB) DeleteZigbee2MQTTConfig(ctx context.Context) error {
	return s.atomic(ctx, func(s *DB) error {
		if err := s.q.DeleteZigbee2MQTTConfig(ctx); err != nil {
			return fmt.Errorf("delete zigbee2mqtt config: %w", err)
		}
		return nil
	})
}
