package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"reflect"
	"sort"
	"strconv"

	"github.com/google/uuid"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// CreateGroup inserts a new group and returns it.
func (s *DB) CreateGroup(ctx context.Context, params CreateGroupParams) (Group, error) {
	name := params.Name
	var result Group
	err := s.atomic(ctx, func(tx *DB) error {
		q := tx.q
		if err := q.CreateGroup(ctx, sqlite.CreateGroupParams{
			ID:        params.ID,
			Name:      &name,
			CreatedBy: params.CreatedBy,
		}); err != nil {
			return fmt.Errorf("create group: %w", err)
		}
		for _, tag := range dedupeGroupTags(params.Tags) {
			if err := q.InsertGroupTag(ctx, sqlite.InsertGroupTagParams{
				GroupID: params.ID,
				Tag:     tag,
			}); err != nil {
				return fmt.Errorf("insert group tag: %w", err)
			}
		}
		var readErr error
		result, readErr = tx.GetGroup(ctx, params.ID)
		return readErr
	})
	if err != nil {
		return Group{}, err
	}
	return result, nil
}

// GetGroup retrieves a group by its ID.
func (s *DB) GetGroup(ctx context.Context, id string) (Group, error) {
	row, err := s.q.GetGroup(ctx, id)
	if err != nil {
		return Group{}, fmt.Errorf("get group: %w", err)
	}
	tags, err := s.q.ListGroupTags(ctx, id)
	if err != nil {
		return Group{}, fmt.Errorf("list group tags: %w", err)
	}
	return Group{
		ID:              row.ID,
		Revision:        row.Revision,
		Name:            row.Name,
		FriendlyName:    row.FriendlyName,
		Icon:            row.Icon,
		Tags:            tags,
		Provider:        row.Provider,
		ProviderGroupID: row.ProviderGroupID, MulticastBlocked: row.MulticastBlocked,
		Removed:   row.Removed,
		CreatedAt: row.CreatedAt,
		UpdatedAt: row.UpdatedAt,
		CreatedBy: userRefFromPtrs(row.CreatorID, row.CreatorUsername, row.CreatorName),
	}, nil
}

// ResolveGroupIDByName looks up a group ID by exact-match name. The found
// flag is false (with a nil error) when no group has that name.
func (s *DB) ResolveGroupIDByName(ctx context.Context, name string) (string, bool, error) {
	id, err := s.q.ResolveGroupIDByName(ctx, &name)
	if errors.Is(err, sql.ErrNoRows) {
		return "", false, nil
	}
	if err != nil {
		return "", false, fmt.Errorf("resolve group id by name: %w", err)
	}
	return id, true, nil
}

// ListGroups returns all groups.
func (s *DB) ListGroups(ctx context.Context) ([]Group, error) {
	rows, err := s.q.ListGroups(ctx)
	if err != nil {
		return nil, fmt.Errorf("list groups: %w", err)
	}
	tagsByGroup, err := s.loadAllGroupTags(ctx)
	if err != nil {
		return nil, err
	}
	var groups []Group
	for _, r := range rows {
		groups = append(groups, Group{
			ID:              r.ID,
			Revision:        r.Revision,
			Name:            r.Name,
			FriendlyName:    r.FriendlyName,
			Icon:            r.Icon,
			Tags:            tagsByGroup[r.ID],
			Provider:        r.Provider,
			ProviderGroupID: r.ProviderGroupID,
			Removed:         r.Removed,
			CreatedAt:       r.CreatedAt,
			UpdatedAt:       r.UpdatedAt,
			CreatedBy:       userRefFromPtrs(r.CreatorID, r.CreatorUsername, r.CreatorName),
		})
	}
	return groups, nil
}

