package effect

import (
	"cmp"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"github.com/saffronjam/saffron-hive/internal/audit"
	"math/rand/v2"
	"slices"
	"sort"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/lightfield"
	"github.com/saffronjam/saffron-hive/internal/logging"
	"github.com/saffronjam/saffron-hive/internal/outputowner"
)

// Persistence and reboot recovery: Loop timeline runs are persisted to
// active_effects with Volatile=false so they survive a restart; Hydrate
// re-launches them from t=0. There is no mid-run resume — loops are intended
// to be ambient and idempotent. Native runs and non-loop timeline runs are
// persisted with Volatile=true and wiped at the next process startup before
// Hydrate runs.

var logger = logging.Named("effect")

// EffectStore is the narrow store contract the runner consumes. *store.DB
// satisfies this interface implicitly.
type EffectStore interface {
	LoadEffect(ctx context.Context, id string) (Effect, error)
	UpsertActiveEffect(ctx context.Context, params UpsertActiveEffectParams) error
	DeleteActiveEffect(ctx context.Context, targetType, targetID string) error
	ListActiveEffects(ctx context.Context) ([]ActiveEffectRecord, error)
	DeleteVolatileActiveEffects(ctx context.Context) (int64, error)
}

// NativeEffectStopper looks up the terminator name a device understands when
// it is told to stop a running native effect. The runner holds this as a
// separate interface so it does not import the zigbee adapter package.
type NativeEffectStopper interface {
	TerminatorFor(dev device.Device) string
}

// Target identifies what an effect runs against. Type is one of "device",
// "group", or "room"; ID is the corresponding entity identifier. Group and
// room targets are resolved to a device set at each iteration boundary so
// mid-run membership changes are observed by the next iteration.
type Target struct {
	Type device.TargetType
	ID   string
}

type targetKey struct {
	Type device.TargetType
	ID   string
}

func keyFor(t Target) targetKey {
	return targetKey{Type: t.Type, ID: t.ID}
}

type activeRun struct {
	auditOrigin audit.Origin
	runID       string
	effectID    string
	effectName  string
	nativeName  string
	kind        Kind
	startedAt   time.Time
	target      Target
	cancel      context.CancelFunc
	done        chan struct{}

	// members is the device set the run is currently driving. Refreshed at
	// each iteration boundary by the timeline worker (and once at start by the
	// native worker) so the drift comparator has an up-to-date view of which
	// devices a foreign command must touch to stop the run. Guarded by mu.
	members map[device.DeviceID]struct{}
}

// Runner walks timeline effects across multi-track event lists or hands native
// effects to the adapter. It owns the in-memory registry of active runs keyed
// by target; starting a new run on a target preempts any run already there.
//
// Output ownership stops a run synchronously when another producer takes any
// device in its currently resolved member set.
type Runner struct {
	ConfirmPlayback func(context.Context, string, device.DeviceID) bool
	Layout          func(context.Context, Target, []device.DeviceID) ([]lightfield.Fixture, error)
	audit           audit.RunRecorder
	bus             eventbus.EventBus
	targets         device.TargetResolver
	commander       device.TargetCommander
	reader          device.StateReader
	store           EffectStore
	term            NativeEffectStopper
	owners          *outputowner.Coordinator

	mu     sync.Mutex
	active map[targetKey]*activeRun

	// rand seeds the per-clip random transition sampler. Tests can swap it for
	// a seeded source via NewRunnerWithRand for reproducibility.
	rand transitionSampler
}

// transitionSampler abstracts the random source used to pick a per-clip
// transition. Production runners use a global crypto-seeded rand; tests can
// inject a deterministic implementation.
type transitionSampler interface {
	IntN(n int) int
}

// defaultSampler delegates to math/rand/v2's package-level functions, which
// math/rand/v2 seeds at program start.
type defaultSampler struct{}

func (defaultSampler) IntN(n int) int { return rand.IntN(n) }

// NewRunner constructs a Runner.
func NewRunner(bus eventbus.EventBus, targets device.TargetResolver, reader device.StateReader, st EffectStore, term NativeEffectStopper, owners *outputowner.Coordinator) *Runner {
	return NewRunnerWithRand(bus, targets, reader, st, term, owners, defaultSampler{})
}

