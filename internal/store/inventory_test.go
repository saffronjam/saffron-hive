package store

import (
	"context"
	"errors"
	"slices"
	"testing"

	"github.com/saffronjam/saffron-hive/internal/device"
)

func TestDiscoverySelectionAndRemoval(t *testing.T) {
	s := newTestStore(t)
	ctx := context.Background()
	d := device.Device{ID: "lamp-1", Source: device.SourceLIFX, Type: device.Light, FriendlyName: "Strip"}
	discover := func(want bool) {
		t.Helper()
		got, err := s.Discover(ctx, d, "Z")
		if err != nil || got != want {
			t.Fatalf("discover %s: %v %v", d.ID, got, err)
		}
	}
	discover(true)
	if err := s.SetAutoAdd(ctx, "lifx", false, 0); err != nil {
		t.Fatal(err)
	}
	d.ID = "lamp-2"
	discover(false)
	if err := s.SetAutoAdd(ctx, "lifx", true, 1); err != nil {
		t.Fatal(err)
	}
	discover(false)
	if _, err := s.AddDevices(ctx, "lifx", []string{"lamp-2"}); err != nil {
		t.Fatal(err)
	}
	discover(true)
	name := "Desk"
	if _, err := s.SetDeviceName(ctx, d.ID, &name); err != nil {
		t.Fatal(err)
	}
	ids := []string{string(d.ID)}
	a, err := s.RemovalImpact(ctx, ids)
	if err != nil {
		t.Fatal(err)
	}
	if _, err = s.RemoveDevices(ctx, ids, "Strip", a.Snapshot); err == nil {
		t.Fatal("accepted wrong name")
	}
	if _, err = s.RemoveDevices(ctx, ids, name, a.Snapshot); err != nil {
		t.Fatal(err)
	}
	discover(false)
	if err := s.UpsertDevice(ctx, CreateDeviceParams{ID: d.ID, Source: d.Source, Type: d.Type}); err != nil {
		t.Fatal(err)
	}
	if _, err = s.GetDevice(ctx, d.ID); err == nil {
		t.Fatal("removed device visible")
	}
	if _, err := s.AddDevices(ctx, "lifx", ids); err != nil {
		t.Fatal(err)
	}
	if d2, e := s.GetDevice(ctx, d.ID); e != nil || d2.Name != nil || d2.Seen {
		t.Fatalf("readded: %+v %v", d2, e)
	}
	if _, err := s.DeleteProviderConfiguration(ctx, d.Source, false, "", ""); err != nil {
		t.Fatal(err)
	}
	if _, e := s.SetDeviceDisabled(ctx, d.ID, false); e == nil {
		t.Fatal("enabled detached device")
	}
	discover(true)
	if d2, e := s.GetDevice(ctx, d.ID); e != nil || !d2.Disabled || d2.Detached {
		t.Fatalf("reconnected: %+v %v", d2, e)
	}
}

func TestRemovalProtectsOpenEditors(t *testing.T) {
	s := seedPlacedPlan(t)
	ctx := context.Background()
	plan, err := s.GetFloorplanGraph(ctx)
	if err != nil {
		t.Fatal(err)
	}
	ids := []string{"dev-1"}
	before, err := s.RemovalImpact(ctx, ids)
	if err != nil {
		t.Fatal(err)
	}
	createSceneDevice(t, s, "dev-2", device.Light)
	targets := []SceneTarget{
		{EntryID: "one", Type: device.TargetDevice, ID: "dev-1"},
		{EntryID: "two", Type: device.TargetDevice, ID: "dev-2"},
	}
	shared, err := s.CreateScene(ctx, CreateSceneParams{
		ID: "shared", Name: "Kitchen", Definition: SceneDefinition{Targets: targets},
	})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.RemoveDevices(ctx, ids, before.Names[0], before.Snapshot); !errors.Is(err, ErrRevisionConflict) {
		t.Fatalf("confirmation omitted an affected Scene: %v", err)
	}
	impact, err := s.RemovalImpact(ctx, ids)
	if err != nil {
		t.Fatal(err)
	}
	if !slices.Contains(impact.Dependencies, "map · Home") {
		t.Errorf("missing placement: %v", impact.Dependencies)
	}
	if _, err := s.RemoveDevices(ctx, ids, impact.Names[0], impact.Snapshot); err != nil {
		t.Fatal(err)
	}
	current, err := s.GetScene(ctx, shared.ID)
	if err != nil || current.Definition.Incomplete || len(current.Definition.Targets) != 1 || current.Definition.Targets[0].ID != "dev-2" {
		t.Fatalf("remaining Scene: %+v, %v", current, err)
	}
	if _, err := s.UpdateScene(ctx, shared.ID, UpdateSceneParams{ExpectedRevision: shared.Revision, Definition: &shared.Definition}); !errors.Is(err, ErrRevisionConflict) {
		t.Errorf("stale Scene save: %v", err)
	}
	if err := s.ReplaceFloorplan(ctx, ReplaceFloorplanParams{ID: plan.ID, Name: plan.Name, ExpectedRevision: plan.Revision, Placements: plan.Placements}); !errors.Is(err, ErrRevisionConflict) {
		t.Errorf("stale map save: %v", err)
	}
}

