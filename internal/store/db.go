package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	"github.com/saffronjam/saffron-hive/internal/audit"
	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// DB binds sqlc queries to the shared pool or to an active transaction.
type DB struct {
	key *secrets.Cipher
	q   *sqlite.Queries
	db  *writePool
}

// SQLite permits one writer. Queue writes before they occupy connections so
// WAL readers can continue during bursts of device reports.
type writePool struct {
	*sql.DB
	writing chan struct{}
}

// New creates the shared store for a database.
func New(db *sql.DB, key *secrets.Cipher) *DB {
	pool := &writePool{DB: db, writing: make(chan struct{}, 1)}
	return &DB{q: sqlite.New(pool), db: pool, key: key}
}

func (p *writePool) acquire(ctx context.Context) error {
	select {
	case p.writing <- struct{}{}:
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

func (p *writePool) release() { <-p.writing }

// ExecContext covers standalone sqlc writes. Statements with RETURNING
// use QueryContext or QueryRowContext and must run inside execTx.
func (p *writePool) ExecContext(ctx context.Context, query string, args ...any) (sql.Result, error) {
	if err := p.acquire(ctx); err != nil {
		return nil, err
	}
	defer p.release()
	return p.DB.ExecContext(ctx, query, args...)
}

// execTx runs fn inside a BEGIN IMMEDIATE transaction, committing on success
// and rolling back on error. The fn receives a *sqlite.Queries bound to the
// tx so follow-up statements stay inside the same transaction.
func (s *DB) execTx(ctx context.Context, fn func(*sqlite.Queries) error) error {
	if s.db == nil {
		return fn(s.q)
	}
	if err := s.db.acquire(ctx); err != nil {
		return err
	}
	defer s.db.release()
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return fmt.Errorf("begin tx: %w", err)
	}
	defer func() { _ = tx.Rollback() }()
	q := s.q.WithTx(tx)
	origin := audit.FromContext(ctx)
	var operationID *string
	if origin.OperationID != "" {
		operationID = &origin.OperationID
	}
	if err := q.SetAuditWriteContext(ctx, operationID); err != nil {
		return fmt.Errorf("audit context: %w", err)
	}
	if err := fn(q); err != nil {
		return err
	}
	if err := q.SetAuditWriteContext(ctx, nil); err != nil {
		return err
	}
	return tx.Commit()
}

func (s *DB) atomic(ctx context.Context, fn func(*DB) error) error {
	return s.execTx(ctx, func(q *sqlite.Queries) error { return fn(&DB{q: q, key: s.key}) })
}

// ErrRevisionConflict prevents a stale snapshot from overwriting a configuration.
var ErrRevisionConflict = errors.New("configuration changed; reload before saving")

func writeTx[T any](s *DB, ctx context.Context, fn func(*DB) (T, error)) (result T, err error) {
	err = s.atomic(ctx, func(tx *DB) error { result, err = fn(tx); return err })
	return result, err
}
