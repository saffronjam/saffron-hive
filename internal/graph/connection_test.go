package graph

import (
	"context"
	"testing"
	"testing/synctest"
	"time"

	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
)

type testConnections struct{ link *connection.Link }

func (m *testConnections) ConnectionStatus(provider string) connection.Status {
	if provider == "tuya" {
		return m.link.Status()
	}
	return connection.Status{Phase: connection.Disabled}
}
func (m *testConnections) RetryIntegration(provider string) bool {
	return provider == "tuya" && m.link.Retry()
}

func TestAssistantConnectionStatus(t *testing.T) {
	r := &queryResolver{&Resolver{}}
	assistant := &model.Integration{Provider: "claude", Kind: model.IntegrationKindAssistant, Enabled: true}
	if status := r.connectionFor(assistant); status != nil {
		t.Fatalf("enabled assistant has no persistent connection, got %v", status)
	}
	assistant.Enabled = false
	if status := r.connectionFor(assistant); status == nil || status.Phase != model.ConnectionPhaseDisabled {
		t.Fatalf("expected disabled assistant on the integrations list, got %v", status)
	}
}

func TestConnectionStatusAndManualRetry(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		resume := make(chan struct{})
		first := true
		link := connection.New(t.Context(), "tuya", func(context.Context, func(error)) error {
			if first {
				first = false
				return &connection.Failure{Reason: connection.Subscription, Err: context.Canceled}
			}
			<-resume
			return &connection.Failure{Reason: connection.RateLimit, After: time.Minute, Err: context.Canceled}
		})
		defer link.Close()
		_ = link.Apply()
		manager := &testConnections{link: link}
		r := &Resolver{Connections: manager}
		ctx, cancel := context.WithCancel(t.Context())
		defer cancel()
		updates, err := (&subscriptionResolver{r}).IntegrationConnections(ctx)
		if err != nil {
			t.Fatal(err)
		}
		read := func() *model.IntegrationConnection {
			t.Helper()
			for _, item := range <-updates {
				if item.Provider == "tuya" {
					return item
				}
			}
			t.Fatal("missing provider")
			return nil
		}
		initial := read()
		if !initial.CanRetry || initial.NextAttemptAt != nil || initial.Failure == nil || *initial.Failure != model.ConnectionFailureSubscriptionExpired {
			t.Fatal(initial)
		}
		time.Sleep(2 * time.Second)
		synctest.Wait()
		select {
		case <-updates:
			t.Fatal("unchanged status was republished")
		default:
		}
		mutation := &mutationResolver{r}
		if ok, err := mutation.RetryIntegration(ctx, "tuya"); err != nil || !ok {
			t.Fatal(ok, err)
		}
		if ok, err := mutation.RetryIntegration(ctx, "tuya"); err != nil || ok {
			t.Fatal(ok, err)
		}
		if next := read(); next.Phase != model.ConnectionPhaseConnecting || next.CanRetry || next.Attempts != 2 {
			t.Fatal(next)
		}
		synctest.Wait()
		close(resume)
		if limit := read(); limit.CanRetry || limit.NextAttemptAt == nil || !limit.NextAttemptAt.Equal(link.Status().Next) {
			t.Fatal(limit)
		}
		cancel()
		if _, ok := <-updates; ok {
			t.Fatal("subscription remained active")
		}
	})
}

func TestLocalOnlyCloudStatus(t *testing.T) {
	status := connection.Status{Phase: connection.LocalOnly, Reason: connection.Subscription}
	mapped := mapConnection("tuya", status)
	if !mapped.CanRetry || mapped.Phase != model.ConnectionPhaseLocalOnly || mapped.Failure == nil || *mapped.Failure != model.ConnectionFailureSubscriptionExpired {
		t.Fatalf("expected a recoverable cloud warning, got %v", mapped)
	}
	if connectionTestCode(&connection.Failure{Reason: connection.Subscription}) != model.ConnectionTestCodeSubscriptionExpired {
		t.Fatal("test connection lost expiry reason")
	}
	status.Reason = connection.RateLimit
	status.Limited = true
	if mapConnection("tuya", status).CanRetry {
		t.Fatal("local control bypassed cloud retry limit")
	}
}