// UpdateGroup updates the selected group fields and returns the updated group.
// Icon is updated only when params.SetIcon is true; a nil params.Icon clears the column.
// Tags are replaced wholesale only when params.SetTags is true; an empty Tags slice clears all tags.
func (s *DB) UpdateGroup(ctx context.Context, params UpdateGroupParams) (Group, error) {
	var result Group
	err := s.atomic(ctx, func(s *DB) error {
		q := s.q
		changed, err := q.ClaimGroupRevision(ctx, sqlite.ClaimGroupRevisionParams{ID: params.ID, ExpectedRevision: params.ExpectedRevision})
		if err != nil {
			return err
		}
		if changed != 1 {
			return ErrRevisionConflict
		}

		if params.SetName {
			if err := q.UpdateGroupName(ctx, sqlite.UpdateGroupNameParams{
				Name: params.Name,
				ID:   params.ID,
			}); err != nil {
				return fmt.Errorf("update group name: %w", err)
			}
		}
		if params.SetIcon {
			if params.Icon == nil {
				if err := q.ClearGroupIcon(ctx, params.ID); err != nil {
					return fmt.Errorf("clear group icon: %w", err)
				}
			} else {
				if err := q.UpdateGroupIcon(ctx, sqlite.UpdateGroupIconParams{
					Icon: params.Icon,
					ID:   params.ID,
				}); err != nil {
					return fmt.Errorf("update group icon: %w", err)
				}
			}
		}
		if params.SetTags {
			if err := q.DeleteGroupTags(ctx, params.ID); err != nil {
				return fmt.Errorf("clear group tags: %w", err)
			}
			for _, tag := range dedupeGroupTags(params.Tags) {
				if err := q.InsertGroupTag(ctx, sqlite.InsertGroupTagParams{
					GroupID: params.ID,
					Tag:     tag,
				}); err != nil {
					return fmt.Errorf("insert group tag: %w", err)
				}
			}
		}
		if params.Members != nil {
			if err := s.replaceMembership(ctx, Membership{device.TargetGroup, params.ID}, *params.Members); err != nil {
				return err
			}
		}
		result, err = s.GetGroup(ctx, params.ID)
		return err
	})
	if err != nil {
		return Group{}, err
	}
	return result, nil
}

// dedupeGroupTags removes duplicate and unrecognised tags, preserving the
// order of first appearance. The DB has a UNIQUE constraint on (group_id, tag);
// this trims input before hitting the constraint.
func dedupeGroupTags(tags []device.GroupTag) []device.GroupTag {
	if len(tags) == 0 {
		return nil
	}
	seen := make(map[device.GroupTag]bool, len(tags))
	out := make([]device.GroupTag, 0, len(tags))
	for _, t := range tags {
		if !device.IsValidGroupTag(t) || seen[t] {
			continue
		}
		seen[t] = true
		out = append(out, t)
	}
	return out
}

func (s *DB) loadAllGroupTags(ctx context.Context) (map[string][]device.GroupTag, error) {
	rows, err := s.q.ListAllGroupTags(ctx)
	if err != nil {
		return nil, fmt.Errorf("list all group tags: %w", err)
	}
	out := make(map[string][]device.GroupTag, len(rows))
	for _, r := range rows {
		out[r.GroupID] = append(out[r.GroupID], r.Tag)
	}
	return out, nil
}

// DeleteGroup deletes a group together with any room_members rows and any
// floorplan placement that pointed to it. group_members owns its members via
// FK cascade; the polymorphic reverse references from room_members and
// floorplan_placements have no FK and are cleaned up explicitly here.
func (s *DB) DeleteGroup(ctx context.Context, id string) error {
	err := s.execTx(ctx, func(q *sqlite.Queries) error {
		if err := q.RemoveRoomMembersByGroup(ctx, id); err != nil {
			return fmt.Errorf("clean room members for group: %w", err)
		}
		if err := q.DeleteFloorplanPlacementsByMember(ctx, sqlite.DeleteFloorplanPlacementsByMemberParams{
			MemberType: device.TargetGroup,
			MemberID:   id,
		}); err != nil {
			return fmt.Errorf("delete floorplan placement for group: %w", err)
		}
		if err := q.DeleteGroup(ctx, id); err != nil {
			return fmt.Errorf("delete group: %w", err)
		}
		return nil
	})
	return err
}

