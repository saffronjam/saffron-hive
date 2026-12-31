package graph

import (
	"context"
	"math"
	"slices"
	"strings"
	"testing"

	"github.com/99designs/gqlgen/graphql"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/store"
)

func floorplanInput(rooms []*model.FloorplanRoomInput, placements []*model.FloorplanPlacementInput) model.UpdateFloorplanInput {
	return model.UpdateFloorplanInput{
		ID:         "fp-1",
		Name:       "Home",
		Rooms:      rooms,
		Placements: placements,
	}
}

func linkedRoomInput(id, roomID string) *model.FloorplanRoomInput {
	return &model.FloorplanRoomInput{
		ID:        id,
		RoomID:    graphql.OmittableOf(&roomID),
		VertexIds: []string{},
	}
}

// openingInput builds a plan holding one wall and the given openings on it, so
// a case only has to state what makes it invalid.
func openingInput(openings ...*model.FloorplanOpeningInput) model.UpdateFloorplanInput {
	input := floorplanInput(nil, nil)
	input.Vertices = []*model.FloorplanVertexInput{{ID: "vtx-a", X: 0, Y: 0}, {ID: "vtx-b", X: 4, Y: 0}}
	input.Walls = []*model.FloorplanWallInput{
		{ID: "wall-1", VertexA: "vtx-a", VertexB: "vtx-b", Thickness: 0.1},
	}
	input.Openings = openings
	return input
}

func doorInput(id string, t, width float64) *model.FloorplanOpeningInput {
	return &model.FloorplanOpeningInput{
		ID:     id,
		WallID: "wall-1",
		T:      t,
		Width:  width,
		Kind:   model.FloorplanOpeningKindDoor,
	}
}

func doorBinding(openingID, deviceID string) *model.FloorplanDoorBindingInput {
	return &model.FloorplanDoorBindingInput{
		OpeningID: openingID,
		DeviceID:  deviceID,
		HingeSide: model.FloorplanDoorHingeSideStart,
		SwingSide: model.FloorplanDoorSwingSideLeft,
	}
}

func seedRoom(t *testing.T, st *mockStore, id, name string) {
	t.Helper()
	if _, err := st.CreateRoom(context.Background(), store.CreateRoomParams{ID: id, Name: name}); err != nil {
		t.Fatalf("seed room: %v", err)
	}
}

func seedGroup(t *testing.T, st *mockStore, id, name string) {
	t.Helper()
	if _, err := st.CreateGroup(context.Background(), store.CreateGroupParams{ID: id, Name: name}); err != nil {
		t.Fatalf("seed group: %v", err)
	}
}

func devicePlacement(id string, x, y float64) *model.FloorplanPlacementInput {
	return &model.FloorplanPlacementInput{MemberType: "device", MemberID: id, X: x, Y: y}
}

func groupPlacement(id string, x, y float64) *model.FloorplanPlacementInput {
	return &model.FloorplanPlacementInput{MemberType: "group", MemberID: id, X: x, Y: y}
}

func TestValidateFloorplanInput_AcceptsValidInput(t *testing.T) {
	st := newMockStore()
	seedRoom(t, st, "r-1", "Kitchen")
	seedGroup(t, st, "g-1", "Ceiling lights")
	st.putDevice(device.Device{ID: "d-1"})

	input := floorplanInput(
		[]*model.FloorplanRoomInput{
			linkedRoomInput("fr-1", "r-1"),
			{ID: "fr-2", VertexIds: []string{}},
		},
		[]*model.FloorplanPlacementInput{
			devicePlacement("d-1", 1.5, 2.5),
			groupPlacement("g-1", 3.0, 0.5),
		},
	)
	if err := validateFloorplanInput(context.Background(), st, input); err != nil {
		t.Fatalf("expected valid, got error: %v", err)
	}
}

