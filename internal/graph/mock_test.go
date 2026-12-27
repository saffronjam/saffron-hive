package graph

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"sync"
	"time"

	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/effect"
	"github.com/saffronjam/saffron-hive/internal/localization"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/zigbeemetadata"
)

type mockStateReader struct {
	mu      sync.RWMutex
	devices []device.Device
	states  map[device.DeviceID]*device.DeviceState
	mirror  func(device.Device)
}

func newMockStateReader() *mockStateReader {
	return &mockStateReader{
		states: make(map[device.DeviceID]*device.DeviceState),
	}
}

func (m *mockStateReader) GetDevice(id device.DeviceID) (device.Device, bool) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	for _, d := range m.devices {
		if d.ID == id {
			return d, true
		}
	}
	return device.Device{}, false
}

func (m *mockStateReader) GetDeviceState(id device.DeviceID) (*device.DeviceState, bool) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	st, ok := m.states[id]
	return st, ok
}

func (m *mockStateReader) ListDevices() []device.Device {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]device.Device, len(m.devices))
	copy(out, m.devices)
	return out
}

func (m *mockStateReader) GetGroup(_ device.GroupID) (device.Group, bool) {
	return device.Group{}, false
}

func (m *mockStateReader) ListGroups() []device.Group { return nil }

func (m *mockStateReader) ListGroupMembers(_ device.GroupID) []device.GroupMember { return nil }

func (m *mockStateReader) ResolveGroupDevices(_ device.GroupID) []device.DeviceID { return nil }

func (m *mockStateReader) addDevice(d device.Device) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.devices = append(m.devices, d)
	if m.mirror != nil {
		m.mirror(d)
	}
}

// applyUserFields mirrors device.MemoryStore.UpdateUserFields: it refreshes the
// user-owned metadata a device.updated event carries and leaves runtime state
// alone.
func (m *mockStateReader) applyUserFields(d device.Device) {
	m.mu.Lock()
	defer m.mu.Unlock()
	for i := range m.devices {
		if m.devices[i].ID != d.ID {
			continue
		}
		m.devices[i].Name = d.Name
		m.devices[i].Icon = d.Icon
		m.devices[i].Roles = d.Roles
		m.devices[i].Disabled = d.Disabled
		m.devices[i].Deleted = d.Deleted
		return
	}
}

func (m *mockStateReader) setDeviceState(id device.DeviceID, st *device.DeviceState) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.states[id] = st
}

type mockStore struct {
	mu                  sync.RWMutex
	scenes              map[string]store.Scene
	automations         map[string]store.Automation
	automationNodes     map[string][]store.AutomationNode
	automationEdges     map[string][]store.AutomationEdge
	groups              map[string]store.Group
	groupMembers        map[string][]store.GroupMember
	rooms               map[string]store.Room
	floorplan           *store.Floorplan
	stateSamples        []store.StateHistoryPoint
	activityEvents      []store.ActivityEvent
	devices             map[device.DeviceID]device.Device
	zigbeeMetadata      map[device.DeviceID]zigbeemetadata.Metadata
	imageSources        map[device.DeviceID][]string
	zigbeeMetadataReads int
	users               map[string]store.User // keyed by id
	guests              map[string]store.Guest
	zigbee2mqttCfg      *store.Zigbee2MQTTConfig
	tuyaConfig          *store.TuyaConfig
	dreameConfig        *store.DreameConfig
	topologies          []device.NetworkTopology
	effects             map[string]store.Effect
	activeEffects       map[string]effect.ActiveEffectRecord
	maintenanceAcks     []store.MaintenanceAcknowledgement
	localizedNames      map[string]localization.NameSet
	settings            map[string]string

	createSceneCalled       bool
	deleteSceneCalled       bool
	createAutomationCalled  bool
	deleteAutomationCalled  bool
	createGroupCalled       bool
	deleteGroupCalled       bool
	toggleCalled            bool
	updatePasswordHashErr   error
	updatePasswordHashCalls int
}

type mockSceneRunner struct {
	mu          sync.Mutex
	store       *mockStore
	applied     []string
	deactivated []string
}

func (m *mockSceneRunner) IsActive(string) bool { return false }

func (m *mockSceneRunner) Apply(ctx context.Context, sceneID string) (store.Scene, error) {
	m.mu.Lock()
	m.applied = append(m.applied, sceneID)
	m.mu.Unlock()
	return m.store.GetScene(ctx, sceneID)
}

func (m *mockSceneRunner) Deactivate(_ context.Context, sceneID string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.deactivated = append(m.deactivated, sceneID)
	return nil
}

func (m *mockSceneRunner) appliedScenes() []string {
	m.mu.Lock()
	defer m.mu.Unlock()
	return append([]string(nil), m.applied...)
}

func (m *mockSceneRunner) deactivatedScenes() []string {
	m.mu.Lock()
	defer m.mu.Unlock()
	return append([]string(nil), m.deactivated...)
}

func (m *mockStore) ListMaintenanceAcknowledgements(_ context.Context) ([]store.MaintenanceAcknowledgement, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return append([]store.MaintenanceAcknowledgement(nil), m.maintenanceAcks...), nil
}

func (m *mockStore) InsertMaintenanceAcknowledgements(_ context.Context, rows []store.InsertMaintenanceAcknowledgementParams) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	for _, row := range rows {
		m.maintenanceAcks = append(m.maintenanceAcks, store.MaintenanceAcknowledgement{
			TaskKey: row.TaskKey, ConditionFingerprint: row.ConditionFingerprint,
			CompletedAt: row.CompletedAt, CompletedBy: row.CompletedBy,
		})
	}
	return nil
}

func (m *mockStore) ResetMaintenanceAcknowledgements(_ context.Context, taskKey string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	remaining := m.maintenanceAcks[:0]
	for _, row := range m.maintenanceAcks {
		if row.TaskKey != taskKey {
			remaining = append(remaining, row)
		}
	}
	m.maintenanceAcks = remaining
	return nil
}

func (m *mockStore) DeleteMaintenanceAcknowledgementFingerprints(_ context.Context, taskKey string, fingerprints []string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	remove := map[string]struct{}{}
	for _, fingerprint := range fingerprints {
		remove[fingerprint] = struct{}{}
	}
	remaining := m.maintenanceAcks[:0]
	for _, row := range m.maintenanceAcks {
		_, matched := remove[row.ConditionFingerprint]
		if row.TaskKey != taskKey || !matched {
			remaining = append(remaining, row)
		}
	}
	m.maintenanceAcks = remaining
	return nil
}

