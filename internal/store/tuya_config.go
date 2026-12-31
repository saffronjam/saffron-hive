package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// GetTuyaConfig returns the Tuya integration configuration from the database.
func (s *DB) GetTuyaConfig(ctx context.Context) (*TuyaConfig, error) {
	row, err := s.q.GetTuyaConfig(ctx)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("get tuya config: %w", err)
	}
	secret, err := s.key.Read(secrets.Tuya, row.AccessSecret)
	if err != nil {
		return nil, err
	}
	return &TuyaConfig{
		Revision:     row.Revision,
		AccessID:     row.AccessID,
		AccessSecret: secret,
		Region:       row.Region,
		Enabled:      row.Enabled,
	}, nil
}

// UpsertTuyaConfig inserts or replaces the singleton Tuya configuration row.
func (s *DB) UpsertTuyaConfig(ctx context.Context, cfg TuyaConfig) error {
	return s.atomic(ctx, func(s *DB) error {
		sealed := s.key.Write(secrets.Tuya, cfg.AccessSecret)
		n, err := s.q.UpsertTuyaConfig(ctx, sqlite.UpsertTuyaConfigParams{
			ExpectedRevision: cfg.Revision,
			AccessID:         cfg.AccessID,
			AccessSecret:     sealed,
			Region:           cfg.Region,
			Enabled:          cfg.Enabled,
		})
		if err != nil {
			return fmt.Errorf("upsert tuya config: %w", err)
		}
		if n != 1 {
			return ErrRevisionConflict
		}
		return nil
	})
}

// DeleteTuyaConfig removes the Tuya integration configuration.
func (s *DB) DeleteTuyaConfig(ctx context.Context) error {
	return s.atomic(ctx, func(s *DB) error {
		if err := s.q.DeleteTuyaConfig(ctx); err != nil {
			return fmt.Errorf("delete tuya config: %w", err)
		}
		return nil
	})
}
