package store

import (
	"database/sql"
	"strings"
	"testing"
)

func TestMigration121MQTTTransport(t *testing.T) {
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = db.Close() }()
	m := newMigrate(t, db)
	if err := m.Migrate(120); err != nil {
		t.Fatal(err)
	}
	for _, test := range []struct {
		transport, ip string
		wss, enabled  bool
	}{
		{"TCP", "", false, true},
		{"WSS", "", true, true},
		{"TLS", "", false, false},
		{"WS", "", false, false},
		{"TCP", "192.0.2.3", false, false},
	} {
		t.Run(test.transport+test.ip, func(t *testing.T) {
			_, err := db.Exec(`INSERT OR REPLACE INTO zigbee2mqtt_config
				(id,broker,username,password,use_wss,enabled,revision)
				VALUES (1,'host.local:2277','user','sensitive',?,1,4)`, test.wss)
			if err != nil {
				t.Fatal(err)
			}
			if err := m.Migrate(121); err != nil {
				t.Fatal(err)
			}
			var initial string
			err = db.QueryRow(`SELECT transport FROM zigbee2mqtt_config
				WHERE broker='host.local:2277' AND username='user' AND password='sensitive'
				AND broker_ip='' AND enabled AND revision=4`).Scan(&initial)
			if err != nil {
				t.Fatal(err)
			}
			if (test.wss && initial != "WSS") || (!test.wss && initial != "TCP") {
				t.Fatalf("transport %s", initial)
			}
			if _, err := db.Exec("UPDATE zigbee2mqtt_config SET transport=?, broker_ip=?", test.transport, test.ip); err != nil {
				t.Fatal(err)
			}
			var snapshot string
			err = db.QueryRow("SELECT snapshot FROM audit_snapshots WHERE entity_type='zigbee2mqtt_config'").Scan(&snapshot)
			if err != nil || strings.Contains(snapshot, "sensitive") || !strings.Contains(snapshot, `"transport":"`+test.transport+`"`) || !strings.Contains(snapshot, `"brokerIp":"`+test.ip+`"`) {
				t.Fatalf("audit snapshot incorrect: %v", err)
			}
			if err := m.Migrate(120); err != nil {
				t.Fatal(err)
			}
			var enabled, wss bool
			err = db.QueryRow("SELECT enabled,use_wss FROM zigbee2mqtt_config WHERE revision=4").Scan(&enabled, &wss)
			if err != nil || enabled != test.enabled || wss != test.wss {
				t.Fatalf("enabled=%v wss=%v err=%v", enabled, wss, err)
			}
		})
	}
}
