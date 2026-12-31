package graph

import (
	"context"
	"fmt"
	"math"
	"net/url"
	"slices"
	"strconv"
	"strings"
	"time"

	"github.com/saffronjam/saffron-hive/internal/activity"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/history"
	"github.com/saffronjam/saffron-hive/internal/store"
)

func activityLink(q activitySearch, conditions []*model.ActivityCondition) string {
	v := url.Values{}
	add := func(key string, values ...string) {
		for _, val := range values {
			v.Add("filter", key+":"+val)
		}
	}
	add("type", q.Types...)
	add("device", q.Devices...)
	add("device-type", q.deviceTypes...)
	add("role", q.roles...)
	add("capability", q.capabilities...)
	add("room", q.Rooms...)
	add("scene", q.Scenes...)
	add("effect", q.Effects...)
	add("automation", q.Automations...)
	add("webhook", q.Webhooks...)
	if q.Search != "" {
		v.Set("q", q.Search)
		add("label", q.Labels...)
	}
	if q.Since != nil {
		add("from", q.Since.UTC().Format(time.RFC3339Nano))
	}
	if q.Until != nil {
		add("to", q.Until.UTC().Format(time.RFC3339Nano))
	}
	for _, condition := range conditions {
		add("field", condition.Field)
		add("op", string(condition.Comparison))
		add("value", condition.Values...)
	}
	add("advanced", strconv.FormatBool(q.Advanced))
	return "/activity?" + strings.ReplaceAll(v.Encode(), "+", "%20")
}

func validateActivityCondition(c *model.ActivityCondition) (float64, error) {
	if !history.IsKnownField(c.Field) || !c.Comparison.IsValid() {
		return 0, fmt.Errorf("unknown history field or comparison")
	}
	if c.Comparison == "ANY" && len(c.Values) == 0 {
		return 0, nil
	}
	if len(c.Values) == 0 || c.Comparison == "ANY" {
		return 0, fmt.Errorf("invalid number of values")
	}
	if history.IsStatefulField(c.Field) {
		if c.Comparison != "EQ" && c.Comparison != "NE" && c.Comparison != "ENTER" {
			return 0, fmt.Errorf("invalid state comparison")
		}
		for _, val := range c.Values {
			if val == "" || history.Kind(c.Field) == history.ValueKindBoolean && val != "true" && val != "false" {
				return 0, fmt.Errorf("invalid state value")
			}
		}
		return 0, nil
	}
	if c.Comparison == "ENTER" || len(c.Values) != 1 {
		return 0, fmt.Errorf("expected a single numeric threshold")
	}
	n, err := strconv.ParseFloat(c.Values[0], 64)
	if err != nil || math.IsNaN(n) || math.IsInf(n, 0) {
		return 0, fmt.Errorf("invalid threshold")
	}
	return n, nil
}

func (r *Resolver) activityDevices(ctx context.Context, q activitySearch, fields []string) (map[string]string, error) {
	members := map[string]bool{}
	if len(q.Rooms) > 0 {
		links, err := r.Store.ListTransitiveRoomDeviceMemberships(ctx)
		if err != nil {
			return nil, err
		}
		for _, link := range links {
			if slices.Contains(q.Rooms, link.RoomID) {
				members[link.DeviceID] = true
			}
		}
	}
	recorded, err := r.Store.ActivityRecordedFields(ctx, fields)
	if err != nil {
		return nil, err
	}
	names := map[string]string{}
	for _, d := range r.StateReader.ListDevices() {
		id := string(d.ID)
		if !q.includes(d) || len(q.Rooms) > 0 && !members[id] {
			continue
		}
		available := deviceFields(d, recorded[d.ID])
		if len(q.Devices) == 0 && slices.ContainsFunc(fields, func(field string) bool { return !slices.Contains(available, field) }) {
			continue
		}
		if q.Search != "" && !strings.Contains(strings.ToLower(d.DisplayName()), strings.ToLower(q.Search)) {
			continue
		}
		names[id] = d.DisplayName()
	}
	return names, nil
}

