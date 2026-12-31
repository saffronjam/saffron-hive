package graph

import (
	"context"
	"encoding/json"
	"errors"
	"slices"
	"strings"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/store"
)

var activityTypes = []string{"device.state_changed", "device.action_fired", "device.availability_changed", "device.added", "device.removed", "scene.applied", "automation.triggered", "webhook.received", "effect.started", "effect.ended", "command.dispatched", "command.failed", "command.confirmed", "automation.node_activated"}

func (r *Resolver) askActivity(ctx context.Context, question string, selection, unit *string) (*model.ActivitySuggestion, error) {
	if r.Assistant == nil || strings.TrimSpace(question) == "" || len(question) > 4000 {
		return nil, errors.New("invalid Activity request")
	}
	catalog, err := r.activityCatalog(ctx)
	if err != nil {
		return nil, err
	}
	_, loc, err := r.activitySettings(ctx)
	if err != nil {
		return nil, err
	}
	now := time.Now().In(loc).Truncate(time.Millisecond)
	options := map[string]*model.ActivityOption{}
	for _, o := range catalog.Sources {
		options[o.Kind+":"+o.ID] = o
	}
	if selection != nil && options[*selection] == nil {
		return nil, errors.New("unknown source")
	}
	data, err := json.Marshal(struct {
		Question                   string
		Selection, TemperatureUnit *string
		Now                        string
		Catalog                    *model.ActivityCatalog
		Types                      []string
	}{question, selection, unit, now.Format(time.RFC3339), catalog, activityTypes})
	if err != nil {
		return nil, err
	}
	intent, err := r.Assistant.PlanActivity(ctx, string(data))
	if err != nil {
		return nil, err
	}
	result := &model.ActivitySuggestion{Clarification: intent.Clarification}
	for _, key := range intent.Choices {
		if o := options[key]; o != nil {
			result.Choices = append(result.Choices, o)
		}
	}
	if result.Clarification != "" || len(result.Choices) > 0 {
		return result, nil
	}
	q := activitySearch{ActivityQuery: store.ActivityQuery{Types: intent.Types, Search: intent.Search}}
	for _, typ := range q.Types {
		if !slices.Contains(activityTypes, typ) {
			return nil, errors.New("unknown event type")
		}
		if strings.HasPrefix(typ, "command.") || typ == "automation.node_activated" {
			q.Advanced = true
		}
	}
	if selection != nil && !slices.Contains(intent.Sources, *selection) {
		return nil, errors.New("missing selected source")
	}
	for _, key := range intent.Sources {
		o := options[key]
		if o == nil {
			return nil, errors.New("unknown activity source")
		}
		switch o.Kind {
		case "device":
			q.Devices = append(q.Devices, o.ID)
		case "device-type":
			q.deviceTypes = append(q.deviceTypes, o.ID)
		case "role":
			q.roles = append(q.roles, o.ID)
		case "capability":
			q.capabilities = append(q.capabilities, o.ID)
		case "room":
			q.Rooms = append(q.Rooms, o.ID)
		case "scene":
			q.Scenes = append(q.Scenes, o.ID)
		case "automation":
			q.Automations = append(q.Automations, o.ID)
		case "effect":
			q.Effects = append(q.Effects, o.ID)
		case "webhook":
			q.Webhooks = append(q.Webhooks, o.ID)
		}
	}
	if len(intent.Conditions) > 0 && len(q.Types)+len(q.Automations)+len(q.Scenes)+len(q.Effects)+len(q.Webhooks) > 0 {
		return nil, errors.New("invalid state scope")
	}
	var conditions []*model.ActivityCondition
	for _, c := range intent.Conditions {
		conditions = append(conditions, &model.ActivityCondition{Field: c.Field, Comparison: model.ActivityComparison(c.Comparison), Values: c.Values})
	}
	if _, err := activityCriteria(conditions); err != nil {
		return nil, err
	}
	if intent.From == "" && intent.Until == "" {
		if intent.Period == "" {
			intent.Period = "7d"
		}
		start, end, err := activityPeriod(intent.Period, now)
		if err != nil {
			return nil, err
		}
		q.Since = &start
		q.Until = end
	} else {
		for _, bound := range []struct {
			raw  string
			dest **time.Time
		}{{intent.From, &q.Since}, {intent.Until, &q.Until}} {
			raw, dest := bound.raw, bound.dest
			if raw == "" {
				continue
			}
			t, err := time.ParseInLocation(time.DateOnly, raw, loc)
			if err != nil {
				t, err = time.Parse(time.RFC3339, raw)
				if err != nil {
					return nil, err
				}
			}
			*dest = &t
		}
	}
	if q.Until == nil || q.Until.After(now) {
		q.Until = &now
	}
	if q.Since == nil {
		q.Since = device.Ptr(q.Until.AddDate(0, 0, -7))
	}
	if !q.Since.Before(*q.Until) {
		return nil, errors.New("invalid activity period")
	}
	result.Href = activityLink(q, conditions)
	return result, nil
}

func (r *Resolver) chatAboutActivity(ctx context.Context, filter model.ActivityFilter, conditions []*model.ActivityCondition, question *string, clientID string) (*model.AssistantConversation, error) {
	if r.Assistant == nil {
		return nil, errors.New("assistant unavailable")
	}
	report, err := r.activityReport(ctx, filter, conditions, nil)
	if err != nil {
		return nil, err
	}
	var text string
	if question != nil {
		text = strings.TrimSpace(*question)
	}
	conversation, err := r.Assistant.ImportActivity(ctx, clientID, text, report.Answer, report.Href)
	return assistantConversationModel(conversation), err
}