// NewRunnerWithRand is NewRunner with an injected transitionSampler. Tests
// pass a seeded implementation to make per-clip transition picks reproducible.
func NewRunnerWithRand(bus eventbus.EventBus, targets device.TargetResolver, reader device.StateReader, st EffectStore, term NativeEffectStopper, owners *outputowner.Coordinator, sampler transitionSampler) *Runner {
	if owners == nil {
		owners = outputowner.New()
	}
	r := &Runner{
		bus:     bus,
		targets: targets,
		reader:  reader,
		store:   st,
		term:    term,
		owners:  owners,
		active:  make(map[targetKey]*activeRun),
		rand:    sampler,
	}
	if commander, ok := targets.(device.TargetCommander); ok {
		r.commander = commander
	}
	return r
}

// Run blocks until ctx is done and then terminates every active run.
func (r *Runner) Run(ctx context.Context) {
	<-ctx.Done()
	r.mu.Lock()
	targets := make([]Target, 0, len(r.active))
	var saved []*activeRun
	for key, run := range r.active {
		if run.kind == KindPattern {
			delete(r.active, key)
			saved = append(saved, run)
			continue
		}
		targets = append(targets, run.target)
	}
	r.mu.Unlock()
	for _, run := range saved {
		r.preempt(run)
	}
	for _, target := range targets {
		r.stopWithReason(target, eventbus.EffectEndReasonStopped)
	}
}

// Start launches an effect against a target. Group and room targets are
// resolved per-iteration; device targets resolve to themselves. Start preempts
// any run currently registered for the same target, returning its accepted
// record. For a preempted native run, the appropriate terminator is published per
// device in the preempted run's resolved set before the new run begins.
func (r *Runner) Start(ctx context.Context, effectID string, target Target) (ActiveEffectRecord, error) {
	if target.ID == "" {
		return ActiveEffectRecord{}, errors.New("effect runner: target id is empty")
	}

	eff, err := r.store.LoadEffect(ctx, effectID)
	if err != nil {
		return ActiveEffectRecord{}, fmt.Errorf("effect runner: load effect %q: %w", effectID, err)
	}

	if err := Validate(eff); err != nil {
		return ActiveEffectRecord{}, fmt.Errorf("invalid effect: %w", err)
	}

	return r.startRun(ctx, eff, target, uuid.NewString(), time.Now(), true)
}

// StartNative launches an ad-hoc native effect by name against a target with
// no Effect row backing it.
func (r *Runner) StartNative(ctx context.Context, nativeName string, target Target) (string, error) {
	if target.ID == "" {
		return "", errors.New("effect runner: target id is empty")
	}
	if nativeName == "" {
		return "", errors.New("effect runner: native name is empty")
	}

	eff := Effect{
		Kind:       KindNative,
		NativeName: nativeName,
	}

	record, err := r.startRun(ctx, eff, target, uuid.NewString(), time.Now(), false)
	return record.ID, err
}

// Playback identifies a saved or ad-hoc effect on a target.
type Playback struct {
	EffectID   string
	NativeName string
}

// Playback returns the current effect, or the zero value while idle.
func (r *Runner) Playback(target Target) Playback {
	r.mu.Lock()
	defer r.mu.Unlock()
	if run := r.active[keyFor(target)]; run != nil {
		return Playback{EffectID: run.effectID, NativeName: run.nativeName}
	}
	return Playback{}
}

// Stop cancels any active run for the given target. Returns true if a run
// was active. For a native run, the appropriate terminator is published per
// device in the resolved set before this returns.
func (r *Runner) Stop(target Target) bool {
	return r.stopWithReason(target, eventbus.EffectEndReasonStopped)
}

func (r *Runner) stopWithReason(target Target, reason eventbus.EffectEndReason) bool {
	key := keyFor(target)

	r.mu.Lock()
	run, ok := r.active[key]
	if ok {
		delete(r.active, key)
	}
	r.mu.Unlock()

	if !ok {
		return false
	}
	r.preempt(run)
	r.deleteActive(run.target)
	r.publishEnded(run, reason)
	return true
}

