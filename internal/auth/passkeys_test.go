package auth

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func browserOrigin(p *Passkeys, origin string) context.Context {
	req := httptest.NewRequest(http.MethodPost, "/graphql", nil)
	req.Header.Set("Origin", origin)
	req.Header.Set("X-Forwarded-Host", "hive.example.com")
	var ctx context.Context
	p.Middleware(http.HandlerFunc(func(_ http.ResponseWriter, r *http.Request) {
		ctx = r.Context()
	})).ServeHTTP(httptest.NewRecorder(), req)
	return ctx
}

func TestPasskeyLoginOrigins(t *testing.T) {
	const remote = "https://hive.example.com:8443"
	const local = "http://localhost:5173"
	p := NewPasskeys(nil, []string{remote, local, "http://hive.lan", "https://127.0.0.1"}, NewLoginLimiter(LoginLimiterConfig{}))
	for _, origin := range []string{"", "null", "https://hive.example.com", "https://other.example.com", "http://hive.lan", "https://127.0.0.1"} {
		if _, err := p.BeginLogin(browserOrigin(p, origin)); !errors.Is(err, ErrPasskeyUnavailable) {
			t.Errorf("unexpected result for origin %q: %v", origin, err)
		}
	}
	for origin, host := range map[string]string{remote: "hive.example.com", local: "localhost"} {
		challenge, err := p.BeginLogin(browserOrigin(p, origin))
		if err != nil {
			t.Fatal(err)
		}
		var opts struct {
			RPID             string            `json:"rpId"`
			UserVerification string            `json:"userVerification"`
			AllowCredentials []json.RawMessage `json:"allowCredentials"`
		}
		if err := json.Unmarshal(challenge.Options, &opts); err != nil {
			t.Fatal(err)
		}
		if opts.RPID != host || opts.UserVerification != "required" || len(opts.AllowCredentials) != 0 {
			t.Fatalf("unexpected discoverable login options: %+v", opts)
		}
	}
}

func TestPasskeyChallengeBindings(t *testing.T) {
	const first = "https://hive.example.com"
	const second = "https://hive.example.com:8443"
	p := NewPasskeys(nil, []string{first, second}, NewLoginLimiter(LoginLimiterConfig{}))
	ctx := browserOrigin(p, first)
	user := Principal{ID: "one", TokenVersion: 3}
	rp, err := relyingParty(ctx)
	if err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct {
		name, origin, purpose string
		principal             Principal
	}{
		{"origin", second, "remove:x", user},
		{"target", first, "remove:y", user},
		{"operation", first, "enroll", user},
		{"user", first, "remove:x", Principal{ID: "two", TokenVersion: 3}},
		{"revoked session", first, "remove:x", Principal{ID: "one", TokenVersion: 4}},
		{"expired", first, "remove:x", user},
	} {
		t.Run(tc.name, func(t *testing.T) {
			c := ceremony{rp: rp, purpose: "remove:x", userID: user.ID, version: user.TokenVersion}
			c.session.Expires = time.Now().Add(time.Minute)
			if tc.name == "expired" {
				c.session.Expires = time.Now().Add(-time.Minute)
			}
			challenge, err := p.save(c, nil)
			if err != nil {
				t.Fatal(err)
			}
			if _, err := p.take(browserOrigin(p, tc.origin), challenge.ID, tc.purpose, tc.principal); !errors.Is(err, ErrPasskeyFailed) {
				t.Fatalf("unexpected verification result: %v", err)
			}
			if _, err := p.take(ctx, challenge.ID, c.purpose, user); !errors.Is(err, ErrPasskeyFailed) {
				t.Fatal("challenge reusable after a failed attempt")
			}
		})
	}
}

func TestPasskeyChallengeIsSingleUseAndRateLimited(t *testing.T) {
	const origin = "http://localhost:5173"
	p := NewPasskeys(nil, []string{origin}, NewLoginLimiter(LoginLimiterConfig{Burst: 1, RefillEvery: time.Hour}))
	ctx := browserOrigin(p, origin)
	challenge, err := p.BeginLogin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := p.BeginLogin(ctx); err == nil {
		t.Fatal("challenge limit ignored")
	}
	results := make(chan error, 2)
	for range 2 {
		go func() {
			_, err := p.take(ctx, challenge.ID, "login", Principal{})
			results <- err
		}()
	}
	if a, b := <-results, <-results; (a == nil) == (b == nil) {
		t.Fatalf("exactly one verification should proceed: %v, %v", a, b)
	}
}

func TestPasskeyChangeRequiresOneProof(t *testing.T) {
	password := "test"
	for _, proof := range []PasskeyProof{{}, {Password: &password, Assertion: &PasskeyResponse{}}} {
		p := &Passkeys{}
		if err := p.confirm(t.Context(), Principal{}, &passkeyUser{}, "", proof); !errors.Is(err, ErrInvalidProof) {
			t.Fatalf("unexpected proof result: %v", err)
		}
	}
}
