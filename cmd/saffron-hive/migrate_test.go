package main

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/base64"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/golang-migrate/migrate/v4"
	"github.com/golang-migrate/migrate/v4/database/sqlite"
	"github.com/golang-migrate/migrate/v4/source/iofs"
	"github.com/saffronjam/saffron-hive/internal/auth"
	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/testdb"
)

func TestUpgradeAppliedConfigurationRevisions(t *testing.T) {
	ctx := context.Background()
	path := filepath.Join(t.TempDir(), "hive.db")
	t.Setenv("HIVE_DB_PATH", path)
	entries, err := store.Migrations.ReadDir("migrations")
	if err != nil {
		t.Fatal(err)
	}
	steps := 0
	for _, entry := range entries {
		if !strings.HasSuffix(entry.Name(), ".up.sql") {
			continue
		}
		version, err := strconv.Atoi(strings.SplitN(entry.Name(), "_", 2)[0])
		if err != nil {
			t.Fatal(err)
		}
		if version <= 102 {
			steps++
		}
	}
	if err := runMigration("up", steps); err != nil {
		t.Fatal(err)
	}
	db, err := sql.Open("sqlite", path)
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = db.Close() }()
	if _, err := db.Exec(`
		ALTER TABLE automations ADD COLUMN revision INTEGER NOT NULL DEFAULT 1;
		ALTER TABLE effects ADD COLUMN revision INTEGER NOT NULL DEFAULT 1;
		ALTER TABLE scenes ADD COLUMN revision INTEGER NOT NULL DEFAULT 1;
		UPDATE schema_migrations SET version=103, dirty=0;
		INSERT INTO automations(id,name,revision) VALUES ('automation','Automation',7);
		INSERT INTO rooms(id,name) VALUES ('room','Room');
	`); err != nil {
		t.Fatal(err)
	}
	secret := bytes.Repeat([]byte{42}, 32)
	if _, err := db.Exec("INSERT INTO settings(key,value) VALUES (?,?)", secrets.JWT, base64.StdEncoding.EncodeToString(secret)); err != nil {
		t.Fatal(err)
	}
	for range 2 {
		if err := runMigration("up", 0); err != nil {
			t.Fatal(err)
		}
		loaded, err := auth.LoadOrInitSecret(ctx, store.New(db, testdb.Key))
		if err != nil {
			t.Fatal(err)
		}
		if !bytes.Equal(loaded, secret) {
			t.Fatal("JWT secret changed during migration")
		}
	}
	for _, tc := range []struct {
		query string
		want  int
	}{
		{"SELECT revision FROM automations WHERE id='automation'", 7},
		{"SELECT revision FROM rooms WHERE id='room'", 1},
		{"SELECT count(*) FROM pragma_foreign_key_check", 0},
	} {
		var got int
		if err := db.QueryRow(tc.query).Scan(&got); err != nil || got != tc.want {
			t.Fatalf("%s: got %d, want %d, error %v", tc.query, got, tc.want, err)
		}
	}
}

func TestUpgradeSecrets(t *testing.T) {
	path := filepath.Join(t.TempDir(), "upgrade.db")
	t.Setenv("HIVE_DB_PATH", path)
	db, err := sql.Open("sqlite", path+"?_pragma=journal_mode(WAL)")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = db.Close() }()
	source, err := iofs.New(store.Migrations, "migrations")
	if err != nil {
		t.Fatal(err)
	}
	driver, err := sqlite.WithInstance(db, &sqlite.Config{})
	if err != nil {
		t.Fatal(err)
	}
	m, err := migrate.NewWithInstance("iofs", source, "sqlite", driver)
	if err != nil {
		t.Fatal(err)
	}
	if err := m.Migrate(124); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(`
 INSERT INTO zigbee2mqtt_config(id,broker,password,revision) VALUES(1,'lab:1883','fixture-mqtt-private',9);
 INSERT INTO tuya_config(id,access_id,access_secret,region) VALUES(1,'id','fixture-tuya-private','eu');
 INSERT INTO dreame_config(id,email,password,region) VALUES(1,'a@example.com','fixture-dreame-private','eu');
 INSERT INTO claude_config(id,token) VALUES(1,'fixture-claude-private');
 INSERT INTO tuya_devices(device_id,local_key) VALUES('device','fixture-local-private');`); err != nil {
		t.Fatal(err)
	}
	signingKey := bytes.Repeat([]byte{49}, 32)
	if _, err := db.Exec("INSERT INTO settings(key,value) VALUES(?,?)", secrets.JWT, base64.StdEncoding.EncodeToString(signingKey)); err != nil {
		t.Fatal(err)
	}
	token, err := auth.NewService(signingKey, time.Hour).SignUser("id", "owner", "Owner", 1)
	if err != nil {
		t.Fatal(err)
	}
	if err := runMigration("up", 1); err != nil {
		t.Fatal(err)
	}
	st := store.New(db, testdb.Key)
	key, err := auth.LoadOrInitSecret(t.Context(), st)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := auth.NewService(key, time.Hour).Parse(token); err != nil {
		t.Fatal("existing JWT invalidated")
	}
	mqtt, err := st.GetZigbee2MQTTConfig(t.Context())
	if err != nil || mqtt.Password != "fixture-mqtt-private" || mqtt.Revision != 9 {
		t.Fatal("lost MQTT credential or revision")
	}
	tuya, err := st.GetTuyaConfig(t.Context())
	if err != nil || tuya.AccessSecret != "fixture-tuya-private" {
		t.Fatal("lost Tuya credential")
	}
	devices, err := st.ListTuyaDevices(t.Context())
	if err != nil || len(devices) != 1 || devices[0].LocalKey != "fixture-local-private" {
		t.Fatal("lost device key")
	}
	dreame, err := st.GetDreameConfig(t.Context())
	if err != nil || dreame.Password != "fixture-dreame-private" {
		t.Fatal("lost Dreame credential")
	}
	claude, err := st.GetClaudeConfig(t.Context())
	if err != nil || claude.Token != "fixture-claude-private" {
		t.Fatal("lost Claude credential")
	}
	for _, file := range []string{path, path + "-wal"} {
		data, err := os.ReadFile(file)
		if err != nil && !os.IsNotExist(err) {
			t.Fatal(err)
		}
		if bytes.Contains(data, []byte("fixture-")) || bytes.Contains(data, []byte(base64.StdEncoding.EncodeToString(signingKey))) {
			t.Fatal("unencrypted credential found on disk")
		}
	}
	if err := runMigration("down", 1); err == nil {
		t.Fatal("rolled back encrypted schema")
	}
	for _, input := range []string{"", "invalid", strings.Repeat("ab", 32)} {
		t.Run("reject key", func(t *testing.T) {
			t.Setenv("HIVE_SECRET_KEY", input)
			if err := runMigration("up", 0); err == nil {
				t.Fatal("migration accepted wrong key")
			}
			if err := printMQTT(t.Context(), ""); err == nil || !strings.Contains(err.Error(), "HIVE_SECRET_KEY") {
				t.Fatal("mqttprint did not reject key")
			}
		})
	}
	if err := runMigration("up", 0); err != nil {
		t.Fatal(err)
	}
}
