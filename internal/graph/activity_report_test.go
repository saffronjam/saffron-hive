package graph

import (
	"net/url"
	"slices"
	"testing"
	"time"

	"github.com/99designs/gqlgen/graphql"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/store"
)

func TestActivityWeekAndLink(t *testing.T) {
	loc, err := time.LoadLocation("Europe/Stockholm")
	if err != nil {
		t.Fatal(err)
	}
	start, end, err := activityPeriod("last-week", time.Date(2026, 3, 31, 9, 0, 0, 0, loc))
	if err != nil || start.Day() != 23 || end.Day() != 30 || end.Sub(start) != 167*time.Hour {
		t.Fatalf("week %v to %v: %v", start, end, err)
	}
	link := activityLink(activitySearch{
		ActivityQuery: store.ActivityQuery{Devices: []string{"door:1", "door 2"}, Since: &start, Until: end, Search: "hall & door"},
		deviceTypes:   []string{"sensor"}, roles: []string{"door"}, capabilities: []string{"contact"},
	}, []*model.ActivityCondition{{Field: "contact", Comparison: "EQ", Values: []string{"false"}}})
	u, err := url.Parse(link)
	if err != nil || u.Path != "/activity" || u.Query().Get("q") != "hall & door" {
		t.Fatalf("link %q: %v", link, err)
	}
	for _, v := range []string{"role:door", "device-type:sensor", "capability:contact", "device:door:1", "device:door 2", "from:2026-03-22T23:00:00Z", "to:2026-03-29T22:00:00Z", "field:contact", "op:EQ", "value:false", "advanced:false"} {
		if !slices.Contains(u.Query()["filter"], v) {
			t.Fatalf("missing %q in %s", v, link)
		}
	}
}

func TestActivityPeriodsDistinguishOpenFromOpened(t *testing.T) {
	start := time.Date(2026, 12, 1, 0, 0, 0, 0, time.UTC)
	at := func(n int) time.Time { return start.Add(time.Duration(n) * time.Minute) }
	point := func(n int, closed float64) store.StateHistoryPoint {
		return store.StateHistoryPoint{At: at(n), DeviceID: "door", Field: "contact", NumericValue: device.Ptr(closed), Anchor: n == 0}
	}
	points := []store.StateHistoryPoint{point(0, 0), point(1, 0), point(2, 1), point(4, 0), point(12, 0)}
	names := map[string]string{"door": "Apartment"}
	offline := []store.ActivityStateGap{{Offline: at(5), DeviceID: "door", Resumed: at(6), Value: "0"}}
	run := func(op model.ActivityComparison, cursor *string) *model.ActivityReport {
		report := &model.ActivityReport{Since: start, Until: at(10)}
		conditions, err := activityCriteria([]*model.ActivityCondition{{Field: "contact", Comparison: op, Values: []string{"false"}}})
		if err != nil {
			t.Fatal(err)
		}
		if err := statePeriods(report, conditions, names, appendActivityGaps(slices.Clone(points), "contact", offline, start), cursor, 2); err != nil {
			t.Fatal(err)
		}
		return report
	}
	a := run("EQ", nil)
	if a.Count != 3 || a.MatchingDevices != 1 || a.ActiveAtEnd != 1 || a.Transitions != 1 || a.DurationSeconds != 420 || !a.Incomplete || !a.Items[0].Ongoing || a.Next == nil {
		t.Fatalf("open: %+v", a)
	}
	b := run("EQ", a.Next)
	if len(b.Items) != 1 || !b.Items[0].Carried || !b.Items[0].Start.Equal(start) || b.DurationSeconds != a.DurationSeconds {
		t.Fatalf("page 2: %+v", b)
	}
	c := run("ENTER", nil)
	if c.Count != 1 || c.DurationSeconds != 60 || !c.Items[0].Start.Equal(at(4)) {
		t.Fatalf("opened: %+v", c)
	}
}

