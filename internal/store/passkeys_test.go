package store

import (
	"database/sql"
	"errors"
	"testing"

	"github.com/saffronjam/saffron-hive/internal/testdb"
)

func TestPasskeyMigration(t *testing.T) {
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = db.Close() }()
	m := newMigrate(t, db)
	if err = m.Migrate(119); err != nil {
		t.Fatal(err)
	}
	s := New(db, testdb.Key)
	ctx := t.Context()
	u, err := s.CreateUser(ctx, CreateUserParams{ID: "owner", Username: "owner", Name: "Owner", PasswordHash: "kept"})
	if err != nil {
		t.Fatal(err)
	}
	if err = m.Steps(1); err != nil {
		t.Fatal(err)
	}
	keys, err := s.ListPasskeys(ctx, u.ID)
	if err != nil || len(keys) != 0 {
		t.Fatalf("passkeys at upgrade: %v %v", keys, err)
	}
	if _, err = s.CreatePasskey(ctx, Passkey{UserID: u.ID, RPID: "localhost", CredentialID: []byte("id"), Credential: []byte("key")}, u.TokenVersion); err != nil {
		t.Fatal(err)
	}
	if err = m.Steps(-1); err != nil {
		t.Fatal(err)
	}
	if _, err = s.ListPasskeys(ctx, u.ID); err == nil {
		t.Fatal("passkeys survived downgrade")
	}
	got, err := s.GetUserByID(ctx, u.ID)
	if err != nil || got.PasswordHash != u.PasswordHash {
		t.Fatalf("password lost during downgrade: %v", err)
	}
}

func TestPasskeyLifecycle(t *testing.T) {
	s := newTestStore(t)
	ctx := t.Context()
	for _, id := range []string{"owner", "other"} {
		if _, err := s.CreateUser(ctx, CreateUserParams{ID: id, Username: id, Name: id, PasswordHash: "hash"}); err != nil {
			t.Fatal(err)
		}
	}
	input := Passkey{UserID: "owner", RPID: "localhost", CredentialID: []byte("id"), Credential: []byte("public")}
	key, err := s.CreatePasskey(ctx, input, 0)
	if err != nil || key.Name != nil || key.LastUsedAt != nil || key.CreatedAt.IsZero() {
		t.Fatalf("initial passkey: %+v %v", key, err)
	}
	input.UserID = "other"
	if _, err = s.CreatePasskey(ctx, input, 0); err == nil {
		t.Fatal("duplicate credential accepted")
	}
	if others, err := s.ListPasskeys(ctx, "other"); err != nil || len(others) != 0 {
		t.Fatal("passkey visible on another account")
	}
	name := "Laptop"
	if _, err = s.RenamePasskey(ctx, "other", key.ID, key.Revision, &name); !errors.Is(err, ErrRevisionConflict) {
		t.Fatal("cross-account rename")
	}
	if err = s.DeletePasskey(ctx, "other", key.ID, key.Revision, 0); !errors.Is(err, ErrRevisionConflict) {
		t.Fatal("cross-account removal")
	}
	if err = s.RecordPasskeyUse(ctx, key, []byte("counter advanced"), 0); err != nil {
		t.Fatal(err)
	}
	if err = s.RecordPasskeyUse(ctx, key, []byte("outdated counter"), 0); err == nil {
		t.Fatal("stale credential accepted")
	}
	renamed, err := s.RenamePasskey(ctx, "owner", key.ID, key.Revision, &name)
	if err != nil || renamed.LastUsedAt == nil || renamed.Name == nil || *renamed.Name != name {
		t.Fatalf("rename: %+v %v", renamed, err)
	}
	if err = s.DeletePasskey(ctx, "owner", key.ID, key.Revision, 0); !errors.Is(err, ErrRevisionConflict) {
		t.Fatal("stale revision accepted")
	}
	if err = s.DeletePasskey(ctx, "owner", key.ID, renamed.Revision, 0); err != nil {
		t.Fatal(err)
	}
	if err = s.RecordPasskeyUse(ctx, renamed, []byte("new"), 0); err == nil {
		t.Fatal("revoked credential accepted")
	}
	if _, err = s.CreatePasskey(ctx, input, 0); err != nil {
		t.Fatal(err)
	}
	if err = s.DeleteUser(ctx, "other"); err != nil {
		t.Fatal(err)
	}
	if keys, err := s.ListPasskeys(ctx, "other"); err != nil || len(keys) != 0 {
		t.Fatal("credentials survived account deletion")
	}
}

func TestResetRevokesPasskeysAtomically(t *testing.T) {
	s := newTestStore(t)
	ctx := t.Context()
	u, err := s.CreateUser(ctx, CreateUserParams{ID: "owner", Username: "owner", Name: "owner", PasswordHash: "initial"})
	if err != nil {
		t.Fatal(err)
	}
	key, err := s.CreatePasskey(ctx, Passkey{UserID: u.ID, RPID: "localhost", CredentialID: []byte("id"), Credential: []byte("credential")}, u.TokenVersion)
	if err != nil {
		t.Fatal(err)
	}
	if err = s.UpdateUserPasswordHash(ctx, u.ID, "personal"); err != nil {
		t.Fatal(err)
	}
	if _, err = s.db.Exec("CREATE TRIGGER fail_revoke BEFORE DELETE ON passkeys BEGIN SELECT RAISE(ABORT,'aborted'); END"); err != nil {
		t.Fatal(err)
	}
	if err = s.ResetUserPassword(ctx, u.ID, "temporary"); err == nil {
		t.Fatal("reset succeeded without revocation")
	}
	before, err := s.GetUserByID(ctx, u.ID)
	if err != nil || before.PasswordHash != "personal" || before.MustChangePassword || before.TokenVersion != u.TokenVersion {
		t.Fatal("partial reset")
	}
	if _, err = s.db.Exec("DROP TRIGGER fail_revoke"); err != nil {
		t.Fatal(err)
	}
	if err = s.ResetUserPassword(ctx, u.ID, "temporary"); err != nil {
		t.Fatal(err)
	}
	after, err := s.GetUserByID(ctx, u.ID)
	if err != nil || after.PasswordHash != "temporary" || !after.MustChangePassword || after.TokenVersion != u.TokenVersion+1 {
		t.Fatal("password reset incomplete")
	}
	if keys, err := s.ListPasskeys(ctx, u.ID); err != nil || len(keys) != 0 {
		t.Fatal("reset retained credentials")
	}
	if _, err = s.CreatePasskey(ctx, key, u.TokenVersion); err == nil {
		t.Fatal("registration with stale proof")
	}
}
