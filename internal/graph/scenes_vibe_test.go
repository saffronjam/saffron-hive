package graph

import (
	"context"
	"reflect"
	"testing"

	"github.com/99designs/gqlgen/graphql"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/lightfield/catalog"
	"github.com/saffronjam/saffron-hive/internal/store"
)

func TestSceneReferencesKeepSensorsOutOfSupportingStates(t *testing.T) {
	env := newTestEnv(t)
	env.store.putDevice(device.Device{ID: "sensor", Type: device.Sensor})
	err := validateSceneReferences(context.Background(), env.resolver, store.SceneDefinition{
		Supporting: []store.SceneSupportingState{{DeviceID: "sensor", State: store.DesiredState{On: device.Ptr(true)}}},
	}, nil)
	if err == nil {
		t.Fatal("sensor supporting state was accepted")
	}
}

func TestSceneReferencesRequireLightOverrides(t *testing.T) {
	env := newTestEnv(t)
	env.store.putDevice(device.Device{ID: "plug", Type: device.Plug})
	err := validateSceneReferences(context.Background(), env.resolver, store.SceneDefinition{
		Lighting: store.SceneLighting{Overrides: []store.SceneLightOverride{{
			DeviceID: "plug", Kind: store.SceneLightOverrideState,
			State: &store.DesiredState{On: device.Ptr(true)},
		}}},
	}, nil)
	if err == nil {
		t.Fatal("non-light override was accepted")
	}
}

func TestVibePresetAndSavedSceneShareBasePreview(t *testing.T) {
	presets, err := cachedVibePresets()
	if err != nil || len(presets) == 0 {
		t.Fatalf("load Vibe presets: %v", err)
	}
	entry, ok := catalog.Lookup(presets[0].ID)
	if !ok {
		t.Fatalf("preset %q is unavailable", presets[0].ID)
	}
	definition := store.SceneDefinition{
		Lighting: store.SceneLighting{
			Dynamic: &store.DynamicLighting{
				Field: entry.Field, Seed: entry.Seed, Brightness: entry.Defaults.Brightness,
				Movement: entry.Defaults.Movement, Cycle: entry.Defaults.Cycle,
			},
		},
	}

	if got := previewScene(definition); !reflect.DeepEqual(got, presets[0].Preview) {
		t.Fatal("preset and saved scene produced different base previews")
	}
}

func TestScenePreviewUsesLitColorsAtSceneBrightness(t *testing.T) {
	bedside := store.SceneLightOverride{
		DeviceID: "bedside", Kind: store.SceneLightOverrideState,
		State: &store.DesiredState{On: device.Ptr(true), Color: &device.Color{R: 255, G: 140, B: 44}, Brightness: device.Ptr(127)},
	}
	floor := store.SceneLightOverride{
		DeviceID: "floor", Kind: store.SceneLightOverrideState,
		State: &store.DesiredState{On: device.Ptr(false), ColorTemp: device.Ptr(200)},
	}
	scene := store.SceneDefinition{Lighting: store.SceneLighting{Overrides: []store.SceneLightOverride{floor, bedside}}}
	preview := previewScene(scene)
	if len(preview.Swatches) != 1 || *preview.Swatches[0].Color != (model.PreviewPixel{R: 128, G: 70, B: 22}) {
		t.Fatalf("bedside color = %+v", preview.Pixels[0])
	}
	scene.ExcludedDevices = map[device.DeviceID]bool{"floor": true}
	if !reflect.DeepEqual(preview, previewScene(scene)) {
		t.Fatal("excluding an off light changed the scene color")
	}
	scene.ExcludedDevices = nil
	bedside.State.Color = nil
	bedside.State.ColorTemp = device.Ptr(500)
	if got := previewScene(scene).Swatches[0].Color; *got != (model.PreviewPixel{R: 128, G: 69, B: 7}) {
		t.Fatalf("warm white at half brightness = %+v", got)
	}
	bedside.State.On = device.Ptr(false)
	if len(previewScene(scene).Swatches) != 0 {
		t.Fatal("all-off scene has a lit swatch")
	}
}

func TestSceneEffectKeepsPowerWithoutAcceptingColor(t *testing.T) {
	power := &model.DesiredSceneStateInput{On: graphql.OmittableOf(device.Ptr(false))}
	input := &model.SceneDefinitionInput{
		Targets: []*model.SceneTargetInput{{TargetType: model.SceneTargetTypeDevice, TargetID: graphql.OmittableOf(device.Ptr("lamp"))}},
		Lighting: &model.SceneLightingInput{Overrides: []*model.SceneLightOverrideInput{{
			DeviceID: "lamp", Kind: model.SceneLightOverrideKindEffect,
			EffectID: graphql.OmittableOf(device.Ptr("lake")), State: graphql.OmittableOf(power),
		}}},
	}
	definition, err := sceneDefinitionFromInput(input, nil)
	if err != nil || len(definition.Lighting.Overrides) != 1 || !definition.Lighting.Overrides[0].Off() {
		t.Fatalf("effect power = %+v, %v", definition.Lighting.Overrides, err)
	}
	power.ColorTemp = graphql.OmittableOf(device.Ptr(300))
	if _, err := sceneDefinitionFromInput(input, nil); err == nil {
		t.Fatal("effect accepted a color temperature")
	}
}

func TestDynamicLightingAcceptsVisibleSeed(t *testing.T) {
	entry, ok := catalog.Lookup("night-sky")
	if !ok {
		t.Fatal("night-sky preset is unavailable")
	}
	existing := &store.DynamicLighting{
		Field: entry.Field, Seed: entry.Seed, Brightness: entry.Defaults.Brightness,
		Movement: entry.Defaults.Movement, Cycle: entry.Defaults.Cycle,
	}
	seed := "912"
	got, err := dynamicLightingFromInput(&model.DynamicSceneSourceInput{
		Seed: graphql.OmittableOf(&seed),
	}, existing)
	if err != nil {
		t.Fatal(err)
	}
	if got.Seed != 912 {
		t.Fatalf("seed = %d, want 912", got.Seed)
	}
}