// Hydrate reconciles persisted active_effects rows after a restart. Volatile
// rows from any previous lifetime are wiped first; surviving rows are
// re-launched from t=0.
func (r *Runner) Hydrate(ctx context.Context) error {
	if _, err := r.store.DeleteVolatileActiveEffects(ctx); err != nil {
		return fmt.Errorf("effect runner: purge volatile active effects: %w", err)
	}

	rows, err := r.store.ListActiveEffects(ctx)
	if err != nil {
		return fmt.Errorf("effect runner: list active effects: %w", err)
	}

	for _, row := range rows {
		target := Target{Type: device.TargetType(row.TargetType), ID: row.TargetID}
		eff, loadErr := r.store.LoadEffect(ctx, row.EffectID)
		if loadErr != nil {
			logger.Error("Hydrate effect load failed", "error", loadErr)
			if err := r.discardHydratedRun(ctx, row.ID, target); err != nil {
				return err
			}
			continue
		}
		if err := Validate(eff); err != nil {
			logger.Error("Hydrate effect validation failed", "error", err)
			if err := r.discardHydratedRun(ctx, row.ID, target); err != nil {
				return err
			}
			continue
		}
		if eff.Kind == KindPattern {
			ids := r.targetIDs(ctx, target)
			confirmed := len(ids) > 0 && r.ConfirmPlayback != nil
			for _, id := range ids {
				d, ok := r.reader.GetDevice(id)
				if !ok || !lightfield.PatternEligible(d) {
					continue
				}
				if d.Source != device.SourceLIFX || !confirmed || !r.ConfirmPlayback(ctx, row.ID, id) {
					confirmed = false
					break
				}
			}
			if !confirmed {
				if err := r.discardHydratedRun(ctx, row.ID, target); err != nil {
					return err
				}
				continue
			}
		}
		if _, err := r.startRun(ctx, eff, target, row.ID, row.StartedAt, true); err != nil {
			logger.Error("hydrate active effect failed",
				"row_id", row.ID,
				"effect_id", row.EffectID,
				"target_type", row.TargetType,
				"target_id", row.TargetID,
				"error", err)
		}
	}
	return nil
}

func (r *Runner) discardHydratedRun(ctx context.Context, runID string, target Target) error {
	if err := r.store.DeleteActiveEffect(ctx, string(target.Type), target.ID); err != nil {
		return err
	}
	if r.audit != nil {
		var err error
		ctx, err = r.audit.BeginAudit(audit.RunContext(ctx, "effect", runID), "effectRun", "{}")
		if err != nil {
			return err
		}
		audit.Finish(ctx, r.audit, "interrupted", logger)
	}
	return nil
}

func (r *Runner) deleteActive(target Target) {
	if err := r.store.DeleteActiveEffect(context.Background(), string(target.Type), target.ID); err != nil {
		logger.Error("delete active effect failed",
			"target_type", target.Type,
			"target_id", target.ID,
			"error", err)
	}
}

func (r *Runner) preempt(run *activeRun) {
	r.owners.Release(effectOwner(run))
	run.cancel()
	<-run.done

	if run.kind != KindNative {
		return
	}
	if r.term == nil {
		logger.Warn("native preempt skipped: no terminator resolver configured", "run_id", run.runID)
		return
	}

	r.mu.Lock()
	members := make([]device.DeviceID, 0, len(run.members))
	for did := range run.members {
		members = append(members, did)
	}
	r.mu.Unlock()

	for _, did := range members {
		dev, ok := r.reader.GetDevice(did)
		if !ok {
			logger.Warn("native preempt skipped: device not found in state reader", "run_id", run.runID, "device_id", did)
			continue
		}
		terminator := r.term.TerminatorFor(dev)
		if terminator == "" {
			continue
		}
		origin := device.OriginEffect(run.runID)
		if r.commander != nil {
			if err := r.commander.CommandTarget(context.Background(), device.TargetCommand{TargetType: device.TargetDevice, TargetID: string(did), State: device.Command{Origin: origin}, NativeEffect: terminator}); err != nil {
				logger.Warn("native effect terminator dispatch failed", "run_id", run.runID, "device_id", did, "error", err)
			}
		} else {
			device.RequestNativeEffect(r.bus, did, terminator, origin)
		}
	}
}

