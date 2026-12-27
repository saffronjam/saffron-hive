package auth

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"

	"github.com/go-webauthn/webauthn/protocol"
	"github.com/go-webauthn/webauthn/webauthn"
	"github.com/google/uuid"
	"github.com/saffronjam/saffron-hive/internal/store"
)

var (
	ErrPasskeyUnavailable = errors.New("passkeys unavailable for this origin")
	ErrPasskeyFailed      = errors.New("passkey verification failed")
	ErrInvalidProof       = errors.New("account confirmation failed")
)

type passkeyStore interface {
	GetUserByID(context.Context, string) (store.User, error)
	ListPasskeys(context.Context, string) ([]store.Passkey, error)
	CreatePasskey(context.Context, store.Passkey, int64) (store.Passkey, error)
	RecordPasskeyUse(context.Context, store.Passkey, []byte, int64) error
	DeletePasskey(context.Context, string, string, int64, int64) error
	RenamePasskey(context.Context, string, string, int64, *string) (store.Passkey, error)
}

// Passkeys manages short-lived WebAuthn challenges and account credentials.
type Passkeys struct {
	store   passkeyStore
	limiter *LoginLimiter
	origins map[string]*webauthn.WebAuthn
	mu      sync.Mutex
	pending map[string]ceremony
}

type ceremony struct {
	rp      *webauthn.WebAuthn
	session webauthn.SessionData
	purpose string
	userID  string
	version int64
}

type Challenge struct {
	ID      string
	Options json.RawMessage
}

type PasskeyResponse struct {
	ID         string
	Credential json.RawMessage
}

type PasskeyProof struct {
	Password  *string
	Assertion *PasskeyResponse
}

type passkeyUser struct {
	store.User
	keys        []store.Passkey
	credentials webauthn.Credentials
}

func (u *passkeyUser) WebAuthnID() []byte   { return []byte(u.ID) }
func (u *passkeyUser) WebAuthnName() string { return u.Username }
func (u *passkeyUser) WebAuthnDisplayName() string {
	if u.Name == "" {
		return u.Username
	}
	return u.Name
}
func (u *passkeyUser) WebAuthnCredentials() []webauthn.Credential { return u.credentials }

func NewPasskeys(s passkeyStore, origins []string, limiter *LoginLimiter) *Passkeys {
	p := &Passkeys{
		store: s, limiter: limiter,
		origins: make(map[string]*webauthn.WebAuthn),
		pending: make(map[string]ceremony),
	}
	timeout := webauthn.TimeoutConfig{Enforce: true, Timeout: 2 * time.Minute}
	for _, origin := range origins {
		u, err := url.Parse(origin)
		if err != nil || u.Hostname() == "" || net.ParseIP(u.Hostname()) != nil ||
			u.User != nil || u.Path != "" || u.RawQuery != "" || u.Fragment != "" {
			continue
		}
		if u.Scheme != "https" && !(u.Scheme == "http" && u.Hostname() == "localhost") {
			continue
		}
		rp, err := webauthn.New(&webauthn.Config{
			RPDisplayName:          "Hive",
			RPID:                   u.Hostname(),
			RPOrigins:              []string{origin},
			AuthenticatorSelection: protocol.AuthenticatorSelection{UserVerification: protocol.VerificationRequired},
			AttestationPreference:  protocol.PreferNoAttestation,
			Timeouts:               webauthn.TimeoutsConfig{Registration: timeout, Login: timeout},
		})
		if err == nil {
			p.origins[origin] = rp
		}
	}
	return p
}

type relyingPartyKey struct{}

// Middleware selects the configured browser origin independently of proxy headers.
func (p *Passkeys) Middleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if rp := p.origins[r.Header.Get("Origin")]; rp != nil && r.Method == http.MethodPost {
			r = r.WithContext(context.WithValue(r.Context(), relyingPartyKey{}, rp))
		}
		next.ServeHTTP(w, r)
	})
}

func relyingParty(ctx context.Context) (*webauthn.WebAuthn, error) {
	rp, ok := ctx.Value(relyingPartyKey{}).(*webauthn.WebAuthn)
	if !ok {
		return nil, ErrPasskeyUnavailable
	}
	return rp, nil
}

