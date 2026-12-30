package store

import (
	"context"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"slices"
	"strconv"
	"strings"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

type RemovalImpact struct {
	Snapshot            string
	Names, Dependencies []string
	devices             []device.Device
	scenes              map[string]bool
	nodes               []sqlite.ClearDeviceNodeParams
	rules               map[string]string
}

func (s *DB) RemovalImpact(ctx context.Context, ids []string) (RemovalImpact, error) {
	a := RemovalImpact{scenes: map[string]bool{}, rules: map[string]string{}}
	ids = slices.Sorted(slices.Values(ids))
	if len(ids) == 0 || len(slices.Compact(slices.Clone(ids))) != len(ids) {
		return a, errors.New("select distinct devices")
	}
	hash := sha256.New()
	deps := map[string]string{}
	refs := map[string]bool{}
	for _, id := range ids {
		d, err := s.GetDevice(ctx, device.DeviceID(id))
		if err != nil {
			return a, err
		}
		a.devices = append(a.devices, d)
		a.Names = append(a.Names, d.DisplayName())
		refs[id] = true
		_, _ = fmt.Fprintf(hash, "%q %q %d\n", id, d.DisplayName(), d.Revision)
		rows, err := s.q.DeviceDependencies(ctx, id)
		if err != nil {
			return a, err
		}
		for _, r := range rows {
			deps[r.Kind+r.ID] = r.Kind + " · " + r.Name
			if r.Kind == "scene" {
				a.scenes[r.ID] = true
			}
		}
	}
	rows, err := s.q.RemovalAutomationNodes(ctx)
	if err != nil {
		return a, err
	}
	for _, r := range rows {
		defs, changed := withoutDeviceRefs(r.Definitions, refs, a.Names)
		if r.Config != nil {
			cfg, hit := withoutDeviceRefs(*r.Config, refs, a.Names)
			if hit {
				changed = true
				a.nodes = append(a.nodes, sqlite.ClearDeviceNodeParams{AutomationID: r.ID, ID: *r.NodeID, Config: cfg})
			}
		}
		if changed {
			deps["automation"+r.ID] = "automation · " + r.Name
			a.rules[r.ID] = defs
		}
	}
	for key, value := range deps {
		a.Dependencies = append(a.Dependencies, key+"\x00"+value)
	}
	slices.Sort(a.Dependencies)
	for i, v := range a.Dependencies {
		_, _ = fmt.Fprintf(hash, "%q\n", v)
		_, a.Dependencies[i], _ = strings.Cut(v, "\x00")
	}
	a.Snapshot = fmt.Sprintf("%x", hash.Sum(nil))
	return a, nil
}

// Preserve graph structure while clearing device operands. Removing a predicate
// or an edge could turn a conditional action into an unconditional one.
func withoutDeviceRefs(raw string, ids map[string]bool, names []string) (string, bool) {
	if raw == "" {
		return raw, false
	}
	var value any
	dec := json.NewDecoder(strings.NewReader(raw))
	dec.UseNumber()
	if dec.Decode(&value) != nil {
		return raw, false
	}
	changed := false
	var walk func(any, string) any
	walk = func(v any, key string) any {
		switch x := v.(type) {
		case map[string]any:
			for k, item := range x {
				if k == "target_id" {
					kind, _ := x["target_type"].(string)
					if kind != "" && kind != string(device.TargetDevice) {
						continue
					}
				}
				if k == "values" && x["subject"] != string(device.SubjectDevice) {
					continue
				}
				x[k] = walk(item, k)
			}
		case []any:
			for i, item := range x {
				x[i] = walk(item, key)
			}
		case string:
			if ids[x] && (key == "device_id" || key == "target_id" || key == "values" || key == "args") {
				changed = true
				return ""
			}
			if key != "expr" && key != "filter_expr" {
				return x
			}
			replacement := ""
			if key == "filter_expr" {
				replacement = "false"
			}
			if strings.Contains(x, "device") || strings.Contains(x, "since(") || strings.Contains(x, "_of(") {
				for _, ref := range names {
					if ref != "" && (strings.Contains(x, strconv.Quote(ref)) || strings.Contains(x, "'"+ref+"'")) {
						changed = true
						return replacement
					}
				}
				for id := range ids {
					if strings.Contains(x, strconv.Quote(id)) || strings.Contains(x, "'"+id+"'") {
						changed = true
						return replacement
					}
				}
			}
		}
		return v
	}
	value = walk(value, "")
	if !changed {
		return raw, false
	}
	data, err := json.Marshal(value)
	if err != nil {
		return raw, false
	}
	return string(data), true
}

func (s *DB) RemoveDevices(ctx context.Context, ids []string, confirmation, snapshot string) ([]device.Device, error) {
	return writeTx(s, ctx, func(tx *DB) ([]device.Device, error) {
		a, err := tx.RemovalImpact(ctx, ids)
		if err != nil {
			return nil, err
		}
		if a.Snapshot != snapshot {
			return nil, ErrRevisionConflict
		}
		expected := a.Names[0]
		if len(ids) > 1 {
			expected = fmt.Sprintf("delete %d devices", len(ids))
		}
		if confirmation != expected {
			return nil, errors.New("confirmation does not match")
		}
		for _, p := range a.nodes {
			if err := tx.q.ClearDeviceNode(ctx, p); err != nil {
				return nil, err
			}
		}
		for id, defs := range a.rules {
			if err := tx.q.InvalidateAutomation(ctx, sqlite.InvalidateAutomationParams{ID: id, Definitions: defs}); err != nil {
				return nil, err
			}
			if err := tx.q.ClearAutomationRuntime(ctx, id); err != nil {
				return nil, err
			}
		}
		for _, d := range a.devices {
			id := string(d.ID)
			if err := tx.q.ClearSceneTargets(ctx, &id); err != nil {
				return nil, err
			}
			if err := tx.PurgeDevice(ctx, d.ID); err != nil {
				return nil, err
			}
		}
		for id := range a.scenes {
			targets, e := tx.q.ListSceneTargets(ctx, id)
			if e != nil {
				return nil, e
			}
			invalid := false
			if len(targets) == 0 {
				supporting, err := tx.q.ListSceneSupportingStates(ctx, id)
				if err != nil {
					return nil, err
				}
				invalid = len(supporting) == 0
			}
			for _, t := range targets {
				for _, c := range unmarshalExpression(t.Expression) {
					if c.Subject == device.SubjectDevice && slices.ContainsFunc(c.Values, func(v string) bool { return slices.Contains(ids, v) }) {
						if e := tx.q.RemoveSelectorTarget(ctx, t.ID); e != nil {
							return nil, e
						}
						invalid = true
						break
					}
				}
			}
			if err := tx.q.RecordSceneRemoval(ctx, sqlite.RecordSceneRemovalParams{ID: id, Invalid: boolInt64(invalid)}); err != nil {
				return nil, err
			}
			if _, err := tx.q.DeleteActiveSceneRun(ctx, id); err != nil {
				return nil, err
			}
		}
		return a.devices, nil
	})
}

func (s *DB) DeleteProviderConfiguration(ctx context.Context, source device.Source, remove bool, confirmation, snapshot string) ([]device.Device, error) {
	return writeTx(s, ctx, func(tx *DB) ([]device.Device, error) {
		devices, err := tx.ListDevicesBySource(ctx, source)
		if err != nil {
			return nil, err
		}
		if remove && len(devices) > 0 {
			ids := make([]string, len(devices))
			for i, d := range devices {
				ids[i] = string(d.ID)
			}
			if _, err := tx.RemoveDevices(ctx, ids, confirmation, snapshot); err != nil {
				return nil, err
			}
		} else if err := tx.q.DetachDevices(ctx, source); err != nil {
			return nil, err
		}
		switch source {
		case device.SourceZigbee2MQTT:
			if err = tx.DeleteZigbee2MQTTConfig(ctx); err == nil {
				err = tx.DeleteNetworkTopology(ctx, source)
			}
		case device.SourceDreame:
			err = tx.DeleteDreameConfig(ctx)
		case device.SourceTuya:
			if err = tx.DeleteTuyaConfig(ctx); err == nil {
				err = tx.q.ForgetTuyaKeys(ctx)
			}
		case device.SourceLIFX:
			err = tx.q.DeleteLifxConfig(ctx)
		default:
			return nil, errors.New("unknown integration")
		}
		return devices, err
	})
}