func (r *Runner) run(ctx context.Context, run *activeRun, eff Effect) {
	defer close(run.done)
	defer r.unregister(run)

	switch eff.Kind {
	case KindPattern:
		r.runPattern(ctx, run, eff.Pattern)
	case KindNative:
		r.runNative(ctx, run, eff)
	case KindTimeline:
		r.runTimeline(ctx, run, eff)
	default:
		logger.Error("unknown effect kind", "run_id", run.runID, "effect_id", eff.ID, "kind", eff.Kind)
	}
}

func (r *Runner) unregister(run *activeRun) {
	key := keyFor(run.target)
	r.mu.Lock()
	cur, ok := r.active[key]
	stillOwner := ok && cur == run
	if stillOwner {
		delete(r.active, key)
	}
	r.mu.Unlock()
	r.owners.Release(effectOwner(run))
	if stillOwner {
		r.deleteActive(run.target)
		r.publishEnded(run, eventbus.EffectEndReasonCompleted)
	}
}

func (r *Runner) runNative(ctx context.Context, run *activeRun, eff Effect) {
	if eff.NativeName == "" {
		logger.Error("native effect missing native_name", "run_id", run.runID, "effect_id", eff.ID)
		return
	}
	if ctx.Err() != nil {
		return
	}

	devices := r.resolveMembers(ctx, run)
	if len(devices) == 0 {
		logger.Debug("native effect skipped: target resolved to empty device set",
			"run_id", run.runID, "effect_id", eff.ID, "target_type", run.target.Type, "target_id", run.target.ID)
		<-ctx.Done()
		return
	}

	r.publishStep(run, 0, true)
	if r.commander != nil {
		if err := r.commander.CommandTarget(ctx, device.TargetCommand{
			TargetType:   run.target.Type,
			TargetID:     run.target.ID,
			State:        device.Command{Origin: device.OriginEffect(run.runID)},
			NativeEffect: eff.NativeName,
		}); err != nil {
			logger.Error("native effect target command failed", "run_id", run.runID, "effect_id", eff.ID, "error", err)
		}
	} else {
		for _, did := range devices {
			device.RequestNativeEffect(r.bus, did, eff.NativeName, device.OriginEffect(run.runID))
		}
	}
	r.publishStep(run, 0, false)

	<-ctx.Done()
}

// scheduledEvent is one clip flattened into the per-iteration ordered event
// list. Stable ordering across iterations is by (StartMs, Ordinal).
type scheduledEvent struct {
	StartMs int
	Ordinal int
	Clip    Clip
}

func flattenEvents(eff Effect) []scheduledEvent {
	var events []scheduledEvent
	for _, t := range eff.Tracks {
		for _, c := range t.Clips {
			events = append(events, scheduledEvent{
				StartMs: c.StartMs,
				Clip:    c,
			})
		}
	}
	sort.SliceStable(events, func(i, j int) bool {
		return events[i].StartMs < events[j].StartMs
	})
	for i := range events {
		events[i].Ordinal = i
	}
	return events
}

func (r *Runner) runTimeline(ctx context.Context, run *activeRun, eff Effect) {
	events := flattenEvents(eff)

	for {
		if ctx.Err() != nil {
			return
		}

		devices := r.resolveMembers(ctx, run)
		iterStart := time.Now()

		for _, ev := range events {
			if ctx.Err() != nil {
				return
			}
			waitUntil := iterStart.Add(time.Duration(ev.StartMs) * time.Millisecond)
			delay := time.Until(waitUntil)
			if delay > 0 {
				select {
				case <-ctx.Done():
					return
				case <-time.After(delay):
				}
			}
			r.publishClip(ctx, run, devices, ev)
		}

		if !eff.Loop {
			return
		}

		nextIter := iterStart.Add(time.Duration(eff.DurationMs) * time.Millisecond)
		delay := time.Until(nextIter)
		if delay > 0 {
			select {
			case <-ctx.Done():
				return
			case <-time.After(delay):
			}
		}
	}
}

