package store

import (
	"context"
	"testing"
	"time"
)

func strPtr(s string) *string { return &s }

func TestInsertAndQueryActivityEvent(t *testing.T) {
	s := newTestStore(t)
	ctx := context.Background()

	now := time.Now().UTC().Truncate(time.Second)
	e, err := s.InsertActivityEvent(ctx, InsertActivityEventParams{
		Type:        "device.state_changed",
		Timestamp:   now,
		PayloadJSON: `{"on":true,"brightness":200}`,
		DeviceID:    strPtr("dev-1"),
		DeviceName:  strPtr("Kitchen light"),
		DeviceType:  strPtr("light"),
		RoomID:      strPtr("room-1"),
		RoomName:    strPtr("Kitchen"),
	})
	if err != nil {
		t.Fatalf("insert: %v", err)
	}
	if e.ID == 0 {
		t.Fatal("expected non-zero ID")
	}

	events, err := s.QueryActivityEvents(ctx, ActivityQuery{Limit: 10})
	if err != nil {
		t.Fatalf("query: %v", err)
	}
	if len(events) != 1 {
		t.Fatalf("expected 1 event, got %d", len(events))
	}
	got := events[0]
	if got.Type != "device.state_changed" || got.PayloadJSON != `{"on":true,"brightness":200}` {
		t.Errorf("unexpected row: %+v", got)
	}
	if got.DeviceID == nil || *got.DeviceID != "dev-1" {
		t.Errorf("device_id: got %v", got.DeviceID)
	}
	if got.RoomName == nil || *got.RoomName != "Kitchen" {
		t.Errorf("room_name: got %v", got.RoomName)
	}
}

func TestQueryActivityFilters(t *testing.T) {
	s := newTestStore(t)
	ctx := context.Background()

	base := time.Now().UTC().Truncate(time.Second)
	insert := func(typ string, offset time.Duration, devID *string, roomID *string) {
		_, err := s.InsertActivityEvent(ctx, InsertActivityEventParams{
			Type:        typ,
			Timestamp:   base.Add(offset),
			PayloadJSON: `null`,
			DeviceID:    devID,
			RoomID:      roomID,
		})
		if err != nil {
			t.Fatalf("insert: %v", err)
		}
	}

	insert("device.state_changed", -time.Minute, strPtr("d1"), strPtr("r1"))
	insert("device.state_changed", -2*time.Hour, strPtr("d2"), strPtr("r2"))
	insert("command.requested", -time.Second, strPtr("d1"), strPtr("r1"))
	insert("scene.applied", -time.Second, nil, nil)
	insert("automation.node_activated", -time.Second, nil, nil)

	// Default (advanced=false) hides command.requested and automation.node_activated.
	events, err := s.QueryActivityEvents(ctx, ActivityQuery{Limit: 10})
	if err != nil {
		t.Fatalf("query default: %v", err)
	}
	if len(events) != 3 {
		t.Errorf("default view: expected 3, got %d", len(events))
	}
	for _, e := range events {
		if e.Type == "command.requested" || e.Type == "automation.node_activated" {
			t.Errorf("default view leaked internal type %q", e.Type)
		}
	}

	// Advanced shows everything.
	events, err = s.QueryActivityEvents(ctx, ActivityQuery{Limit: 10, Advanced: true})
	if err != nil {
		t.Fatalf("query advanced: %v", err)
	}
	if len(events) != 5 {
		t.Errorf("advanced view: expected 5, got %d", len(events))
	}

	// Filter by device.
	events, err = s.QueryActivityEvents(ctx, ActivityQuery{Limit: 10, Advanced: true, Devices: []string{"d1"}})
	if err != nil {
		t.Fatalf("query device: %v", err)
	}
	if len(events) != 2 {
		t.Errorf("device d1 filter: expected 2, got %d", len(events))
	}

	// Filter by room.
	events, err = s.QueryActivityEvents(ctx, ActivityQuery{Limit: 10, Advanced: true, Rooms: []string{"r2"}})
	if err != nil {
		t.Fatalf("query room: %v", err)
	}
	if len(events) != 1 {
		t.Errorf("room r2 filter: expected 1, got %d", len(events))
	}

	// Filter by since (excludes the 2h-ago event).
	since := base.Add(-time.Hour)
	events, err = s.QueryActivityEvents(ctx, ActivityQuery{Limit: 10, Advanced: true, Since: &since})
	if err != nil {
		t.Fatalf("query since: %v", err)
	}
	if len(events) != 4 {
		t.Errorf("since filter: expected 4, got %d", len(events))
	}

	// Filter by types.
	events, err = s.QueryActivityEvents(ctx, ActivityQuery{Limit: 10, Advanced: true, Types: []string{"scene.applied"}})
	if err != nil {
		t.Fatalf("query types: %v", err)
	}
	if len(events) != 1 || events[0].Type != "scene.applied" {
		t.Errorf("types filter: got %+v", events)
	}
}