// BatchDeleteGroups deletes the groups with the given IDs. Returns the number
// of rows actually deleted; missing IDs are silently ignored. Also clears any
// room_members rows and floorplan placements that referenced these groups.
func (s *DB) BatchDeleteGroups(ctx context.Context, ids []string) (int64, error) {
	if len(ids) == 0 {
		return 0, nil
	}
	js, err := marshalStringArray(ids)
	if err != nil {
		return 0, fmt.Errorf("batch delete groups: %w", err)
	}
	var deleted int64
	err = s.execTx(ctx, func(q *sqlite.Queries) error {
		for _, id := range ids {
			if err := q.RemoveRoomMembersByGroup(ctx, id); err != nil {
				return fmt.Errorf("clean room members for group %s: %w", id, err)
			}
			if err := q.DeleteFloorplanPlacementsByMember(ctx, sqlite.DeleteFloorplanPlacementsByMemberParams{
				MemberType: device.TargetGroup,
				MemberID:   id,
			}); err != nil {
				return fmt.Errorf("delete floorplan placement for group %s: %w", id, err)
			}
		}
		n, err := q.BatchDeleteGroups(ctx, js)
		if err != nil {
			return fmt.Errorf("batch delete groups: %w", err)
		}
		deleted = n
		return nil
	})
	if err != nil {
		return 0, err
	}
	return deleted, nil
}

// AddGroupMember inserts a new group member. Returns the created member.
// The caller is responsible for circular dependency checking before calling this method.
func (s *DB) AddGroupMember(ctx context.Context, params AddGroupMemberParams) (result GroupMember, err error) {
	err = s.atomic(ctx, func(s *DB) error {
		var writeErr error
		result, writeErr = func() (GroupMember, error) {
			if err := ValidateMembership(ctx, s, Membership{device.TargetGroup, params.GroupID}, Membership{device.TargetType(params.MemberType), params.MemberID}); err != nil {
				return GroupMember{}, err
			}

			if err := s.q.AddGroupMember(ctx, sqlite.AddGroupMemberParams{
				ID:         params.ID,
				GroupID:    params.GroupID,
				MemberType: params.MemberType,
				MemberID:   params.MemberID,
			}); err != nil {
				return GroupMember{}, fmt.Errorf("add group member: %w", err)
			}
			return GroupMember{
				ID:               params.ID,
				GroupID:          params.GroupID,
				MemberType:       params.MemberType,
				MemberID:         params.MemberID,
				ProviderEndpoint: nil,
			}, nil
		}()
		return writeErr
	})
	return result, err
}

// BatchAddGroupDevices adds the listed devices as members of a group. Devices
// already members are silently skipped (UNIQUE(group_id, member_type, member_id)).
// Membership IDs are generated for each new row. Returns the number of newly
// added rows.
func (s *DB) BatchAddGroupDevices(ctx context.Context, groupID string, deviceIDs []string) (int64, error) {
	if len(deviceIDs) == 0 {
		return 0, nil
	}
	var added int64
	err := s.atomic(ctx, func(tx *DB) error {
		g, err := tx.GetGroup(ctx, groupID)
		if err != nil {
			return err
		}
		if g.Provider != GroupProviderHive {
			return fmt.Errorf("provider group membership is read-only")
		}
		for _, did := range deviceIDs {
			if err := ValidateMembership(ctx, tx, Membership{device.TargetGroup, groupID}, Membership{device.TargetDevice, did}); err != nil {
				return err
			}
			n, err := tx.q.AddGroupMemberIfMissing(ctx, sqlite.AddGroupMemberIfMissingParams{
				ID:         uuid.New().String(),
				GroupID:    groupID,
				MemberType: device.GroupMemberDevice,
				MemberID:   did,
			})
			if err != nil {
				return fmt.Errorf("add group device %s: %w", did, err)
			}
			added += n
		}
		return nil
	})
	if err != nil {
		return 0, err
	}
	return added, nil
}

// ListGroupMembers returns all members belonging to a group.
func (s *DB) ListGroupMembers(ctx context.Context, groupID string) ([]GroupMember, error) {
	rows, err := s.q.ListGroupMembers(ctx, groupID)
	if err != nil {
		return nil, fmt.Errorf("list group members: %w", err)
	}
	var members []GroupMember
	for _, r := range rows {
		members = append(members, GroupMember{
			ID:               r.ID,
			GroupID:          r.GroupID,
			MemberType:       r.MemberType,
			MemberID:         r.MemberID,
			ProviderEndpoint: r.ProviderEndpoint,
		})
	}
	return members, nil
}