// publishClip dispatches one event to the bus. Native-effect clips publish a
// NativeEffectRequest per resolved device; all other clip kinds build a
// device.Command, sample a transition, and publish per resolved device after
// capability fan-out filtering.
func (r *Runner) publishClip(ctx context.Context, run *activeRun, devices []device.DeviceID, ev scheduledEvent) {
	if ctx.Err() != nil {
		return
	}
	r.publishStep(run, ev.Ordinal, true)
	defer r.publishStep(run, ev.Ordinal, false)

	if ev.Clip.Kind == ClipNativeEffect {
		if ev.Clip.Config.NativeEffect == nil || ev.Clip.Config.NativeEffect.Name == "" {
			logger.Warn("native_effect clip skipped: missing name",
				"run_id", run.runID, "effect_id", run.effectID, "clip_id", ev.Clip.ID)
			return
		}
		name := ev.Clip.Config.NativeEffect.Name
		origin := device.OriginEffect(run.runID)
		if r.commander != nil {
			if err := r.commander.CommandTarget(ctx, device.TargetCommand{
				TargetType:   run.target.Type,
				TargetID:     run.target.ID,
				State:        device.Command{Origin: origin},
				NativeEffect: name,
			}); err != nil {
				logger.Error("effect native command failed", "run_id", run.runID, "effect_id", run.effectID, "error", err)
			}
			return
		}
		for _, did := range devices {
			device.RequestNativeEffect(r.bus, did, name, origin)
		}
		return
	}

	tmpl := device.Command{}
	applyClipToCommand(&tmpl, ev.Clip)
	transitionMs := r.sampleTransitionMs(ev.Clip)
	if transitionMs > 0 {
		v := float64(transitionMs) / 1000.0
		tmpl.Transition = &v
	}
	tmpl.Origin = device.OriginEffect(run.runID)
	if r.commander != nil {
		if err := r.commander.CommandTarget(ctx, device.TargetCommand{
			TargetType: run.target.Type,
			TargetID:   run.target.ID,
			State:      tmpl,
		}); err != nil {
			logger.Error("effect target command failed", "run_id", run.runID, "effect_id", run.effectID, "error", err)
		}
		return
	}

	for _, did := range devices {
		cmd := r.commandForDevice(tmpl, did)
		if cmd == nil {
			logger.Debug("effect command filtered out: no supported fields",
				"run_id", run.runID, "effect_id", run.effectID, "device_id", did)
			continue
		}
		r.publishCommand(ctx, run, *cmd)
	}
}

// sampleTransitionMs returns a transition duration uniformly chosen in
// [TransitionMinMs, TransitionMaxMs]. Equal bounds collapse to a deterministic
// value; a zero TransitionMaxMs yields zero (no transition).
func (r *Runner) sampleTransitionMs(c Clip) int {
	if c.TransitionMaxMs <= 0 {
		return 0
	}
	if c.TransitionMinMs >= c.TransitionMaxMs {
		return c.TransitionMinMs
	}
	span := c.TransitionMaxMs - c.TransitionMinMs + 1
	return c.TransitionMinMs + r.rand.IntN(span)
}

// resolveMembers re-resolves the run's target to a device set, updates the
// activeRun's mu-protected member view, and returns the resolved slice.
func (r *Runner) targetIDs(ctx context.Context, target Target) []device.DeviceID {
	var devices []device.DeviceID
	if target.Type == device.TargetDeviceSet {
		if err := json.Unmarshal([]byte(target.ID), &devices); err != nil {
			return nil
		}
	} else if target.Type == device.TargetDevice {
		did := device.DeviceID(target.ID)
		if dev, ok := r.reader.GetDevice(did); !ok || !dev.RuntimeDisabled() {
			devices = []device.DeviceID{did}
		}
	} else {
		devices = r.targets.ResolveTargetDeviceIDs(ctx, target.Type, target.ID)
	}

	return devices
}

func (r *Runner) resolveMembers(ctx context.Context, run *activeRun) []device.DeviceID {
	devices := r.targetIDs(ctx, run.target)
	if run.kind == KindPattern {
		devices = slices.DeleteFunc(slices.Clone(devices), func(id device.DeviceID) bool {
			d, ok := r.reader.GetDevice(id)
			return !ok || !lightfield.PatternEligible(d)
		})
	}
	set := make(map[device.DeviceID]struct{}, len(devices))
	for _, did := range devices {
		set[did] = struct{}{}
	}
	r.mu.Lock()
	run.members = set
	r.mu.Unlock()
	r.owners.Acquire(effectOwner(run), devices, func(loss outputowner.Loss) {
		reason := eventbus.EffectEndReasonPreempted
		if loss.Reason == outputowner.LossForeign {
			reason = eventbus.EffectEndReasonDrift
		}
		r.stopRunWithReason(run, reason)
	})

	return devices
}