func TestActivityBeforeCursor(t *testing.T) {
	s := newTestStore(t)
	ctx := context.Background()

	base := time.Now().UTC().Truncate(time.Second)
	var ids []int64
	for i := 0; i < 12; i++ {
		e, err := s.InsertActivityEvent(ctx, InsertActivityEventParams{
			Type:        "device.state_changed",
			Timestamp:   base.Add(time.Duration(i%3) * time.Millisecond),
			PayloadJSON: "null",
		})
		if err != nil {
			t.Fatalf("insert %d: %v", i, err)
		}
		ids = append(ids, e.ID)
	}

	first, err := s.QueryActivityEvents(ctx, ActivityQuery{Limit: 5})
	if err != nil {
		t.Fatalf("first page: %v", err)
	}
	if len(first) != 5 {
		t.Fatalf("first page: expected 5, got %d", len(first))
	}
	for i, event := range first {
		if want := ids[len(ids)-1-i]; event.ID != want {
			t.Fatalf("cursor order with overlapping timestamps: got %d, want %d", event.ID, want)
		}
	}
	oldestOnFirstPage := first[len(first)-1].ID

	second, err := s.QueryActivityEvents(ctx, ActivityQuery{Limit: 5, Before: &oldestOnFirstPage})
	if err != nil {
		t.Fatalf("second page: %v", err)
	}
	if len(second) != 5 {
		t.Fatalf("second page: expected 5, got %d", len(second))
	}

	// No overlap between pages.
	seen := map[int64]bool{}
	for _, e := range first {
		seen[e.ID] = true
	}
	for _, e := range second {
		if seen[e.ID] {
			t.Errorf("page overlap: id %d appears in both pages", e.ID)
		}
	}

	// Every row on page 2 is older (smaller id) than the oldest on page 1.
	for _, e := range second {
		if e.ID >= oldestOnFirstPage {
			t.Errorf("second page id %d not strictly before cursor %d", e.ID, oldestOnFirstPage)
		}
	}
}

func TestPruneActivityEventsOlderThan(t *testing.T) {
	s := newTestStore(t)
	ctx := context.Background()

	base := time.Now().UTC().Truncate(time.Second)
	for i, offset := range []time.Duration{-10 * 24 * time.Hour, -5 * 24 * time.Hour, -1 * time.Hour} {
		_, err := s.InsertActivityEvent(ctx, InsertActivityEventParams{
			Type: "device.state_changed", Timestamp: base.Add(offset),
			PayloadJSON: "null", DeviceID: strPtr("d" + string(rune('1'+i))),
		})
		if err != nil {
			t.Fatalf("insert: %v", err)
		}
	}

	cutoff := base.Add(-7 * 24 * time.Hour)
	n, err := s.PruneActivityEventsOlderThan(ctx, cutoff)
	if err != nil {
		t.Fatalf("prune: %v", err)
	}
	if n != 1 {
		t.Errorf("pruned: expected 1, got %d", n)
	}

	remaining, err := s.QueryActivityEvents(ctx, ActivityQuery{Limit: 10})
	if err != nil {
		t.Fatalf("query remaining: %v", err)
	}
	if len(remaining) != 2 {
		t.Errorf("remaining: expected 2, got %d", len(remaining))
	}
}