func (m *mockStore) ListZigbeeFirmwareCandidates(_ context.Context) ([]zigbeemetadata.Metadata, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]zigbeemetadata.Metadata, 0, len(m.zigbeeMetadata))
	for _, metadata := range m.zigbeeMetadata {
		out = append(out, metadata)
	}
	return out, nil
}

func newMockStore() *mockStore {
	return &mockStore{
		scenes:          make(map[string]store.Scene),
		automations:     make(map[string]store.Automation),
		automationNodes: make(map[string][]store.AutomationNode),
		automationEdges: make(map[string][]store.AutomationEdge),
		groups:          make(map[string]store.Group),
		groupMembers:    make(map[string][]store.GroupMember),
		rooms:           make(map[string]store.Room),
		devices:         make(map[device.DeviceID]device.Device),
		zigbeeMetadata:  make(map[device.DeviceID]zigbeemetadata.Metadata),
		users:           make(map[string]store.User),
		guests:          make(map[string]store.Guest),
		effects:         make(map[string]store.Effect),
		activeEffects:   make(map[string]effect.ActiveEffectRecord),
		localizedNames:  make(map[string]localization.NameSet),
		settings:        make(map[string]string),
	}
}

func (m *mockStore) GetZigbeeDeviceMetadata(_ context.Context, id device.DeviceID) (*zigbeemetadata.Metadata, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.zigbeeMetadataReads++
	metadata, ok := m.zigbeeMetadata[id]
	if !ok {
		return nil, nil
	}
	return &metadata, nil
}

func (m *mockStore) GetDevice(_ context.Context, id device.DeviceID) (device.Device, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	d, ok := m.devices[id]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	return d, nil
}

func (m *mockStore) putDevice(d device.Device) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.devices[d.ID] = d
}

func (m *mockStore) ListDevices(_ context.Context) ([]device.Device, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]device.Device, 0, len(m.devices))
	for _, d := range m.devices {
		out = append(out, d)
	}
	return out, nil
}

func (m *mockStore) ListDevicesBySource(_ context.Context, source device.Source) ([]device.Device, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]device.Device, 0, len(m.devices))
	for _, d := range m.devices {
		if d.Source == source {
			out = append(out, d)
		}
	}
	return out, nil
}

func (m *mockStore) UpdateDevice(_ context.Context, params store.UpdateDeviceParams) (device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	d, ok := m.devices[params.ID]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	d.Available = params.Available
	d.Removed = params.Removed
	d.LastSeen = params.LastSeen
	if params.SetRoles {
		if err := device.ValidateDeviceRoles(d, params.Roles); err != nil {
			return device.Device{}, err
		}
		d.Roles = params.Roles
	}
	m.devices[params.ID] = d
	return d, nil
}

func (m *mockStore) UpdateDeviceIcon(_ context.Context, params store.UpdateDeviceIconParams) (device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	d, ok := m.devices[params.ID]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	if params.SetIcon {
		d.Icon = params.Icon
	}
	m.devices[params.ID] = d
	return d, nil
}

func (m *mockStore) UpdateDeviceDisplayColor(_ context.Context, params store.UpdateDeviceDisplayColorParams) (device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	d, ok := m.devices[params.ID]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	if params.SetColor {
		d.DisplayColor = params.Color
	}
	m.devices[params.ID] = d
	return d, nil
}

func (m *mockStore) UpdateDeviceDisplayBrightness(_ context.Context, params store.UpdateDeviceDisplayBrightnessParams) (device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	d, ok := m.devices[params.ID]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	if params.SetBrightness {
		d.DisplayBrightness = params.Brightness
	}
	m.devices[params.ID] = d
	return d, nil
}

func (m *mockStore) SetDeviceName(_ context.Context, id device.DeviceID, name *string) (device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	d, ok := m.devices[id]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	d.Name = name
	m.devices[id] = d
	return d, nil
}

func (m *mockStore) MarkDevicesSeen(_ context.Context, ids []device.DeviceID) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	var n int64
	for _, id := range ids {
		d, ok := m.devices[id]
		if !ok || d.Seen {
			continue
		}
		d.Seen = true
		m.devices[id] = d
		n++
	}
	return n, nil
}

func (m *mockStore) SetDeviceDisabled(_ context.Context, id device.DeviceID, disabled bool) (device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	d, ok := m.devices[id]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	if !disabled && d.Deleted {
		return device.Device{}, errors.New("restore device before enabling it")
	}
	d.Disabled = disabled
	m.devices[id] = d
	return d, nil
}

func (m *mockStore) MarkDeviceDeleted(_ context.Context, id device.DeviceID) (device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	d, ok := m.devices[id]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	d.Deleted = true
	d.Disabled = true
	m.devices[id] = d
	return d, nil
}

func (m *mockStore) RestoreDevice(_ context.Context, id device.DeviceID) (device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	d, ok := m.devices[id]
	if !ok {
		return device.Device{}, sql.ErrNoRows
	}
	d.Deleted = false
	m.devices[id] = d
	return d, nil
}

func (m *mockStore) BatchMarkDevicesDeleted(_ context.Context, ids []device.DeviceID) ([]device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	changed := make([]device.Device, 0, len(ids))
	seen := make(map[device.DeviceID]struct{}, len(ids))
	for _, id := range ids {
		if _, duplicate := seen[id]; duplicate {
			continue
		}
		seen[id] = struct{}{}
		d, ok := m.devices[id]
		if !ok || d.Deleted {
			continue
		}
		d.Deleted = true
		d.Disabled = true
		m.devices[id] = d
		changed = append(changed, d)
	}
	return changed, nil
}

func (m *mockStore) BatchRestoreDevices(_ context.Context, ids []device.DeviceID) ([]device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	changed := make([]device.Device, 0, len(ids))
	seen := make(map[device.DeviceID]struct{}, len(ids))
	for _, id := range ids {
		if _, duplicate := seen[id]; duplicate {
			continue
		}
		seen[id] = struct{}{}
		d, ok := m.devices[id]
		if !ok || !d.Deleted {
			continue
		}
		d.Deleted = false
		m.devices[id] = d
		changed = append(changed, d)
	}
	return changed, nil
}

func (m *mockStore) CreateScene(_ context.Context, params store.CreateSceneParams) (store.Scene, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.createSceneCalled = true
	s := store.Scene{ID: params.ID, Name: params.Name, Definition: params.Definition}
	m.scenes[params.ID] = s
	return s, nil
}

func (m *mockStore) GetScene(_ context.Context, id string) (store.Scene, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	s, ok := m.scenes[id]
	if !ok {
		return store.Scene{}, fmt.Errorf("scene %q not found", id)
	}
	return s, nil
}

