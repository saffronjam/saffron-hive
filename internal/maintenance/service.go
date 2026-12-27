package maintenance

import (
	"context"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/url"
	"reflect"
	"slices"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/saffronjam/saffron-hive/internal/cleaning"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/zigbeemetadata"
)

// Store is the persistence surface used by the maintenance service.
type Store interface {
	ListMaintenanceAcknowledgements(context.Context) ([]store.MaintenanceAcknowledgement, error)
	InsertMaintenanceAcknowledgements(context.Context, []store.InsertMaintenanceAcknowledgementParams) error
	ResetMaintenanceAcknowledgements(context.Context, string) error
	DeleteMaintenanceAcknowledgementFingerprints(context.Context, string, []string) error
	ListZigbeeFirmwareCandidates(context.Context) ([]zigbeemetadata.Metadata, error)
	GetZigbee2MQTTConfig(context.Context) (*store.Zigbee2MQTTConfig, error)
}

// DiskProbe reports free disk fraction for a path.
type DiskProbe func(string) (float64, error)

type CleaningProvider interface {
	Snapshots(context.Context) ([]cleaning.Snapshot, error)
	ResetConsumable(context.Context, string, string, string) error
}

// Service owns the derived snapshot and durable completions.
type Service struct {
	store    Store
	reader   device.StateReader
	buffer   *Buffer
	diskPath string
	disk     DiskProbe
	now      func() time.Time
	cleaning CleaningProvider

	mu    sync.RWMutex
	tasks []Task
}

// NewService wires the maintenance service.
func NewService(s Store, reader device.StateReader, buffer *Buffer, diskPath string, disk DiskProbe, cleaning CleaningProvider) *Service {
	return &Service{store: s, reader: reader, buffer: buffer, diskPath: diskPath, disk: disk, now: time.Now, cleaning: cleaning}
}

// Snapshot returns an immutable, deterministic copy of visible tasks.
func (s *Service) Snapshot() []Task {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return cloneTasks(s.tasks)
}

// Evaluate refreshes every derivation source while retaining a source's last valid tasks on failure.
func (s *Service) Evaluate(ctx context.Context) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.evaluateLocked(ctx)
}

type Completion struct {
	Accepted, Failed, Skipped []string
}

// Complete accounts for each distinct task, including independent provider resets.
func (s *Service) Complete(ctx context.Context, ids []string, userID string) Completion {
	s.mu.Lock()
	defer s.mu.Unlock()
	active := make(map[string]Task, len(s.tasks))
	for _, task := range s.tasks {
		active[task.ID] = task
	}
	var result Completion
	seen := map[string]bool{}
	var rows []store.InsertMaintenanceAcknowledgementParams
	var local []string
	completedAt := s.now()
	for _, id := range ids {
		if seen[id] {
			continue
		}
		seen[id] = true
		task, ok := active[id]
		if !ok {
			result.Skipped = append(result.Skipped, id)
			continue
		}
		if task.Kind == KindCleaning {
			if !task.CanComplete || task.Device == nil || task.Context == nil || s.cleaning == nil || ctx.Err() != nil {
				result.Failed = append(result.Failed, id)
				continue
			}
			if err := s.cleaning.ResetConsumable(ctx, string(task.Device.ID), *task.Context, device.OriginKindUser); err != nil {
				result.Failed = append(result.Failed, id)
			} else {
				result.Accepted = append(result.Accepted, id)
			}
			continue
		}
		local = append(local, id)
		rows = append(rows, store.InsertMaintenanceAcknowledgementParams{TaskKey: task.TaskKey, ConditionFingerprint: task.ConditionFingerprint, CompletedAt: completedAt, CompletedBy: &userID})
	}
	if len(rows) > 0 {
		if err := s.store.InsertMaintenanceAcknowledgements(ctx, rows); err != nil {
			result.Failed = append(result.Failed, local...)
		} else {
			result.Accepted = append(result.Accepted, local...)
		}
	}
	if len(result.Accepted) > 0 {
		if err := s.evaluateLocked(ctx); err != nil {
			remaining := s.tasks[:0]
			for _, task := range s.tasks {
				if !slices.Contains(result.Accepted, task.ID) {
					remaining = append(remaining, task)
				}
			}
			s.setTasksLocked(remaining)
		}
	}
	return result
}