func TestActivityRejectsInvalidComparisons(t *testing.T) {
	for _, c := range []model.ActivityCondition{{Field: "temperature", Comparison: "ENTER", Values: []string{"25"}}, {Field: "contact", Comparison: "GT", Values: []string{"true"}}, {Field: "contact", Comparison: "EQ", Values: []string{"open"}}, {Field: "temperature", Comparison: "GT", Values: []string{"NaN"}}, {Field: "unknown", Comparison: "ANY"}} {
		if _, err := validateActivityCondition(&c); err == nil {
			t.Errorf("accepted %+v", c)
		}
	}
}

func TestActivityDeviceCategories(t *testing.T) {
	reader := newMockStateReader()
	light := device.ControlledLoadRoleLight
	power := device.Capability{Name: device.CapOnOff}
	reader.devices = []device.Device{
		{ID: "lamp", Type: device.Light, Capabilities: []device.Capability{power, {Name: device.CapBrightness}}},
		{ID: "lava", Type: device.Plug, Roles: device.DeviceRoles{ControlledLoad: &light}, Capabilities: []device.Capability{power}},
		{ID: "ac", Type: device.Climate, Capabilities: []device.Capability{power}},
		{ID: "gone", Type: device.Light, Detached: true, Capabilities: []device.Capability{power}},
	}
	db := newMockStore()
	r := &Resolver{StateReader: reader, Store: db}
	ctx := t.Context()
	catalog, err := r.activityCatalog(ctx)
	if err != nil {
		t.Fatal(err)
	}
	for _, key := range []string{"role:light", "device-type:plug", "capability:brightness"} {
		if !slices.ContainsFunc(catalog.Sources, func(o *model.ActivityOption) bool {
			return o.Kind+":"+o.ID == key && slices.Contains(o.Fields, "on")
		}) {
			t.Errorf("missing selector %s with power history", key)
		}
	}
	for _, tc := range []struct {
		filter model.ActivityFilter
		want   []string
	}{
		{model.ActivityFilter{Roles: graphql.OmittableOf([]string{"light"})}, []string{"lamp", "lava"}},
		{model.ActivityFilter{DeviceTypes: graphql.OmittableOf([]string{"light", "climate"})}, []string{"ac", "lamp"}},
		{model.ActivityFilter{Roles: graphql.OmittableOf([]string{"light"}), Capabilities: graphql.OmittableOf([]string{"brightness"})}, []string{"lamp"}},
		{model.ActivityFilter{Devices: graphql.OmittableOf([]string{"lava", "ac"}), Roles: graphql.OmittableOf([]string{"light"})}, []string{"lava"}},
		{model.ActivityFilter{DeviceTypes: graphql.OmittableOf([]string{"plug"}), Capabilities: graphql.OmittableOf([]string{"brightness"})}, nil},
	} {
		q, err := r.activityQuery(ctx, &tc.filter)
		if err != nil {
			t.Fatal(err)
		}
		events, ok := q.eventFilter(reader)
		slices.Sort(events.Devices)
		if ok != (len(tc.want) > 0) || !slices.Equal(events.Devices, tc.want) {
			t.Fatalf("events %v, enabled %v, want %v", events.Devices, ok, tc.want)
		}
		names, err := r.activityDevices(ctx, q, []string{"on"})
		if err != nil || len(names) != len(tc.want) {
			t.Fatalf("history %v: %v", names, err)
		}
		for _, d := range reader.devices {
			id := string(d.ID)
			_, history := names[id]
			live := q.matchesEvent(reader, store.ActivityEvent{DeviceID: &id})
			if live != slices.Contains(tc.want, id) || live != history {
				t.Fatalf("history %v, live %v for %s, expected %v", history, live, id, tc.want)
			}
		}
	}
}

