package tuya

import (
	"context"
	"errors"
	"fmt"
	"net"
	"sync"
	"time"

	"github.com/saffronjam/saffron-hive/internal/adapter/tuya/local"
	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/logging"
	"github.com/saffronjam/saffron-hive/internal/store"
)

var logger = logging.Named("tuya")

const (
	connectTimeout   = 8 * time.Second
	readTimeout      = 70 * time.Second
	heartbeatEvery   = 20 * time.Second
	maxReconnectWait = 30 * time.Second
)

// deviceStore persists the per-device local-control metadata (local key, LAN
// ip, protocol version, product id) so it survives restarts and is refreshed at
// each Sync.
type deviceStore interface {
	UpsertTuyaDevice(context.Context, store.TuyaDevice) error
	UpdateTuyaAddress(ctx context.Context, id, ip, version string) error
	ListTuyaDevices(context.Context) ([]store.TuyaDevice, error)
}

type lanDevice interface {
	SendStatusQuery() error
	SendControl(map[string]any) error
	SendHeartbeat() error
	ReadMessage(time.Duration) (map[string]any, error)
	Close() error
}

func dial(ctx context.Context, cr store.TuyaDevice) (lanDevice, error) {
	dev := local.NewDevice(cr.DeviceID, cr.LANIP, cr.LocalKey, cr.ProtocolVersion)
	if err := dev.Connect(ctx, connectTimeout); err != nil {
		return nil, err
	}
	return dev, nil
}

type worker struct {
	record store.TuyaDevice
	cancel context.CancelFunc
	done   chan struct{}
}

type conn struct {
	done      chan struct{}
	productID string
	cmds      chan localCommand
}

type localCommand struct {
	dps    map[string]any
	result chan error
}

// OutputObserver receives device reports before they are published.
type OutputObserver interface {
	ObserveState(device.DeviceID, device.DeviceState) device.OutputObservation
}

// Adapter bridges Tuya devices to the event bus over the local (LAN) protocol.
// The cloud is used only to enumerate devices and fetch their local keys.
type Adapter struct {
	Admit  device.AdmitFunc
	client *CloudClient
	bus    eventbus.EventBus
	reader device.StateReader
	writer device.StateWriter
	store  deviceStore
	dial   func(context.Context, store.TuyaDevice) (lanDevice, error)

	ctx    context.Context
	cancel context.CancelFunc
	wg     sync.WaitGroup

	mu           sync.Mutex
	conns        map[device.DeviceID]*conn
	knownDevices map[device.DeviceID]string
	workersMu    sync.Mutex
	workers      map[device.DeviceID]*worker
	observer     OutputObserver
}

// NewAdapter creates the Tuya adapter. ds persists per-device local-control
// metadata.
func NewAdapter(bus eventbus.EventBus, state device.StateStore, ds deviceStore) *Adapter {
	return &Adapter{
		bus:          bus,
		reader:       state,
		writer:       state,
		store:        ds,
		dial:         dial,
		conns:        make(map[device.DeviceID]*conn),
		knownDevices: make(map[device.DeviceID]string),
		workers:      make(map[device.DeviceID]*worker),
	}
}

// Start restores enrolled devices without waiting for cloud discovery.
func (a *Adapter) Start(ctx context.Context) error {
	saved, err := a.store.ListTuyaDevices(ctx)
	if err != nil {
		return err
	}
	a.ctx, a.cancel = context.WithCancel(ctx)
	for _, cr := range saved {
		id := device.DeviceID(cr.DeviceID)
		d, ok := a.reader.GetDevice(id)
		if !ok || d.Source != device.SourceTuya || d.Removed || d.Detached {
			continue
		}
		a.knownDevices[id] = device.AdapterFingerprint(d)
		a.startConn(d, cr)
	}
	updates := a.bus.Subscribe(eventbus.EventDeviceUpdated)
	a.wg.Go(func() {
		defer a.bus.Unsubscribe(updates)
		for {
			select {
			case <-a.ctx.Done():
				return
			case evt := <-updates:
				d, ok := evt.Payload.(device.Device)
				if !ok || d.Source != device.SourceTuya {
					continue
				}
				a.workersMu.Lock()
				if w := a.workers[d.ID]; w != nil {
					a.startConn(d, w.record)
				}
				a.workersMu.Unlock()
			}
		}
	})
	a.wg.Go(func() { local.Watch(a.ctx, a.discovered) })
	return nil
}