func (m *mockStore) ListScenes(_ context.Context) ([]store.Scene, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	var out []store.Scene
	for _, s := range m.scenes {
		out = append(out, s)
	}
	return out, nil
}

func (m *mockStore) UpdateScene(_ context.Context, id string, params store.UpdateSceneParams) (store.Scene, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	s, ok := m.scenes[id]
	if !ok {
		return store.Scene{}, fmt.Errorf("scene %q not found", id)
	}
	if s.Revision != params.ExpectedRevision {
		return store.Scene{}, store.ErrRevisionConflict
	}
	s.Revision++
	if params.Name != nil {
		s.Name = *params.Name
	}
	if params.SetIcon {
		s.Icon = params.Icon
	}
	if params.Definition != nil {
		s.Definition = *params.Definition
	}
	m.scenes[id] = s
	return s, nil
}

func (m *mockStore) DeleteScene(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.deleteSceneCalled = true
	delete(m.scenes, id)
	return nil
}

func (m *mockStore) BatchDeleteScenes(_ context.Context, ids []string) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	var n int64
	for _, id := range ids {
		if _, ok := m.scenes[id]; ok {
			delete(m.scenes, id)
			n++
		}
	}
	return n, nil
}

func (m *mockStore) CreateAutomation(_ context.Context, params store.CreateAutomationParams) (store.Automation, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.createAutomationCalled = true
	a := store.Automation{
		ID:      params.ID,
		Name:    params.Name,
		Enabled: params.Enabled,
	}
	for _, n := range params.Nodes {
		m.automationNodes[params.ID] = append(m.automationNodes[params.ID], store.AutomationNode{ID: n.ID, AutomationID: params.ID, Type: n.Type, Config: n.Config, PositionX: n.PositionX, PositionY: n.PositionY})
	}
	for _, e := range params.Edges {
		m.automationEdges[params.ID] = append(m.automationEdges[params.ID], store.AutomationEdge{AutomationID: params.ID, FromNodeID: e.FromNodeID, ToNodeID: e.ToNodeID})
	}

	m.automations[params.ID] = a
	return a, nil
}

func (m *mockStore) GetAutomation(_ context.Context, id string) (store.Automation, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	a, ok := m.automations[id]
	if !ok {
		return store.Automation{}, fmt.Errorf("automation %q not found", id)
	}
	return a, nil
}

func (m *mockStore) ListAutomations(_ context.Context) ([]store.Automation, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	var out []store.Automation
	for _, a := range m.automations {
		out = append(out, a)
	}
	return out, nil
}

func (m *mockStore) ListEnabledAutomations(_ context.Context) ([]store.Automation, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	var out []store.Automation
	for _, a := range m.automations {
		if a.Enabled {
			out = append(out, a)
		}
	}
	return out, nil
}

func (m *mockStore) UpdateAutomation(ctx context.Context, id string, params store.UpdateAutomationParams) (store.Automation, error) {
	if params.Nodes != nil && params.Edges != nil {
		if err := m.ReplaceAutomationGraph(ctx, id, *params.Nodes, *params.Edges); err != nil {
			return store.Automation{}, err
		}
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	a := m.automations[id]
	if a.Revision != params.ExpectedRevision {
		return store.Automation{}, store.ErrRevisionConflict
	}
	a.Revision++
	if params.Name != nil {
		a.Name = *params.Name
	}
	if params.Enabled != nil {
		m.toggleCalled = true
		a.Enabled = *params.Enabled
	}
	if params.Definitions != nil {
		a.Definitions = *params.Definitions
	}
	if params.SetIcon {
		a.Icon = params.Icon
	}
	m.automations[id] = a
	return a, nil
}

func (m *mockStore) DeleteAutomation(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.deleteAutomationCalled = true
	delete(m.automations, id)
	delete(m.automationNodes, id)
	delete(m.automationEdges, id)
	return nil
}

func (m *mockStore) BatchDeleteAutomations(_ context.Context, ids []string) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	var n int64
	for _, id := range ids {
		if _, ok := m.automations[id]; ok {
			delete(m.automations, id)
			delete(m.automationNodes, id)
			delete(m.automationEdges, id)
			n++
		}
	}
	return n, nil
}

func (m *mockStore) CreateAutomationNode(_ context.Context, params store.CreateAutomationNodeParams) (store.AutomationNode, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	n := store.AutomationNode{
		ID:           params.ID,
		AutomationID: params.AutomationID,
		Type:         params.Type,
		Config:       params.Config,
	}
	m.automationNodes[params.AutomationID] = append(m.automationNodes[params.AutomationID], n)
	return n, nil
}

func (m *mockStore) ListAutomationNodes(_ context.Context, automationID string) ([]store.AutomationNode, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.automationNodes[automationID], nil
}

func (m *mockStore) CreateAutomationEdge(_ context.Context, params store.CreateAutomationEdgeParams) (store.AutomationEdge, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	e := store.AutomationEdge{
		AutomationID: params.AutomationID,
		FromNodeID:   params.FromNodeID,
		ToNodeID:     params.ToNodeID,
	}
	m.automationEdges[params.AutomationID] = append(m.automationEdges[params.AutomationID], e)
	return e, nil
}

func (m *mockStore) ListAutomationEdges(_ context.Context, automationID string) ([]store.AutomationEdge, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.automationEdges[automationID], nil
}

func (m *mockStore) DeleteAutomationNodeStateByAutomation(_ context.Context, _ string) error {
	return nil
}

func (m *mockStore) GetWebhookEndpoint(_ context.Context, id string) (store.WebhookEndpoint, error) {
	return store.WebhookEndpoint{}, fmt.Errorf("webhook endpoint %q not found", id)
}

func (m *mockStore) ListWebhookEndpoints(_ context.Context) ([]store.WebhookEndpoint, error) {
	return nil, nil
}

func (m *mockStore) UpdateWebhookEndpoint(_ context.Context, _ store.UpdateWebhookEndpointParams) (store.WebhookEndpoint, error) {
	return store.WebhookEndpoint{}, nil
}

func (m *mockStore) BatchDeleteWebhookEndpoints(_ context.Context, _ []string) (int64, error) {
	return 0, nil
}

func (m *mockStore) ListWebhookEndpointAutomationReferences(_ context.Context, _ string) ([]store.WebhookAutomationReference, error) {
	return nil, nil
}

func (m *mockStore) ListWebhookDeliveries(_ context.Context, _ string, _ *time.Time, _ int) ([]store.WebhookDelivery, error) {
	return nil, nil
}

