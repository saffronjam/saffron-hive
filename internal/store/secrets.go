package store

import (
	"context"
	"database/sql"
	"database/sql/driver"
	"errors"
	"fmt"

	"github.com/saffronjam/saffron-hive/internal/secrets"
	modernsqlite "modernc.org/sqlite"
)

func init() {
	modernsqlite.MustRegisterScalarFunction("hive_seal", 2, secretFunction(false))
	modernsqlite.MustRegisterScalarFunction("hive_check_secret", 2, secretFunction(true))
}

func secretFunction(check bool) func(*modernsqlite.FunctionContext, []driver.Value) (driver.Value, error) {
	return func(_ *modernsqlite.FunctionContext, args []driver.Value) (driver.Value, error) {
		field, ok := args[0].(string)
		value, valid := args[1].(string)
		if !ok || !valid {
			return nil, errors.New("invalid secret column")
		}
		key, err := secrets.Load()
		if err != nil {
			return nil, err
		}
		if check {
			_, err = key.Open(field, value)
			return nil, err
		}
		return key.Seal(field, value), nil
	}
}

// VerifySecrets checks the key and all recoverable fields before any startup writes.
func (s *DB) VerifySecrets(ctx context.Context) error {
	check, err := s.q.GetSecretKeyCheck(ctx)
	if err != nil {
		return fmt.Errorf("read secret key check, run migrate up: %w", err)
	}
	if v, err := s.key.Open("key-check", check); err != nil || v != "saffron-hive" {
		return errors.New("HIVE_SECRET_KEY does not match the database")
	}
	if jwt, err := s.GetSetting(ctx, secrets.JWT); err == nil && jwt.Value == "" {
		return errors.New("empty JWT signing secret")
	} else if err != nil && !errors.Is(err, sql.ErrNoRows) {
		return err
	}
	if _, err := s.GetZigbee2MQTTConfig(ctx); err != nil {
		return err
	}
	if _, err := s.GetTuyaConfig(ctx); err != nil {
		return err
	}
	if _, err := s.GetDreameConfig(ctx); err != nil {
		return err
	}
	if _, err := s.GetClaudeConfig(ctx); err != nil {
		return err
	}
	if _, err := s.ListTuyaDevices(ctx); err != nil {
		return err
	}
	return nil
}
