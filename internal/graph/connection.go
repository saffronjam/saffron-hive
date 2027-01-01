package graph

import (
	"context"
	"strings"
	"time"

	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/secrets"
)

func connectionTestCode(err error) model.ConnectionTestCode {
	switch connection.Classify(err).Reason {
	case connection.Subscription:
		return model.ConnectionTestCodeSubscriptionExpired
	case connection.Authentication:
		return model.ConnectionTestCodeAuthenticationFailed
	case connection.Timeout:
		return model.ConnectionTestCodeTimeout
	case connection.DNS, connection.Unreachable:
		return model.ConnectionTestCodeUnreachable
	case connection.Certificate:
		return model.ConnectionTestCodeTLSFailed
	}
	message := strings.ToLower(err.Error())
	switch {
	case strings.Contains(message, "auth"), strings.Contains(message, "credential"), strings.Contains(message, "unauthorized"):
		return model.ConnectionTestCodeAuthenticationFailed
	case strings.Contains(message, "timeout"), strings.Contains(message, "deadline exceeded"):
		return model.ConnectionTestCodeTimeout
	case strings.Contains(message, "tls"), strings.Contains(message, "certificate"):
		return model.ConnectionTestCodeTLSFailed
	case strings.Contains(message, "refused"), strings.Contains(message, "unreachable"), strings.Contains(message, "no such host"):
		return model.ConnectionTestCodeUnreachable
	default:
		return model.ConnectionTestCodeFailed
	}
}

func connectionFailure(err error, credential string) *model.ConnectionTestResult {
	diagnostic := err.Error()
	if credential != "" {
		diagnostic = strings.ReplaceAll(diagnostic, credential, secrets.Redacted)
	}
	return &model.ConnectionTestResult{Success: false, Code: connectionTestCode(err), Diagnostic: &diagnostic}
}

func (r *queryResolver) connectionFor(i *model.Integration) *model.IntegrationConnection {
	s := connection.Status{Phase: connection.Disabled}
	if i.Enabled {
		switch {
		case i.Kind == model.IntegrationKindAssistant:
			return nil
		case r.Connections != nil:
			s = r.Connections.ConnectionStatus(i.Provider)
		case i.Connected:
			s.Phase = connection.Connected
		default:
			s.Phase = connection.Connecting
		}
	}
	return mapConnection(i.Provider, s)
}

func mapConnection(provider string, s connection.Status) *model.IntegrationConnection {
	c := &model.IntegrationConnection{Provider: provider, Phase: model.ConnectionPhase(s.Phase), Attempts: s.Attempts}
	switch s.Phase {
	case connection.Attention, connection.Retrying, connection.LocalOnly:
		c.CanRetry = !s.Limited
	}
	if s.Reason != "" {
		reason := model.ConnectionFailure(s.Reason)
		c.Failure = &reason
	}
	if !s.Next.IsZero() {
		c.NextAttemptAt = &s.Next
	}
	return c
}

func watchConnections(ctx context.Context, manager ConnectionManager) <-chan []*model.IntegrationConnection {
	out := make(chan []*model.IntegrationConnection)
	go func() {
		defer close(out)
		ticker := time.NewTicker(500 * time.Millisecond)
		defer ticker.Stop()
		providers := [...]device.Source{device.SourceZigbee2MQTT, device.SourceTuya, device.SourceDreame, device.SourceLIFX}
		var previous [len(providers)]connection.Status
		for {
			var current [len(providers)]connection.Status
			for i, p := range providers {
				current[i] = manager.ConnectionStatus(string(p))
			}
			if current != previous {
				items := make([]*model.IntegrationConnection, len(providers))
				for i, p := range providers {
					items[i] = mapConnection(string(p), current[i])
				}
				select {
				case out <- items:
					previous = current
				case <-ctx.Done():
					return
				}
			}
			select {
			case <-ticker.C:
			case <-ctx.Done():
				return
			}
		}
	}()
	return out
}