func TestRemovalPreservesUnrelatedOperands(t *testing.T) {
	ids := map[string]bool{"lamp": true}
	names := []string{"Kitchen"}
	for _, raw := range []string{
		`{"target_type":"group","target_id":"lamp"}`,
		`{"target_expr":[{"subject":"room","op":"is","values":["lamp"]}]}`,
		`{"use":"lamp","message":"device('Kitchen')"}`,
	} {
		if got, changed := withoutDeviceRefs(raw, ids, names); changed || got != raw {
			t.Errorf("unrelated reference changed: %s", got)
		}
	}
	for _, raw := range []string{
		`{"device_id":"lamp"}`,
		`{"target_type":"device","target_id":"lamp"}`,
		`{"target_expr":[{"subject":"device","op":"is","values":["lamp"]}]}`,
		`{"expr":"device('Kitchen').on"}`,
	} {
		if _, changed := withoutDeviceRefs(raw, ids, names); !changed {
			t.Errorf("device reference retained: %s", raw)
		}
	}
	got, changed := withoutDeviceRefs(`{"filter_expr":"trigger.device_id == 'lamp'"}`, ids, names)
	if !changed || got != `{"filter_expr":"false"}` {
		t.Errorf("removed event filter must stay closed: %s", got)
	}
}

func TestRemovalKeepsEmptySceneEditable(t *testing.T) {
	s := newTestStore(t)
	ctx := context.Background()
	createSceneDevice(t, s, "strip", device.Light)
	def := SceneDefinition{Targets: []SceneTarget{{EntryID: "target", Type: device.TargetDevice, ID: "strip"}}}
	scene, err := s.CreateScene(ctx, CreateSceneParams{ID: "solo", Name: "Afterglow", Definition: def})
	if err != nil {
		t.Fatal(err)
	}
	ids := []string{"strip"}
	impact, err := s.RemovalImpact(ctx, ids)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.RemoveDevices(ctx, ids, impact.Names[0], impact.Snapshot); err != nil {
		t.Fatal(err)
	}
	list, err := s.ListScenes(ctx)
	if err != nil || len(list) != 1 || !list[0].Definition.Incomplete || len(list[0].Definition.Targets) != 0 {
		t.Fatalf("list after removal: %+v, %v", list, err)
	}
	if err := saveSceneDefinition(t, s, ctx, scene.ID, list[0].Definition); err == nil {
		t.Fatal("saved empty Scene as complete")
	}
	createSceneDevice(t, s, "replacement", device.Light)
	def.Targets[0].ID = "replacement"
	if err := saveSceneDefinition(t, s, ctx, scene.ID, def); err != nil {
		t.Fatal(err)
	}
	repaired, err := s.GetScene(ctx, scene.ID)
	if err != nil || repaired.Definition.Incomplete || len(repaired.Definition.Targets) != 1 || repaired.Definition.Targets[0].ID != "replacement" {
		t.Fatalf("repaired Scene: %+v, %v", repaired, err)
	}
}