func (s *Service) evaluateLocked(ctx context.Context) error {
	ackRows, err := s.store.ListMaintenanceAcknowledgements(ctx)
	if err != nil {
		return fmt.Errorf("list acknowledgements: %w", err)
	}
	acks := acknowledgementsByKey(ackRows)
	tasks := make([]Task, 0)
	deviceTasks, err := s.deriveDeviceTasks(ctx, acks)
	if err != nil {
		return err
	}
	tasks = append(tasks, deviceTasks...)
	cleaningTasks, cleaningErr := s.deriveCleaningTasks(ctx)
	if cleaningErr != nil {
		tasks = append(tasks, tasksOfKind(s.tasks, KindCleaning)...)
	} else {
		tasks = append(tasks, cleaningTasks...)
	}

	firmware, firmwareErr := s.deriveFirmwareTasks(ctx, acks)
	if firmwareErr != nil {
		tasks = append(tasks, tasksOfKind(s.tasks, KindFirmware)...)
	} else {
		tasks = append(tasks, firmware...)
	}
	if cleaningErr != nil {
		return cleaningErr
	}
	storage, storageErr := s.deriveStorageTask(ctx, acks)
	if storageErr != nil {
		tasks = append(tasks, tasksOfKind(s.tasks, KindStorage)...)
	} else if storage != nil {
		tasks = append(tasks, *storage)
	}
	sortTasks(tasks)
	s.setTasksLocked(tasks)
	if firmwareErr != nil {
		return firmwareErr
	}
	return storageErr
}

func (s *Service) deriveDeviceTasks(ctx context.Context, acks map[string]map[string]struct{}) ([]Task, error) {
	if s.reader == nil {
		return nil, nil
	}
	var tasks []Task
	for _, found := range s.reader.ListDevices() {
		if found.Removed || found.RuntimeDisabled() {
			continue
		}
		state, _ := s.reader.GetDeviceState(found.ID)
		if state == nil {
			continue
		}
		batteryKey := "battery:" + string(found.ID)
		if state.Battery != nil {
			if *state.Battery >= 50 && len(acks[batteryKey]) > 0 {
				if err := s.store.ResetMaintenanceAcknowledgements(ctx, batteryKey); err != nil {
					return nil, err
				}
				delete(acks, batteryKey)
			}
			if band := batteryBand(*state.Battery); band != 0 && !bandAcknowledged(acks[batteryKey], band) {
				value := *state.Battery
				tasks = append(tasks, newTask(batteryKey, "band:"+strconv.Itoa(band), KindBattery,
					&found, nil, nil, &value, nil, deviceURL(found.ID)))
			}
		}

		postureKey := "posture:" + string(found.ID)
		abnormal := state.DevicePosture != nil && *state.DevicePosture == "abnormal"
		if !abnormal && len(acks[postureKey]) > 0 {
			if err := s.store.ResetMaintenanceAcknowledgements(ctx, postureKey); err != nil {
				return nil, err
			}
			delete(acks, postureKey)
		}
		if abnormal {
			fingerprint := "abnormal"
			if _, done := acks[postureKey][fingerprint]; !done {
				value := "abnormal"
				tasks = append(tasks, newTask(postureKey, fingerprint, KindPosture,
					&found, &value, nil, nil, nil, deviceURL(found.ID)))
			}
		}
	}
	return tasks, nil
}

func (s *Service) deriveFirmwareTasks(ctx context.Context, acks map[string]map[string]struct{}) ([]Task, error) {
	metadata, err := s.store.ListZigbeeFirmwareCandidates(ctx)
	if err != nil {
		return nil, fmt.Errorf("list firmware candidates: %w", err)
	}
	config, err := s.store.GetZigbee2MQTTConfig(ctx)
	if err != nil {
		return nil, fmt.Errorf("get zigbee2mqtt config: %w", err)
	}
	var tasks []Task
	for _, item := range metadata {
		if item.OTA.LatestVersion == nil || *item.OTA.LatestVersion == -1 || item.OTA.State == nil || !strings.EqualFold(*item.OTA.State, "available") {
			continue
		}
		found, ok := s.reader.GetDevice(item.DeviceID)
		if !ok || found.Removed || found.RuntimeDisabled() {
			continue
		}
		latest := strconv.FormatInt(*item.OTA.LatestVersion, 10)
		fingerprint := "version:" + latest
		key := "firmware:" + string(item.DeviceID)
		if _, done := acks[key][fingerprint]; done {
			continue
		}
		var current *string
		if item.OTA.InstalledVersion != nil && *item.OTA.InstalledVersion != -1 {
			value := strconv.FormatInt(*item.OTA.InstalledVersion, 10)
			current = &value
		}
		var actionURL *string
		if config != nil && config.FrontendURL != nil {
			value := strings.TrimRight(*config.FrontendURL, "/") + "/#/device/0/" + url.PathEscape(string(item.DeviceID)) + "/info"
			actionURL = &value
		}
		tasks = append(tasks, newTask(key, fingerprint, KindFirmware,
			&found, current, &latest, nil, nil, actionURL))
	}
	return tasks, nil
}