// GetGroupMemberGroupID returns the group a membership belongs to. Callers that
// need to report the updated group after removing a member read this first,
// since the membership row is gone once the delete lands.
func (s *DB) GetGroupMemberGroupID(ctx context.Context, id string) (string, error) {
	groupID, err := s.q.GetGroupMemberGroupID(ctx, id)
	if err != nil {
		return "", fmt.Errorf("get group member group id: %w", err)
	}
	return groupID, nil
}

// RemoveGroupMember deletes a group member by its ID.
func (s *DB) RemoveGroupMember(ctx context.Context, id string) error {
	return s.atomic(ctx, func(s *DB) error {
		if err := s.q.RemoveGroupMember(ctx, id); err != nil {
			return fmt.Errorf("remove group member: %w", err)
		}
		return nil
	})
}

// ListGroupsContainingMember returns all groups that contain a specific member.
func (s *DB) ListGroupsContainingMember(ctx context.Context, memberType device.GroupMemberType, memberID string) ([]Group, error) {
	rows, err := s.q.ListGroupsContainingMember(ctx, sqlite.ListGroupsContainingMemberParams{
		MemberType: memberType,
		MemberID:   memberID,
	})
	if err != nil {
		return nil, fmt.Errorf("list groups containing member: %w", err)
	}
	var groups []Group
	for _, r := range rows {
		groups = append(groups, Group{
			ID:              r.ID,
			Revision:        r.Revision,
			Name:            r.Name,
			FriendlyName:    r.FriendlyName,
			Icon:            r.Icon,
			Provider:        r.Provider,
			ProviderGroupID: r.ProviderGroupID,
			Removed:         r.Removed,
			CreatedAt:       r.CreatedAt,
			UpdatedAt:       r.UpdatedAt,
			CreatedBy:       userRefFromPtrs(r.CreatorID, r.CreatorUsername, r.CreatorName),
		})
	}
	return groups, nil
}

// SyncProviderGroups replaces one provider's group registry atomically and
// returns the IDs whose provider-owned fields or memberships changed.
func (s *DB) SyncProviderGroups(ctx context.Context, snapshot device.ProviderGroupsSnapshot) ([]string, error) {
	if snapshot.Provider == "" {
		return nil, fmt.Errorf("sync provider groups: provider is empty")
	}

	var changed []string
	err := s.execTx(ctx, func(q *sqlite.Queries) error {
		before, err := loadProviderGroupState(ctx, q, snapshot.Provider)
		if err != nil {
			return err
		}

		ids := make([]string, 0, len(snapshot.Groups))
		seenGroups := make(map[string]struct{}, len(snapshot.Groups))
		for _, group := range snapshot.Groups {
			if group.ProviderGroupID == "" {
				return fmt.Errorf("sync provider groups: provider group id is empty")
			}
			id := ProviderGroupID(snapshot.Provider, group.ProviderGroupID)
			if _, duplicate := seenGroups[id]; duplicate {
				return fmt.Errorf("sync provider groups: duplicate provider group %q", group.ProviderGroupID)
			}
			seenGroups[id] = struct{}{}
			ids = append(ids, id)
			providerGroupID := group.ProviderGroupID
			if err := q.UpsertProviderGroup(ctx, sqlite.UpsertProviderGroupParams{
				ID:              id,
				FriendlyName:    group.Name,
				Provider:        snapshot.Provider,
				ProviderGroupID: &providerGroupID,
			}); err != nil {
				return fmt.Errorf("upsert provider group %s: %w", id, err)
			}
			if err := q.DeleteProviderGroupMembers(ctx, id); err != nil {
				return fmt.Errorf("replace provider group members %s: %w", id, err)
			}
			blocked := false
			seenMembers := make(map[string]struct{}, len(group.Members))
			for _, member := range group.Members {
				entry, err := q.GetInventory(ctx, sqlite.GetInventoryParams{Provider: snapshot.Provider, ExternalID: string(member.DeviceID)})
				if err == nil && entry.DeviceID == nil {
					blocked = true
					continue
				}
				if err != nil && !errors.Is(err, sql.ErrNoRows) {
					return err
				}
				endpoint := int64(member.Endpoint)
				memberKey := string(member.DeviceID) + "\x00" + strconv.FormatInt(endpoint, 10)
				if _, duplicate := seenMembers[memberKey]; duplicate {
					continue
				}
				seenMembers[memberKey] = struct{}{}
				if err := q.InsertProviderGroupMember(ctx, sqlite.InsertProviderGroupMemberParams{
					ID:               ProviderGroupMemberID(id, member.DeviceID, member.Endpoint),
					GroupID:          id,
					MemberID:         string(member.DeviceID),
					ProviderEndpoint: &endpoint,
				}); err != nil {
					return fmt.Errorf("insert provider group member %s: %w", member.DeviceID, err)
				}
			}
			if err := q.SetMulticastBlocked(ctx, sqlite.SetMulticastBlockedParams{ID: id, Blocked: blocked}); err != nil {
				return err
			}
		}

		idsJSON, err := marshalStringArray(ids)
		if err != nil {
			return fmt.Errorf("encode provider group ids: %w", err)
		}
		if err := q.MarkProviderGroupsRemovedExcept(ctx, sqlite.MarkProviderGroupsRemovedExceptParams{
			Provider: snapshot.Provider,
			IdsJson:  idsJSON,
		}); err != nil {
			return fmt.Errorf("mark absent provider groups removed: %w", err)
		}

		after, err := loadProviderGroupState(ctx, q, snapshot.Provider)
		if err != nil {
			return err
		}
		changed = changedProviderGroupIDs(before, after)
		return nil
	})
	if err != nil {
		return nil, err
	}
	return changed, nil
}