func (r *Resolver) activityReport(ctx context.Context, f model.ActivityFilter, conditions []*model.ActivityCondition, cursor *string) (*model.ActivityReport, error) {
	q, err := r.activityQuery(ctx, &f)
	if err != nil {
		return nil, err
	}
	settings, _, err := r.activitySettings(ctx)
	if err != nil {
		return nil, err
	}
	key, days := activity.RetentionSettingKey, activity.DefaultRetentionDays
	if len(conditions) > 0 {
		key, days = history.RetentionSettingKey, history.DefaultRetentionDays
	}
	if n, err := strconv.Atoi(settings[key]); err == nil && n > 0 {
		days = n
	}
	now := time.Now().UTC().Truncate(time.Millisecond)
	until := now
	if q.Until != nil {
		until = *q.Until
	}
	earliest := now.AddDate(0, 0, -days)
	since := earliest
	if q.Since != nil {
		since = *q.Since
	} else if len(conditions) > 0 {
		since = until.AddDate(0, 0, -7)
	}
	if !since.Before(until) {
		return nil, fmt.Errorf("invalid time range")
	}
	q.Since = &since
	q.Until = &until
	report := &model.ActivityReport{Since: since, Until: until, Href: activityLink(q, conditions), Incomplete: since.Before(earliest.Add(-time.Minute)) || until.After(now)}
	if len(conditions) == 0 {
		if events, ok := q.eventFilter(r.StateReader); ok {
			count, err := r.Store.CountActivityEvents(ctx, events)
			if err != nil {
				return nil, err
			}
			report.Count = int(count)
		}
		report.Answer = fmt.Sprintf("%d matching events.", report.Count)
	} else {
		if len(q.Types)+len(q.Automations)+len(q.Effects)+len(q.Webhooks)+len(q.Scenes) > 0 {
			return nil, fmt.Errorf("select a device or room for state history")
		}
		criteria, err := activityCriteria(conditions)
		if err != nil {
			return nil, err
		}
		fields := criteria.fields()
		names, err := r.activityDevices(ctx, q, fields)
		if err != nil {
			return nil, err
		}
		ids := make([]string, 0, len(names))
		devices := make([]device.DeviceID, 0, len(names))
		for id := range names {
			ids = append(ids, id)
			devices = append(devices, device.DeviceID(id))
		}
		if !q.scoped() && (len(names) == 0 || len(q.Devices) > len(names)) {
			report.Incomplete = true
		}
		limit := min(q.Limit, 100)
		c := conditions[0]
		if len(conditions) == 1 && !history.IsStatefulField(c.Field) {
			before := int64(math.MaxInt64)
			if cursor != nil {
				before, err = strconv.ParseInt(*cursor, 10, 64)
				if err != nil || before <= 0 {
					return nil, fmt.Errorf("invalid reading cursor")
				}
			}
			matches, err := r.Store.ActivityReadings(ctx, store.ActivityReadingsQuery{Devices: ids, Field: c.Field, From: since, To: until, Threshold: criteria[0].threshold, Comparison: string(c.Comparison), Before: before, Limit: limit + 1})
			if err != nil {
				return nil, err
			}
			report.Count = matches.Matches
			report.Incomplete = report.Incomplete || matches.Sources < len(names)
			if matches.Matches > 0 {
				report.Minimum = &matches.Min
				report.Maximum = &matches.Max
			}
			for _, sample := range matches.Rows {
				if len(report.Items) == limit {
					report.Next = &report.Items[limit-1].ID
					break
				}
				id := string(sample.DeviceID)
				report.Items = append(report.Items, &model.ActivityItem{ID: strconv.FormatInt(sample.ID, 10), Name: names[id], DeviceID: id, Values: []*model.ActivityValue{{Field: c.Field, Value: strconv.FormatFloat(*sample.NumericValue, 'f', -1, 64)}}, Start: sample.At})
			}
			report.Answer = fmt.Sprintf("%d matching %s readings.", report.Count, c.Field)
			if report.Count > 0 {
				report.Answer += fmt.Sprintf(" Range %g–%g.", matches.Min, matches.Max)
			}
		} else {
			points, err := r.Store.QueryStateHistory(ctx, store.StateHistoryQuery{DeviceIDs: devices, Fields: fields, StatefulFields: fields, From: since, To: until})
			if err != nil {
				return nil, err
			}
			for _, field := range fields {
				gaps, err := r.Store.ActivityStateGaps(ctx, ids, field, since, until)
				if err != nil {
					return nil, err
				}
				points = appendActivityGaps(points, field, gaps, since)
			}
			if err = statePeriods(report, criteria, names, points, cursor, limit); err != nil {
				return nil, err
			}
			duration := (time.Duration(report.DurationSeconds * 1e9)).Round(time.Second)
			report.Answer = fmt.Sprintf("%d matching periods, %d transitions, %s in total.", report.Count, report.Transitions, duration)
			if len(conditions) == 1 && c.Field == "contact" && len(c.Values) == 1 && c.Values[0] == "false" && c.Comparison != "NE" {
				report.Answer = fmt.Sprintf("Recorded open for %s with %d confirmed openings.", duration, report.Transitions)
				if c.Comparison == "ENTER" {
					report.Answer = fmt.Sprintf("Recorded %d openings.", report.Transitions)
				}
			}
		}
	}
	if report.Count == 0 {
		report.Answer = "No matches recorded in this period."
		if report.Incomplete {
			report.Answer = "No matches in the available history."
		}
	}
	return report, nil
}
