package store

import (
	"database/sql"
	"sync"
	"testing"

	"github.com/saffronjam/saffron-hive/internal/audit"
	"github.com/saffronjam/saffron-hive/internal/testdb"
)

func TestDurableAuditOutcome(t *testing.T) {
	s := newTestStore(t)
	ctx, err := s.BeginAudit(t.Context(), "save", "{}")
	if err != nil {
		t.Fatal(err)
	}
	id := audit.FromContext(ctx).OperationID
	if _, err = s.db.Exec("CREATE TRIGGER reject_finish BEFORE UPDATE OF status ON audit_operations BEGIN SELECT RAISE(ABORT,'busy'); END"); err != nil {
		t.Fatal(err)
	}
	if err = s.FinishAudit(ctx, "succeeded"); err == nil {
		t.Fatal("expected blocked finalization")
	}
	if _, err = s.db.Exec("DROP TRIGGER reject_finish"); err != nil {
		t.Fatal(err)
	}
	reopened := New(s.db.DB, testdb.Key)
	if err = reopened.RecoverAudit(t.Context()); err != nil {
		t.Fatal(err)
	}
	if err = reopened.FinishAudit(ctx, "failed"); err != nil {
		t.Fatal(err)
	}
	if err = reopened.RecoverAudit(t.Context()); err != nil {
		t.Fatal(err)
	}
	op, err := s.q.GetAuditOrigin(ctx, id)
	if err != nil || op.Status != "succeeded" {
		t.Fatalf("recovered status %q, %v", op.Status, err)
	}
	events, err := s.AuditEvents(ctx, AuditFilter{OperationID: id})
	if err != nil || len(events) != 2 {
		t.Fatalf("events %d, %v", len(events), err)
	}
}

func TestAuditRecoveryDistinguishesCommittedWrites(t *testing.T) {
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = db.Close() }()
	m := newMigrate(t, db)
	if err := m.Migrate(121); err != nil {
		t.Fatal(err)
	}
	s := New(db, testdb.Key)
	committed, err := s.BeginAudit(t.Context(), "updateSetting", "{}")
	if err != nil {
		t.Fatal(err)
	}
	if err = s.UpsertSetting(committed, "timezone", "UTC"); err != nil {
		t.Fatal(err)
	}
	started, err := s.BeginAudit(t.Context(), "updateSetting", "{}")
	if err != nil {
		t.Fatal(err)
	}
	if err = m.Migrate(122); err != nil {
		t.Fatal(err)
	}
	if err = s.RecoverAudit(t.Context()); err != nil {
		t.Fatal(err)
	}
	for id, want := range map[string]string{audit.FromContext(committed).OperationID: "partial", audit.FromContext(started).OperationID: "interrupted"} {
		op, err := s.q.GetAuditOrigin(t.Context(), id)
		if err != nil || op.Status != want {
			t.Errorf("status=%s want=%s error=%v", op.Status, want, err)
		}
	}
	if err = m.Migrate(121); err != nil {
		t.Fatal(err)
	}
}

func TestAuditRetriesDoNotBlockOtherOutcomes(t *testing.T) {
	s := newTestStore(t)
	if _, err := s.db.Exec("PRAGMA journal_mode=WAL"); err != nil {
		t.Fatal(err)
	}
	if _, err := s.db.Exec("CREATE TRIGGER reject_finish BEFORE UPDATE OF status ON audit_operations BEGIN SELECT RAISE(ABORT,'busy'); END"); err != nil {
		t.Fatal(err)
	}
	for _, id := range []string{"blocked", "ready"} {
		ctx, err := s.BeginAudit(audit.WithOrigin(t.Context(), audit.Origin{OperationID: id}), "save", "{}")
		if err != nil {
			t.Fatal(err)
		}
		if err = s.FinishAudit(ctx, "succeeded"); err == nil {
			t.Fatal("expected blocked finalization")
		}
	}
	if _, err := s.db.Exec("DROP TRIGGER reject_finish; CREATE TRIGGER reject_one BEFORE UPDATE OF status ON audit_operations WHEN NEW.id='blocked' BEGIN SELECT RAISE(ABORT,'busy'); END"); err != nil {
		t.Fatal(err)
	}
	if err := s.drainAudit(t.Context()); err == nil {
		t.Fatal("missing blocked finalization")
	}
	ids, err := s.q.PendingAuditIDs(t.Context())
	if err != nil || len(ids) != 1 || ids[0] != "blocked" {
		t.Fatalf("pending: %v, %v", ids, err)
	}
	if _, err := s.db.Exec("DROP TRIGGER reject_one"); err != nil {
		t.Fatal(err)
	}
	var wg sync.WaitGroup
	for range 4 {
		wg.Go(func() {
			if err := s.drainAudit(t.Context()); err != nil {
				t.Error(err)
			}
		})
	}
	wg.Wait()
	events, err := s.AuditEvents(t.Context(), AuditFilter{OperationID: "blocked"})
	if err != nil || len(events) != 2 || events[0].Action != "succeeded" {
		t.Fatalf("outcomes: %+v, %v", events, err)
	}
}
