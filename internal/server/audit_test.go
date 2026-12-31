package server

import (
	"path/filepath"
	"strings"
	"testing"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/testdb"
)

var registryAuditTemplate = testdb.NewTemplate(store.Migrations, "migrations")

func TestRegistryChangesRetainIntegrationAttribution(t *testing.T) {
	db, err := registryAuditTemplate.Open(filepath.Join(t.TempDir(), "registry.db"), "_pragma=foreign_keys(1)")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = db.Close() })
	s := store.New(db, testdb.Key)
	dev := device.Device{ID: "lamp", FriendlyName: "Lamp", Source: device.SourceZigbee2MQTT, Type: device.Light}
	for _, kind := range []eventbus.EventType{eventbus.EventDeviceAdded, eventbus.EventDeviceSynced, eventbus.EventDeviceRemoved} {
		if kind == eventbus.EventDeviceSynced {
			dev.FriendlyName = "Renamed lamp"
		}
		if err := persistDeviceRegistryEvent(t.Context(), eventbus.Event{Type: kind, DeviceID: string(dev.ID), Payload: dev}, s); err != nil {
			t.Fatal(err)
		}
	}
	rows, err := s.AuditEvents(t.Context(), store.AuditFilter{ReaderID: "viewer", Source: "integration", EntityType: "devices", EntityID: "lamp"})
	if err != nil || len(rows) != 3 {
		t.Fatalf("registry changes=%+v %v", rows, err)
	}
	for _, row := range rows {
		if row.ActorID != string(device.SourceZigbee2MQTT) {
			t.Fatalf("integration attribution missing: %+v", row)
		}
	}
	if !strings.Contains(rows[0].After, `"removed":1`) || !strings.Contains(rows[1].After, "Renamed lamp") {
		t.Fatalf("registry snapshots are incomplete: %+v", rows)
	}
}

func TestRegistrySyncReportsCommittedDeviceOnAuditFinishError(t *testing.T) {
	db, err := registryAuditTemplate.Open(filepath.Join(t.TempDir(), "registry.db"), "_pragma=foreign_keys(1)")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = db.Close() })
	if _, err := db.Exec(`CREATE TRIGGER reject_finish BEFORE UPDATE OF status ON audit_operations
		BEGIN SELECT RAISE(ABORT, 'cannot finish audit'); END`); err != nil {
		t.Fatal(err)
	}
	s := store.New(db, testdb.Key)
	dev := device.Device{ID: "lamp", FriendlyName: "Lamp", Source: device.SourceZigbee2MQTT, Type: device.Light}
	if err := persistDeviceRegistryEvent(t.Context(), eventbus.Event{Type: eventbus.EventDeviceSynced, Payload: dev}, s); err != nil {
		t.Errorf("device sync: %v", err)
	}
	if saved, err := s.GetDevice(t.Context(), dev.ID); err != nil || saved.FriendlyName != dev.FriendlyName {
		t.Fatalf("saved device = %+v, %v", saved, err)
	}
	if err := s.RecoverAudit(t.Context()); err != nil {
		t.Fatal(err)
	}
	var pending int
	if err := db.QueryRow("SELECT count(*) FROM audit_pending_outcomes WHERE status='succeeded'").Scan(&pending); err != nil || pending != 1 {
		t.Fatalf("pending outcomes %d, %v", pending, err)
	}
}
