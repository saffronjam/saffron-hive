package graph

import (
	"fmt"
	"math"
	"slices"
	"strconv"
	"strings"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/history"
	"github.com/saffronjam/saffron-hive/internal/store"
)

type activityCriterion struct {
	*model.ActivityCondition
	threshold float64
}

type periodConditions []activityCriterion

func activityCriteria(conditions []*model.ActivityCondition) (periodConditions, error) {
	criteria := make(periodConditions, len(conditions))
	for i, c := range conditions {
		threshold, err := validateActivityCondition(c)
		if err != nil {
			return nil, err
		}
		criteria[i] = activityCriterion{c, threshold}
	}
	return criteria, nil
}

func (criteria periodConditions) fields() []string {
	var fields []string
	for _, c := range criteria {
		if !slices.Contains(fields, c.Field) {
			fields = append(fields, c.Field)
		}
	}
	return fields
}

func (c activityCriterion) matches(v store.StateHistoryPoint) bool {
	if v.NumericValue == nil && v.TextValue == nil {
		return false
	}
	if c.Comparison == "ANY" {
		return true
	}
	if history.IsStatefulField(c.Field) {
		return slices.Contains(c.Values, stateValue(v)) != (c.Comparison == "NE")
	}
	if v.NumericValue == nil {
		return false
	}
	n := *v.NumericValue
	switch c.Comparison {
	case "EQ":
		return n == c.threshold
	case "NE":
		return n != c.threshold
	case "LT":
		return n < c.threshold
	case "LTE":
		return n <= c.threshold
	case "GT":
		return n > c.threshold
	case "GTE":
		return n >= c.threshold
	}
	return false
}

func stateValue(p store.StateHistoryPoint) string {
	if p.TextValue != nil {
		return *p.TextValue
	}
	if p.NumericValue != nil {
		return strconv.FormatBool(*p.NumericValue != 0)
	}
	return ""
}

func appendActivityGaps(points []store.StateHistoryPoint, field string, gaps []store.ActivityStateGap, since time.Time) []store.StateHistoryPoint {
	for _, gap := range gaps {
		at := gap.Offline
		if at.Before(since) {
			at = since
		}
		id := device.DeviceID(gap.DeviceID)
		points = append(points, store.StateHistoryPoint{DeviceID: id, Field: field, At: at})
		if gap.Value == "" {
			continue
		}
		resumed := store.StateHistoryPoint{DeviceID: id, Field: field, At: gap.Resumed}
		if history.Kind(field) == history.ValueKindText {
			resumed.TextValue = &gap.Value
		} else {
			n, err := strconv.ParseFloat(gap.Value, 64)
			if err != nil || math.IsInf(n, 0) || math.IsNaN(n) {
				continue
			}
			resumed.NumericValue = &n
		}
		points = append(points, resumed)
	}
	return points
}

type activitySpan struct {
	start   time.Time
	carried bool
	values  []*model.ActivityValue
	bounds  map[string][2]float64
}

func (s *activitySpan) observe(fields []string, current map[string]store.StateHistoryPoint) {
	for _, field := range fields {
		p := current[field]
		if history.IsStatefulField(field) {
			continue
		}
		n := *p.NumericValue
		lohi, ok := s.bounds[field]
		if !ok {
			lohi = [2]float64{n, n}
		}
		s.bounds[field] = [2]float64{min(lohi[0], n), max(lohi[1], n)}
	}
}

func (s *activitySpan) finish(report *model.ActivityReport, id, name string, end time.Time, ongoing bool) {
	if s == nil || !end.After(s.start) {
		return
	}
	for _, v := range s.values {
		if b, ok := s.bounds[v.Field]; ok {
			v.Value = strconv.FormatFloat(b[0], 'f', -1, 64)
			if b[1] != b[0] {
				v.Maximum = &b[1]
			}
		}
	}
	item := &model.ActivityItem{ID: id + "@" + strconv.FormatInt(s.start.UnixNano(), 10), DeviceID: id, Name: name, Start: s.start, End: &end, Carried: s.carried, Ongoing: ongoing, Values: s.values}
	report.Items = append(report.Items, item)
	if ongoing {
		report.ActiveAtEnd++
	}
	report.DurationSeconds += end.Sub(s.start).Seconds()
	if !s.carried {
		report.Transitions++
	}
}