func effectOwner(run *activeRun) outputowner.Owner {
	return outputowner.Owner{Kind: outputowner.KindEffect, RunID: run.runID}
}

func (r *Runner) stopRunWithReason(run *activeRun, reason eventbus.EffectEndReason) bool {
	key := keyFor(run.target)
	r.mu.Lock()
	current, ok := r.active[key]
	if !ok || current != run {
		r.mu.Unlock()
		return false
	}
	delete(r.active, key)
	r.mu.Unlock()
	r.preempt(run)
	r.deleteActive(run.target)
	r.publishEnded(run, reason)
	return true
}

// commandForDevice returns the command to publish for did derived from tmpl,
// with capability-aware field filtering applied. Returns nil when filtering
// drops every commandable field for the device.
func (r *Runner) commandForDevice(tmpl device.Command, did device.DeviceID) *device.Command {
	dev, ok := r.reader.GetDevice(did)
	if !ok {
		cmd := tmpl
		cmd.DeviceID = did
		return &cmd
	}

	fields := commandToFields(tmpl)
	filtered := device.FilterCommandFields(fields, dev)

	hasCommand := false
	for k := range filtered {
		if k == "transition" {
			continue
		}
		hasCommand = true
		break
	}
	if !hasCommand {
		return nil
	}

	cmd := fieldsToCommand(filtered)
	cmd.DeviceID = did
	cmd.Origin = tmpl.Origin
	return &cmd
}

func commandToFields(cmd device.Command) map[string]any {
	out := map[string]any{}
	if cmd.On != nil {
		out["on"] = *cmd.On
	}
	if cmd.Brightness != nil {
		out["brightness"] = *cmd.Brightness
	}
	if cmd.ColorTemp != nil {
		out["colorTemp"] = *cmd.ColorTemp
	}
	if cmd.Color != nil {
		c := *cmd.Color
		out["color"] = &c
	}
	if cmd.Transition != nil {
		out["transition"] = *cmd.Transition
	}
	if cmd.TargetTemperature != nil {
		out["targetTemperature"] = *cmd.TargetTemperature
	}
	if cmd.HvacMode != nil {
		out["hvacMode"] = *cmd.HvacMode
	}
	if cmd.FanMode != nil {
		out["fanMode"] = *cmd.FanMode
	}
	if cmd.Swing != nil {
		out["swing"] = *cmd.Swing
	}
	return out
}

func fieldsToCommand(fields map[string]any) device.Command {
	var cmd device.Command
	if v, ok := fields["on"]; ok {
		if b, ok := v.(bool); ok {
			cmd.On = &b
		}
	}
	if v, ok := fields["brightness"]; ok {
		if i, ok := v.(int); ok {
			cmd.Brightness = &i
		}
	}
	if v, ok := fields["colorTemp"]; ok {
		if i, ok := v.(int); ok {
			cmd.ColorTemp = &i
		}
	}
	if v, ok := fields["color"]; ok {
		if c, ok := v.(*device.Color); ok && c != nil {
			cc := *c
			cmd.Color = &cc
		}
	}
	if v, ok := fields["transition"]; ok {
		if f, ok := v.(float64); ok {
			cmd.Transition = &f
		}
	}
	if v, ok := fields["targetTemperature"]; ok {
		if f, ok := v.(float64); ok {
			cmd.TargetTemperature = &f
		}
	}
	if v, ok := fields["hvacMode"]; ok {
		if s, ok := v.(string); ok {
			cmd.HvacMode = &s
		}
	}
	if v, ok := fields["fanMode"]; ok {
		if s, ok := v.(string); ok {
			cmd.FanMode = &s
		}
	}
	if v, ok := fields["swing"]; ok {
		if s, ok := v.(string); ok {
			cmd.Swing = &s
		}
	}
	return cmd
}

func (r *Runner) publishCommand(ctx context.Context, run *activeRun, cmd device.Command) {
	if ctx.Err() != nil {
		return
	}
	r.bus.Publish(eventbus.Event{
		Type:      eventbus.EventCommandRequested,
		DeviceID:  string(cmd.DeviceID),
		Timestamp: time.Now(),
		Payload:   cmd,
	})
	logger.Debug("effect command published",
		"run_id", run.runID,
		"effect_id", run.effectID,
		"device_id", cmd.DeviceID)
}

