package graph

import (
	"cmp"
	"context"
	"fmt"
	"slices"
	"strconv"
	"strings"
	"time"

	"github.com/saffronjam/saffron-hive/internal/automation"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/history"
	"github.com/saffronjam/saffron-hive/internal/store"
)

func activityTarget(row store.ActivityEvent) *string {
	if row.EffectID == nil {
		return nil
	}
	if row.DeviceName != nil {
		return row.DeviceName
	}
	return row.RoomName
}

func (r *Resolver) activitySettings(ctx context.Context) (map[string]string, *time.Location, error) {
	rows, err := r.Store.ListSettings(ctx)
	if err != nil {
		return nil, nil, err
	}
	settings := map[string]string{}
	for _, v := range rows {
		settings[v.Key] = v.Value
	}
	loc, err := automation.LoadTimeZone(settings[automation.TimeZoneSettingKey])
	if loc == nil {
		loc = time.Local
	}
	return settings, loc, err
}

func activityPeriod(period string, now time.Time) (time.Time, *time.Time, error) {
	y, m, d := now.Date()
	day := time.Date(y, m, d, 0, 0, 0, 0, now.Location())
	switch period {
	case "today":
		return day, nil, nil
	case "yesterday":
		return day.AddDate(0, 0, -1), &day, nil
	case "last-week":
		monday := day.AddDate(0, 0, -(int(day.Weekday())+6)%7)
		return monday.AddDate(0, 0, -7), &monday, nil
	}
	if days, ok := strings.CutSuffix(period, "d"); ok {
		n, err := strconv.Atoi(days)
		if err == nil && n > 0 && n <= 36500 {
			return now.AddDate(0, 0, -n), nil, nil
		}
	}
	if duration, err := time.ParseDuration(period); err == nil && duration > 0 {
		return now.Add(-duration), nil, nil
	}
	return day, nil, fmt.Errorf("invalid Activity time range")
}

type activitySearch struct {
	store.ActivityQuery
	deviceTypes, roles, capabilities []string
}

func (q activitySearch) scoped() bool {
	return len(q.deviceTypes)+len(q.roles)+len(q.capabilities) > 0
}

func (q activitySearch) includes(d device.Device) bool {
	if d.Removed || d.Detached || len(q.Devices) > 0 && !slices.Contains(q.Devices, string(d.ID)) {
		return false
	}
	if len(q.deviceTypes) > 0 && !slices.Contains(q.deviceTypes, string(d.Type)) {
		return false
	}
	if len(q.roles) > 0 {
		roles := device.RoleSet(d)
		if !slices.ContainsFunc(q.roles, func(role string) bool {
			_, ok := roles[role]
			return ok
		}) {
			return false
		}
	}
	return len(q.capabilities) == 0 || slices.ContainsFunc(d.Capabilities, func(c device.Capability) bool {
		return slices.Contains(q.capabilities, c.Name)
	})
}

// An empty device list means unrestricted events in the store. A scope without
// matches must return no events instead.
func (q activitySearch) eventFilter(reader device.StateReader) (store.ActivityQuery, bool) {
	filter := q.ActivityQuery
	if !q.scoped() {
		return filter, true
	}
	filter.Devices = nil
	for _, d := range reader.ListDevices() {
		if q.includes(d) {
			filter.Devices = append(filter.Devices, string(d.ID))
		}
	}
	return filter, len(filter.Devices) > 0
}

func (q activitySearch) matchesEvent(reader device.StateReader, row store.ActivityEvent) bool {
	if !q.Matches(row) {
		return false
	}
	if !q.scoped() {
		return true
	}
	if row.DeviceID == nil {
		return false
	}
	d, ok := reader.GetDevice(device.DeviceID(*row.DeviceID))
	return ok && q.includes(d)
}

func (r *Resolver) activityQuery(ctx context.Context, f *model.ActivityFilter) (activitySearch, error) {
	q := activitySearch{ActivityQuery: store.ActivityQuery{Limit: 500}}
	if f == nil {
		return q, nil
	}
	q.Types = f.Types.Value()
	q.deviceTypes = f.DeviceTypes.Value()
	q.roles = f.Roles.Value()
	q.capabilities = f.Capabilities.Value()
	q.Devices = f.Devices.Value()
	q.Rooms = f.Rooms.Value()
	q.Scenes = f.Scenes.Value()
	q.Automations = f.Automations.Value()
	q.Webhooks = f.Webhooks.Value()
	q.Effects = f.Effects.Value()
	q.Since = f.Since.Value()
	q.Until = f.Until.Value()
	if v := f.Advanced.Value(); v != nil {
		q.Advanced = *v
	}
	if v := f.Limit.Value(); v != nil && *v > 0 {
		q.Limit = min(500, *v)
	}
	if v := f.Search.Value(); v != nil {
		q.Search = strings.TrimSpace(*v)
		q.Labels = f.LabelTypes.Value()
	}
	if v := f.Period.Value(); v != nil && *v != "" {
		_, loc, err := r.activitySettings(ctx)
		if err != nil {
			return q, err
		}
		now := time.Now().In(loc)
		if q.Until != nil {
			now = q.Until.In(loc)
		}
		start, end, err := activityPeriod(*v, now)
		if err != nil {
			return q, err
		}
		q.Since = &start
		if end != nil {
			q.Until = end
		}
	}
	if q.Since != nil && q.Until != nil && !q.Since.Before(*q.Until) {
		return q, fmt.Errorf("invalid Activity time range")
	}
	for dst, raw := range map[**int64]*string{&q.Before: f.Before.Value(), &q.After: f.After.Value()} {
		if raw != nil && *raw != "" {
			n, err := strconv.ParseInt(*raw, 10, 64)
			if err != nil || n < 0 {
				return q, fmt.Errorf("invalid Activity cursor")
			}
			*dst = &n
		}
	}
	return q, nil
}