func TestActivityLightCountsBeforePagination(t *testing.T) {
	reader := newMockStateReader()
	power := []device.Capability{{Name: device.CapOnOff}}
	reader.devices = []device.Device{
		{ID: "lamp", Type: device.Light, Capabilities: power},
		{ID: "lava", Type: device.Light, Capabilities: power},
		{ID: "ac", Type: device.Climate, Capabilities: power},
	}
	db := newMockStore()
	r := &Resolver{StateReader: reader, Store: db}
	start := time.Now().UTC().Add(-time.Hour)
	end := start.Add(30 * time.Minute)
	for _, id := range []device.DeviceID{"lamp", "lava", "ac"} {
		db.stateSamples = append(db.stateSamples, store.StateHistoryPoint{DeviceID: id, At: start, Field: "on", NumericValue: device.Ptr(1.0)})
	}
	db.stateSamples = append(db.stateSamples, store.StateHistoryPoint{DeviceID: "lamp", At: start.Add(time.Minute), Field: "on", NumericValue: device.Ptr(0.0)})
	filter := model.ActivityFilter{
		Roles: graphql.OmittableOf([]string{"light"}),
		Since: graphql.OmittableOf(&start), Until: graphql.OmittableOf(&end),
		Limit: graphql.OmittableOf(device.Ptr(1)),
	}
	report, err := r.activityReport(t.Context(), filter, []*model.ActivityCondition{{Field: "on", Comparison: "EQ", Values: []string{"true"}}}, nil)
	if err != nil {
		t.Fatal(err)
	}
	if report.MatchingDevices != 2 || report.ActiveAtEnd != 1 || len(report.Items) != 1 || report.Next == nil {
		t.Fatalf("report: %+v", report)
	}
}

func TestActivityOverlap(t *testing.T) {
	ctx := t.Context()
	start := time.Now().UTC().Truncate(time.Second).Add(-time.Hour)
	at := func(n int) time.Time { return start.Add(time.Duration(n) * time.Minute) }
	until := at(20)
	reader := newMockStateReader()
	db := newMockStore()
	r := &Resolver{StateReader: reader, Store: db}
	for _, id := range []device.DeviceID{"lamp", "other"} {
		reader.devices = append(reader.devices, device.Device{ID: id, Type: device.Light, Capabilities: []device.Capability{{Name: device.CapOnOff}, {Name: device.CapBrightness}, {Name: device.CapColorTemp}}})
	}
	point := func(id device.DeviceID, n int, field string, value float64) {
		db.stateSamples = append(db.stateSamples, store.StateHistoryPoint{At: at(n), DeviceID: id, Field: field, NumericValue: &value, Anchor: n == 0})
	}
	point("lamp", 0, "on", 0)
	point("lamp", 0, "brightness", 190)
	point("lamp", 0, "colorTemp", 260)
	point("other", 0, "brightness", 240)
	point("other", 0, "on", 0)
	point("other", 0, "colorTemp", 220)
	point("lamp", 2, "on", 1)
	point("lamp", 2, "brightness", 127)
	point("lamp", 3, "brightness", 150)
	point("lamp", 4, "brightness", 190)
	point("lamp", 5, "colorTemp", 301)
	point("lamp", 6, "on", 0)
	point("lamp", 7, "colorTemp", 280)
	point("lamp", 8, "brightness", 200)
	point("lamp", 8, "on", 1)
	point("lamp", 12, "brightness", 220)
	point("lamp", 15, "brightness", 130)
	point("lamp", 20, "on", 0)
	filter := model.ActivityFilter{Since: graphql.OmittableOf(&start), Until: graphql.OmittableOf(&until), Limit: graphql.OmittableOf(device.Ptr(1))}
	conditions := []*model.ActivityCondition{
		{Field: "on", Comparison: "EQ", Values: []string{"true"}},
		{Field: "brightness", Comparison: "GT", Values: []string{"127"}},
		{Field: "colorTemp", Comparison: "LTE", Values: []string{"300"}},
		{Field: "brightness", Comparison: "LTE", Values: []string{"200"}},
	}
	run := func(cursor *string) *model.ActivityReport {
		report, err := r.activityReport(ctx, filter, conditions, cursor)
		if err != nil {
			t.Fatal(err)
		}
		if len(report.Items) != 1 {
			t.Fatalf("expected one row, got %+v", report)
		}
		return report
	}
	a := run(nil)
	if a.Count != 3 || a.MatchingDevices != 1 || a.ActiveAtEnd != 1 || a.Transitions != 3 || a.DurationSeconds != 11*60 || a.Next == nil || a.Incomplete || !a.Items[0].Start.Equal(at(15)) || !a.Items[0].Ongoing {
		t.Fatalf("summary %+v", a)
	}
	u, err := url.Parse(a.Href)
	if err != nil {
		t.Fatal(err)
	}
	chips := u.Query()["filter"]
	if !slices.Equal(chips[2:len(chips)-1], []string{"field:on", "op:EQ", "value:true", "field:brightness", "op:GT", "value:127", "field:colorTemp", "op:LTE", "value:300", "field:brightness", "op:LTE", "value:200"}) {
		t.Fatalf("wrong link %s", a.Href)
	}
	b := run(a.Next)
	if !b.Items[0].Start.Equal(at(8)) || !b.Items[0].End.Equal(at(12)) || b.Next == nil {
		t.Fatalf("second match %+v", b.Items[0])
	}
	c := run(b.Next)
	row := c.Items[0]
	if c.Next != nil || !row.Start.Equal(at(3)) || !row.End.Equal(at(5)) || len(row.Values) != 3 || row.Values[1].Field != "brightness" || row.Values[1].Value != "150" || row.Values[1].Maximum == nil || *row.Values[1].Maximum != 190 {
		t.Fatalf("first match %+v", row)
	}
	conditions[0].Comparison = "ENTER"
	d := run(nil)
	if d.Count != 1 || !d.Items[0].Start.Equal(at(8)) || d.DurationSeconds != 4*60 {
		t.Fatalf("transition %+v", d)
	}
	conditions[3].Values = []string{"oops"}
	if _, err := r.activityReport(ctx, filter, conditions, nil); err == nil {
		t.Fatal("expected invalid threshold error")
	}
}