func devicePeriods(report *model.ActivityReport, criteria periodConditions, fields []string, id, name string, points []store.StateHistoryPoint) {
	current := make(map[string]store.StateHistoryPoint, len(fields))
	var open *activitySpan
	initial := len(report.Items)
	if len(points) == 0 || points[0].At.After(report.Since) {
		report.Incomplete = true
	}
	for len(points) > 0 && points[0].At.Before(report.Until) {
		at := points[0].At
		changed := false
		transition := false
		// A report may update several fields at once. Evaluate the resulting snapshot only.
		for len(points) > 0 && points[0].At.Equal(at) {
			p := points[0]
			points = points[1:]
			prev, known := current[p.Field]
			if p.NumericValue == nil && p.TextValue == nil {
				delete(current, p.Field)
				changed = true
				report.Incomplete = true
				continue
			}
			if known && history.IsStatefulField(p.Field) && stateValue(prev) == stateValue(p) {
				continue
			}
			if known && !p.Anchor {
				if history.IsStatefulField(p.Field) {
					changed = true
				}
				transition = true
			} else {
				p.Anchor = true
			}
			current[p.Field] = p
		}
		matches := len(current) == len(fields)
		if !matches {
			report.Incomplete = true
		}
		entered := true
		for _, c := range criteria {
			p := current[c.Field]
			if !c.matches(p) {
				matches = false
				break
			}
			if c.Comparison == "ENTER" && (p.Anchor || !p.At.Equal(at)) {
				entered = false
			}
		}
		if open != nil && (!matches || changed) {
			open.finish(report, id, name, at, false)
			open = nil
		}
		if !matches {
			continue
		}
		if open == nil {
			if !entered {
				continue
			}
			open = &activitySpan{start: at, carried: !transition, bounds: make(map[string][2]float64)}
			for _, field := range fields {
				open.values = append(open.values, &model.ActivityValue{Field: field, Value: stateValue(current[field])})
			}
		}
		open.observe(fields, current)
	}
	open.finish(report, id, name, report.Until, true)
	if len(report.Items) > initial {
		report.MatchingDevices++
	}
}

func statePeriods(report *model.ActivityReport, criteria periodConditions, names map[string]string, points []store.StateHistoryPoint, cursor *string, limit int) error {
	slices.SortStableFunc(points, func(a, b store.StateHistoryPoint) int {
		if a.DeviceID != b.DeviceID {
			return strings.Compare(string(a.DeviceID), string(b.DeviceID))
		}
		return a.At.Compare(b.At)
	})
	fields := criteria.fields()
	seen := 0
	for len(points) > 0 {
		id := string(points[0].DeviceID)
		n := 1
		for n < len(points) && points[n].DeviceID == points[0].DeviceID {
			n++
		}
		if name, ok := names[id]; ok {
			devicePeriods(report, criteria, fields, id, name, points[:n])
			seen++
		}
		points = points[n:]
	}
	if seen < len(names) {
		report.Incomplete = true
	}
	slices.SortFunc(report.Items, func(a, b *model.ActivityItem) int {
		if a.Start.Equal(b.Start) {
			return strings.Compare(a.ID, b.ID)
		}
		return b.Start.Compare(a.Start)
	})
	report.Count = len(report.Items)
	if cursor != nil {
		idx := slices.IndexFunc(report.Items, func(item *model.ActivityItem) bool { return item.ID == *cursor })
		if idx < 0 {
			return fmt.Errorf("invalid period cursor")
		}
		report.Items = report.Items[idx+1:]
	}
	if len(report.Items) > limit {
		report.Items = report.Items[:limit]
		report.Next = &report.Items[limit-1].ID
	}
	return nil
}
