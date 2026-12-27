package graph

import (
	"context"

	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/store"
)

func (r *Resolver) editRoom(ctx context.Context, id string, publish bool, write func(store.EditStore) error) (*model.Room, error) {
	var saved store.Room
	var members []store.RoomMember
	err := r.Store.Edit(ctx, func(tx store.EditStore) error {
		if err := write(tx); err != nil {
			return err
		}
		var err error
		saved, err = tx.GetRoom(ctx, id)
		if err != nil {
			return err
		}
		members, err = tx.ListRoomMembers(ctx, id)
		return err
	})
	if err != nil {
		return nil, err
	}
	if publish {
		r.publishRoomMembershipChanged()
	}
	return mapRoomMembers(ctx, r.StateReader, r.Store, saved, members), nil
}

func (r *Resolver) editGroup(ctx context.Context, id string, publish bool, write func(store.EditStore) error) (*model.Group, error) {
	var saved store.Group
	var members []store.GroupMember
	err := r.Store.Edit(ctx, func(tx store.EditStore) error {
		if err := write(tx); err != nil {
			return err
		}
		var err error
		saved, err = tx.GetGroup(ctx, id)
		if err != nil {
			return err
		}
		members, err = tx.ListGroupMembers(ctx, id)
		return err
	})
	if err != nil {
		return nil, err
	}
	if publish {
		r.publishGroupMembershipChanged()
	}
	return mapGroup(ctx, r.StateReader, r.Store, saved, members), nil
}

func (r *Resolver) editAutomation(ctx context.Context, id string, write func(store.EditStore) error) (*model.AutomationGraph, error) {
	var graph store.AutomationGraph
	err := r.Store.Edit(ctx, func(tx store.EditStore) error {
		if err := write(tx); err != nil {
			return err
		}
		var err error
		graph, err = tx.GetAutomationGraph(ctx, id)
		return err
	})
	if err != nil {
		return nil, err
	}
	application := r.reloadAutomations()
	result := r.mapAutomationGraph(ctx, graph, r.pendingHolds(id))
	result.Application = application
	return result, nil
}

func (r *Resolver) reloadAutomations() *model.ApplicationResult {
	if r.AutomationReloader == nil {
		return nil
	}
	return applicationResult("reload automations", r.AutomationReloader.Reload())
}

func applicationResult(operation string, err error) *model.ApplicationResult {
	if err != nil {
		graphLogger.Warn(operation, "error", err)
	}
	return &model.ApplicationResult{Success: err == nil}
}
