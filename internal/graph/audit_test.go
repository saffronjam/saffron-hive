package graph

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"net/http/httptest"
	"strconv"
	"testing"
	"time"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/handler/transport"
	"github.com/saffronjam/saffron-hive/internal/audit"
	"github.com/saffronjam/saffron-hive/internal/auth"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/testdb"
)

type auditFixture struct {
	events                      []store.AuditEvent
	fields, proposals, outcomes []string
}

func (a *auditFixture) BeginAudit(ctx context.Context, field, proposed string) (context.Context, error) {
	a.fields = append(a.fields, field)
	a.proposals = append(a.proposals, proposed)
	o := audit.FromContext(ctx)
	o.OperationID = strconv.Itoa(len(a.fields))
	return audit.WithOrigin(ctx, o), nil
}
func (a *auditFixture) FinishAudit(_ context.Context, status string) error {
	a.outcomes = append(a.outcomes, status)
	return nil
}
func (a *auditFixture) PruneAudit(context.Context) error           { return nil }
func (a *auditFixture) AuditFloor(context.Context) (int64, error)  { return 1, nil }
func (a *auditFixture) AuditCursor(context.Context) (int64, error) { return int64(len(a.events)), nil }
func (a *auditFixture) AuditEvents(_ context.Context, f store.AuditFilter) ([]store.AuditEvent, error) {
	out := []store.AuditEvent{}
	for _, e := range a.events {
		if e.Sequence > f.After && (f.Before == 0 || e.Sequence < f.Before) {
			out = append(out, e)
			if len(out) == f.Limit {
				break
			}
		}
	}
	return out, nil
}
func TestAuditReplayHasNoPageGaps(t *testing.T) {
	a := &auditFixture{}
	for i := 1; i <= 405; i++ {
		a.events = append(a.events, store.AuditEvent{Sequence: int64(i), Before: "null", After: "null", Proposed: "{}"})
	}
	r := &Resolver{Audit: a}
	ctx := auth.WithPrincipal(t.Context(), auth.Principal{ID: "user"})
	f, err := r.auditFilter(ctx, nil)
	if err != nil {
		t.Fatal(err)
	}
	f.Forward = true
	f.After = 1
	f.Limit = 200
	seen := 1
	for seen < 405 {
		page, err := r.auditPage(ctx, f)
		if err != nil {
			t.Fatal(err)
		}
		for _, e := range page.Entries {
			if e.ID != strconv.Itoa(seen+1) {
				t.Fatalf("gap after %d: %s", seen, e.ID)
			}
			seen++
		}
		f.After, _ = strconv.ParseInt(page.Cursor, 10, 64)
	}
	if _, err := r.auditFilter(auth.WithPrincipal(t.Context(), auth.Principal{ID: "guest", Guest: true}), nil); err == nil {
		t.Fatal("guest accessed audit")
	}
	f.After = 1000
	page, err := r.auditPage(ctx, f)
	if err != nil || !page.ResetRequired || page.Cursor != "405" || len(page.Entries) != 0 {
		t.Fatalf("future cursor did not reset: %+v %v", page, err)
	}
}
func TestObservationTimeoutIsBounded(t *testing.T) {
	r := &queryResolver{&Resolver{Audit: &auditFixture{}}}
	ctx := auth.WithPrincipal(t.Context(), auth.Principal{ID: "u"})
	zero := 0
	started := time.Now()
	result, err := r.observe(ctx, model.ObservationStreamAudit, nil, nil, nil, nil, &zero, nil)
	if err != nil || !result.TimedOut || time.Since(started) > time.Second {
		t.Fatalf("result=%+v err=%v", result, err)
	}
}

type firstActivityStore struct {
	GraphStore
	first bool
}

func (s *firstActivityStore) ActivityBounds(context.Context) (int64, int64, error) {
	if s.first {
		return 1, 1, nil
	}
	return 0, 0, nil
}

func (s *firstActivityStore) QueryActivityEvents(context.Context, store.ActivityQuery) ([]store.ActivityEvent, error) {
	if !s.first {
		s.first = true
		return nil, nil
	}
	return []store.ActivityEvent{{ID: 1, Type: "device.action_fired", PayloadJSON: `{"action":"on_press"}`, Timestamp: time.Now()}}, nil
}
func TestObserveActivityIncludesFirstEventAfterEmptyHistory(t *testing.T) {
	env := newTestEnv(t)
	env.resolver.Store = &firstActivityStore{GraphStore: env.resolver.Store}
	r := &queryResolver{env.resolver}
	ctx := auth.WithPrincipal(t.Context(), auth.Principal{ID: "u"})
	wait := 1
	result, err := r.observe(ctx, model.ObservationStreamActivity, nil, nil, nil, nil, &wait, nil)
	if err != nil || result.TimedOut || len(result.Activity) != 1 || result.Cursor != "1" {
		t.Fatalf("first event missing: %+v %v", result, err)
	}
}