func (r *Resolver) streamActivity(ctx context.Context, filter *model.ActivityFilter) (<-chan *model.ActivityEvent, error) {
	q, err := r.activityQuery(ctx, filter)
	if err != nil {
		return nil, err
	}
	ch, unsub := r.ActivityBuffer.Subscribe()
	out := make(chan *model.ActivityEvent, 16)
	go func() {
		defer close(out)
		defer unsub()
		for {
			select {
			case <-ctx.Done():
				return
			case row, ok := <-ch:
				if !ok {
					return
				}
				if !q.matchesEvent(r.StateReader, row) {
					continue
				}
				select {
				case out <- mapActivityEvent(row):
				case <-ctx.Done():
					return
				}
			}
		}
	}()
	return out, nil
}

func deviceFields(d device.Device, recorded []string) []string {
	var fields []string
	for _, field := range history.AllFields {
		if slices.Contains(recorded, field) {
			fields = append(fields, field)
			continue
		}
		for _, cap := range d.Capabilities {
			if (field == "on" && cap.Name == device.CapOnOff) || strings.EqualFold(strings.ReplaceAll(cap.Name, "_", ""), field) {
				fields = append(fields, field)
				break
			}
		}
	}
	return fields
}

func (r *Resolver) activityCatalog(ctx context.Context) (*model.ActivityCatalog, error) {
	_, loc, err := r.activitySettings(ctx)
	if err != nil {
		return nil, err
	}
	c := &model.ActivityCatalog{Timezone: loc.String()}
	for _, field := range history.AllFields {
		c.Fields = append(c.Fields, &model.ActivityField{Name: field, Kind: string(history.Kind(field))})
	}
	add := func(kind, id, name string, fields []string) {
		c.Sources = append(c.Sources, &model.ActivityOption{Kind: kind, ID: id, Name: name, Fields: fields})
	}
	recorded, err := r.Store.ActivityRecordedFields(ctx, history.AllFields)
	if err != nil {
		return nil, err
	}
	facets := map[string]*model.ActivityOption{}
	addFacet := func(kind, id string, fields []string) {
		if id == "" {
			return
		}
		key := kind + ":" + id
		option := facets[key]
		if option == nil {
			option = &model.ActivityOption{Kind: kind, ID: id, Name: strings.ReplaceAll(id, "_", " ")}
			facets[key] = option
			c.Sources = append(c.Sources, option)
		}
		for _, field := range fields {
			if !slices.Contains(option.Fields, field) {
				option.Fields = append(option.Fields, field)
			}
		}
	}
	native := map[string]bool{}
	for _, d := range r.StateReader.ListDevices() {
		if !d.Removed && !d.Detached {
			fields := deviceFields(d, recorded[d.ID])
			add("device", string(d.ID), d.DisplayName(), fields)
			addFacet("device-type", string(d.Type), fields)
			for role := range device.RoleSet(d) {
				addFacet("role", role, fields)
			}
			for _, cap := range d.Capabilities {
				addFacet("capability", cap.Name, fields)
			}
			if cap, ok := d.Capability(device.CapEffect); ok {
				for _, name := range cap.Values {
					if !native[name] && !slices.Contains(nativeEffectTerminators, name) {
						add("effect", "native:"+name, name, nil)
						native[name] = true
					}
				}
			}
		}
	}
	rooms, err := r.Store.ListRooms(ctx)
	if err != nil {
		return nil, err
	}
	for _, v := range rooms {
		add("room", v.ID, v.Name, nil)
	}
	scenes, err := r.Store.ListScenes(ctx)
	if err != nil {
		return nil, err
	}
	for _, v := range scenes {
		add("scene", v.ID, v.Name, nil)
	}
	automations, err := r.Store.ListAutomations(ctx)
	if err != nil {
		return nil, err
	}
	for _, v := range automations {
		add("automation", v.ID, v.Name, nil)
	}
	effects, err := r.Store.ListEffects(ctx)
	if err != nil {
		return nil, err
	}
	for _, v := range effects {
		add("effect", v.ID, v.Name, nil)
	}
	hooks, err := r.Store.ListWebhookEndpoints(ctx)
	if err != nil {
		return nil, err
	}
	for _, v := range hooks {
		add("webhook", v.ID, v.Name, nil)
	}
	slices.SortFunc(c.Sources, func(a, b *model.ActivityOption) int {
		return cmp.Or(cmp.Compare(a.Name, b.Name), cmp.Compare(a.Kind, b.Kind), cmp.Compare(a.ID, b.ID))
	})
	return c, nil
}