func (r *Runner) publishEnded(run *activeRun, reason eventbus.EffectEndReason) {
	if r.audit != nil {
		ctx := audit.WithOrigin(context.Background(), run.auditOrigin)
		audit.Finish(ctx, r.audit, string(reason), logger)
	}

	deviceID := ""
	if run.target.Type == device.TargetDevice {
		deviceID = run.target.ID
	}
	r.bus.Publish(eventbus.Event{
		Type:      eventbus.EventEffectEnded,
		DeviceID:  deviceID,
		Timestamp: time.Now(),
		Payload: eventbus.EffectRunEvent{
			RunID:      run.runID,
			EffectName: run.effectName, StartedAt: run.startedAt,
			EffectID:   run.effectID,
			TargetType: string(run.target.Type),
			TargetID:   run.target.ID,
			Reason:     reason,
		},
	})
}

// publishStep emits an enter/exit pair around a clip's dispatch. The event's
// StepIndex field carries the clip's ordinal in the flat sorted-by-startMs
// event list — clients use it to highlight the active clip in the live view.
func (r *Runner) publishStep(run *activeRun, ordinal int, active bool) {
	deviceID := ""
	if run.target.Type == device.TargetDevice {
		deviceID = run.target.ID
	}
	r.bus.Publish(eventbus.Event{
		Type:      eventbus.EventEffectStepActivated,
		DeviceID:  deviceID,
		Timestamp: time.Now(),
		Payload: eventbus.EffectStepActivatedEvent{
			RunID:     run.runID,
			EffectID:  run.effectID,
			StepIndex: ordinal,
			Active:    active,
		},
	})
}

// applyClipToCommand merges clip's typed config into cmd. Last-writer-wins
// when multiple clips of the same iteration touch the same field; this
// matters only if a future change reintroduces coalescing — v2 publishes one
// command per clip event, so coalescing is a no-op today.
func applyClipToCommand(cmd *device.Command, c Clip) {
	switch c.Kind {
	case ClipSetOnOff:
		if c.Config.SetOnOff == nil {
			return
		}
		v := c.Config.SetOnOff.Value
		cmd.On = &v
	case ClipSetBrightness:
		if c.Config.SetBrightness == nil {
			return
		}
		v := c.Config.SetBrightness.Value
		cmd.Brightness = &v
	case ClipSetColor:
		if c.Config.SetColor == nil {
			return
		}
		switch c.Config.SetColor.Mode {
		case ColorModeRGB:
			if c.Config.SetColor.RGB == nil {
				return
			}
			rgb := c.Config.SetColor.RGB
			cmd.Color = &device.Color{R: rgb.R, G: rgb.G, B: rgb.B}
		case ColorModeTemp:
			if c.Config.SetColor.Temp == nil {
				return
			}
			v := c.Config.SetColor.Temp.Mireds
			cmd.ColorTemp = &v
		}
	}
}

func (r *Runner) SetAudit(recorder audit.RunRecorder) { r.audit = recorder }

