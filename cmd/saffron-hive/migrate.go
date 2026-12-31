package main

import (
	"context"
	"database/sql"
	"fmt"
	"os"

	"github.com/golang-migrate/migrate/v4"
	"github.com/golang-migrate/migrate/v4/database/sqlite"
	"github.com/golang-migrate/migrate/v4/source/iofs"
	"github.com/saffronjam/saffron-hive/internal/logging"
	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/store"
	_ "modernc.org/sqlite"
)

// runMigration executes a database migration in the given direction.
// Valid directions are "up", "down", and "version".
// If steps > 0, only that many migrations are applied (up) or rolled back (down).
// If steps is 0, "up" applies all and "down" rolls back one.
func runMigration(direction string, steps int) error {
	key, err := secrets.Load()
	if err != nil {
		return err
	}
	logger := logging.Named("migrate")
	dbPath := os.Getenv("HIVE_DB_PATH")
	if dbPath == "" {
		dbPath = "saffron-hive.db"
	}

	db, err := sql.Open("sqlite", dbPath+"?_pragma=journal_mode(WAL)&_pragma=busy_timeout(5000)&_pragma=secure_delete(ON)")
	if err != nil {
		return fmt.Errorf("open database: %w", err)
	}
	defer func() { _ = db.Close() }()

	sourceDriver, err := iofs.New(store.Migrations, "migrations")
	if err != nil {
		return fmt.Errorf("create migration source: %w", err)
	}

	dbDriver, err := sqlite.WithInstance(db, &sqlite.Config{})
	if err != nil {
		return fmt.Errorf("create migration db driver: %w", err)
	}

	m, err := migrate.NewWithInstance("iofs", sourceDriver, "sqlite", dbDriver)
	if err != nil {
		return fmt.Errorf("create migrator: %w", err)
	}

	const secretsVersion = 125
	version, dirty, err := m.Version()
	if err != nil && err != migrate.ErrNilVersion {
		return fmt.Errorf("read schema version: %w", err)
	}
	verify := func() error { return store.New(db, key).VerifySecrets(context.Background()) }
	if version >= secretsVersion && !dirty {
		if err := verify(); err != nil {
			return err
		}
		if direction == "down" && (version == secretsVersion || steps > int(version-secretsVersion)) {
			return fmt.Errorf("encrypted credentials require schema %d or higher, restore a backup for an earlier schema", secretsVersion)
		}
	}
	switch direction {
	case "up":
		if steps > 0 {
			if err := m.Steps(steps); err != nil && err != migrate.ErrNoChange {
				return fmt.Errorf("migrate up %d: %w", steps, err)
			}
			logger.Info("applied migrations", "count", steps)
		} else {
			if err := m.Up(); err != nil && err != migrate.ErrNoChange {
				return fmt.Errorf("migrate up: %w", err)
			}
			logger.Info("all migrations applied")
		}
		target, _, err := m.Version()
		if err != nil {
			return err
		}
		if target >= secretsVersion {
			if version > 0 && version < secretsVersion {
				if _, err := db.Exec("VACUUM"); err != nil {
					return fmt.Errorf("compact database after encrypting credentials: %w", err)
				}
			}
			var busy, log, checkpointed int
			if err := db.QueryRow("PRAGMA wal_checkpoint(TRUNCATE)").Scan(&busy, &log, &checkpointed); err != nil {
				return fmt.Errorf("checkpoint database: %w", err)
			}
			if busy != 0 {
				return fmt.Errorf("database busy, stop Hive and retry migration")
			}
			return verify()
		}
	case "down":
		n := 1
		if steps > 0 {
			n = steps
		}
		if err := m.Steps(-n); err != nil && err != migrate.ErrNoChange {
			return fmt.Errorf("migrate down %d: %w", n, err)
		}
		logger.Info("rolled back migrations", "count", n)
	case "version":
		version, dirty, err := m.Version()
		if err != nil {
			return fmt.Errorf("get version: %w", err)
		}
		logger.Info("migration version", "version", version, "dirty", dirty)
	default:
		return fmt.Errorf("unknown migration direction: %q (expected up, down, or version)", direction)
	}

	return nil
}