func TestActivityOverlapWaitsForEveryReadingAfterReconnection(t *testing.T) {
	start := time.Now().UTC().Truncate(time.Second)
	at := func(n int) time.Time { return start.Add(time.Duration(n) * time.Minute) }
	report := &model.ActivityReport{Since: start, Until: at(15)}
	criteria, err := activityCriteria([]*model.ActivityCondition{
		{Field: "temperature", Comparison: "LT", Values: []string{"22"}},
		{Field: "humidity", Comparison: "GT", Values: []string{"50"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	points := []store.StateHistoryPoint{
		{DeviceID: "hall", Field: "temperature", At: start, Anchor: true, NumericValue: device.Ptr(21.0)},
		{DeviceID: "hall", Field: "humidity", At: at(1), NumericValue: device.Ptr(60.0)},
		{DeviceID: "hall", Field: "temperature", At: at(12), NumericValue: device.Ptr(22.0)},
	}
	for field, resume := range map[string]struct {
		at    int
		value string
	}{
		"temperature": {5, "21.5"}, "humidity": {8, "64"},
	} {
		points = appendActivityGaps(points, field, []store.ActivityStateGap{{DeviceID: "hall", Offline: at(3), Resumed: at(resume.at), Value: resume.value}}, start)
	}
	if err := statePeriods(report, criteria, map[string]string{"hall": "Hall"}, points, nil, 10); err != nil {
		t.Fatal(err)
	}
	if report.Count != 2 || report.DurationSeconds != 6*60 || !report.Incomplete || report.Transitions != 0 || report.ActiveAtEnd != 0 || !report.Items[0].Start.Equal(at(8)) || !report.Items[1].Start.Equal(at(1)) {
		t.Fatalf("incomplete coverage %+v", report)
	}
}