func (m *mockStore) ReplaceAutomationGraph(_ context.Context, automationID string, nodes []store.CreateAutomationNodeParams, edges []store.CreateAutomationEdgeParams) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	replacedNodes := make([]store.AutomationNode, len(nodes))
	for i, n := range nodes {
		replacedNodes[i] = store.AutomationNode{
			ID:           n.ID,
			AutomationID: automationID,
			Type:         n.Type,
			Config:       n.Config,
			PositionX:    n.PositionX,
			PositionY:    n.PositionY,
		}
	}
	replacedEdges := make([]store.AutomationEdge, len(edges))
	for i, e := range edges {
		replacedEdges[i] = store.AutomationEdge{
			AutomationID: automationID,
			FromNodeID:   e.FromNodeID,
			ToNodeID:     e.ToNodeID,
		}
	}
	m.automationNodes[automationID] = replacedNodes
	m.automationEdges[automationID] = replacedEdges
	return nil
}

func (m *mockStore) GetAutomationGraph(_ context.Context, automationID string) (store.AutomationGraph, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	a, ok := m.automations[automationID]
	if !ok {
		return store.AutomationGraph{}, fmt.Errorf("automation %q not found", automationID)
	}
	return store.AutomationGraph{
		Automation: a,
		Nodes:      m.automationNodes[automationID],
		Edges:      m.automationEdges[automationID],
	}, nil
}

func (m *mockStore) CreateGroup(_ context.Context, params store.CreateGroupParams) (store.Group, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.createGroupCalled = true
	name := params.Name
	g := store.Group{ID: params.ID, Name: &name, Provider: store.GroupProviderHive}
	m.groups[params.ID] = g
	return g, nil
}

func (m *mockStore) GetGroup(_ context.Context, id string) (store.Group, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	g, ok := m.groups[id]
	if !ok {
		return store.Group{}, fmt.Errorf("group %q not found", id)
	}
	return g, nil
}

func (m *mockStore) ListGroups(_ context.Context) ([]store.Group, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	var out []store.Group
	for _, g := range m.groups {
		out = append(out, g)
	}
	return out, nil
}

func (m *mockStore) UpdateGroup(_ context.Context, params store.UpdateGroupParams) (store.Group, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	g, ok := m.groups[params.ID]
	if !ok {
		return store.Group{}, fmt.Errorf("group %q not found", params.ID)
	}
	if params.SetName {
		g.Name = params.Name
	}
	if params.SetIcon {
		g.Icon = params.Icon
	}
	if params.SetTags {
		g.Tags = params.Tags
	}
	m.groups[params.ID] = g
	return g, nil
}

func (m *mockStore) DeleteGroup(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.deleteGroupCalled = true
	delete(m.groups, id)
	delete(m.groupMembers, id)
	return nil
}

func (m *mockStore) BatchDeleteGroups(_ context.Context, ids []string) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	var n int64
	for _, id := range ids {
		if _, ok := m.groups[id]; ok {
			delete(m.groups, id)
			delete(m.groupMembers, id)
			n++
		}
	}
	return n, nil
}

func (m *mockStore) AddGroupMember(_ context.Context, params store.AddGroupMemberParams) (store.GroupMember, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	gm := store.GroupMember{
		ID:         params.ID,
		GroupID:    params.GroupID,
		MemberType: params.MemberType,
		MemberID:   params.MemberID,
	}
	m.groupMembers[params.GroupID] = append(m.groupMembers[params.GroupID], gm)
	return gm, nil
}

func (m *mockStore) BatchAddGroupDevices(_ context.Context, groupID string, deviceIDs []string) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	existing := make(map[string]struct{})
	for _, gm := range m.groupMembers[groupID] {
		if gm.MemberType == device.GroupMemberDevice {
			existing[gm.MemberID] = struct{}{}
		}
	}
	var n int64
	for _, did := range deviceIDs {
		if _, ok := existing[did]; ok {
			continue
		}
		m.groupMembers[groupID] = append(m.groupMembers[groupID], store.GroupMember{
			ID:         "mock-" + did,
			GroupID:    groupID,
			MemberType: device.GroupMemberDevice,
			MemberID:   did,
		})
		existing[did] = struct{}{}
		n++
	}
	return n, nil
}

func (m *mockStore) ListGroupMembers(_ context.Context, groupID string) ([]store.GroupMember, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.groupMembers[groupID], nil
}

func (m *mockStore) GetGroupMemberGroupID(_ context.Context, id string) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	for groupID, members := range m.groupMembers {
		for _, member := range members {
			if member.ID == id {
				return groupID, nil
			}
		}
	}
	return "", sql.ErrNoRows
}

func (m *mockStore) RemoveGroupMember(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	for groupID, members := range m.groupMembers {
		var filtered []store.GroupMember
		for _, gm := range members {
			if gm.ID != id {
				filtered = append(filtered, gm)
			}
		}
		m.groupMembers[groupID] = filtered
	}
	return nil
}

func (m *mockStore) ListGroupsContainingMember(_ context.Context, memberType device.GroupMemberType, memberID string) ([]store.Group, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	var out []store.Group
	for groupID, members := range m.groupMembers {
		for _, gm := range members {
			if gm.MemberType == memberType && gm.MemberID == memberID {
				if g, ok := m.groups[groupID]; ok {
					out = append(out, g)
				}
				break
			}
		}
	}
	return out, nil
}

func (m *mockStore) QueryStateHistory(_ context.Context, q store.StateHistoryQuery) ([]store.StateHistoryPoint, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	deviceSet := make(map[string]struct{}, len(q.DeviceIDs))
	for _, id := range q.DeviceIDs {
		deviceSet[string(id)] = struct{}{}
	}
	fieldSet := make(map[string]struct{}, len(q.Fields))
	for _, f := range q.Fields {
		fieldSet[f] = struct{}{}
	}
	var out []store.StateHistoryPoint
	for _, p := range m.stateSamples {
		if _, ok := deviceSet[string(p.DeviceID)]; !ok {
			continue
		}
		if _, ok := fieldSet[p.Field]; !ok {
			continue
		}
		if !q.From.IsZero() && p.At.Before(q.From) {
			continue
		}
		if !q.To.IsZero() && p.At.After(q.To) {
			continue
		}
		out = append(out, p)
		if q.Limit > 0 && len(out) >= q.Limit {
			break
		}
	}
	return out, nil
}

func (m *mockStore) ActivityBounds(context.Context) (first, last int64, err error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	for _, event := range m.activityEvents {
		if first == 0 || event.ID < first {
			first = event.ID
		}
		if event.ID > last {
			last = event.ID
		}
	}
	return first, last, nil
}

