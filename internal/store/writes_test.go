package store

import (
	"context"
	"errors"
	"path/filepath"
	"testing"
	"time"

	"github.com/saffronjam/saffron-hive/internal/audit"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/testdb"
)

func TestConcurrentWritesDuringAudit(t *testing.T) {
	db, err := storeTestTemplate.Open(filepath.Join(t.TempDir(), "writer.db"),
		"_pragma=journal_mode(WAL)", "_pragma=foreign_keys(1)", "_pragma=busy_timeout(5)", "_txlock=immediate")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = db.Close() })
	s := New(db, testdb.Key)
	seedHistoryDevice(t, s, "sensor")
	ctx, cancel := context.WithTimeout(t.Context(), 5*time.Second)
	defer cancel()
	op, err := s.BeginAudit(ctx, "updateSetting", "{}")
	if err != nil {
		t.Fatal(err)
	}
	if err := s.UpsertSetting(op, "theme", "dark"); err != nil {
		t.Fatal(err)
	}

	finished := make(chan error, 2)
	err = s.atomic(ctx, func(tx *DB) error {
		if err := tx.UpsertSetting(ctx, "theme", "light"); err != nil {
			return err
		}
		go func() { finished <- s.FinishAudit(op, "succeeded") }()
		go func() {
			_, err := s.InsertStateSample(ctx, InsertStateSampleParams{
				DeviceID: "sensor", Field: "temperature", NumericValue: device.Ptr(21.5), RecordedAt: time.Now(),
			})
			finished <- err
		}()

		readCtx, stop := context.WithTimeout(ctx, time.Second)
		defer stop()
		if v, err := s.GetSetting(readCtx, "theme"); err != nil || v.Value != "dark" {
			t.Errorf("concurrent read = %+v, %v", v, err)
		}
		short, stop := context.WithTimeout(ctx, 50*time.Millisecond)
		defer stop()
		if err := s.UpsertSetting(short, "theme", "cancelled"); !errors.Is(err, context.DeadlineExceeded) {
			t.Errorf("queued write = %v, want deadline exceeded", err)
		}
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
	for range 2 {
		if err := <-finished; err != nil {
			t.Errorf("concurrent write: %v", err)
		}
	}
	if v, err := s.GetSetting(ctx, "theme"); err != nil || v.Value != "light" {
		t.Fatalf("committed value = %+v, %v", v, err)
	}
	events, err := s.AuditEvents(ctx, AuditFilter{OperationID: audit.FromContext(op).OperationID})
	if err != nil || len(events) != 3 || events[0].Action != "succeeded" {
		t.Fatalf("operation events = %+v, %v", events, err)
	}
}

func TestCredentialWritesRollBackWithDependentSteps(t *testing.T) {
	s := newTestStore(t)
	ctx := t.Context()
	u, err := s.CreateUser(ctx, CreateUserParams{ID: "owner", Username: "owner", Name: "Owner", PasswordHash: "kept"})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.db.Exec("CREATE TRIGGER block_revoke BEFORE UPDATE OF token_version ON users BEGIN SELECT RAISE(ABORT,'unavailable'); END"); err != nil {
		t.Fatal(err)
	}
	if err := s.ChangeUserPassword(ctx, u.ID, "new"); err == nil {
		t.Fatal("missing session invalidation failure")
	}
	got, err := s.GetUserByID(ctx, u.ID)
	if err != nil || got.PasswordHash != u.PasswordHash || got.TokenVersion != u.TokenVersion {
		t.Fatalf("password changed despite rollback: %v", err)
	}
	hook, err := s.CreateWebhookEndpoint(ctx, CreateWebhookEndpointParams{ID: "endpoint", Name: "Pipeline", Enabled: true, SecretHash: "kept", RateLimitCount: 2, RateLimitWindowMs: 5000})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.db.Exec("CREATE TRIGGER hide_endpoint AFTER UPDATE OF secret_hash ON webhook_endpoints BEGIN DELETE FROM webhook_endpoints WHERE id=NEW.id; END"); err != nil {
		t.Fatal(err)
	}
	if _, err := s.UpdateWebhookEndpointSecretHash(ctx, hook.ID, "new"); err == nil {
		t.Fatal("expected readback failure")
	}
	if _, err := s.GetWebhookEndpointBySecretHash(ctx, "kept"); err != nil {
		t.Fatalf("prior credential was lost: %v", err)
	}
}

func TestAutomationEnableAndNodeResetAreAtomic(t *testing.T) {
	s := newTestStore(t)
	ctx := t.Context()
	auto, err := s.CreateAutomation(ctx, CreateAutomationParams{ID: "a", Name: "A", Nodes: []CreateAutomationNodeParams{{ID: "n", Type: "action", Config: "{}"}}})
	if err != nil {
		t.Fatal(err)
	}
	if err = s.SetAutomationNodeState(ctx, auto.ID, "n", "index", "3"); err != nil {
		t.Fatal(err)
	}
	if _, err := s.db.Exec("CREATE TRIGGER block_reset BEFORE DELETE ON automation_node_state BEGIN SELECT RAISE(ABORT,'blocked'); END"); err != nil {
		t.Fatal(err)
	}
	params := UpdateAutomationParams{Enabled: device.Ptr(true), ExpectedRevision: auto.Revision}
	if _, err := s.UpdateAutomation(ctx, auto.ID, params); err == nil {
		t.Fatal("expected node reset failure")
	}
	current, err := s.GetAutomationGraph(ctx, auto.ID)
	if err != nil || current.Automation.Enabled || current.Automation.Revision != auto.Revision || current.NodeStates["n"]["index"] != "3" {
		t.Fatalf("unexpected graph after rollback: %+v %v", current, err)
	}
	if _, err := s.db.Exec("DROP TRIGGER block_reset"); err != nil {
		t.Fatal(err)
	}
	if _, err = s.UpdateAutomation(ctx, auto.ID, params); err != nil {
		t.Fatal(err)
	}
	current, err = s.GetAutomationGraph(ctx, auto.ID)
	if err != nil || !current.Automation.Enabled || len(current.NodeStates) != 0 {
		t.Fatalf("unexpected graph after enable: %+v %v", current, err)
	}
}