func TestUpdateFloorplanRoomWithInteriorWall(t *testing.T) {
	st := newMockStore()
	seedRoom(t, st, "hall", "Hallway")
	st.putDevice(device.Device{ID: "strip"})
	room := linkedRoomInput("face", "hall")
	room.VertexIds = []string{"a", "b", "tip", "b", "c", "d"}
	strip := devicePlacement("strip", 2, 1)
	strip.Path = graphql.OmittableOf([]*model.LightPointInput{{X: -1}, {}, {Y: -0.6}})
	input := floorplanInput([]*model.FloorplanRoomInput{room}, []*model.FloorplanPlacementInput{strip})
	input.Vertices = []*model.FloorplanVertexInput{
		{ID: "a"}, {ID: "b", X: 4}, {ID: "c", X: 4, Y: 3}, {ID: "d", Y: 3}, {ID: "tip", X: 3, Y: 1},
	}
	input.Walls = []*model.FloorplanWallInput{
		{ID: "ab", VertexA: "a", VertexB: "b", Thickness: 0.1},
		{ID: "bc", VertexA: "b", VertexB: "c", Thickness: 0.1},
		{ID: "cd", VertexA: "c", VertexB: "d", Thickness: 0.1},
		{ID: "da", VertexA: "d", VertexB: "a", Thickness: 0.1},
		{ID: "spur", VertexA: "b", VertexB: "tip", Thickness: 0.1},
	}

	saved, err := (&mutationResolver{&Resolver{Store: st}}).UpdateFloorplan(context.Background(), input)
	if err != nil {
		t.Fatal(err)
	}
	if !slices.Equal(saved.Rooms[0].VertexIds, room.VertexIds) {
		t.Fatalf("room boundary = %v, want %v", saved.Rooms[0].VertexIds, room.VertexIds)
	}
	path := saved.Placements[0].Path
	if len(path) != 3 || path[0].X != -1 || path[1].X != 0 || path[1].Y != 0 || path[2].Y != -0.6 {
		t.Fatalf("unexpected light path: %+v", path)
	}
}

func TestValidateFloorplanInput_RejectsInvalidRoomBoundaries(t *testing.T) {
	for name, ids := range map[string][]string{
		"unknown vertex":         {"a", "b", "missing"},
		"zero length edge":       {"a", "b", "b", "c"},
		"repeated directed edge": {"a", "b", "c", "a", "b", "d"},
		"repeated closing edge":  {"a", "b", "c", "a", "d", "c"},
		"only retraced edges":    {"a", "b", "c", "b"},
	} {
		t.Run(name, func(t *testing.T) {
			input := floorplanInput([]*model.FloorplanRoomInput{{ID: "face", VertexIds: ids}}, nil)
			input.Vertices = []*model.FloorplanVertexInput{
				{ID: "a"}, {ID: "b", X: 4}, {ID: "c", X: 4, Y: 3}, {ID: "d", Y: 3},
			}
			if err := validateFloorplanInput(context.Background(), newMockStore(), input); err == nil {
				t.Fatalf("accepted invalid boundary %v", ids)
			}
		})
	}
}