func TestActivityReplayReturnsEarliestUnseenEvents(t *testing.T) {
	s := newTestStore(t)
	ids := []int64{}
	for i := 0; i < 12; i++ {
		event, err := s.InsertActivityEvent(t.Context(), InsertActivityEventParams{Type: "device.action_fired", Timestamp: time.Now(), PayloadJSON: `{"action":"on_press"}`})
		if err != nil {
			t.Fatal(err)
		}
		ids = append(ids, event.ID)
	}
	cursor := ids[2]
	rows, err := s.QueryActivityEvents(t.Context(), ActivityQuery{After: &cursor, Limit: 3})
	if err != nil {
		t.Fatal(err)
	}
	if len(rows) != 3 || rows[0].ID != ids[3] || rows[2].ID != ids[5] {
		t.Fatalf("replay=%+v", rows)
	}
}

func TestActivitySearchBeforeLimitAndEffectGrouping(t *testing.T) {
	s := newTestStore(t)
	ctx := context.Background()
	now := time.Now().UTC().Truncate(time.Second)
	insert := func(typ string, run *string, detail bool) ActivityEvent {
		row, err := s.InsertActivityEvent(ctx, InsertActivityEventParams{Type: typ, Timestamp: now, RunID: run, Detail: detail, DeviceID: strPtr("lamp"), RoomID: strPtr("studio"), EffectName: strPtr("Sunset"), EffectID: strPtr("a"), PayloadJSON: "{}"})
		if err != nil {
			t.Fatal(err)
		}
		return row
	}
	start := insert("effect.started", strPtr("r"), false)
	end := insert("effect.ended", strPtr("r"), false)
	insert("device.state_changed", nil, true)
	insert("command.dispatched", nil, false)
	q := ActivityQuery{Search: "SunSet", Devices: []string{"other", "lamp"}, Effects: []string{"a"}, Rooms: []string{"studio"}, Limit: 1}
	rows, err := s.QueryActivityEvents(ctx, q)
	if err != nil || len(rows) != 1 || rows[0].ID != end.ID || !q.Matches(end) {
		t.Fatalf("filtered events %+v: %v", rows, err)
	}
	count, err := s.CountActivityEvents(ctx, q)
	if err != nil || count != 1 {
		t.Fatalf("grouped count %d: %v", count, err)
	}
	q.Types = []string{"effect.started"}
	rows, err = s.QueryActivityEvents(ctx, q)
	if err != nil || len(rows) != 1 || rows[0].ID != start.ID {
		t.Fatalf("explicit start search %+v: %v", rows, err)
	}
	q.Types = nil
	q.Advanced = true
	q.Before = &end.ID
	rows, err = s.QueryActivityEvents(ctx, q)
	if err != nil || len(rows) != 1 || rows[0].ID != start.ID {
		t.Fatalf("advanced page %+v: %v", rows, err)
	}
	q.Before = nil
	count, err = s.CountActivityEvents(ctx, q)
	if err != nil || count != 4 {
		t.Fatalf("raw count %d: %v", count, err)
	}
}

func TestActivityReconnectUsesFirstReportedField(t *testing.T) {
	s := newTestStore(t)
	ctx := context.Background()
	start := time.Now().UTC().Truncate(time.Second)
	for i, payload := range []string{"false", "true", `{"state":{"battery":80}}`, `{"state":{"contact":false}}`, `{"state":{"contact":true}}`} {
		typ := "device.availability_changed"
		if i >= 2 {
			typ = "device.state_changed"
		}
		if _, err := s.InsertActivityEvent(ctx, InsertActivityEventParams{Type: typ, DeviceID: strPtr("door"), PayloadJSON: payload, Timestamp: start.Add(time.Duration(i) * time.Minute)}); err != nil {
			t.Fatal(err)
		}
	}
	gaps, err := s.ActivityStateGaps(ctx, []string{"door"}, "contact", start.Add(time.Minute), start.Add(5*time.Minute))
	if err != nil || len(gaps) != 1 || !gaps[0].Resumed.Equal(start.Add(3*time.Minute)) || gaps[0].Value != "0" {
		t.Fatalf("gaps %+v: %v", gaps, err)
	}
}
