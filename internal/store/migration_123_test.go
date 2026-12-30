package store

import (
	"database/sql"
	"testing"
)

func TestMigration123ProviderSelection(t *testing.T) {
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = db.Close() }()
	m := newMigrate(t, db)
	if err := m.Migrate(122); err != nil {
		t.Fatal(err)
	}
	_, err = db.Exec(`
		INSERT INTO zigbee2mqtt_config (id,broker) VALUES (1,'mqtt.local');
		INSERT INTO tuya_config (id,access_id,region) VALUES (1,'cloud','eu');
		INSERT INTO devices (id,source,type,friendly_name,name,disabled,deleted) VALUES
		 ('a','zigbee2mqtt','light','Bulb','Kitchen',false,false),
		 ('b','tuya','light','Strip',NULL,true,true),
		 ('c','dreame','vacuum','Robot',NULL,false,false);
	`)
	if err != nil {
		t.Fatal(err)
	}
	if err := m.Migrate(123); err != nil {
		t.Fatal(err)
	}
	for _, test := range []struct {
		id, name           string
		disabled, detached bool
	}{
		{"a", "Kitchen", false, false},
		{"b", "Strip", true, false},
		{"c", "Robot", true, true},
	} {
		var name string
		var disabled, detached bool
		err := db.QueryRow(`SELECT COALESCE(d.name,i.friendly_name), d.disabled, d.detached
			FROM devices d JOIN provider_inventory i ON i.provider=d.source AND i.device_id=d.id
			WHERE i.external_id=?`, test.id).Scan(&name, &disabled, &detached)
		if err != nil || name != test.name || disabled != test.disabled || detached != test.detached {
			t.Errorf("selection %s: %q, disabled %v, detached %v, %v", test.id, name, disabled, detached, err)
		}
	}
	if err := m.Migrate(122); err != nil {
		t.Fatal(err)
	}
}
