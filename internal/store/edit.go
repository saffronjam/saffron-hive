package store

import "context"

// EditStore groups the writes and reads needed to return a complete editor snapshot.
type EditStore interface {
	CreateAutomation(ctx context.Context, params CreateAutomationParams) (Automation, error)
	UpdateAutomation(ctx context.Context, id string, params UpdateAutomationParams) (Automation, error)
	GetAutomationGraph(ctx context.Context, automationID string) (AutomationGraph, error)
	GetGroup(ctx context.Context, id string) (Group, error)
	ListGroupMembers(ctx context.Context, groupID string) ([]GroupMember, error)
	AddGroupMember(ctx context.Context, params AddGroupMemberParams) (GroupMember, error)
	RemoveGroupMember(ctx context.Context, id string) error
	BatchAddGroupDevices(ctx context.Context, groupID string, deviceIDs []string) (int64, error)
	UpdateGroup(ctx context.Context, params UpdateGroupParams) (Group, error)
	GetRoom(ctx context.Context, id string) (Room, error)
	UpdateRoom(ctx context.Context, params UpdateRoomParams) (Room, error)
	ListRoomMembers(ctx context.Context, roomID string) ([]RoomMember, error)
	AddRoomMember(ctx context.Context, params AddRoomMemberParams) (RoomMember, error)
	RemoveRoomMember(ctx context.Context, id string) error
	BatchAddRoomMembers(ctx context.Context, roomID string, members []RoomMemberInput) (int64, error)
	GetFloorplanGraph(ctx context.Context) (*Floorplan, error)
	ReplaceFloorplan(ctx context.Context, params ReplaceFloorplanParams) error
}

// Edit commits only when the complete snapshot is available.
func (s *DB) Edit(ctx context.Context, fn func(EditStore) error) error {
	return s.atomic(ctx, func(tx *DB) error { return fn(tx) })
}