// ProviderGroupID returns the stable Hive ID for a provider-owned group.
func ProviderGroupID(provider, providerGroupID string) string {
	return provider + ":group:" + providerGroupID
}

// ProviderGroupMemberID returns the stable row ID for one provider endpoint.
func ProviderGroupMemberID(groupID string, deviceID device.DeviceID, endpoint int) string {
	return groupID + ":member:" + string(deviceID) + ":" + strconv.Itoa(endpoint)
}

type providerGroupState struct {
	FriendlyName    string
	ProviderGroupID string
	Removed         bool
	Members         []string
}

func loadProviderGroupState(ctx context.Context, q *sqlite.Queries, provider string) (map[string]providerGroupState, error) {
	rows, err := q.ListProviderGroups(ctx, provider)
	if err != nil {
		return nil, fmt.Errorf("list provider groups: %w", err)
	}
	state := make(map[string]providerGroupState, len(rows))
	for _, row := range rows {
		providerGroupID := ""
		if row.ProviderGroupID != nil {
			providerGroupID = *row.ProviderGroupID
		}
		state[row.ID] = providerGroupState{
			FriendlyName:    row.FriendlyName,
			ProviderGroupID: providerGroupID,
			Removed:         row.Removed,
		}
	}
	members, err := q.ListProviderGroupMembers(ctx, provider)
	if err != nil {
		return nil, fmt.Errorf("list provider group members: %w", err)
	}
	for _, member := range members {
		entry := state[member.GroupID]
		endpoint := ""
		if member.ProviderEndpoint != nil {
			endpoint = strconv.FormatInt(*member.ProviderEndpoint, 10)
		}
		entry.Members = append(entry.Members, string(member.MemberType)+"\x00"+member.MemberID+"\x00"+endpoint)
		state[member.GroupID] = entry
	}
	return state, nil
}

func changedProviderGroupIDs(before, after map[string]providerGroupState) []string {
	ids := make(map[string]struct{}, len(before)+len(after))
	for id := range before {
		ids[id] = struct{}{}
	}
	for id := range after {
		ids[id] = struct{}{}
	}
	changed := make([]string, 0, len(ids))
	for id := range ids {
		if !reflect.DeepEqual(before[id], after[id]) {
			changed = append(changed, id)
		}
	}
	sort.Strings(changed)
	return changed
}