func TestValidateFloorplanInput_AcceptsOpeningsOnAKnownWall(t *testing.T) {
	st := newMockStore()

	input := openingInput(doorInput("open-1", 0.25, 0.9), doorInput("open-2", 1, 1.2))
	if err := validateFloorplanInput(context.Background(), st, input); err != nil {
		t.Fatalf("expected valid, got error: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsOpeningOnUnknownWall(t *testing.T) {
	st := newMockStore()

	opening := doorInput("open-1", 0.5, 0.9)
	opening.WallID = "wall-missing"
	err := validateFloorplanInput(context.Background(), st, openingInput(opening))
	if err == nil {
		t.Fatal("expected error for an opening on a wall outside the plan")
	}
	if !strings.Contains(err.Error(), "wall-missing") {
		t.Errorf("error should name the unknown wall id: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsOpeningOutsideItsWall(t *testing.T) {
	st := newMockStore()

	for name, opening := range map[string]*model.FloorplanOpeningInput{
		"t above one": doorInput("open-1", 1.5, 0.9),
		"negative t":  doorInput("open-1", -0.5, 0.9),
		"zero width":  doorInput("open-1", 0.5, 0),
	} {
		t.Run(name, func(t *testing.T) {
			err := validateFloorplanInput(context.Background(), st, openingInput(opening))
			if err == nil {
				t.Fatal("expected error for an out-of-range opening")
			}
			if !strings.Contains(err.Error(), "open-1") {
				t.Errorf("error should name the opening id: %v", err)
			}
		})
	}
}

func TestValidateFloorplanInput_RejectsDuplicateOpeningID(t *testing.T) {
	st := newMockStore()

	err := validateFloorplanInput(
		context.Background(),
		st,
		openingInput(doorInput("open-1", 0.25, 0.9), doorInput("open-1", 0.75, 0.9)),
	)
	if err == nil {
		t.Fatal("expected error for a repeated opening id")
	}
	if !strings.Contains(err.Error(), "open-1") {
		t.Errorf("error should name the duplicated opening id: %v", err)
	}
}

func TestValidateFloorplanInput_AcceptsDoorBinding(t *testing.T) {
	st := newMockStore()
	st.putDevice(device.Device{ID: "door-1", Roles: device.DeviceRoles{Contact: device.Ptr(device.ContactRoleDoor)}})
	input := openingInput(doorInput("open-1", 0.5, 0.9))
	input.DoorBindings = []*model.FloorplanDoorBindingInput{doorBinding("open-1", "door-1")}
	if err := validateFloorplanInput(context.Background(), st, input); err != nil {
		t.Fatalf("valid door binding rejected: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsInvalidDoorBindings(t *testing.T) {
	for _, tc := range []struct {
		name       string
		openings   []*model.FloorplanOpeningInput
		devices    []device.Device
		bindings   []*model.FloorplanDoorBindingInput
		placements []*model.FloorplanPlacementInput
		want       string
	}{
		{
			name:     "unknown opening",
			devices:  []device.Device{{ID: "door-1", Roles: device.DeviceRoles{Contact: device.Ptr(device.ContactRoleDoor)}}},
			bindings: []*model.FloorplanDoorBindingInput{doorBinding("missing", "door-1")},
			want:     "missing",
		},
		{
			name:     "window opening",
			openings: []*model.FloorplanOpeningInput{{ID: "open-1", WallID: "wall-1", T: 0.5, Width: 0.9, Kind: model.FloorplanOpeningKindWindow}},
			devices:  []device.Device{{ID: "door-1", Roles: device.DeviceRoles{Contact: device.Ptr(device.ContactRoleDoor)}}},
			bindings: []*model.FloorplanDoorBindingInput{doorBinding("open-1", "door-1")},
			want:     "not a door",
		},
		{
			name:     "non-door device",
			openings: []*model.FloorplanOpeningInput{doorInput("open-1", 0.5, 0.9)},
			devices:  []device.Device{{ID: "contact-1", Roles: device.DeviceRoles{Contact: device.Ptr(device.ContactRoleGeneral)}}},
			bindings: []*model.FloorplanDoorBindingInput{doorBinding("open-1", "contact-1")},
			want:     "door contact role",
		},
		{
			name:     "device bound twice",
			openings: []*model.FloorplanOpeningInput{doorInput("open-1", 0.25, 0.9), doorInput("open-2", 0.75, 0.9)},
			devices:  []device.Device{{ID: "door-1", Roles: device.DeviceRoles{Contact: device.Ptr(device.ContactRoleDoor)}}},
			bindings: []*model.FloorplanDoorBindingInput{doorBinding("open-1", "door-1"), doorBinding("open-2", "door-1")},
			want:     "more than one door",
		},
		{
			name:       "direct placement",
			openings:   []*model.FloorplanOpeningInput{doorInput("open-1", 0.5, 0.9)},
			devices:    []device.Device{{ID: "door-1", Roles: device.DeviceRoles{Contact: device.Ptr(device.ContactRoleDoor)}}},
			bindings:   []*model.FloorplanDoorBindingInput{doorBinding("open-1", "door-1")},
			placements: []*model.FloorplanPlacementInput{devicePlacement("door-1", 1, 1)},
			want:       "cannot also",
		},
	} {
		t.Run(tc.name, func(t *testing.T) {
			st := newMockStore()
			for _, d := range tc.devices {
				st.putDevice(d)
			}
			input := openingInput(tc.openings...)
			input.DoorBindings = tc.bindings
			input.Placements = tc.placements
			err := validateFloorplanInput(context.Background(), st, input)
			if err == nil || !strings.Contains(err.Error(), tc.want) {
				t.Fatalf("error = %v, want one containing %q", err, tc.want)
			}
		})
	}
}

func TestValidateFloorplanInput_RejectsUnknownRoom(t *testing.T) {
	st := newMockStore()

	input := floorplanInput([]*model.FloorplanRoomInput{linkedRoomInput("fr-1", "missing-room")}, nil)
	err := validateFloorplanInput(context.Background(), st, input)
	if err == nil {
		t.Fatal("expected error for unknown roomId")
	}
	if !strings.Contains(err.Error(), "missing-room") || !strings.Contains(err.Error(), "not found") {
		t.Errorf("error should name the unknown room id: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsDuplicateRoomLink(t *testing.T) {
	st := newMockStore()
	seedRoom(t, st, "r-1", "Kitchen")

	input := floorplanInput([]*model.FloorplanRoomInput{
		linkedRoomInput("fr-1", "r-1"),
		linkedRoomInput("fr-2", "r-1"),
	}, nil)
	err := validateFloorplanInput(context.Background(), st, input)
	if err == nil {
		t.Fatal("expected error for two faces linking the same room")
	}
	if !strings.Contains(err.Error(), "Kitchen") {
		t.Errorf("error should name the Hive room: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsUnknownPlacementDevice(t *testing.T) {
	st := newMockStore()

	input := floorplanInput(nil, []*model.FloorplanPlacementInput{devicePlacement("d-missing", 0, 0)})
	err := validateFloorplanInput(context.Background(), st, input)
	if err == nil {
		t.Fatal("expected error for unknown placement memberId")
	}
	if !strings.Contains(err.Error(), "d-missing") || !strings.Contains(err.Error(), "not found") {
		t.Errorf("error should name the unknown device id: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsUnknownPlacementGroup(t *testing.T) {
	st := newMockStore()

	input := floorplanInput(nil, []*model.FloorplanPlacementInput{groupPlacement("g-missing", 0, 0)})
	err := validateFloorplanInput(context.Background(), st, input)
	if err == nil {
		t.Fatal("expected error for unknown placement group")
	}
	if !strings.Contains(err.Error(), "g-missing") || !strings.Contains(err.Error(), "not found") {
		t.Errorf("error should name the unknown group id: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsUnknownMemberType(t *testing.T) {
	st := newMockStore()
	seedRoom(t, st, "r-1", "Kitchen")

	input := floorplanInput(nil, []*model.FloorplanPlacementInput{
		{MemberType: "room", MemberID: "r-1", X: 0, Y: 0},
	})
	err := validateFloorplanInput(context.Background(), st, input)
	if err == nil {
		t.Fatal("expected error for a memberType that is neither device nor group")
	}
	if !strings.Contains(err.Error(), "room") {
		t.Errorf("error should name the rejected memberType: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsDuplicatePlacementRef(t *testing.T) {
	st := newMockStore()
	seedGroup(t, st, "g-1", "Ceiling lights")
	st.putDevice(device.Device{ID: "d-1"})

	input := floorplanInput(nil, []*model.FloorplanPlacementInput{
		groupPlacement("g-1", 0, 0),
		devicePlacement("d-1", 1, 1),
		groupPlacement("g-1", 2, 2),
	})
	err := validateFloorplanInput(context.Background(), st, input)
	if err == nil {
		t.Fatal("expected error for the same ref placed twice")
	}
	if !strings.Contains(err.Error(), "g-1") || !strings.Contains(err.Error(), "more than once") {
		t.Errorf("error should name the duplicated ref: %v", err)
	}
}

func TestUpdateFloorplan_RejectsInvalidInputBeforeSaving(t *testing.T) {
	te := newTestEnv(t)

	resp := te.query(t, `
		mutation($input: UpdateFloorplanInput!) {
			updateFloorplan(input: $input) { id }
		}
	`, map[string]any{
		"input": map[string]any{"expectedRevision": 0,
			"id":           "fp-1",
			"name":         "Home",
			"vertices":     []any{},
			"walls":        []any{},
			"openings":     []any{},
			"doorBindings": []any{},
			"rooms":        []any{map[string]any{"id": "fr-1", "roomId": "missing-room", "vertexIds": []any{}}},
			"placements":   []any{},
			"furniture":    []any{},
		},
	})
	if len(resp.Errors) == 0 {
		t.Fatal("expected a GraphQL error for an unknown roomId")
	}
	if !strings.Contains(resp.Errors[0].Message, "missing-room") {
		t.Errorf("error should name the unknown room id: %s", resp.Errors[0].Message)
	}
	if te.store.floorplan != nil {
		t.Error("floorplan was persisted despite failing validation")
	}
}

func furnitureInput(pieces ...*model.FloorplanFurnitureInput) model.UpdateFloorplanInput {
	input := floorplanInput(nil, nil)
	input.Furniture = pieces
	return input
}

func piece(id, kind string) *model.FloorplanFurnitureInput {
	return &model.FloorplanFurnitureInput{
		ID: id, Kind: kind, X: 1, Y: 1, Width: 1, Height: 1, Rotation: 0,
	}
}

func TestValidateFloorplanInput_AcceptsKnownFurniture(t *testing.T) {
	st := newMockStore()
	input := furnitureInput(piece("furn-1", "bed-double"), piece("furn-2", "box"))
	if err := validateFloorplanInput(context.Background(), st, input); err != nil {
		t.Fatalf("valid furniture rejected: %v", err)
	}
}

func TestValidateFloorplanInput_RejectsUnknownFurnitureKind(t *testing.T) {
	st := newMockStore()
	input := furnitureInput(piece("furn-1", "hovercraft"))
	err := validateFloorplanInput(context.Background(), st, input)
	if err == nil || !strings.Contains(err.Error(), "hovercraft") {
		t.Fatalf("error = %v, want one naming the kind", err)
	}
}

func TestValidateFloorplanInput_RejectsFurnitureWithoutPositiveSize(t *testing.T) {
	st := newMockStore()
	for _, tc := range []struct {
		name  string
		mutta func(*model.FloorplanFurnitureInput)
		field string
	}{
		{"zero width", func(p *model.FloorplanFurnitureInput) { p.Width = 0 }, "width"},
		{"negative height", func(p *model.FloorplanFurnitureInput) { p.Height = -1 }, "height"},
		{"NaN width", func(p *model.FloorplanFurnitureInput) { p.Width = math.NaN() }, "width"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			p := piece("furn-1", "box")
			tc.mutta(p)
			err := validateFloorplanInput(context.Background(), st, furnitureInput(p))
			if err == nil || !strings.Contains(err.Error(), tc.field) {
				t.Fatalf("error = %v, want one naming %q", err, tc.field)
			}
		})
	}
}

func TestValidateFloorplanInput_RejectsFurnitureAtAPointThatIsNotANumber(t *testing.T) {
	st := newMockStore()
	p := piece("furn-1", "box")
	p.X = math.Inf(1)
	err := validateFloorplanInput(context.Background(), st, furnitureInput(p))
	if err == nil || !strings.Contains(err.Error(), "not a number") {
		t.Fatalf("error = %v, want one about a point that is not a number", err)
	}
}

func TestValidateFloorplanInput_RejectsDuplicateFurnitureID(t *testing.T) {
	st := newMockStore()
	input := furnitureInput(piece("furn-1", "box"), piece("furn-1", "ellipse"))
	err := validateFloorplanInput(context.Background(), st, input)
	if err == nil || !strings.Contains(err.Error(), "more than once") {
		t.Fatalf("error = %v, want one about a repeated id", err)
	}
}

func TestNormalizeRotation(t *testing.T) {
	for _, tc := range []struct{ in, want float64 }{
		{0, 0}, {90, 90}, {360, 0}, {450, 90}, {-90, 270}, {-370, 350},
	} {
		if got := normalizeRotation(tc.in); got != tc.want {
			t.Fatalf("normalizeRotation(%v) = %v, want %v", tc.in, got, tc.want)
		}
	}
	if got := normalizeRotation(math.NaN()); got != 0 {
		t.Fatalf("normalizeRotation(NaN) = %v, want 0", got)
	}
}
