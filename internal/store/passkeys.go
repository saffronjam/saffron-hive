package store

import (
	"context"
	"database/sql"
	"errors"
	"time"

	"github.com/google/uuid"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// Passkey holds the server-side credential and the user's label for it.
type Passkey struct {
	ID, UserID, RPID         string
	CredentialID, Credential []byte
	Name                     *string
	Revision                 int64
	CreatedAt                time.Time
	LastUsedAt               *time.Time
}

func passkey(row sqlite.Passkey) Passkey {
	return Passkey{
		ID: row.ID, UserID: row.UserID, RPID: row.RpID, CredentialID: row.CredentialID,
		Credential: row.Credential, Name: row.Name, Revision: row.Revision, CreatedAt: row.CreatedAt, LastUsedAt: row.LastUsedAt,
	}
}

func (s *DB) ListPasskeys(ctx context.Context, userID string) ([]Passkey, error) {
	rows, err := s.q.ListPasskeys(ctx, userID)
	if err != nil {
		return nil, err
	}
	keys := make([]Passkey, len(rows))
	for i, row := range rows {
		keys[i] = passkey(row)
	}
	return keys, nil
}

func (s *DB) CreatePasskey(ctx context.Context, key Passkey, tokenVersion int64) (Passkey, error) {
	return writeTx(s, ctx, func(s *DB) (Passkey, error) {
		row, err := s.q.CreatePasskey(ctx, sqlite.CreatePasskeyParams{
			ID:           uuid.NewString(),
			UserID:       key.UserID,
			RpID:         key.RPID,
			CredentialID: key.CredentialID,
			Credential:   key.Credential,
			Name:         key.Name,
			TokenVersion: tokenVersion,
		})
		return passkey(row), err
	})
}

// RecordPasskeyUse compares the verified credential before advancing its counter.
// A reset, deletion, or concurrent assertion invalidates the pending sign-in.
func (s *DB) RecordPasskeyUse(ctx context.Context, key Passkey, updated []byte, tokenVersion int64) error {
	return s.atomic(ctx, func(s *DB) error {
		n, err := s.q.RecordPasskeyUse(ctx, sqlite.RecordPasskeyUseParams{
			UserID:             key.UserID,
			CredentialID:       key.CredentialID,
			PreviousCredential: key.Credential,
			Credential:         updated,
			TokenVersion:       tokenVersion,
		})
		if err == nil && n == 0 {
			return sql.ErrNoRows
		}
		return err
	})
}

func (s *DB) RenamePasskey(ctx context.Context, userID, id string, revision int64, name *string) (Passkey, error) {
	return writeTx(s, ctx, func(s *DB) (Passkey, error) {
		row, err := s.q.RenamePasskey(ctx, sqlite.RenamePasskeyParams{
			ID:       id,
			UserID:   userID,
			Revision: revision,
			Name:     name,
		})
		if errors.Is(err, sql.ErrNoRows) {
			return Passkey{}, ErrRevisionConflict
		}
		return passkey(row), err
	})
}

func (s *DB) DeletePasskey(ctx context.Context, userID, id string, revision, tokenVersion int64) error {
	return s.atomic(ctx, func(s *DB) error {
		n, err := s.q.DeletePasskey(ctx, sqlite.DeletePasskeyParams{
			ID:           id,
			UserID:       userID,
			Revision:     revision,
			TokenVersion: tokenVersion,
		})
		if err == nil && n == 0 {
			return ErrRevisionConflict
		}
		return err
	})
}