func (m *mockStore) QueryActivityEvents(_ context.Context, q store.ActivityQuery) ([]store.ActivityEvent, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	var out []store.ActivityEvent
	for i := len(m.activityEvents) - 1; i >= 0; i-- {
		e := m.activityEvents[i]
		if !q.Advanced && (e.Type == "command.requested" || e.Type == "automation.node_activated") {
			continue
		}
		if len(q.Types) > 0 {
			matched := false
			for _, t := range q.Types {
				if e.Type == t {
					matched = true
					break
				}
			}
			if !matched {
				continue
			}
		}
		if q.DeviceID != nil && (e.DeviceID == nil || *e.DeviceID != *q.DeviceID) {
			continue
		}
		if q.RoomID != nil && (e.RoomID == nil || *e.RoomID != *q.RoomID) {
			continue
		}
		if q.Since != nil && e.Timestamp.Before(*q.Since) {
			continue
		}
		out = append(out, e)
		if q.Limit > 0 && len(out) >= q.Limit {
			break
		}
	}
	return out, nil
}

func (m *mockStore) PruneActivityEventsOlderThan(_ context.Context, cutoff time.Time) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	kept := m.activityEvents[:0]
	var pruned int64
	for _, e := range m.activityEvents {
		if e.Timestamp.Before(cutoff) {
			pruned++
			continue
		}
		kept = append(kept, e)
	}
	m.activityEvents = kept
	return pruned, nil
}

func (m *mockStore) GetZigbee2MQTTConfig(_ context.Context) (*store.Zigbee2MQTTConfig, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.zigbee2mqttCfg, nil
}

func (m *mockStore) UpsertZigbee2MQTTConfig(_ context.Context, cfg store.Zigbee2MQTTConfig) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.zigbee2mqttCfg = &cfg
	return nil
}

func (m *mockStore) DeleteZigbee2MQTTConfig(_ context.Context) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.zigbee2mqttCfg = nil
	return nil
}

func (m *mockStore) ListNetworkTopologies(_ context.Context) ([]device.NetworkTopology, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return append([]device.NetworkTopology(nil), m.topologies...), nil
}

func (m *mockStore) GetTuyaConfig(_ context.Context) (*store.TuyaConfig, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.tuyaConfig, nil
}

func (m *mockStore) UpsertTuyaConfig(_ context.Context, cfg store.TuyaConfig) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.tuyaConfig = &cfg
	return nil
}

func (m *mockStore) DeleteTuyaConfig(_ context.Context) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.tuyaConfig = nil
	return nil
}

func (m *mockStore) ListSettings(_ context.Context) ([]store.Setting, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	settings := make([]store.Setting, 0, len(m.settings))
	for key, value := range m.settings {
		settings = append(settings, store.Setting{Key: key, Value: value})
	}
	return settings, nil
}

func (m *mockStore) UpsertSetting(_ context.Context, key, value string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.settings[key] = value
	return nil
}

func (m *mockStore) ListLocalizedNameSets(_ context.Context) ([]localization.NameSet, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]localization.NameSet, 0, len(m.localizedNames))
	for _, names := range m.localizedNames {
		out = append(out, names)
	}
	return out, nil
}

func (m *mockStore) ReplaceLocalizedNameSet(_ context.Context, names localization.NameSet) (localization.NameSet, error) {
	if err := names.Validate(); err != nil {
		return localization.NameSet{}, err
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	key := names.EntityType + "\x00" + names.EntityID
	current, ok := m.localizedNames[key]
	if ok && current.SourceLanguage != names.SourceLanguage {
		return localization.NameSet{}, errors.New("source language is immutable")
	}
	m.localizedNames[key] = names
	return names, nil
}

func (m *mockStore) CreateRoom(_ context.Context, params store.CreateRoomParams) (store.Room, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	r := store.Room{ID: params.ID, Name: params.Name}
	m.rooms[params.ID] = r
	return r, nil
}

func (m *mockStore) GetRoom(_ context.Context, id string) (store.Room, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	r, ok := m.rooms[id]
	if !ok {
		return store.Room{}, fmt.Errorf("room %q not found", id)
	}
	return r, nil
}

func (m *mockStore) ListRooms(_ context.Context) ([]store.Room, error) {
	return nil, nil
}

func (m *mockStore) UpdateRoom(_ context.Context, _ store.UpdateRoomParams) (store.Room, error) {
	return store.Room{}, nil
}

func (m *mockStore) DeleteRoom(_ context.Context, _ string) error {
	return nil
}

func (m *mockStore) BatchDeleteRooms(_ context.Context, _ []string) (int64, error) {
	return 0, nil
}

func (m *mockStore) AddRoomMember(_ context.Context, params store.AddRoomMemberParams) (store.RoomMember, error) {
	return store.RoomMember{
		ID:         params.ID,
		RoomID:     params.RoomID,
		MemberType: params.MemberType,
		MemberID:   params.MemberID,
	}, nil
}

func (m *mockStore) BatchAddRoomMembers(_ context.Context, _ string, members []store.RoomMemberInput) (int64, error) {
	return int64(len(members)), nil
}

func (m *mockStore) ListRoomMembers(_ context.Context, _ string) ([]store.RoomMember, error) {
	return nil, nil
}

// Room memberships are not tracked by the mock, so every membership id is
// reported as belonging to the single room the room fixtures use.
func (m *mockStore) GetRoomMemberRoomID(_ context.Context, _ string) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	for id := range m.rooms {
		return id, nil
	}
	return "", sql.ErrNoRows
}

func (m *mockStore) RemoveRoomMember(_ context.Context, _ string) error {
	return nil
}

func (m *mockStore) ListRoomsContainingMember(_ context.Context, _ device.RoomMemberType, _ string) ([]store.Room, error) {
	return nil, nil
}

func (m *mockStore) GetFloorplanGraph(_ context.Context) (*store.Floorplan, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.floorplan, nil
}

func (m *mockStore) ReplaceFloorplan(_ context.Context, params store.ReplaceFloorplanParams) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.floorplan = &store.Floorplan{
		ID:           params.ID,
		Name:         params.Name,
		CreatedAt:    time.Now(),
		UpdatedAt:    time.Now(),
		Vertices:     params.Vertices,
		Walls:        params.Walls,
		Openings:     params.Openings,
		DoorBindings: params.DoorBindings,
		Rooms:        params.Rooms,
		Placements:   params.Placements,
		Furniture:    params.Furniture,
	}
	return nil
}

func (m *mockStore) CreateUser(_ context.Context, params store.CreateUserParams) (store.User, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	for _, u := range m.users {
		if u.Username == params.Username {
			return store.User{}, fmt.Errorf("username %q already exists", params.Username)
		}
	}
	u := store.User{
		ID:                 params.ID,
		Username:           params.Username,
		Name:               params.Name,
		PasswordHash:       params.PasswordHash,
		MustChangePassword: params.MustChangePassword,
	}
	m.users[params.ID] = u
	return u, nil
}

