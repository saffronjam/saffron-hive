package store

import (
	"strings"
	"testing"

	"github.com/saffronjam/saffron-hive/internal/mqtt"
	"github.com/saffronjam/saffron-hive/internal/secrets"
)

func TestManagedCredentialsPreserveFallback(t *testing.T) {
	ctx := t.Context()
	s := newTestStore(t)
	save := func(revision int64, source string) {
		t.Helper()
		for _, err := range []error{
			s.UpsertZigbee2MQTTConfig(ctx, Zigbee2MQTTConfig{Revision: revision, Broker: "local:1883", Transport: mqtt.TCP, Password: source + "-mqtt"}),
			s.UpsertTuyaConfig(ctx, TuyaConfig{Revision: revision, AccessID: "id", Region: "eu", AccessSecret: source + "-tuya"}),
			s.UpsertDreameConfig(ctx, DreameConfig{Revision: revision, Email: "owner@example.com", Region: "eu", Password: source + "-dreame"}),
			s.SaveClaudeConfig(ctx, ClaudeConfig{Revision: revision, Model: "opus", Token: source + "-claude"}),
		} {
			if err != nil {
				t.Fatal(err)
			}
		}
	}
	check := func(source string, revision int64) {
		t.Helper()
		a, err := s.GetZigbee2MQTTConfig(ctx)
		if err != nil || a.Password != source+"-mqtt" || a.Revision != revision {
			t.Fatal("unexpected MQTT credential or revision")
		}
		b, err := s.GetTuyaConfig(ctx)
		if err != nil || b.AccessSecret != source+"-tuya" || b.Revision != revision {
			t.Fatal("unexpected Tuya credential or revision")
		}
		c, err := s.GetDreameConfig(ctx)
		if err != nil || c.Password != source+"-dreame" || c.Revision != revision {
			t.Fatal("unexpected Dreame credential or revision")
		}
		d, err := s.GetClaudeConfig(ctx)
		if err != nil || d.Token != source+"-claude" || d.Revision != revision {
			t.Fatal("unexpected Claude credential or revision")
		}
	}
	snapshot := func() string {
		t.Helper()
		var fields string
		err := s.db.QueryRow(`SELECT password || ',' || access_secret || ',' || (SELECT password FROM dreame_config) || ',' || token FROM zigbee2mqtt_config,tuya_config,claude_config`).Scan(&fields)
		if err != nil {
			t.Fatal(err)
		}
		return fields
	}
	save(0, "saved")
	check("saved", 1)
	stored := snapshot()
	if strings.Contains(stored, "saved") || strings.Count(stored, "hive:v1:") != 4 {
		t.Fatal("expected encrypted credentials")
	}
	override := func(t *testing.T) {
		for f, provider := range map[secrets.Field]string{secrets.MQTT: "mqtt", secrets.Tuya: "tuya", secrets.Dreame: "dreame", secrets.Claude: "claude"} {
			t.Setenv(string(f), "managed-"+provider)
		}
	}
	t.Run("edit", func(t *testing.T) {
		override(t)
		check("managed", 1)
		save(1, "managed")
		check("managed", 2)
		if snapshot() != stored {
			t.Fatal("environment overwrote encrypted fallback")
		}
	})
	check("saved", 2)
	for _, del := range []error{s.DeleteZigbee2MQTTConfig(ctx), s.DeleteTuyaConfig(ctx), s.DeleteDreameConfig(ctx), s.DeleteClaudeConfig(ctx)} {
		if del != nil {
			t.Fatal(del)
		}
	}
	t.Run("recreate", func(t *testing.T) {
		override(t)
		save(0, "managed")
		check("managed", 1)
		if snapshot() != ",,," {
			t.Fatal("environment credential persisted")
		}
	})
	if cfg, err := s.GetClaudeConfig(ctx); err != nil || cfg.Token != "" {
		t.Fatal("deleted credential reappeared")
	}
}

func TestRejectUnencryptedAndSwappedSecrets(t *testing.T) {
	s := newTestStore(t)
	ctx := t.Context()
	if err := s.UpsertTuyaDevice(ctx, TuyaDevice{DeviceID: "one", LocalKey: "local-private"}); err != nil {
		t.Fatal(err)
	}
	for _, query := range []string{
		"INSERT INTO settings (key,value) VALUES ('jwt.secret','not-sealed')",
		"INSERT INTO claude_config (id,token) VALUES (1,'not-sealed')",
		"UPDATE tuya_devices SET local_key='not-sealed'",
		"UPDATE tuya_devices SET device_id='two'",
		"INSERT INTO claude_config (id,token) SELECT 1,local_key FROM tuya_devices",
	} {
		if _, err := s.db.Exec(query); err == nil {
			t.Errorf("accepted invalid write %s", query)
		}
	}
	if err := s.VerifySecrets(ctx); err != nil {
		t.Fatal(err)
	}
	if _, err := s.db.Exec("UPDATE secret_key_check SET value='corrupt'"); err != nil {
		t.Fatal(err)
	}
	if err := s.VerifySecrets(ctx); err == nil {
		t.Fatal("accepted corrupt check value")
	}
}

func TestTuyaAddressUpdatesPreserveEnrollment(t *testing.T) {
	s := newTestStore(t)
	ctx := t.Context()
	cfg := TuyaDevice{DeviceID: "ac", LocalKey: "test-key", ProductID: "test"}
	if err := s.UpsertTuyaDevice(ctx, cfg); err != nil {
		t.Fatal(err)
	}
	read := func() string {
		t.Helper()
		var encrypted string
		if err := s.db.QueryRow("SELECT local_key FROM tuya_devices WHERE device_id='ac'").Scan(&encrypted); err != nil {
			t.Fatal(err)
		}
		return encrypted
	}
	encrypted := read()
	cfg.LANIP = "192.0.2.1"
	cfg.ProtocolVersion = "3.3"
	for _, id := range []string{"ac", "forgotten"} {
		if err := s.UpdateTuyaAddress(ctx, id, cfg.LANIP, cfg.ProtocolVersion); err != nil {
			t.Fatal(err)
		}
	}
	if encrypted == cfg.LocalKey || read() != encrypted {
		t.Fatal("updating the address changed the stored key")
	}
	devices, err := s.ListTuyaDevices(ctx)
	if err != nil || len(devices) != 1 || devices[0] != cfg {
		t.Fatalf("expected only the enrolled device with its saved key and updated address: %v", err)
	}
	cfg.LocalKey = "rotated-key"
	refresh := cfg
	refresh.LANIP, refresh.ProtocolVersion = "192.0.2.9", "3.4"
	if err := s.UpsertTuyaDevice(ctx, refresh); err != nil {
		t.Fatal(err)
	}
	devices, err = s.ListTuyaDevices(ctx)
	if err != nil || len(devices) != 1 || devices[0] != cfg {
		t.Fatalf("key rotation must preserve the last confirmed address: %v", err)
	}
}