func (s *Service) deriveStorageTask(ctx context.Context, acks map[string]map[string]struct{}) (*Task, error) {
	if s.disk == nil {
		return nil, nil
	}
	free, err := s.disk(s.diskPath)
	if err != nil {
		return nil, fmt.Errorf("measure data storage: %w", err)
	}
	key := "storage:data"
	if free >= 0.12 && len(acks[key]) > 0 {
		if err := s.store.ResetMaintenanceAcknowledgements(ctx, key); err != nil {
			return nil, err
		}
		delete(acks, key)
	}
	band := storageBand(free)
	if band == 0 || bandAcknowledged(acks[key], band) {
		return nil, nil
	}
	value := free * 100
	context := s.diskPath
	task := newTask(key, "band:"+strconv.Itoa(band), KindStorage,
		nil, nil, nil, &value, &context, nil)
	return &task, nil
}

func (s *Service) setTasksLocked(tasks []Task) {
	if reflect.DeepEqual(s.tasks, tasks) {
		return
	}
	s.tasks = cloneTasks(tasks)
	s.buffer.Publish(s.now())
}

func newTask(key, fingerprint string, kind Kind, found *device.Device, current, target *string, value *float64, context, actionURL *string) Task {
	return Task{ID: opaqueID(key, fingerprint), TaskKey: key, ConditionFingerprint: fingerprint,
		Kind: kind, Device: found, CanComplete: true, CurrentValue: current, TargetValue: target,
		Value: value, Context: context, ActionURL: actionURL}
}

func opaqueID(key, fingerprint string) string {
	sum := sha256.Sum256([]byte(key + "\x00" + fingerprint))
	return base64.RawURLEncoding.EncodeToString(sum[:])
}

func acknowledgementsByKey(rows []store.MaintenanceAcknowledgement) map[string]map[string]struct{} {
	out := make(map[string]map[string]struct{})
	for _, row := range rows {
		if out[row.TaskKey] == nil {
			out[row.TaskKey] = map[string]struct{}{}
		}
		out[row.TaskKey][row.ConditionFingerprint] = struct{}{}
	}
	return out
}

func batteryBand(value float64) int {
	switch {
	case value <= 10:
		return 10
	case value <= 20:
		return 20
	case value <= 25:
		return 25
	default:
		return 0
	}
}

func storageBand(free float64) int {
	switch {
	case free < 0.02:
		return 2
	case free < 0.05:
		return 5
	case free < 0.10:
		return 10
	default:
		return 0
	}
}

func bandAcknowledged(acks map[string]struct{}, current int) bool {
	for fingerprint := range acks {
		value, err := strconv.Atoi(strings.TrimPrefix(fingerprint, "band:"))
		if err == nil && value <= current {
			return true
		}
	}
	return false
}

func deviceURL(id device.DeviceID) *string {
	value := "/devices/" + string(id)
	return &value
}

func tasksOfKind(tasks []Task, kind Kind) []Task {
	var out []Task
	for _, task := range tasks {
		if task.Kind == kind {
			out = append(out, task)
		}
	}
	return out
}

func sortTasks(tasks []Task) {
	rank := map[Kind]int{KindBattery: 0, KindCleaning: 1, KindFirmware: 2, KindPosture: 3, KindStorage: 4}
	sort.Slice(tasks, func(i, j int) bool {
		if rank[tasks[i].Kind] != rank[tasks[j].Kind] {
			return rank[tasks[i].Kind] < rank[tasks[j].Kind]
		}
		left, right := tasks[i].ID, tasks[j].ID
		if left == right {
			return tasks[i].ID < tasks[j].ID
		}
		return left < right
	})
}

func cloneTasks(tasks []Task) []Task {
	out := append([]Task(nil), tasks...)
	for i := range out {
		if out[i].Device != nil {
			copy := *out[i].Device
			out[i].Device = &copy
		}
	}
	return out
}