func (m *mockStore) GetUserByUsername(_ context.Context, username string) (store.User, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	for _, u := range m.users {
		if u.Username == username {
			return u, nil
		}
	}
	return store.User{}, fmt.Errorf("user %q not found", username)
}

func (m *mockStore) ListUsers(_ context.Context) ([]store.User, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]store.User, 0, len(m.users))
	for _, u := range m.users {
		out = append(out, u)
	}
	return out, nil
}

func (m *mockStore) CountUsers(_ context.Context) (int, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return len(m.users), nil
}

func (m *mockStore) GetUserByID(_ context.Context, id string) (store.User, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	u, ok := m.users[id]
	if !ok {
		return store.User{}, fmt.Errorf("user %q not found", id)
	}
	return u, nil
}

func (m *mockStore) UpdateUserProfile(_ context.Context, params store.UpdateUserProfileParams) (store.User, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	u, ok := m.users[params.ID]
	if !ok {
		return store.User{}, fmt.Errorf("user %q not found", params.ID)
	}
	if params.Name != nil {
		u.Name = *params.Name
	}
	if params.Theme != nil {
		u.Theme = *params.Theme
	}
	if params.HapticsEnabled != nil {
		u.HapticsEnabled = *params.HapticsEnabled
	}
	if params.Language != nil {
		u.Language = *params.Language
	}
	m.users[params.ID] = u
	return u, nil
}

func (m *mockStore) ClearUserAvatar(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	u, ok := m.users[id]
	if !ok {
		return fmt.Errorf("user %q not found", id)
	}
	u.AvatarPath = nil
	m.users[id] = u
	return nil
}

func (m *mockStore) UpdateUserPasswordHash(_ context.Context, id, hash string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.updatePasswordHashCalls++
	if m.updatePasswordHashErr != nil {
		return m.updatePasswordHashErr
	}
	u, ok := m.users[id]
	if !ok {
		return fmt.Errorf("user %q not found", id)
	}
	u.PasswordHash = hash
	m.users[id] = u
	return nil
}

func (m *mockStore) CompleteFirstPasswordChange(_ context.Context, id, hash string) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	u, ok := m.users[id]
	if !ok {
		return 0, fmt.Errorf("user %q not found", id)
	}
	if !u.MustChangePassword {
		return 0, nil
	}
	u.PasswordHash = hash
	u.MustChangePassword = false
	m.users[id] = u
	return 1, nil
}

func (m *mockStore) ResetUserPassword(_ context.Context, id, hash string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	u, ok := m.users[id]
	if !ok {
		return fmt.Errorf("user %q not found", id)
	}
	u.PasswordHash = hash
	u.MustChangePassword = true
	u.TokenVersion++
	m.users[id] = u
	return nil
}

func (m *mockStore) BumpUserTokenVersion(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	u, ok := m.users[id]
	if !ok {
		return fmt.Errorf("user %q not found", id)
	}
	u.TokenVersion++
	m.users[id] = u
	return nil
}

func (m *mockStore) DeleteUser(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.users[id]; !ok {
		return fmt.Errorf("user %q not found", id)
	}
	delete(m.users, id)
	return nil
}

func (m *mockStore) BatchDeleteUsers(_ context.Context, ids []string) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	var n int64
	for _, id := range ids {
		if _, ok := m.users[id]; ok {
			delete(m.users, id)
			n++
		}
	}
	return n, nil
}

func (m *mockStore) CreateGuest(_ context.Context, params store.CreateGuestParams) (store.Guest, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	for id, guest := range m.guests {
		if guest.NormalizedName != params.NormalizedName {
			continue
		}
		if !guest.ExpiresAt.After(params.CreatedAt) {
			delete(m.guests, id)
			continue
		}
		return store.Guest{}, fmt.Errorf("unique guest name")
	}
	guest := store.Guest{
		ID:             params.ID,
		Name:           params.Name,
		NormalizedName: params.NormalizedName,
		Language:       params.Language,
		ExpiresAt:      params.ExpiresAt,
		CreatedAt:      params.CreatedAt,
	}
	m.guests[guest.ID] = guest
	return guest, nil
}

func (m *mockStore) UpdateGuestLanguage(_ context.Context, id, language string) (store.Guest, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	guest, ok := m.guests[id]
	if !ok {
		return store.Guest{}, sql.ErrNoRows
	}
	guest.Language = language
	m.guests[id] = guest
	return guest, nil
}

func (m *mockStore) GetGuestByID(_ context.Context, id string) (store.Guest, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	guest, ok := m.guests[id]
	if !ok {
		return store.Guest{}, sql.ErrNoRows
	}
	return guest, nil
}

func (m *mockStore) GetActiveGuestByID(_ context.Context, id string, now time.Time) (store.Guest, error) {
	guest, err := m.GetGuestByID(context.Background(), id)
	if err != nil || !guest.ExpiresAt.After(now) {
		return store.Guest{}, sql.ErrNoRows
	}
	return guest, nil
}

func (m *mockStore) GetActiveGuestByNormalizedName(_ context.Context, name string, now time.Time) (store.Guest, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	for _, guest := range m.guests {
		if guest.NormalizedName == name && guest.ExpiresAt.After(now) {
			return guest, nil
		}
	}
	return store.Guest{}, sql.ErrNoRows
}

func (m *mockStore) ListActiveGuests(_ context.Context, now time.Time) ([]store.Guest, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	guests := make([]store.Guest, 0, len(m.guests))
	for _, guest := range m.guests {
		if guest.ExpiresAt.After(now) {
			guests = append(guests, guest)
		}
	}
	return guests, nil
}

func (m *mockStore) UpdateGuestExpiresAt(_ context.Context, id string, expiresAt time.Time) (store.Guest, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	guest, ok := m.guests[id]
	if !ok {
		return store.Guest{}, sql.ErrNoRows
	}
	guest.ExpiresAt = expiresAt
	m.guests[id] = guest
	return guest, nil
}

func (m *mockStore) DeleteGuest(_ context.Context, id string) (bool, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.guests[id]; !ok {
		return false, nil
	}
	delete(m.guests, id)
	return true, nil
}

func (m *mockStore) BatchDeleteGuests(_ context.Context, ids []string) ([]string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	deleted := make([]string, 0, len(ids))
	for _, id := range ids {
		if _, ok := m.guests[id]; ok {
			delete(m.guests, id)
			deleted = append(deleted, id)
		}
	}
	return deleted, nil
}

