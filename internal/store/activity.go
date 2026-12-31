package store

import (
	"context"
	"encoding/json"
	"fmt"
	"math"
	"slices"
	"strings"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// ActivityBounds identifies the retained replay window.
func (s *DB) ActivityBounds(ctx context.Context) (first, last int64, err error) {
	bounds, err := s.q.ActivityBounds(ctx)
	return bounds.FirstID, bounds.LastID, err
}

// InsertActivityEvent inserts an activity event and returns it with the generated ID.
func (s *DB) InsertActivityEvent(ctx context.Context, params InsertActivityEventParams) (ActivityEvent, error) {
	id, err := s.q.InsertActivityEvent(ctx, sqlite.InsertActivityEventParams{
		Type:        params.Type,
		Timestamp:   params.Timestamp,
		PayloadJson: params.PayloadJSON,
		EventMs:     params.Timestamp.UnixMilli(), Detail: boolToInt64(params.Detail),
		EffectID: params.EffectID, EffectName: params.EffectName, RunID: params.RunID,
		DeviceID:       params.DeviceID,
		DeviceName:     params.DeviceName,
		DeviceType:     params.DeviceType,
		RoomID:         params.RoomID,
		RoomName:       params.RoomName,
		SceneID:        params.SceneID,
		SceneName:      params.SceneName,
		AutomationID:   params.AutomationID,
		AutomationName: params.AutomationName,
		WebhookID:      params.WebhookID,
		WebhookName:    params.WebhookName,
	})
	if err != nil {
		return ActivityEvent{}, fmt.Errorf("insert activity event: %w", err)
	}
	return ActivityEvent{
		ID:          id,
		Type:        params.Type,
		Timestamp:   params.Timestamp,
		PayloadJSON: params.PayloadJSON,
		Detail:      params.Detail, EffectID: params.EffectID, EffectName: params.EffectName, RunID: params.RunID,
		DeviceID:       params.DeviceID,
		DeviceName:     params.DeviceName,
		DeviceType:     params.DeviceType,
		RoomID:         params.RoomID,
		RoomName:       params.RoomName,
		SceneID:        params.SceneID,
		SceneName:      params.SceneName,
		AutomationID:   params.AutomationID,
		AutomationName: params.AutomationName,
		WebhookID:      params.WebhookID,
		WebhookName:    params.WebhookName,
	}, nil
}

func activityParams(q ActivityQuery) (sqlite.QueryActivityEventsParams, error) {
	p := sqlite.QueryActivityEventsParams{Advanced: boolToInt64(q.Advanced), BeforeID: math.MaxInt64, SinceMs: math.MinInt64, UntilMs: math.MaxInt64, Search: q.Search, Lim: int64(q.Limit)}
	if p.Lim <= 0 {
		p.Lim = -1
	}
	if q.Before != nil {
		p.BeforeID = *q.Before
	}
	if q.After != nil {
		p.AfterID = *q.After
	}
	if q.Since != nil {
		p.SinceMs = q.Since.UnixMilli()
	}
	if q.Until != nil {
		p.UntilMs = q.Until.UnixMilli()
	}
	for dest, values := range map[*string][]string{&p.TypesJson: q.Types, &p.DevicesJson: q.Devices, &p.RoomsJson: q.Rooms, &p.ScenesJson: q.Scenes, &p.AutomationsJson: q.Automations, &p.WebhooksJson: q.Webhooks, &p.EffectsJson: q.Effects, &p.LabelsJson: q.Labels} {
		encoded, err := marshalStringArray(values)
		if err != nil {
			return p, err
		}
		*dest = encoded
	}
	return p, nil
}

func (s *DB) CountActivityEvents(ctx context.Context, query ActivityQuery) (int64, error) {
	p, err := activityParams(query)
	if err != nil {
		return 0, err
	}
	return s.q.CountActivityEvents(ctx, sqlite.CountActivityEventsParams{Advanced: p.Advanced, UntilMs: p.UntilMs, TypesJson: p.TypesJson, DevicesJson: p.DevicesJson, RoomsJson: p.RoomsJson, ScenesJson: p.ScenesJson, AutomationsJson: p.AutomationsJson, WebhooksJson: p.WebhooksJson, EffectsJson: p.EffectsJson, SinceMs: p.SinceMs, BeforeID: p.BeforeID, AfterID: p.AfterID, Search: p.Search, LabelsJson: p.LabelsJson})
}

// QueryActivityEvents returns newest rows first for history and earliest rows first for replay.
func (s *DB) QueryActivityEvents(ctx context.Context, query ActivityQuery) ([]ActivityEvent, error) {
	params, err := activityParams(query)
	if err != nil {
		return nil, err
	}
	var rows []sqlite.ActivityEvent
	if query.After != nil {
		rows, err = s.q.ReplayActivityEvents(ctx, sqlite.ReplayActivityEventsParams(params))
	} else {
		rows, err = s.q.QueryActivityEvents(ctx, params)
	}
	if err != nil {
		return nil, fmt.Errorf("query activity events: %w", err)
	}

	var events []ActivityEvent
	for _, r := range rows {
		events = append(events, ActivityEvent{
			ID:          r.ID,
			Type:        r.Type,
			Timestamp:   r.Timestamp,
			PayloadJSON: r.PayloadJson,
			Detail:      r.Detail != 0, EffectID: r.EffectID, EffectName: r.EffectName, RunID: r.RunID,
			DeviceID:       r.DeviceID,
			DeviceName:     r.DeviceName,
			DeviceType:     r.DeviceType,
			RoomID:         r.RoomID,
			RoomName:       r.RoomName,
			SceneID:        r.SceneID,
			SceneName:      r.SceneName,
			AutomationID:   r.AutomationID,
			AutomationName: r.AutomationName,
			WebhookID:      r.WebhookID,
			WebhookName:    r.WebhookName,
		})
	}
	return events, nil
}

// PruneActivityEventsOlderThan deletes activity events with timestamp < cutoff and
// returns the number of rows removed.
func (s *DB) PruneActivityEventsOlderThan(ctx context.Context, cutoff time.Time) (int64, error) {
	n, err := s.q.PruneActivityEventsOlderThan(ctx, cutoff.UnixMilli())
	if err != nil {
		return 0, fmt.Errorf("prune activity events: %w", err)
	}
	return n, nil
}

// marshalStringArray always emits a JSON array literal (even for empty/nil
// input). The query's json_each gate relies on "[]" meaning "match all".
func marshalStringArray(values []string) (string, error) {
	if values == nil {
		return "[]", nil
	}
	b, err := json.Marshal(values)
	if err != nil {
		return "", err
	}
	return string(b), nil
}

// Matches applies the history filters to a freshly recorded event.
func (q ActivityQuery) Matches(e ActivityEvent) bool {
	if !q.Advanced && (e.Detail || slices.Contains([]string{"command.requested", "command.dispatched", "command.confirmed", "automation.node_activated"}, e.Type)) {
		return false
	}
	if q.Since != nil && e.Timestamp.Before(*q.Since) || q.Until != nil && !e.Timestamp.Before(*q.Until) || q.Before != nil && e.ID >= *q.Before || q.After != nil && e.ID <= *q.After {
		return false
	}
	match := func(filters []string, id *string) bool {
		return len(filters) == 0 || id != nil && slices.Contains(filters, *id)
	}
	if !match(q.Types, &e.Type) || !match(q.Devices, e.DeviceID) || !match(q.Rooms, e.RoomID) || !match(q.Automations, e.AutomationID) || !match(q.Scenes, e.SceneID) || !match(q.Effects, e.EffectID) || !match(q.Webhooks, e.WebhookID) {
		return false
	}
	if q.Search == "" || slices.Contains(q.Labels, e.Type) {
		return true
	}
	values := []string{e.Type}
	for _, ptr := range []*string{e.DeviceName, e.RoomName, e.SceneName, e.AutomationName, e.WebhookName, e.EffectName} {
		if ptr != nil {
			values = append(values, *ptr)
		}
	}
	return strings.Contains(strings.ToLower(strings.Join(append(values, e.PayloadJSON), " ")), strings.ToLower(q.Search))
}

type ActivityReadingsQuery struct {
	Devices           []string
	Field, Comparison string
	Threshold         float64
	From, To          time.Time
	Before            int64
	Limit             int
}

type ActivityReadings struct {
	Sources, Matches int
	Min, Max         float64
	Rows             []StateHistoryPoint
}

func (s *DB) ActivityReadings(ctx context.Context, q ActivityReadingsQuery) (ActivityReadings, error) {
	ids, err := marshalStringArray(q.Devices)
	if err != nil {
		return ActivityReadings{}, err
	}
	rows, err := s.q.ActivityReadings(ctx, sqlite.ActivityReadingsParams{Comparison: q.Comparison, Threshold: q.Threshold, Devices: ids, Field: q.Field, StartAt: sampleBoundary(q.From), EndAt: sampleBoundary(q.To), BeforeID: q.Before, PageSize: int64(q.Limit)})
	if err != nil {
		return ActivityReadings{}, err
	}
	var page ActivityReadings
	for _, row := range rows {
		page.Sources = int(row.Sources)
		page.Matches = int(row.Matches)
		page.Min = row.Minimum
		page.Max = row.Maximum
		if row.SampleID == 0 {
			continue
		}
		t, err := time.Parse(time.RFC3339Nano, row.AtTime)
		if err != nil {
			return ActivityReadings{}, err
		}
		page.Rows = append(page.Rows, StateHistoryPoint{ID: row.SampleID, DeviceID: device.DeviceID(row.SourceID), Field: q.Field, At: t, NumericValue: &row.Reading})
	}
	return page, nil
}

type ActivityStateGap struct {
	DeviceID         string
	Offline, Resumed time.Time
	Value            string
}

func (s *DB) ActivityStateGaps(ctx context.Context, devices []string, field string, from, until time.Time) ([]ActivityStateGap, error) {
	ids, err := marshalStringArray(devices)
	if err != nil {
		return nil, err
	}
	rows, err := s.q.ActivityStateGaps(ctx, sqlite.ActivityStateGapsParams{Devices: ids, Field: field, StartMs: from.UnixMilli(), EndMs: until.UnixMilli()})
	if err != nil {
		return nil, err
	}
	gaps := make([]ActivityStateGap, 0, len(rows))
	for _, r := range rows {
		gaps = append(gaps, ActivityStateGap{DeviceID: r.SourceID, Offline: time.UnixMilli(r.OfflineMs), Resumed: time.UnixMilli(r.ResumedMs), Value: r.StateValue})
	}
	return gaps, nil
}

func (s *DB) ActivityRecordedFields(ctx context.Context, fields []string) (map[device.DeviceID][]string, error) {
	encoded, err := marshalStringArray(fields)
	if err != nil {
		return nil, err
	}
	rows, err := s.q.ActivityRecordedFields(ctx, encoded)
	if err != nil {
		return nil, err
	}
	byDevice := make(map[device.DeviceID][]string)
	for _, row := range rows {
		byDevice[row.DeviceID] = append(byDevice[row.DeviceID], row.FieldName)
	}
	return byDevice, nil
}