func auditedRequest(t *testing.T, env *testEnv) func(string) graphqlResponse {
	t.Helper()
	executable := NewExecutableSchema(Config{Resolvers: env.resolver, Directives: DirectiveRoot{Auth: AuthDirective}})
	server := handler.New(executable)
	server.AddTransport(transport.POST{})
	server.AroundFields(env.resolver.AnnounceMutation)
	server.AroundOperations(AuditOperationContext)
	server.AroundResponses(env.resolver.AuditRejectedResponses(executable.Schema()))
	return func(query string) graphqlResponse {
		t.Helper()
		body, err := json.Marshal(map[string]string{"query": query})
		if err != nil {
			t.Fatal(err)
		}
		request := httptest.NewRequest("POST", "/graphql", bytes.NewReader(body))
		request.Header.Set("Content-Type", "application/json")
		request = request.WithContext(auth.WithPrincipal(request.Context(), testUser))
		w := httptest.NewRecorder()
		server.ServeHTTP(w, request)
		var response graphqlResponse
		if err := json.Unmarshal(w.Body.Bytes(), &response); err != nil {
			t.Fatal(err)
		}
		return response
	}
}

func TestAuditMutationAttemptsAndSubmittedFields(t *testing.T) {
	env := newTestEnv(t)
	fixture := &auditFixture{}
	env.resolver.Audit = fixture
	call := auditedRequest(t, env)
	call(`mutation { updateRoom(id:"missing",input:{name:"Submitted",expectedRevision:0}){id} }`)
	if len(fixture.fields) != 1 || len(fixture.outcomes) != 1 || fixture.outcomes[0] != "failed" {
		t.Fatalf("execution attempt recorded incorrectly: %+v", fixture)
	}
	if fixture.proposals[0] != `{"id":"missing","input":{"expectedRevision":0,"name":"Submitted"}}` {
		t.Fatalf("proposal includes omitted fields: %s", fixture.proposals[0])
	}
	call(`mutation { updateRoom(id:"missing",input:{name:"Submitted"}){id} }`)
	if len(fixture.fields) != 2 || len(fixture.outcomes) != 2 || fixture.outcomes[1] != "denied" {
		t.Fatalf("schema rejection missing or duplicated: %+v", fixture)
	}
	call(`mutation { ...Cycle } fragment Cycle on Mutation { deleteRoom(id:"missing") ...Cycle }`)
	if len(fixture.fields) != 3 || fixture.outcomes[2] != "denied" {
		t.Fatalf("cyclic fragment attempt missing: %+v", fixture)
	}
	env.resolver.Passkeys = auth.NewPasskeys(nil, nil, auth.NewLoginLimiter(auth.LoginLimiterConfig{}))
	call(`mutation { finishPasskeyLogin(response:{id:"private-challenge",credential:{signature:"private-value"}}){token} }`)
	call(`mutation { beginPasskeyRegistration(proof:{password:"private-password"}){id} }`)
	if len(fixture.proposals) != 5 || fixture.proposals[3] != "{}" || fixture.proposals[4] != "{}" {
		t.Fatal("passkey audit proposals must omit credentials and passwords")
	}
}