func (m *mockStore) GetUserAvatarPath(_ context.Context, id string) (*string, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	u, ok := m.users[id]
	if !ok {
		return nil, fmt.Errorf("user %q not found", id)
	}
	return u.AvatarPath, nil
}

func (m *mockStore) GetUserAvatarPathsByIDs(_ context.Context, ids []string) (map[string]string, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make(map[string]string)
	for _, id := range ids {
		u, ok := m.users[id]
		if !ok {
			continue
		}
		if u.AvatarPath != nil && *u.AvatarPath != "" {
			out[id] = *u.AvatarPath
		}
	}
	return out, nil
}

func (m *mockStore) ResolveTargetDeviceIDs(_ context.Context, _ device.TargetType, targetID string) []device.DeviceID {
	return []device.DeviceID{device.DeviceID(targetID)}
}

func (m *mockStore) CreateEffect(_ context.Context, params store.CreateEffectParams) (store.Effect, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	tracks := make([]store.EffectTrack, len(params.Tracks))
	for i, t := range params.Tracks {
		clips := make([]store.EffectClip, len(t.Clips))
		for j, c := range t.Clips {
			clips[j] = store.EffectClip{
				ID:              c.ID,
				TrackID:         t.ID,
				StartMs:         c.StartMs,
				TransitionMinMs: c.TransitionMinMs,
				TransitionMaxMs: c.TransitionMaxMs,
				Kind:            c.Kind,
				ConfigJSON:      c.ConfigJSON,
			}
		}
		tracks[i] = store.EffectTrack{
			ID:       t.ID,
			EffectID: params.ID,
			Index:    t.Index,
			Clips:    clips,
		}
	}
	now := time.Now()
	e := store.Effect{
		ID:         params.ID,
		Name:       params.Name,
		Icon:       params.Icon,
		Kind:       params.Kind,
		NativeName: params.NativeName,
		Loop:       params.Loop,
		DurationMs: params.DurationMs,
		CreatedAt:  now,
		UpdatedAt:  now,
		Tracks:     tracks,
	}
	m.effects[params.ID] = e
	return e, nil
}

func (m *mockStore) GetEffect(_ context.Context, id string) (store.Effect, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	e, ok := m.effects[id]
	if !ok {
		return store.Effect{}, fmt.Errorf("effect %q not found", id)
	}
	return e, nil
}

func (m *mockStore) ListEffects(_ context.Context) ([]store.Effect, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]store.Effect, 0, len(m.effects))
	for _, e := range m.effects {
		out = append(out, e)
	}
	return out, nil
}

func (m *mockStore) UpdateEffect(ctx context.Context, id string, params store.UpdateEffectParams) (store.Effect, error) {
	if params.Tracks != nil {
		if err := m.SaveEffectTracks(ctx, id, *params.Tracks); err != nil {
			return store.Effect{}, err
		}
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	e, ok := m.effects[id]
	if !ok {
		return store.Effect{}, fmt.Errorf("effect %q not found", id)
	}
	if e.Revision != params.ExpectedRevision {
		return store.Effect{}, store.ErrRevisionConflict
	}
	e.Revision++
	if params.Name != nil {
		e.Name = *params.Name
	}
	if params.SetIcon {
		e.Icon = params.Icon
	}
	if params.Kind != nil {
		e.Kind = *params.Kind
	}
	if params.SetNativeName {
		e.NativeName = params.NativeName
	}
	if params.Loop != nil {
		e.Loop = *params.Loop
	}
	if params.DurationMs != nil {
		e.DurationMs = *params.DurationMs
	}
	e.UpdatedAt = time.Now()
	m.effects[id] = e
	return e, nil
}

func (m *mockStore) DeleteEffect(_ context.Context, id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.effects[id]; !ok {
		return fmt.Errorf("effect %q not found", id)
	}
	delete(m.effects, id)
	for k, ae := range m.activeEffects {
		if ae.EffectID == id {
			delete(m.activeEffects, k)
		}
	}
	return nil
}

func (m *mockStore) BatchDeleteEffects(_ context.Context, ids []string) (int64, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	var n int64
	for _, id := range ids {
		if _, ok := m.effects[id]; !ok {
			continue
		}
		delete(m.effects, id)
		for key, activeEffect := range m.activeEffects {
			if activeEffect.EffectID == id {
				delete(m.activeEffects, key)
			}
		}
		n++
	}
	return n, nil
}

func (m *mockStore) SaveEffectTracks(_ context.Context, effectID string, tracks []store.EffectTrackInput) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	e, ok := m.effects[effectID]
	if !ok {
		return fmt.Errorf("effect %q not found", effectID)
	}
	out := make([]store.EffectTrack, len(tracks))
	for i, t := range tracks {
		clips := make([]store.EffectClip, len(t.Clips))
		for j, c := range t.Clips {
			clips[j] = store.EffectClip{
				ID:              c.ID,
				TrackID:         t.ID,
				StartMs:         c.StartMs,
				TransitionMinMs: c.TransitionMinMs,
				TransitionMaxMs: c.TransitionMaxMs,
				Kind:            c.Kind,
				ConfigJSON:      c.ConfigJSON,
			}
		}
		out[i] = store.EffectTrack{
			ID:       t.ID,
			EffectID: effectID,
			Index:    t.Index,
			Clips:    clips,
		}
	}
	e.Tracks = out
	e.UpdatedAt = time.Now()
	m.effects[effectID] = e
	return nil
}

func (m *mockStore) LoadEffect(ctx context.Context, id string) (effect.Effect, error) {
	row, err := m.GetEffect(ctx, id)
	if err != nil {
		return effect.Effect{}, err
	}
	tracks := make([]effect.Track, 0, len(row.Tracks))
	for _, tr := range row.Tracks {
		clips := make([]effect.Clip, 0, len(tr.Clips))
		for _, cl := range tr.Clips {
			cfg, err := effect.DecodeClipConfig(cl.Kind, []byte(cl.ConfigJSON))
			if err != nil {
				return effect.Effect{}, err
			}
			clips = append(clips, effect.Clip{
				ID:              cl.ID,
				StartMs:         cl.StartMs,
				TransitionMinMs: cl.TransitionMinMs,
				TransitionMaxMs: cl.TransitionMaxMs,
				Kind:            cl.Kind,
				Config:          cfg,
			})
		}
		tracks = append(tracks, effect.Track{
			ID:    tr.ID,
			Index: tr.Index,
			Clips: clips,
		})
	}
	out := effect.Effect{
		ID:         row.ID,
		Name:       row.Name,
		Kind:       row.Kind,
		Loop:       row.Loop,
		DurationMs: row.DurationMs,
		Tracks:     tracks,
		CreatedAt:  row.CreatedAt,
		UpdatedAt:  row.UpdatedAt,
	}
	if row.Icon != nil {
		out.Icon = *row.Icon
	}
	if row.NativeName != nil {
		out.NativeName = *row.NativeName
	}
	return out, nil
}