func (p *Passkeys) save(c ceremony, options any) (Challenge, error) {
	data, err := json.Marshal(options)
	if err != nil {
		return Challenge{}, err
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	now := time.Now()
	for id, item := range p.pending {
		if !item.session.Expires.After(now) {
			delete(p.pending, id)
		}
	}
	if len(p.pending) >= 1024 {
		return Challenge{}, ErrPasskeyFailed
	}
	id := uuid.NewString()
	p.pending[id] = c
	return Challenge{ID: id, Options: data}, nil
}

func (p *Passkeys) take(ctx context.Context, id, purpose string, user Principal) (ceremony, error) {
	p.mu.Lock()
	c, ok := p.pending[id]
	delete(p.pending, id)
	p.mu.Unlock()
	rp, err := relyingParty(ctx)
	if err != nil || !ok || rp != c.rp || purpose != c.purpose ||
		user.ID != c.userID || user.TokenVersion != c.version || !c.session.Expires.After(time.Now()) {
		return ceremony{}, ErrPasskeyFailed
	}
	return c, nil
}

func (p *Passkeys) load(ctx context.Context, rp *webauthn.WebAuthn, id string) (*passkeyUser, error) {
	u, err := p.store.GetUserByID(ctx, id)
	if err != nil || u.MustChangePassword {
		return nil, ErrPasskeyFailed
	}
	keys, err := p.store.ListPasskeys(ctx, id)
	if err != nil {
		return nil, err
	}
	account := &passkeyUser{User: u}
	for _, key := range keys {
		if key.RPID != rp.Config.RPID {
			continue
		}
		var cred webauthn.Credential
		if err := json.Unmarshal(key.Credential, &cred); err != nil || !bytes.Equal(cred.ID, key.CredentialID) {
			return nil, ErrPasskeyFailed
		}
		account.credentials = append(account.credentials, cred)
		account.keys = append(account.keys, key)
	}
	return account, nil
}

func (p *Passkeys) allow(ctx context.Context, scope string) error {
	if ok, retry := p.limiter.Allow(ClientIPFromContext(ctx), scope, time.Now()); !ok {
		return fmt.Errorf("too many login attempts; try again in %s", retry.Round(time.Second))
	}
	return nil
}

func (p *Passkeys) BeginLogin(ctx context.Context) (Challenge, error) {
	rp, err := relyingParty(ctx)
	if err != nil {
		return Challenge{}, err
	}
	if err = p.allow(ctx, "passkey:begin"); err != nil {
		return Challenge{}, err
	}
	options, session, err := rp.BeginDiscoverableLogin()
	if err != nil {
		return Challenge{}, ErrPasskeyFailed
	}
	return p.save(ceremony{rp: rp, session: *session, purpose: "login"}, options.Response)
}

func (p *Passkeys) record(ctx context.Context, user *passkeyUser, credential *webauthn.Credential) error {
	if credential.Authenticator.CloneWarning {
		return ErrPasskeyFailed
	}
	data, err := json.Marshal(credential)
	if err != nil {
		return err
	}
	for _, key := range user.keys {
		if bytes.Equal(key.CredentialID, credential.ID) {
			return p.store.RecordPasskeyUse(ctx, key, data, user.TokenVersion)
		}
	}
	return ErrPasskeyFailed
}

func (p *Passkeys) FinishLogin(ctx context.Context, response PasskeyResponse) (store.User, error) {
	if err := p.allow(ctx, "passkey:finish"); err != nil {
		return store.User{}, err
	}
	c, err := p.take(ctx, response.ID, "login", Principal{})
	if err != nil {
		return store.User{}, err
	}
	assertion, err := protocol.ParseCredentialRequestResponseBytes(response.Credential)
	if err != nil {
		return store.User{}, ErrPasskeyFailed
	}
	var account *passkeyUser
	lookup := func(_ []byte, handle []byte) (webauthn.User, error) {
		var err error
		account, err = p.load(ctx, c.rp, string(handle))
		return account, err
	}
	_, credential, err := c.rp.ValidatePasskeyLogin(lookup, c.session, assertion)
	if err != nil || p.record(ctx, account, credential) != nil {
		return store.User{}, ErrPasskeyFailed
	}
	return account.User, nil
}

func (p *Passkeys) account(ctx context.Context, user Principal) (*webauthn.WebAuthn, *passkeyUser, error) {
	rp, err := relyingParty(ctx)
	if err != nil {
		return nil, nil, err
	}
	account, err := p.load(ctx, rp, user.ID)
	if err != nil || account.TokenVersion != user.TokenVersion {
		return nil, nil, ErrPasskeyFailed
	}
	return rp, account, nil
}

func proofPurpose(removeID string) string {
	if removeID != "" {
		return "remove:" + removeID
	}
	return "enroll"
}

func (p *Passkeys) BeginVerification(ctx context.Context, user Principal, removeID string) (Challenge, error) {
	rp, account, err := p.account(ctx, user)
	if err != nil {
		return Challenge{}, err
	}
	if err = p.allow(ctx, "passkey:verify:"+user.ID); err != nil {
		return Challenge{}, err
	}
	options, session, err := rp.BeginLogin(account)
	if err != nil {
		return Challenge{}, ErrInvalidProof
	}
	return p.save(ceremony{
		rp: rp, session: *session, purpose: proofPurpose(removeID),
		userID: user.ID, version: user.TokenVersion,
	}, options.Response)
}

func (p *Passkeys) confirm(ctx context.Context, user Principal, account *passkeyUser, removeID string, proof PasskeyProof) error {
	if (proof.Password == nil) == (proof.Assertion == nil) {
		return ErrInvalidProof
	}
	scope := "passkey:confirm:" + user.ID
	if err := p.allow(ctx, scope); err != nil {
		return err
	}
	if proof.Password != nil {
		if VerifyPassword(account.PasswordHash, *proof.Password) != nil {
			p.limiter.RecordFailure(ClientIPFromContext(ctx), scope, time.Now())
			return ErrInvalidProof
		}
		p.limiter.RecordSuccess(ClientIPFromContext(ctx), scope)
		return nil
	}
	c, err := p.take(ctx, proof.Assertion.ID, proofPurpose(removeID), user)
	if err != nil {
		return ErrInvalidProof
	}
	assertion, err := protocol.ParseCredentialRequestResponseBytes(proof.Assertion.Credential)
	if err != nil {
		return ErrInvalidProof
	}
	credential, err := c.rp.ValidateLogin(account, c.session, assertion)
	if err != nil || p.record(ctx, account, credential) != nil {
		return ErrInvalidProof
	}
	return nil
}

func (p *Passkeys) BeginRegistration(ctx context.Context, user Principal, proof PasskeyProof) (Challenge, error) {
	rp, account, err := p.account(ctx, user)
	if err != nil {
		return Challenge{}, err
	}
	if err = p.confirm(ctx, user, account, "", proof); err != nil {
		return Challenge{}, err
	}
	options, session, err := rp.BeginRegistration(account,
		webauthn.WithResidentKeyRequirement(protocol.ResidentKeyRequirementRequired),
		webauthn.WithExclusions(account.credentials.CredentialDescriptors()))
	if err != nil {
		return Challenge{}, ErrPasskeyFailed
	}
	return p.save(ceremony{
		rp: rp, session: *session, purpose: "register",
		userID: user.ID, version: user.TokenVersion,
	}, options.Response)
}

func passkeyName(value string) *string {
	value = strings.TrimSpace(value)
	if value == "" {
		return nil
	}
	return &value
}

func (p *Passkeys) FinishRegistration(ctx context.Context, user Principal, response PasskeyResponse, name string) (store.Passkey, error) {
	c, err := p.take(ctx, response.ID, "register", user)
	if err != nil {
		return store.Passkey{}, err
	}
	account, err := p.load(ctx, c.rp, user.ID)
	if err != nil || account.TokenVersion != user.TokenVersion {
		return store.Passkey{}, ErrPasskeyFailed
	}
	parsed, err := protocol.ParseCredentialCreationResponseBytes(response.Credential)
	if err != nil {
		return store.Passkey{}, ErrPasskeyFailed
	}
	credential, err := c.rp.CreateCredential(account, c.session, parsed)
	if err != nil {
		return store.Passkey{}, ErrPasskeyFailed
	}
	data, err := json.Marshal(credential)
	if err != nil {
		return store.Passkey{}, err
	}
	return p.store.CreatePasskey(ctx, store.Passkey{
		UserID:       user.ID,
		RPID:         c.rp.Config.RPID,
		CredentialID: credential.ID,
		Credential:   data,
		Name:         passkeyName(name),
	}, user.TokenVersion)
}

func (p *Passkeys) List(ctx context.Context, user Principal) ([]store.Passkey, error) {
	return p.store.ListPasskeys(ctx, user.ID)
}

func (p *Passkeys) Rename(ctx context.Context, user Principal, id string, revision int64, name string) (store.Passkey, error) {
	return p.store.RenamePasskey(ctx, user.ID, id, revision, passkeyName(name))
}

func (p *Passkeys) Remove(ctx context.Context, user Principal, id string, revision int64, proof PasskeyProof) error {
	_, account, err := p.account(ctx, user)
	if err != nil {
		return err
	}
	if err = p.confirm(ctx, user, account, id, proof); err != nil {
		return err
	}
	return p.store.DeletePasskey(ctx, user.ID, id, revision, user.TokenVersion)
}