func (r *Runner) startRun(ctx context.Context, eff Effect, target Target, runID string, startedAt time.Time, persist bool) (ActiveEffectRecord, error) {
	if r.audit != nil {
		proposal, err := json.Marshal(struct {
			Effect Effect `json:"effect"`
			Target Target `json:"target"`
		}{eff, target})
		if err != nil {
			return ActiveEffectRecord{}, err
		}
		ctx, err = r.audit.BeginAudit(audit.RunContext(ctx, "effect", runID), "effectRun", string(proposal))
		if err != nil {
			return ActiveEffectRecord{}, err
		}
	}

	record := ActiveEffectRecord{ID: runID, EffectID: eff.ID, TargetType: string(target.Type), TargetID: target.ID, StartedAt: startedAt, Volatile: !(eff.Loop && eff.Kind == KindTimeline || eff.Kind == KindPattern && eff.Pattern.Motion != "static")}
	if persist {
		if err := r.store.UpsertActiveEffect(ctx, UpsertActiveEffectParams(record)); err != nil {
			if r.audit != nil {
				audit.Finish(ctx, r.audit, "failed", logger)
			}
			return ActiveEffectRecord{}, fmt.Errorf("persist active effect: %w", err)
		}
	}
	runCtx, cancel := context.WithCancel(context.WithoutCancel(ctx))
	run := &activeRun{
		auditOrigin: audit.FromContext(ctx),
		runID:       runID,
		effectID:    eff.ID,
		nativeName:  eff.NativeName,
		effectName:  cmp.Or(eff.Name, eff.NativeName),
		kind:        eff.Kind, startedAt: startedAt,
		target:  target,
		cancel:  cancel,
		done:    make(chan struct{}),
		members: make(map[device.DeviceID]struct{}),
	}

	key := keyFor(target)

	r.mu.Lock()
	old := r.active[key]
	r.active[key] = run
	r.mu.Unlock()

	if old != nil {
		r.preempt(old)
		r.publishEnded(old, eventbus.EffectEndReasonPreempted)
	}

	r.bus.Publish(eventbus.Event{Type: eventbus.EventEffectStarted, Timestamp: startedAt, Payload: eventbus.EffectRunEvent{
		RunID: runID, EffectID: eff.ID, TargetType: string(target.Type), TargetID: target.ID, EffectName: run.effectName, StartedAt: startedAt,
	}})
	go r.run(runCtx, run, eff)

	return record, nil
}

func (r *Runner) IsPattern(ctx context.Context, id string) bool {
	e, err := r.store.LoadEffect(ctx, id)
	return err == nil && e.Kind == KindPattern
}

type continuousController interface {
	RegisterContinuous(context.Context, outputowner.Owner, []device.DeviceID, func(context.Context, device.DeviceID, time.Time, time.Duration, time.Duration) (device.Command, error))
	UnregisterContinuous(outputowner.Owner)
}

func (r *Runner) runPattern(ctx context.Context, run *activeRun, p *lightfield.Pattern) {
	ids := r.resolveMembers(ctx, run)
	if len(ids) == 0 || ctx.Err() != nil {
		return
	}
	var fixtures []lightfield.Fixture
	if r.Layout != nil {
		var err error
		fixtures, err = r.Layout(ctx, run.target, ids)
		if err != nil {
			logger.Error("Pattern layout", "error", err)
			return
		}
	} else {
		for i, id := range ids {
			if d, ok := r.reader.GetDevice(id); ok {
				fixtures = append(fixtures, lightfield.NewFixture(d, lightfield.Point{X: float64(i) / float64(len(ids)), Y: .5}, nil))
			}
		}
	}
	distribution := p.Distribute(fixtures)
	start := run.startedAt
	render := func(id device.DeviceID, at time.Time, fade float64) device.Command {
		d, ok := r.reader.GetDevice(id)
		if !ok || !lightfield.PatternEligible(d) {
			return device.Command{}
		}
		cmd := p.Command(d, distribution[id], at.Sub(start), fade)
		cmd.Origin = device.OriginEffect(run.runID)
		return cmd
	}
	if p.Motion != "static" {
		if controller, ok := r.commander.(continuousController); ok {
			owner := effectOwner(run)
			controller.RegisterContinuous(ctx, owner, ids, func(_ context.Context, id device.DeviceID, at time.Time, _ time.Duration, fade time.Duration) (device.Command, error) {
				return render(id, at, fade.Seconds()), nil
			})
			<-ctx.Done()
			controller.UnregisterContinuous(owner)
			return
		}
	}
	ticker := time.NewTicker(250 * time.Millisecond)
	defer ticker.Stop()
	for {
		now := time.Now()
		for _, id := range ids {
			cmd := render(id, now, .2)
			if cmd.DeviceID == "" || ctx.Err() != nil {
				continue
			}
			if r.commander == nil {
				r.publishCommand(ctx, run, cmd)
				continue
			}
			cmd.DeviceID = ""
			if err := r.commander.CommandTarget(ctx, device.TargetCommand{TargetType: device.TargetDevice, TargetID: string(id), State: cmd}); err != nil {
				logger.Warn("Pattern dispatch", "error", err)
			}
		}
		if p.Motion == "static" {
			return
		}
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
		}
	}
}