// LocalConnected reports a device that has supplied state over the LAN.
func (a *Adapter) LocalConnected() bool {
	a.mu.Lock()
	defer a.mu.Unlock()
	for id := range a.conns {
		if d, ok := a.reader.GetDevice(id); ok && !d.RuntimeDisabled() && !d.Removed && d.Available {
			return true
		}
	}
	return false
}

// Stop tears down all connections and loops.
func (a *Adapter) Stop() {
	if a.cancel != nil {
		a.cancel()
	}
	a.wg.Wait()
}

// SetOutputObserver routes state acknowledgements through Hive's delivery ledger.
func (a *Adapter) SetOutputObserver(observer OutputObserver) {
	a.mu.Lock()
	a.observer = observer
	a.mu.Unlock()
}

// Sync refreshes the cloud inventory without interrupting working LAN sessions.
func (a *Adapter) Sync(ctx context.Context, cfg Config) ([]device.Device, error) {
	if cfg.AccessID == "" || cfg.AccessSecret == "" || cfg.Region == "" {
		return nil, &connection.Failure{Reason: connection.Configuration, Err: errors.New("missing Tuya cloud settings")}
	}
	if a.client == nil || a.client.cfg != cfg {
		client, err := NewCloudClient(cfg)
		if err != nil {
			return nil, &connection.Failure{Reason: connection.Configuration, Err: err}
		}
		a.client = client
	}
	infos, err := a.client.ListDevices(ctx)
	if err != nil {
		return nil, err
	}
	var syncErr error
	out := make([]device.Device, 0, len(infos))
	for _, info := range infos {
		functions, err := a.client.DeviceFunctions(ctx, info.ID)
		var key, productID string
		if err == nil {
			key, productID, err = a.client.DeviceLocalKey(ctx, info.ID)
		}
		if err != nil {
			if reason := connection.Classify(err).Reason; reason == connection.Subscription || reason == connection.RateLimit {
				return out, err
			}
			syncErr = err
			continue
		}
		if productID == "" {
			productID = info.ProductID
		}
		dev := mapDevice(info, functions)
		dev.Capabilities = augmentCapabilities(dev.Capabilities, productID)
		if a.Admit != nil {
			admitted, e := a.Admit(ctx, dev, productID)
			if e != nil {
				return nil, e
			}
			if !admitted {
				continue
			}
		}
		print := device.AdapterFingerprint(dev)
		a.mu.Lock()
		// The LAN connection owns availability across cloud syncs.
		if current, ok := a.reader.GetDevice(dev.ID); ok {
			dev.Available = current.Available
			dev.LastSeen = current.LastSeen
		}
		a.writer.Register(dev)
		prevPrint, wasKnown := a.knownDevices[dev.ID]
		a.knownDevices[dev.ID] = print
		a.mu.Unlock()
		switch {
		case !wasKnown:
			a.bus.Publish(eventbus.Event{
				Type:      eventbus.EventDeviceAdded,
				DeviceID:  string(dev.ID),
				Timestamp: time.Now(),
				Payload:   dev,
			})
		case prevPrint != print:
			a.bus.Publish(eventbus.Event{
				Type:      eventbus.EventDeviceSynced,
				DeviceID:  string(dev.ID),
				Timestamp: time.Now(),
				Payload:   dev,
			})
		}
		out = append(out, dev)

		if err := a.enroll(ctx, dev.ID, key, productID); err != nil {
			return out, err
		}
	}
	return out, syncErr
}

func (a *Adapter) enroll(ctx context.Context, id device.DeviceID, key, productID string) error {
	a.workersMu.Lock()
	defer a.workersMu.Unlock()
	cr := store.TuyaDevice{DeviceID: string(id)}
	w := a.workers[id]
	if w != nil {
		cr = w.record
	}
	if key != "" {
		cr.LocalKey = key
	}
	if productID != "" {
		cr.ProductID = productID
	}
	if w != nil && w.record == cr {
		return nil
	}
	if err := a.store.UpsertTuyaDevice(ctx, cr); err != nil {
		return err
	}
	if d, ok := a.reader.GetDevice(id); ok {
		a.startConn(d, cr)
	}
	return nil
}

