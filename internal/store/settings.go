package store

import (
	"context"
	"fmt"

	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// GetSetting retrieves a single setting by key.
func (s *DB) GetSetting(ctx context.Context, key string) (Setting, error) {
	row, err := s.q.GetSetting(ctx, key)
	if err != nil {
		return Setting{}, fmt.Errorf("get setting %q: %w", key, err)
	}
	if key == secrets.JWT {
		row.Value, err = s.key.Open(key, row.Value)
		if err != nil {
			return Setting{}, err
		}
	}
	return Setting{Revision: row.Revision, Key: row.Key, Value: row.Value}, nil
}

// ListSettings returns all settings.
func (s *DB) ListSettings(ctx context.Context) ([]Setting, error) {
	rows, err := s.q.ListSettings(ctx)
	if err != nil {
		return nil, fmt.Errorf("list settings: %w", err)
	}
	var settings []Setting
	for _, r := range rows {
		if r.Key == secrets.JWT {
			continue
		}
		settings = append(settings, Setting{Revision: r.Revision, Key: r.Key, Value: r.Value})
	}
	return settings, nil
}

// UpsertSetting inserts or updates a setting.
func (s *DB) UpsertSetting(ctx context.Context, key, value string) error {
	return s.atomic(ctx, func(s *DB) error {
		if key == secrets.JWT {
			value = s.key.Seal(key, value)
		}
		if err := s.q.UpsertSetting(ctx, sqlite.UpsertSettingParams{Key: key, Value: value}); err != nil {
			return fmt.Errorf("upsert setting %q: %w", key, err)
		}
		return nil
	})
}

// UpdateSetting saves a user preference only when its loaded revision is current.
func (s *DB) UpdateSetting(ctx context.Context, key, value string, expectedRevision int64) (Setting, error) {
	if key == secrets.JWT {
		return Setting{}, fmt.Errorf("private setting")
	}
	return writeTx(s, ctx, func(s *DB) (Setting, error) {
		n, err := s.q.UpdateSetting(ctx, sqlite.UpdateSettingParams{Key: key, Value: value, ExpectedRevision: expectedRevision})
		if err != nil {
			return Setting{}, err
		}
		if n != 1 {
			return Setting{}, ErrRevisionConflict
		}
		return Setting{Key: key, Value: value, Revision: expectedRevision + 1}, nil
	})
}