func TestAuditErrorsPreserveMutationOutcome(t *testing.T) {
	env := newTestEnv(t)
	db := newGraphDatabase(t)
	st := store.New(db, testdb.Key)
	env.resolver.Store = st
	env.resolver.Audit = st
	ctrl := &mockIntegrationController{}
	env.resolver.Zigbee2MQTT = ctrl
	call := auditedRequest(t, env)
	const save = `mutation {
		updateZigbee2MqttConfig(expectedRevision: 0, input: {
			broker:"mqtt.example.com:1883", username:"", password:"", transport:TCP,
			enabled:true, scanScheduleEnabled:false
		}) { config { revision } application { success } }
	}`
	if _, err := db.Exec(`CREATE TRIGGER reject_start BEFORE INSERT ON audit_operations
		BEGIN SELECT RAISE(ABORT, 'cannot start audit'); END`); err != nil {
		t.Fatal(err)
	}
	if res := call(save); len(res.Errors) != 1 || ctrl.reconnects != 0 {
		t.Fatalf("mutation must wait for the audit record: %+v", res)
	}
	if _, err := db.Exec(`DROP TRIGGER reject_start;
		CREATE TRIGGER reject_finish BEFORE UPDATE OF status ON audit_operations
		BEGIN SELECT RAISE(ABORT, 'cannot finish audit'); END`); err != nil {
		t.Fatal(err)
	}
	res := call(save)
	if len(res.Errors) != 0 || string(res.Data) != `{"updateZigbee2MqttConfig":{"config":{"revision":1},"application":{"success":true}}}` {
		t.Errorf("save response = %s, %+v", res.Data, res.Errors)
	}
	if ctrl.reconnects != 1 || env.resolver.ApplicationRevision.Load() != 1 {
		t.Errorf("reconnects = %d, announcements = %d", ctrl.reconnects, env.resolver.ApplicationRevision.Load())
	}
	saved, err := st.GetZigbee2MQTTConfig(t.Context())
	if err != nil || saved == nil || saved.Revision != 1 || !saved.Enabled {
		t.Fatalf("saved config = %+v, %v", saved, err)
	}
	if stale := call(save); len(stale.Errors) != 1 || stale.Errors[0].Message != store.ErrRevisionConflict.Error() || ctrl.reconnects != 1 {
		t.Errorf("stale revision: %+v, reconnects = %d", stale.Errors, ctrl.reconnects)
	}
	ctrl.scanErr = errors.New("scan already running")
	res = call(`mutation { scanZigbee2MqttNetwork }`)
	if len(res.Errors) != 1 || res.Errors[0].Message != ctrl.scanErr.Error() {
		t.Errorf("scan error = %+v", res.Errors)
	}
}

func TestAuditIntegrationSaveOutcomes(t *testing.T) {
	env := newTestEnv(t)
	st := store.New(newGraphDatabase(t), testdb.Key)
	env.resolver.Store = st
	env.resolver.Audit = st
	call := auditedRequest(t, env)
	for _, tc := range []struct{ field, input, outcome string }{
		{"updateZigbee2MqttConfig", `broker:"mqtt.example.com:1883", username:"", password:"", transport:TCP, enabled:false, scanScheduleEnabled:false`, "succeeded"},
		{"updateTuyaConfig", `accessId:"id", accessSecret:"secret", region:"eu", enabled:false`, "succeeded"},
		{"updateDreameConfig", `email:"owner@example.com", password:"secret", region:"eu", enabled:true`, "partial"},
	} {
		t.Run(tc.field, func(t *testing.T) {
			query := "mutation { " + tc.field + "(expectedRevision:0, input:{" + tc.input + "}) { config { revision } } }"
			if res := call(query); len(res.Errors) != 0 {
				t.Fatalf("save: %+v", res.Errors)
			}
			if res := call(query); len(res.Errors) != 1 || res.Errors[0].Message != store.ErrRevisionConflict.Error() {
				t.Fatalf("conflict: %+v", res.Errors)
			}
			events, err := st.AuditEvents(t.Context(), store.AuditFilter{EntityType: "operation", Limit: 4})
			if err != nil || len(events) != 4 || events[0].Action != "failed" || events[2].Action != tc.outcome {
				t.Fatalf("audit events = %+v, %v", events, err)
			}
		})
	}
}

type unavailableRuntime struct{}

func (unavailableRuntime) Reload() error                    { return errors.New("reload failed") }
func (unavailableRuntime) SetTimeZone(*time.Location) error { return errors.New("clock failed") }

func TestSavedRevisionSurvivesRuntimeFailure(t *testing.T) {
	env := newTestEnv(t)
	env.resolver.AutomationReloader = unavailableRuntime{}
	env.resolver.AutomationClock = unavailableRuntime{}
	fixture := &auditFixture{}
	env.resolver.Audit = fixture
	call := auditedRequest(t, env)
	env.store.automations["a"] = store.Automation{ID: "a", Name: "Original", Revision: 1}
	for _, query := range []string{
		`mutation {updateAutomation(id:"a",input:{expectedRevision:1,name:"Saved"}){name revision application{success}}}`,
		`mutation {updateSetting(key:"timezone",value:"UTC",expectedRevision:0){value revision application{success}}}`,
		`mutation {deleteAutomation(id:"a"){count application{success}}}`,
	} {
		res := call(query)
		if len(res.Errors) > 0 || !bytes.Contains(res.Data, []byte(`"application":{"success":false}`)) {
			t.Fatalf("response %s %+v", res.Data, res.Errors)
		}
		if fixture.outcomes[len(fixture.outcomes)-1] != "partial" {
			t.Fatalf("outcomes %v", fixture.outcomes)
		}
	}
	if env.resolver.ApplicationRevision.Load() != 3 {
		t.Fatal("expected one announcement per save")
	}
}