func (a *Adapter) discovered(d local.Discovered) {
	id := device.DeviceID(d.GwID)
	a.workersMu.Lock()
	defer a.workersMu.Unlock()
	w := a.workers[id]
	if w == nil || a.ctx.Err() != nil {
		return
	}
	current, ok := a.reader.GetDevice(id)
	if !ok || current.Available || current.RuntimeDisabled() || current.Removed {
		return
	}
	cr := w.record
	cr.LANIP = d.IP
	if d.Version != "" {
		cr.ProtocolVersion = d.Version
	}
	a.startConn(current, cr)
}

func (a *Adapter) startConn(d device.Device, cr store.TuyaDevice) {
	id := d.ID
	active := !d.RuntimeDisabled() && !d.Removed && cr.LANIP != "" && cr.LocalKey != ""
	old := a.workers[id]
	if old != nil && old.record == cr && (old.cancel != nil) == active {
		return
	}
	if old != nil && old.cancel != nil {
		old.cancel()
		<-old.done
	}
	w := &worker{record: cr}
	a.workers[id] = w
	if !active {
		a.setAvailability(id, false)
		return
	}
	ctx, cancel := context.WithCancel(a.ctx)
	w.cancel = cancel
	w.done = make(chan struct{})
	a.wg.Go(func() {
		defer close(w.done)
		a.runConn(ctx, id, cr)
	})
}

func (a *Adapter) runConn(ctx context.Context, id device.DeviceID, cr store.TuyaDevice) {
	backoff := time.Second
	for ctx.Err() == nil {
		dev, err := a.dial(ctx, cr)
		if err == nil {
			if err = dev.SendStatusQuery(); err != nil {
				_ = dev.Close()
			}
		}
		if err != nil {
			if ctx.Err() != nil {
				return
			}
			if op, ok := errors.AsType[*net.OpError](err); ok && op.Op == "dial" {
				logger.Debug("tuya device unreachable", "device_id", id, "error", err)
			} else {
				logger.Warn("tuya local connect failed", "device_id", id, "error", err)
			}
			a.setAvailability(id, false)
			if !sleepCtx(ctx, backoff) {
				return
			}
			backoff = nextBackoff(backoff)
			continue
		}
		if ctx.Err() != nil {
			_ = dev.Close()
			return
		}
		c := &conn{productID: cr.ProductID, cmds: make(chan localCommand), done: make(chan struct{})}

		dpsCh := make(chan map[string]any, 8)
		readErr := make(chan struct{})
		go func() {
			defer close(readErr)
			for {
				dps, err := dev.ReadMessage(readTimeout)
				if err != nil {
					return
				}
				if dps != nil {
					select {
					case dpsCh <- dps:
					default:
					}
				}
			}
		}()

		online := false
		firstReport := time.NewTimer(connectTimeout)
		ticker := time.NewTicker(heartbeatEvery)
		for live := true; live; {
			select {
			case <-ctx.Done():
				live = false
			case <-readErr:
				live = false
			case <-firstReport.C:
				live = false
			case dps := <-dpsCh:
				if !online {
					firstReport.Stop()
					online = true
					backoff = time.Second
					a.mu.Lock()
					a.conns[id] = c
					a.mu.Unlock()
					a.setAvailability(id, true)
					if err := a.store.UpdateTuyaAddress(ctx, cr.DeviceID, cr.LANIP, cr.ProtocolVersion); err != nil && ctx.Err() == nil {
						logger.Warn("failed to save Tuya address", "device_id", id, "error", err)
					}
					logger.Info("tuya local connection established", "device_id", id)
				}
				a.publishLocalState(id, dps, c.productID)
			case command := <-c.cmds:
				err := dev.SendControl(command.dps)
				if err != nil {
					logger.Warn("tuya local control failed", "device_id", id, "error", err)
				}
				command.result <- err
			case <-ticker.C:
				if err := dev.SendHeartbeat(); err != nil {
					live = false
				}
			}
		}
		ticker.Stop()
		firstReport.Stop()
		a.mu.Lock()
		delete(a.conns, id)
		close(c.done)
		a.mu.Unlock()
		_ = dev.Close()
		<-readErr
		a.setAvailability(id, false)
		if !sleepCtx(ctx, backoff) {
			return
		}
		backoff = nextBackoff(backoff)
	}
}