func (m *mockStore) ListActiveEffects(_ context.Context) ([]effect.ActiveEffectRecord, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]effect.ActiveEffectRecord, 0, len(m.activeEffects))
	for _, ae := range m.activeEffects {
		out = append(out, ae)
	}
	return out, nil
}

func (m *mockStore) upsertActiveEffectRecord(rec effect.ActiveEffectRecord) {
	m.mu.Lock()
	defer m.mu.Unlock()
	for k, ae := range m.activeEffects {
		if ae.TargetType == rec.TargetType && ae.TargetID == rec.TargetID {
			delete(m.activeEffects, k)
		}
	}
	m.activeEffects[rec.ID] = rec
}

type mockReloader struct {
	mu         sync.Mutex
	called     bool
	firedCalls []firedTrigger
	fireErr    error
}

type firedTrigger struct {
	automationID string
	nodeID       string
}

func (m *mockReloader) Reload() error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.called = true
	return nil
}

func (m *mockReloader) wasCalled() bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.called
}

func (m *mockReloader) FireTrigger(_ context.Context, automationID, nodeID string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.fireErr != nil {
		return m.fireErr
	}
	m.firedCalls = append(m.firedCalls, firedTrigger{automationID: automationID, nodeID: nodeID})
	return nil
}

type mockEffectRunner struct {
	mu               sync.Mutex
	store            *mockStore
	startCalls       []effectStartCall
	startNativeCalls []effectStartNativeCall
	stopCalls        []effect.Target
	runIDSeq         int
	startErr         error
}

type effectStartCall struct {
	effectID string
	target   effect.Target
}

type effectStartNativeCall struct {
	nativeName string
	target     effect.Target
}

func newMockEffectRunner(st *mockStore) *mockEffectRunner {
	return &mockEffectRunner{store: st}
}

func (m *mockEffectRunner) Start(_ context.Context, effectID string, target effect.Target) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.startErr != nil {
		return "", m.startErr
	}
	m.runIDSeq++
	runID := fmt.Sprintf("run-%d", m.runIDSeq)
	m.startCalls = append(m.startCalls, effectStartCall{effectID: effectID, target: target})
	if m.store != nil {
		m.store.upsertActiveEffectRecord(effect.ActiveEffectRecord{
			ID:         runID,
			EffectID:   effectID,
			TargetType: string(target.Type),
			TargetID:   target.ID,
			StartedAt:  time.Now(),
		})
	}
	return runID, nil
}

func (m *mockEffectRunner) StartNative(_ context.Context, nativeName string, target effect.Target) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.startErr != nil {
		return "", m.startErr
	}
	m.runIDSeq++
	runID := fmt.Sprintf("run-%d", m.runIDSeq)
	m.startNativeCalls = append(m.startNativeCalls, effectStartNativeCall{nativeName: nativeName, target: target})
	return runID, nil
}

func (m *mockEffectRunner) Stop(target effect.Target) bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.stopCalls = append(m.stopCalls, target)
	if m.store != nil {
		m.store.mu.Lock()
		for k, ae := range m.store.activeEffects {
			if ae.TargetType == string(target.Type) && ae.TargetID == target.ID {
				delete(m.store.activeEffects, k)
			}
		}
		m.store.mu.Unlock()
	}
	return true
}

func (m *mockStore) UpdateDeviceMetadata(ctx context.Context, p store.UpdateDeviceMetadataParams) (device.Device, error) {
	d, err := m.GetDevice(ctx, p.ID)
	if err != nil {
		return d, err
	}
	if p.SetRoles {
		d, err = m.UpdateDevice(ctx, store.UpdateDeviceParams{ID: p.ID, Available: d.Available, Removed: d.Removed, LastSeen: d.LastSeen, SetRoles: true, Roles: p.Roles})
		if err != nil {
			return d, err
		}
	}
	if p.SetName {
		d, err = m.SetDeviceName(ctx, p.ID, p.Name)
		if err != nil {
			return d, err
		}
	}
	if p.SetIcon {
		d, err = m.UpdateDeviceIcon(ctx, store.UpdateDeviceIconParams{ID: p.ID, SetIcon: true, Icon: p.Icon})
		if err != nil {
			return d, err
		}
	}
	if p.SetColor {
		d, err = m.UpdateDeviceDisplayColor(ctx, store.UpdateDeviceDisplayColorParams{ID: p.ID, SetColor: true, Color: p.Color})
		if err != nil {
			return d, err
		}
	}
	if p.SetBrightness {
		d, err = m.UpdateDeviceDisplayBrightness(ctx, store.UpdateDeviceDisplayBrightnessParams{ID: p.ID, SetBrightness: true, Brightness: p.Brightness})
		if err != nil {
			return d, err
		}
	}
	if p.Disabled != nil {
		d, err = m.SetDeviceDisabled(ctx, p.ID, *p.Disabled)
	}
	return d, err
}

func (m *mockStore) UpdateSetting(ctx context.Context, key, value string, expectedRevision int64) (store.Setting, error) {
	if err := m.UpsertSetting(ctx, key, value); err != nil {
		return store.Setting{}, err
	}
	return store.Setting{Key: key, Value: value, Revision: expectedRevision + 1}, nil
}

func (m *mockStore) GetDreameConfig(context.Context) (*store.DreameConfig, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if m.dreameConfig == nil {
		return nil, nil
	}
	cfg := *m.dreameConfig
	return &cfg, nil
}
func (m *mockStore) UpsertDreameConfig(_ context.Context, cfg store.DreameConfig) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if (m.dreameConfig == nil && cfg.Revision != 0) || (m.dreameConfig != nil && m.dreameConfig.Revision != cfg.Revision) {
		return store.ErrRevisionConflict
	}
	cfg.Revision++
	m.dreameConfig = &cfg
	return nil
}

func (m *mockStore) DeviceImageSources(ctx context.Context, id device.DeviceID) ([]string, error) {
	m.mu.RLock()
	sources, ok := m.imageSources[id]
	m.mu.RUnlock()
	if ok {
		return append([]string(nil), sources...), nil
	}
	metadata, err := m.GetZigbeeDeviceMetadata(ctx, id)
	if metadata == nil || err != nil {
		return nil, err
	}
	return zigbeemetadata.ImageSources(*metadata), nil
}