// DispatchState serializes one command through the device's persistent LAN connection.
func (a *Adapter) DispatchState(ctx context.Context, command device.Command) error {
	dev, found := a.reader.GetDevice(command.DeviceID)
	if !found || dev.RuntimeDisabled() || dev.Removed || dev.Source != device.SourceTuya {
		return fmt.Errorf("device %q is not writable through Tuya", command.DeviceID)
	}
	a.mu.Lock()
	connection := a.conns[command.DeviceID]
	a.mu.Unlock()
	if connection == nil {
		return fmt.Errorf("device %q has no Tuya LAN connection", command.DeviceID)
	}
	dps := commandToDPS(command, connection.productID)
	if len(dps) == 0 {
		return fmt.Errorf("command for device %q produced no Tuya data points", command.DeviceID)
	}
	result := make(chan error, 1)
	request := localCommand{dps: dps, result: result}
	select {
	case connection.cmds <- request:
	case <-connection.done:
		return errors.New("Tuya device disconnected")
	case <-ctx.Done():
		return ctx.Err()
	}
	select {
	case err := <-result:
		return err
	case <-ctx.Done():
		return ctx.Err()
	}
}

// DispatchGroupState reports that Tuya has no provider-group multicast path.
func (a *Adapter) DispatchGroupState(context.Context, device.ProviderGroupCommand) error {
	return errors.New("Tuya provider groups are unavailable")
}

// DispatchConfiguration reports that Tuya configuration writes are unavailable.
func (a *Adapter) DispatchConfiguration(context.Context, device.ConfigurationRequest) error {
	return errors.New("Tuya device configuration is unavailable")
}

// DispatchDeviceCommand reports that Tuya device commands are unavailable.
func (a *Adapter) DispatchDeviceCommand(context.Context, device.DeviceCommandRequest) error {
	return errors.New("Tuya device commands are unavailable")
}

// DispatchNativeEffect reports that Tuya native effects are unavailable.
func (a *Adapter) DispatchNativeEffect(context.Context, device.NativeEffectRequest) error {
	return errors.New("Tuya native effects are unavailable")
}

func (a *Adapter) publishLocalState(id device.DeviceID, dps map[string]any, productID string) {
	state := localDPSToState(dps, productID)
	a.mu.Lock()
	observer := a.observer
	a.mu.Unlock()
	observation := device.OutputObservation{Transition: state.Transition}
	if observer != nil {
		observation = observer.ObserveState(id, state)
	}
	a.writer.UpdateDeviceState(id, state)
	reported := state
	reported.Transition = observation.Transition
	a.bus.Publish(eventbus.Event{
		Type:      eventbus.EventDeviceStateChanged,
		DeviceID:  string(id),
		Timestamp: time.Now(),
		Payload:   device.DeviceStateChange{State: reported, Origin: observation.Origin},
	})
}

// setAvailability records availability and publishes a change only on a
// transition, so steady state does not flood the activity log.
func (a *Adapter) setAvailability(id device.DeviceID, online bool) {
	a.mu.Lock()
	dev, found := a.reader.GetDevice(id)
	a.writer.SetAvailability(id, online)
	a.mu.Unlock()
	if found && dev.Available == online {
		return
	}
	a.bus.Publish(eventbus.Event{
		Type:      eventbus.EventDeviceAvailabilityChanged,
		DeviceID:  string(id),
		Timestamp: time.Now(),
		Payload:   online,
	})
}

func sleepCtx(ctx context.Context, d time.Duration) bool {
	t := time.NewTimer(d)
	defer t.Stop()
	select {
	case <-ctx.Done():
		return false
	case <-t.C:
		return true
	}
}

func nextBackoff(d time.Duration) time.Duration {
	d *= 2
	if d > maxReconnectWait {
		return maxReconnectWait
	}
	return d
}
