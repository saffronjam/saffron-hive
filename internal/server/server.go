package server

import (
	"context"
	"database/sql"
	"embed"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"log/slog"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"sync"
	"time"
	_ "time/tzdata"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/handler/extension"
	"github.com/99designs/gqlgen/graphql/handler/transport"
	"github.com/google/uuid"
	"github.com/gorilla/websocket"
	"github.com/robfig/cron/v3"
	"github.com/saffronjam/saffron-hive/internal/activity"
	"github.com/saffronjam/saffron-hive/internal/adapter/dreame"
	"github.com/saffronjam/saffron-hive/internal/adapter/lifx"
	"github.com/saffronjam/saffron-hive/internal/adapter/tuya"
	"github.com/saffronjam/saffron-hive/internal/adapter/zigbee"
	"github.com/saffronjam/saffron-hive/internal/alarms"
	"github.com/saffronjam/saffron-hive/internal/assistant"
	"github.com/saffronjam/saffron-hive/internal/audit"
	"github.com/saffronjam/saffron-hive/internal/auth"
	"github.com/saffronjam/saffron-hive/internal/automation"
	"github.com/saffronjam/saffron-hive/internal/avatars"
	"github.com/saffronjam/saffron-hive/internal/cleaning"
	"github.com/saffronjam/saffron-hive/internal/config"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/deviceimage"
	"github.com/saffronjam/saffron-hive/internal/effect"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/graph"
	"github.com/saffronjam/saffron-hive/internal/health"
	"github.com/saffronjam/saffron-hive/internal/history"
	"github.com/saffronjam/saffron-hive/internal/lightfield"
	"github.com/saffronjam/saffron-hive/internal/logging"
	"github.com/saffronjam/saffron-hive/internal/maintenance"
	"github.com/saffronjam/saffron-hive/internal/mqtt"
	"github.com/saffronjam/saffron-hive/internal/nativeeffect"
	"github.com/saffronjam/saffron-hive/internal/oui"
	"github.com/saffronjam/saffron-hive/internal/output"
	"github.com/saffronjam/saffron-hive/internal/outputowner"
	"github.com/saffronjam/saffron-hive/internal/providergroup"
	"github.com/saffronjam/saffron-hive/internal/pubsub"
	"github.com/saffronjam/saffron-hive/internal/scene"
	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/spatial"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/topology"
	"github.com/saffronjam/saffron-hive/internal/version"
	"github.com/saffronjam/saffron-hive/internal/webhook"
	"github.com/saffronjam/saffron-hive/internal/zigbeedocs"
	"github.com/saffronjam/saffron-hive/internal/zigbeemetadata"
	_ "modernc.org/sqlite"
)

//go:embed all:webdist
var webDist embed.FS

var (
	serveLogger           = logging.Named("serve")
	devicePersisterLogger = logging.Named("device_persister")
)

// Run starts the Saffron Hive application. It blocks until ctx is cancelled,
// then performs graceful shutdown.
func Run(ctx context.Context) error {
	key, err := secrets.Load()
	if err != nil {
		return err
	}
	cfg := config.Parse()

	levelVar, logBuffer := logging.Setup(slog.LevelInfo)

	// _txlock=immediate makes BeginTx issue BEGIN IMMEDIATE instead of the
	// default BEGIN DEFERRED. Deferred tx acquire only a read lock at the
	// start and upgrade to a write lock on first write — but SQLite returns
	// SQLITE_BUSY immediately on upgrade contention, and busy_timeout does
	// NOT retry that case. Writing the lock upfront lets busy_timeout cover
	// the full wait on concurrent writers.
	db, err := sql.Open("sqlite", cfg.DBPath+"?_pragma=journal_mode(WAL)&_pragma=busy_timeout(5000)&_pragma=foreign_keys(1)&_txlock=immediate")
	if err != nil {
		return err
	}
	defer func() { _ = db.Close() }()

	sqlStore := store.New(db, key)
	if err := sqlStore.VerifySecrets(ctx); err != nil {
		return err
	}

	if err := sqlStore.RecoverAudit(ctx); err != nil {
		return fmt.Errorf("recover audit operations: %w", err)
	}

	if err := seedInitialUser(ctx, cfg, sqlStore); err != nil {
		return err
	}

	secret, err := auth.LoadOrInitSecret(ctx, sqlStore)
	if err != nil {
		return fmt.Errorf("load jwt secret: %w", err)
	}
	authSvc := auth.NewService(secret, auth.LoadTTL(ctx, sqlStore))
	loginLimiter := auth.NewLoginLimiter(auth.LoginLimiterConfig{})
	passkeys := auth.NewPasskeys(sqlStore, cfg.AllowedOrigins, loginLimiter)
	addressVendors := oui.New(cfg.DataDir)
	if err := addressVendors.Load(); err != nil {
		serveLogger.Warn("load IEEE address registry failed", "error", err)
	}

	bootstrapTokenStore := NewBootstrapTokenStore(filepath.Join(cfg.DataDir, "bootstrap.token"))
	if userCount, err := sqlStore.CountUsers(ctx); err != nil {
		serveLogger.Warn("count users for bootstrap token check failed", "error", err)
	} else if userCount == 0 {
		if _, err := bootstrapTokenStore.EnsureGenerated(); err != nil {
			serveLogger.Error("generate bootstrap token failed", "error", err)
		} else {
			serveLogger.Info("bootstrap token available", "path", filepath.Join(cfg.DataDir, "bootstrap.token"))
		}
	}

	if setting, err := sqlStore.GetSetting(ctx, "log_level"); err == nil {
		if lvl, ok := logging.ParseLevel(setting.Value); ok {
			levelVar.Set(lvl)
		}
	}
	if cfg.LogLevel != "" {
		if lvl, ok := logging.ParseLevel(cfg.LogLevel); ok {
			levelVar.Set(lvl)
		} else {
			serveLogger.Warn("ignoring invalid HIVE_LOG_LEVEL", "value", cfg.LogLevel)
		}
	}

	bus := eventbus.NewChannelBus()

	memStore := device.NewMemoryStore()
	memStore.RunAsync(ctx, bus)

	dbDevices, err := sqlStore.ListDevices(ctx)
	if err != nil {
		serveLogger.Error("failed to load devices from db", "error", err)
	} else {
		for _, d := range dbDevices {
			d.Available = false
			memStore.Register(d)
		}
		if len(dbDevices) > 0 {
			serveLogger.Info("hydrated devices from database", "count", len(dbDevices))
		}
	}

	mgr := &adapterManager{
		ctx:          ctx,
		store:        sqlStore,
		bus:          bus,
		memStore:     memStore,
		mqttClientID: cfg.MQTTClientID,
	}

	// bgWG tracks every long-running background goroutine so shutdown waits
	// for them to drain before the process exits. Without it, HTTP shutdown
	// cancels ctx and returns, and the recorder/engine/monitor goroutines
	// can be killed mid-write.
	var bgWG sync.WaitGroup
	spawn := func(name string, fn func()) {
		bgWG.Add(1)
		go func() {
			defer bgWG.Done()
			fn()
			serveLogger.Info("background goroutine exited", "name", name)
		}()
	}

	deviceCh := bus.Subscribe(
		eventbus.EventDeviceAdded,
		eventbus.EventDeviceSynced,
		eventbus.EventDeviceRemoved,
	)
	providerGroupCh := bus.Subscribe(eventbus.EventProviderGroupsSynced)
	zigbeeMetadataCh := bus.Subscribe(
		eventbus.EventZigbeeMetadataSynced,
		eventbus.EventZigbeeBridgeInfoSynced,
		eventbus.EventZigbeeOTAStatusChanged,
	)
	spawn("audit.outcomes", func() { sqlStore.RunAuditRetries(ctx) })
	spawn("history.recorder", func() { history.RunRecorder(ctx, bus, sqlStore) })
	spawn("device.persister", func() { runDevicePersister(ctx, bus, deviceCh, sqlStore) })
	spawn("provider-group.persister", func() {
		providergroup.RunPersister(ctx, bus, sqlStore, providerGroupCh)
	})
	spawn("zigbee-metadata.persister", func() {
		zigbeemetadata.RunPersister(ctx, bus, zigbeeMetadataCh, sqlStore)
	})
	spawn("topology.persister", func() { topology.RunPersister(ctx, bus, sqlStore) })
	spawn("auth.login_limiter", func() { loginLimiter.Run(ctx) })
	spawn("auth.guest_cleanup", func() { auth.RunGuestCleanup(ctx, sqlStore, bus) })
	spawn("oui.refresh", func() { addressVendors.Run(ctx) })

	activityBuffer := activity.NewBuffer()
	roomCache := activity.NewRoomCache(sqlStore)
	if err := roomCache.Refresh(ctx); err != nil {
		serveLogger.Warn("initial room-cache refresh failed", "error", err)
	}
	spawn("activity.roomcache", func() { roomCache.Run(ctx, bus) })
	spatialResolver := spatial.NewResolver(sqlStore)
	spawn("spatial.cache", func() { spatialResolver.Run(ctx, bus) })
	activityRecorder := activity.NewRecorder(bus, sqlStore, memStore, roomCache, activityBuffer)
	spawn("activity.recorder", func() { activityRecorder.Run(ctx) })
	spawn("activity.retention", func() { activity.RunRetention(ctx, sqlStore) })
	webhookBuffer := webhook.NewBuffer()
	webhookService := webhook.NewService(sqlStore, bus, webhookBuffer)
	spawn("webhook.retention", func() { webhook.RunRetention(ctx, sqlStore) })

	nativeEffectSupport := nativeeffect.New(bus, sqlStore, memStore)
	if err := nativeEffectSupport.Hydrate(ctx); err != nil {
		serveLogger.Warn("native effect support hydrate failed", "error", err)
	}
	nativeEffectEvents := bus.Subscribe(
		eventbus.EventNativeEffectResult,
		eventbus.EventZigbeeMetadataUpdated,
		eventbus.EventDeviceSynced,
	)
	spawn("native_effect.support", func() {
		defer bus.Unsubscribe(nativeEffectEvents)
		nativeEffectSupport.Run(ctx, nativeEffectEvents)
	})
	outputOwners := outputowner.New()
	outputController := output.New(bus, sqlStore, memStore, nativeEffectSupport, outputOwners)
	outputController.SetAudit(sqlStore)
	mgr.output = outputController
	spawn("output.controller", func() { outputController.Run(ctx) })
	cleaningService := cleaning.NewService(sqlStore, memStore, outputController, bus)
	spawn("cleaning", func() { cleaningService.Run(ctx) })
	targetCommander := outputController
	effectRunner := effect.NewRunner(bus, targetCommander, memStore, sqlStore, zigbeeTerminator{}, outputOwners)
	effectRunner.Layout = func(ctx context.Context, target effect.Target, ids []device.DeviceID) ([]lightfield.Fixture, error) {
		selection := spatial.TargetContext{DeviceIDs: ids, PositiveRoots: map[device.DeviceID][]spatial.StructuralRoot{}}
		for _, id := range ids {
			selection.PositiveRoots[id] = []spatial.StructuralRoot{{Type: target.Type, ID: target.ID}}
		}
		points, _, err := spatialResolver.Resolve(ctx, selection, 0)
		if err != nil {
			return nil, err
		}
		var result []lightfield.Fixture
		for _, p := range points {
			if d, ok := memStore.GetDevice(p.DeviceID); ok {
				result = append(result, lightfield.NewFixture(d, p.Point, p.Path))
			}
		}
		return result, nil
	}
	if err := mgr.ReconnectLIFX(ctx); err != nil {
		serveLogger.Warn("LIFX integration did not start", "error", err)
	}
	effectRunner.ConfirmPlayback = mgr.confirmPlayback
	effectRunner.SetAudit(sqlStore)
	if err := effectRunner.Hydrate(ctx); err != nil {
		serveLogger.Warn("effect runner hydrate failed", "error", err)
	}
	spawn("effect.runner", func() { effectRunner.Run(ctx) })

	sceneRunner := scene.NewRunner(bus, sqlStore, targetCommander, targetCommander, memStore, spatialResolver, effectRunner, outputOwners)
	sceneRunner.ConfirmPlayback = mgr.confirmPlayback
	sceneRunner.SetAudit(sqlStore)
	if err := sceneRunner.Hydrate(ctx); err != nil {
		serveLogger.Warn("scene runner hydrate failed", "error", err)
	}
	spawn("scene.runner", func() { sceneRunner.Run(ctx) })

	alarmBuffer := alarms.NewBuffer()
	alarmSvc := alarms.NewService(sqlStore, alarmBuffer)
	spawn("alarms.monitor", func() { alarms.RunMonitor(ctx, alarmSvc, memStore, mgr, cfg.DataDir) })
	spawn("alarms.cleaning", func() { alarms.RunCleaningMonitor(ctx, alarmSvc, memStore, cleaningService, bus) })
	maintenanceBuffer := maintenance.NewBuffer()
	maintenanceSvc := maintenance.NewService(sqlStore, memStore, maintenanceBuffer, cfg.DataDir, health.DiskFreeFraction, cleaningService)
	maintenanceEvents := bus.Subscribe(
		eventbus.EventCleaningUpdated,
		eventbus.EventDeviceStateChanged,
		eventbus.EventDeviceAvailabilityChanged,
		eventbus.EventDeviceUpdated,
		eventbus.EventDeviceRemoved,
		eventbus.EventZigbeeMetadataUpdated,
	)
	spawn("maintenance", func() {
		defer bus.Unsubscribe(maintenanceEvents)
		maintenance.Run(ctx, maintenanceSvc, maintenanceEvents)
	})

	if err := mgr.ReconnectZigbee2MQTT(ctx); err != nil {
		serveLogger.Warn("Zigbee2MQTT integration did not start", "error", err)
	}
	if err := mgr.ReconnectTuya(ctx); err != nil {
		serveLogger.Warn("Tuya integration did not start", "error", err)
	}

	if err := mgr.ReconnectDreame(ctx); err != nil {
		serveLogger.Warn("Dreame integration did not start", "error", err)
	}

	engine := automation.NewEngine(bus, memStore, sqlStore, targetCommander, alarmSvc, effectRunner, sceneRunner, cleaningService)
	engine.SetAudit(sqlStore)
	if setting, err := sqlStore.GetSetting(ctx, automation.TimeZoneSettingKey); err == nil {
		if location, err := automation.LoadTimeZone(setting.Value); err == nil {
			engine.SetLocation(location)
		} else {
			serveLogger.Warn("ignoring invalid time zone setting", "value", setting.Value, "error", err)
		}
	}
	spawn("automation.engine", func() {
		if err := engine.Run(ctx); err != nil && ctx.Err() == nil {
			serveLogger.Error("automation engine error", "error", err)
		}
	})

	avatarDir := avatars.Dir(cfg.DataDir)
	if err := os.MkdirAll(avatarDir, 0o755); err != nil {
		return fmt.Errorf("create avatar dir: %w", err)
	}
	deviceImageCache := deviceimage.NewCache(filepath.Join(cfg.DataDir, "device-images"))
	if err := deviceImageCache.Init(); err != nil {
		return fmt.Errorf("create device image cache: %w", err)
	}
	defer deviceImageCache.Close()
	mgr.images = deviceImageCache
	zigbeeDocumentationCache := zigbeedocs.NewCache(filepath.Join(cfg.DataDir, "zigbee-device-docs"))
	if err := zigbeeDocumentationCache.Init(); err != nil {
		return fmt.Errorf("create Zigbee device documentation cache: %w", err)
	}
	defer zigbeeDocumentationCache.Close()

	engineAdapter := &engineReloader{engine: engine, ctx: ctx}
	resolver := &graph.Resolver{
		StateReader:         memStore,
		Store:               sqlStore,
		TargetResolver:      sqlStore,
		TargetCommander:     targetCommander,
		EventBus:            bus,
		AutomationReloader:  engineAdapter,
		AutomationTriggerer: engineAdapter,
		AutomationHolds:     engineAdapter,
		AutomationClock:     engineAdapter,
		LogBuffer:           logBuffer,
		ActivityBuffer:      activityBuffer,
		Alarms:              alarmSvc,
		AlarmBuffer:         alarmBuffer,
		Maintenance:         maintenanceSvc,
		MaintenanceBuffer:   maintenanceBuffer,
		LevelVar:            levelVar,
		Zigbee2MQTT:         mgr,
		DiscoverMQTT:        mqtt.Discover,
		Tuya:                mgr,
		Dreame:              dreame.NewProbe(),
		DreameIntegration:   mgr,
		Cleaning:            cleaningService,
		Integrations:        mgr,
		InventoryStore:      sqlStore,
		EffectRunner:        effectRunner,
		SceneRunner:         sceneRunner,
		OutputStatus:        outputController,
		NativeEffectSupport: nativeEffectSupport,
		Auth:                authSvc,
		LoginLimiter:        loginLimiter,
		Passkeys:            passkeys,
		BootstrapToken:      bootstrapTokenStore,
		AddressVendors:      addressVendors,
		ZigbeeDocumentation: zigbeeDocumentationCache,
		Webhooks:            webhookService,
		WebhookBuffer:       webhookBuffer,
		AvatarDir:           avatarDir,
	}

	resolver.Audit = sqlStore
	go func() {
		ticker := time.NewTicker(6 * time.Hour)
		defer ticker.Stop()
		for {
			if err := sqlStore.PruneAudit(ctx); err != nil {
				serveLogger.Error("Audit retention failed", "error", err)
			}
			select {
			case <-ctx.Done():
				return
			case <-ticker.C:
			}
		}
	}()
	resolver.Assistant = assistant.New(ctx, sqlStore, &assistant.CLIRunner{})
	resolver.ApplicationChanges = pubsub.NewFanout[int]()
	executable := graph.NewExecutableSchema(graph.Config{
		Resolvers: resolver,
		Directives: graph.DirectiveRoot{
			Auth: graph.AuthDirective,
		},
	})
	gqlSrv := handler.New(executable)
	gqlSrv.AroundFields(resolver.AnnounceMutation)
	gqlSrv.AroundOperations(graph.AuditOperationContext)
	gqlSrv.AroundResponses(resolver.AuditRejectedResponses(executable.Schema()))
	gqlSrv.AddTransport(transport.GET{})
	gqlSrv.AddTransport(transport.POST{})
	gqlSrv.AddTransport(transport.Websocket{
		InitFunc:  wsInitFunc(authSvc, sqlStore, bus),
		ErrorFunc: wsTransportErrorFunc,
		Upgrader: websocket.Upgrader{
			CheckOrigin: originChecker(cfg.AllowedOrigins),
		},
	})
	gqlSrv.Use(extension.FixedComplexityLimit(MaxQueryComplexity))
	gqlSrv.Use(OperationLimitsExtension{
		MaxAliasesPerOperation:   MaxAliasesPerOperation,
		MaxOperationsPerDocument: MaxOperationsPerDocument,
	})
	gqlSrv.SetErrorPresenter(graph.ErrorPresenter)

	resolver.Assistant.SetAudit(sqlStore)
	resolver.Assistant.SetGateway(graph.NewAssistantGateway(executable, gqlSrv, resolver, sqlStore, avatars.NewUploadHandler(avatarDir, sqlStore, sqlStore)))
	if err := resolver.Assistant.Start(); err != nil {
		return fmt.Errorf("start assistant: %w", err)
	}
	mux := http.NewServeMux()
	mux.Handle("/api/assistant/attachments", auth.RequireUser(authSvc, sqlStore)(resolver.Assistant.AttachmentHandler()))
	mux.Handle("/api/assistant/attachments/", auth.RequireUser(authSvc, sqlStore)(resolver.Assistant.AttachmentHandler()))
	mux.Handle("/graphql", GzipGraphQL(
		auth.ClientIPMiddleware(cfg.TrustProxyHeaders)(
			auth.RequestGuard(auth.MaxGraphQLRequestBytes)(
				auth.Middleware(authSvc, sqlStore)(passkeys.Middleware(gqlSrv)),
			),
		),
	))
	mux.Handle("/api/avatars", auth.RequireUser(authSvc, sqlStore)(avatars.NewUploadHandler(avatarDir, sqlStore, sqlStore)))
	mux.Handle("/api/device-images/", auth.RequireUser(authSvc, sqlStore)(deviceimage.NewHandler(deviceImageCache, sqlStore)))
	mux.Handle(webhook.PathPrefix, auth.ClientIPMiddleware(cfg.TrustProxyHeaders)(webhookService))
	mux.Handle("/avatars/", avatars.NewServeHandler(avatarDir))
	mux.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK)
	})
	mux.HandleFunc("/version", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]string{"version": version.Version})
	})

	staticFS, err := fs.Sub(webDist, "webdist")
	if err != nil {
		return err
	}
	staticSrv, err := newStaticHandler(staticFS)
	if err != nil {
		return err
	}
	mux.Handle("/", staticSrv)

	var indexHTML []byte
	if b, err := fs.ReadFile(staticFS, "index.html"); err == nil {
		indexHTML = b
	}
	inlineScriptHashes := computeInlineScriptHashes(indexHTML)
	if len(inlineScriptHashes) == 0 {
		serveLogger.Warn("no inline script hashes computed for CSP — strict CSP will block the SPA bootstrap")
	}

	srv := &http.Server{
		Addr:    cfg.ListenAddr,
		Handler: SecurityHeaders(inlineScriptHashes)(mux),
		BaseContext: func(_ net.Listener) context.Context {
			return ctx
		},
	}

	go func() {
		<-ctx.Done()
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		if err := srv.Shutdown(shutdownCtx); err != nil {
			serveLogger.Warn("http server shutdown error", "error", err)
		}
	}()

	serveLogger.Info("listening", "addr", cfg.ListenAddr)
	listenErr := srv.ListenAndServe()
	if listenErr == http.ErrServerClosed {
		listenErr = nil
	}

	// Stop the MQTT adapter before waiting for goroutines so its command
	// loop (which selects on the event bus) can drain.
	mgr.Stop()

	drained := make(chan struct{})
	go func() {
		bgWG.Wait()
		close(drained)
	}()
	select {
	case <-drained:
		serveLogger.Info("all background goroutines drained")
	case <-time.After(15 * time.Second):
		serveLogger.Warn("background goroutines did not drain within 15s; exiting anyway")
	}

	return listenErr
}

// wsInitFunc validates the authToken sent via graphql-ws connectionParams and
// attaches the current principal to the subscription context.
func wsInitFunc(svc *auth.Service, lookup auth.PrincipalLookup, bus eventbus.EventBus) transport.WebsocketInitFunc {
	return func(ctx context.Context, init transport.InitPayload) (context.Context, *transport.InitPayload, error) {
		tokenAny, ok := init["authToken"]
		if !ok {
			return ctx, nil, errors.New("missing authToken")
		}
		token, ok := tokenAny.(string)
		if !ok || token == "" {
			return ctx, nil, errors.New("invalid authToken")
		}
		principal, err := auth.AuthenticateToken(ctx, svc, lookup, token, time.Now())
		if err != nil {
			return ctx, nil, err
		}
		if principal.Guest {
			ctx = auth.WithGuestLifecycle(ctx, principal, bus)
		}
		authedCtx := auth.WithPrincipal(ctx, principal)
		if diagnostic, ok := wsRecoveryDiagnosticFromInit(init); ok {
			attrs := []slog.Attr{
				slog.String("reason", diagnostic.reason),
				slog.String("principal_id", principal.ID),
			}
			if diagnostic.previousCloseCode != nil {
				attrs = append(attrs, slog.Int("previous_close_code", *diagnostic.previousCloseCode))
			}
			if clientIP := auth.ClientIPFromContext(authedCtx); clientIP != "" {
				attrs = append(attrs, slog.String("client_ip", clientIP))
			}
			serveLogger.LogAttrs(authedCtx, slog.LevelInfo, "GraphQL WebSocket recovered", attrs...)
		}
		return authedCtx, nil, nil
	}
}

type wsRecoveryDiagnostic struct {
	reason            string
	previousCloseCode *int
}

var wsRecoveryReasons = map[string]struct{}{
	"foreground":         {},
	"page_restore":       {},
	"network_restored":   {},
	"heartbeat_timeout":  {},
	"connection_timeout": {},
	"socket_closed":      {},
	"socket_error":       {},
}

func wsRecoveryDiagnosticFromInit(init transport.InitPayload) (wsRecoveryDiagnostic, bool) {
	reason, ok := init["recoveryReason"].(string)
	if !ok {
		return wsRecoveryDiagnostic{}, false
	}
	if _, ok := wsRecoveryReasons[reason]; !ok {
		return wsRecoveryDiagnostic{}, false
	}

	diagnostic := wsRecoveryDiagnostic{reason: reason}
	if code, ok := wsCloseCode(init["previousCloseCode"]); ok {
		diagnostic.previousCloseCode = &code
	}
	return diagnostic, true
}

func wsCloseCode(value any) (int, bool) {
	code, ok := value.(float64)
	if !ok || code < 0 || code > 4999 || code != float64(int(code)) {
		return 0, false
	}
	return int(code), true
}

func wsTransportErrorFunc(ctx context.Context, err error) {
	direction, closeCode, expected := wsTransportErrorDetails(err)
	attrs := []slog.Attr{
		slog.String("direction", direction),
		slog.Any("error", err),
	}
	if closeCode != 0 {
		attrs = append(attrs, slog.Int("close_code", closeCode))
	}
	if user, ok := auth.PrincipalFromContext(ctx); ok {
		attrs = append(attrs, slog.String("user_id", user.ID))
	}
	if clientIP := auth.ClientIPFromContext(ctx); clientIP != "" {
		attrs = append(attrs, slog.String("client_ip", clientIP))
	}

	if expected {
		serveLogger.LogAttrs(ctx, slog.LevelDebug, "GraphQL WebSocket transport closed", attrs...)
		return
	}
	serveLogger.LogAttrs(ctx, slog.LevelWarn, "GraphQL WebSocket transport failed", attrs...)
}

func wsTransportErrorDetails(err error) (string, int, bool) {
	direction := "write"
	var transportErr transport.WebsocketError
	if errors.As(err, &transportErr) {
		if transportErr.IsReadError {
			direction = "read"
		}
		err = transportErr.Err
	}
	var closeErr *websocket.CloseError
	if errors.As(err, &closeErr) {
		expected := closeErr.Code == websocket.CloseNormalClosure ||
			closeErr.Code == websocket.CloseGoingAway ||
			closeErr.Code == websocket.CloseNoStatusReceived || closeErr.Code == 4499
		return direction, closeErr.Code, expected
	}
	// gqlgen represents normal and no-status read closures with an unexported sentinel.
	expected := errors.Is(err, websocket.ErrCloseSent) || errors.Is(err, net.ErrClosed) ||
		(direction == "read" && err.Error() == "websocket connection closed")
	return direction, 0, expected
}

// seedInitialUser creates the first user from HIVE_INIT_USER / HIVE_INIT_PASSWORD
// when the users table is empty. Safe to run on every startup — if any user
// exists, this is a no-op.
func seedInitialUser(ctx context.Context, cfg config.Config, s *store.DB) error {
	if !cfg.HasInitUser() {
		return nil
	}
	count, err := s.CountUsers(ctx)
	if err != nil {
		return fmt.Errorf("check users: %w", err)
	}
	if count > 0 {
		return nil
	}
	hash, err := auth.HashPassword(cfg.InitPassword)
	if err != nil {
		return fmt.Errorf("hash init password: %w", err)
	}
	_, err = s.CreateUser(ctx, store.CreateUserParams{
		ID:           uuid.New().String(),
		Username:     cfg.InitUser,
		Name:         cfg.InitUser,
		PasswordHash: hash,
	})
	if err != nil {
		return fmt.Errorf("create init user: %w", err)
	}
	serveLogger.Info("seeded initial user from environment variables", "username", cfg.InitUser)
	return nil
}

type adapterManager struct {
	lifx               *lifx.Adapter
	images             *deviceimage.Cache
	ctx                context.Context
	dreame             *dreame.Adapter
	mu                 sync.Mutex
	adapter            *zigbee.ZigbeeAdapter
	zigbee2mqttEnabled bool
	tuya               *tuya.Adapter
	store              *store.DB
	bus                eventbus.EventBus
	memStore           *device.MemoryStore
	output             *output.Controller
	mqttClientID       string
	activeMQTTClientID string
	zigbeeRevision     int64
	scanStartedAt      time.Time
	scanCron           *cron.Cron
}

// scanWindow bounds how long a requested networkmap scan counts as running
// when no response has landed: past it the scan is presumed lost and a new
// one may be requested.
const scanWindow = 10 * time.Minute

// scanCronSpec renders a daily wall-clock time as a cron spec for the
// scheduled topology scan.
func scanCronSpec(hour, minute int64) string {
	return fmt.Sprintf("%d %d * * *", minute, hour)
}

// ScanZigbee2MQTTNetwork asks the running adapter for a topology scan. The
// scan itself completes asynchronously: the response lands on the bus, the
// topology persister stores it, and topology.updated announces it.
func (m *adapterManager) ScanZigbee2MQTTNetwork(ctx context.Context) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.adapter == nil {
		return fmt.Errorf("Zigbee2MQTT is not connected")
	}
	if m.scanStartedAtLocked(ctx) != nil {
		return fmt.Errorf("a network scan is already running")
	}
	if m.output != nil {
		m.output.PauseContinuous(device.SourceZigbee2MQTT, time.Now().Add(scanWindow))
	}
	if err := m.adapter.RequestNetworkmap(); err != nil {
		if m.output != nil {
			m.output.ResumeContinuous(device.SourceZigbee2MQTT)
		}
		return err
	}
	m.scanStartedAt = time.Now()
	return nil
}

// Zigbee2MQTTScanStartedAt reports when the in-flight scan was requested, nil
// when none is running: requested within the scan window and not yet
// reflected in the stored snapshot. Computed rather than stored, so it
// survives page reloads and cannot wedge on a scan whose response never
// arrives.
func (m *adapterManager) Zigbee2MQTTScanStartedAt(ctx context.Context) *time.Time {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.scanStartedAtLocked(ctx)
}

func (m *adapterManager) scanStartedAtLocked(ctx context.Context) *time.Time {
	if m.scanStartedAt.IsZero() || time.Since(m.scanStartedAt) > scanWindow {
		return nil
	}
	topo, err := m.store.GetNetworkTopology(ctx, device.SourceZigbee2MQTT)
	if err != nil {
		serveLogger.Warn("failed to read topology for scan status", "error", err)
		return nil
	}
	if topo != nil && !topo.ScannedAt.Before(m.scanStartedAt) {
		return nil
	}
	at := m.scanStartedAt
	return &at
}

// stopScanCronLocked halts the scheduled-scan cron if one is armed. Callers
// hold m.mu; Stop does not wait for a running job, so a job blocked on the
// same mutex cannot deadlock this.
func (m *adapterManager) stopScanCronLocked() {
	if m.scanCron != nil {
		m.scanCron.Stop()
		m.scanCron = nil
	}
}

// Zigbee2MQTTConnected reports whether Hive's broker subscriptions are ready
// and Zigbee2MQTT reports its bridge online.
func (m *adapterManager) Zigbee2MQTTConnected() bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.adapter == nil {
		return false
	}
	return m.adapter.BridgeConnected()
}

// Zigbee2MQTTEnabled reports whether the integration is configured and switched
// on. The alarm monitor uses this to skip the connectivity check entirely on
// installs that never added the integration.
func (m *adapterManager) Zigbee2MQTTEnabled() bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.zigbee2mqttEnabled
}

// Stop shuts down the current adapter if one is running.
func (m *adapterManager) Stop() {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.stopLifxLocked()
	m.stopScanCronLocked()
	if m.adapter != nil {
		if m.output != nil {
			m.output.UnregisterActuator(device.SourceZigbee2MQTT, m.adapter)
		}
		m.adapter.Stop()
		m.adapter = nil
	}
	if m.tuya != nil {
		if m.output != nil {
			m.output.UnregisterActuator(device.SourceTuya, m.tuya)
		}
		m.tuya.Stop()
		m.tuya = nil
	}
	if m.dreame != nil {
		if m.output != nil {
			m.output.UnregisterActuator(device.SourceDreame, m.dreame)
		}
		m.dreame.Stop()
		m.dreame = nil
	}
}

// ReconnectZigbee2MQTT switches the adapter and scan schedule together.
func (m *adapterManager) ReconnectZigbee2MQTT(ctx context.Context) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	cfg, err := m.store.GetZigbee2MQTTConfig(ctx)
	if err != nil {
		return fmt.Errorf("read zigbee2mqtt config: %w", err)
	}

	// Set before attempting Start so a configured integration whose broker is
	// unreachable still counts as enabled, and the connectivity alarm fires.
	m.zigbee2mqttEnabled = cfg != nil && cfg.Enabled && cfg.Broker != ""
	if !m.zigbee2mqttEnabled {
		m.stopScanCronLocked()
		if m.adapter != nil {
			if m.output != nil {
				m.output.UnregisterActuator(device.SourceZigbee2MQTT, m.adapter)
			}
			m.adapter.Stop()
			m.adapter = nil
		}
		m.activeMQTTClientID = ""
		return nil
	}

	clientID := m.mqttClientID
	if m.adapter != nil && m.activeMQTTClientID == clientID {
		clientID = config.SubClientID(clientID, "alternate")
	}
	client, err := zigbee.NewPahoClient(zigbee.PahoConfig{
		Broker:    cfg.Broker,
		BrokerIP:  cfg.BrokerIP,
		Username:  cfg.Username,
		Password:  cfg.Password,
		Transport: cfg.Transport,
		ClientID:  clientID,
	})
	if err != nil {
		return err
	}

	adapter := zigbee.NewZigbeeAdapter(client, m.bus, m.memStore, m.memStore)
	adapter.Admit = m.store.Discover
	if m.output != nil {
		adapter.SetOutputObserver(m.output)
	}
	if err := adapter.Start(); err != nil {
		adapter.Retire()
		return fmt.Errorf("start zigbee2mqtt adapter: %w", err)
	}
	if m.adapter != nil {
		m.adapter.Retire()
	}
	m.activeMQTTClientID = clientID
	m.zigbeeRevision = cfg.Revision
	m.stopScanCronLocked()
	if m.output != nil {
		m.output.RegisterActuator(device.SourceZigbee2MQTT, adapter, output.Policy{
			InteractivePerSecond: float64(cfg.InteractiveCommandsPerSecond),
			ContinuousPerSecond:  float64(cfg.ContinuousCommandsPerSecond),
		})
	}
	m.adapter = adapter

	if cfg.ScanScheduleEnabled && cfg.ScanHour != nil && cfg.ScanMinute != nil {
		c := cron.New()
		spec := scanCronSpec(*cfg.ScanHour, *cfg.ScanMinute)
		if _, err := c.AddFunc(spec, func() {
			if err := m.ScanZigbee2MQTTNetwork(context.Background()); err != nil {
				serveLogger.Warn("scheduled network scan skipped", "error", err)
			}
		}); err != nil {
			serveLogger.Error("failed to arm scheduled network scan", "spec", spec, "error", err)
		} else {
			c.Start()
			m.scanCron = c
			serveLogger.Info("scheduled daily network scan",
				"hour", *cfg.ScanHour, "minute", *cfg.ScanMinute)
		}
	}

	serveLogger.Info("Zigbee2MQTT connected", "broker", cfg.Broker, "client_id", clientID)
	return nil
}

// UpdateZigbee2MQTTCommandRates applies traffic limits without interrupting the broker connection.
func (m *adapterManager) UpdateZigbee2MQTTCommandRates(revision int64, interactive, continuous int) bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.adapter == nil || m.zigbeeRevision+1 != revision || m.output == nil {
		return false
	}
	m.zigbeeRevision = revision
	m.output.UpdatePolicy(device.SourceZigbee2MQTT, output.Policy{InteractivePerSecond: float64(interactive), ContinuousPerSecond: float64(continuous)})
	return true
}

// TestZigbee2MQTT opens a throwaway broker connection with the given credentials
// and reports whether it succeeded, leaving the running adapter untouched. Its
// client ID is derived from the adapter's so the test connection displaces
// neither the adapter nor another host's test.
func (m *adapterManager) TestZigbee2MQTT(_ context.Context, cfg store.Zigbee2MQTTConfig) error {
	client, err := zigbee.NewPahoClient(zigbee.PahoConfig{
		Broker:    cfg.Broker,
		BrokerIP:  cfg.BrokerIP,
		Username:  cfg.Username,
		Password:  cfg.Password,
		Transport: cfg.Transport,
		ClientID:  config.SubClientID(m.mqttClientID, "test"),
	})
	if err != nil {
		return err
	}
	if err := client.Connect(); err != nil {
		return err
	}
	client.Disconnect(250)
	return nil
}

func (m *adapterManager) ReconnectTuya(ctx context.Context) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	cfg, err := m.store.GetTuyaConfig(ctx)
	if err != nil {
		return fmt.Errorf("read tuya config: %w", err)
	}

	if cfg == nil || !cfg.Enabled || cfg.AccessID == "" || cfg.AccessSecret == "" || cfg.Region == "" {
		if m.tuya != nil {
			if m.output != nil {
				m.output.UnregisterActuator(device.SourceTuya, m.tuya)
			}
			m.tuya.Stop()
			m.tuya = nil
		}
		return nil
	}

	client, err := tuya.NewCloudClient(tuya.Config{
		AccessID:     cfg.AccessID,
		AccessSecret: cfg.AccessSecret,
		Region:       cfg.Region,
		Enabled:      cfg.Enabled,
	})
	if err != nil {
		return err
	}
	adapter := tuya.NewAdapter(client, m.bus, m.memStore, m.store)
	adapter.Admit = m.store.Discover
	if m.output != nil {
		adapter.SetOutputObserver(m.output)
	}
	runtimeCtx := m.ctx
	if runtimeCtx == nil {
		runtimeCtx = context.WithoutCancel(ctx)
	}
	if err := adapter.Start(runtimeCtx); err != nil {
		adapter.Stop()
		return fmt.Errorf("start tuya adapter: %w", err)
	}
	if m.tuya != nil {
		m.tuya.Stop()
	}
	if m.output != nil {
		m.output.RegisterActuator(device.SourceTuya, adapter, output.Policy{InteractivePerSecond: 1000, ContinuousPerSecond: 1})
	}
	m.tuya = adapter
	serveLogger.Info("Tuya integration connected", "region", cfg.Region)
	return nil
}

func (m *adapterManager) TestTuya(ctx context.Context, cfg store.TuyaConfig) error {
	client, err := tuya.NewCloudClient(tuya.Config{
		AccessID:     cfg.AccessID,
		AccessSecret: cfg.AccessSecret,
		Region:       cfg.Region,
		Enabled:      cfg.Enabled,
	})
	if err != nil {
		return err
	}
	return client.Test(ctx)
}

func (m *adapterManager) SyncTuya(ctx context.Context) ([]device.Device, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	adapter := m.tuya
	if adapter != nil {
		return adapter.Sync(ctx)
	}

	cfg, err := m.store.GetTuyaConfig(ctx)
	if err != nil {
		return nil, fmt.Errorf("read tuya config: %w", err)
	}
	if cfg == nil || !cfg.Enabled || cfg.AccessID == "" || cfg.AccessSecret == "" || cfg.Region == "" {
		return nil, errors.New("Tuya integration is not configured")
	}
	client, err := tuya.NewCloudClient(tuya.Config{
		AccessID:     cfg.AccessID,
		AccessSecret: cfg.AccessSecret,
		Region:       cfg.Region,
		Enabled:      cfg.Enabled,
	})
	if err != nil {
		return nil, err
	}
	adapter = tuya.NewAdapter(client, m.bus, m.memStore, m.store)
	adapter.Admit = m.store.Discover
	return adapter.Sync(ctx)
}

func (m *adapterManager) stopProviderLocked(source device.Source) {
	switch source {
	case device.SourceZigbee2MQTT:
		if m.adapter != nil {
			if m.output != nil {
				m.output.UnregisterActuator(source, m.adapter)
			}
			m.adapter.Stop()
			m.adapter = nil
		}
		m.zigbee2mqttEnabled = false
		m.stopScanCronLocked()
	case device.SourceDreame:
		if m.dreame != nil {
			if m.output != nil {
				m.output.UnregisterActuator(source, m.dreame)
			}
			m.dreame.Stop()
			m.dreame = nil
		}
	case device.SourceTuya:
		if m.tuya != nil {
			if m.output != nil {
				m.output.UnregisterActuator(source, m.tuya)
			}
			m.tuya.Stop()
			m.tuya = nil
		}

	case device.SourceLIFX:
		m.stopLifxLocked()
	}
}
func (m *adapterManager) TuyaConnected() bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.tuya != nil
}

// zigbeeTerminator wraps the package-level zigbee.TerminatorFor lookup so it
// can satisfy effect.NativeEffectStopper without the effect package importing
// the zigbee adapter.
type zigbeeTerminator struct{}

func (zigbeeTerminator) TerminatorFor(dev device.Device) string {
	if dev.Source == device.SourceLIFX {
		return "OFF"
	}
	return zigbee.TerminatorFor(dev)
}

type engineReloader struct {
	engine *automation.Engine
	ctx    context.Context
}

func (r *engineReloader) Reload() error {
	return r.engine.Reload(r.ctx)
}

func (r *engineReloader) SetTimeZone(location *time.Location) error {
	return r.engine.ReloadInLocation(r.ctx, location)
}

func (r *engineReloader) FireTrigger(ctx context.Context, automationID, nodeID string) error {
	return r.engine.FireTrigger(ctx, automationID, automation.NodeID(nodeID))
}

func (r *engineReloader) PendingHolds(automationID string) map[string]time.Time {
	pending := r.engine.PendingHolds(automationID)
	out := make(map[string]time.Time, len(pending))
	for nodeID, deadline := range pending {
		out[string(nodeID)] = deadline
	}
	return out
}

func runDevicePersister(ctx context.Context, bus eventbus.EventBus, ch <-chan eventbus.Event, s *store.DB) {
	defer bus.Unsubscribe(ch)
	for {
		select {
		case <-ctx.Done():
			return
		case evt, ok := <-ch:
			if !ok {
				return
			}
			if err := persistDeviceRegistryEvent(ctx, evt, s); err != nil {
				devicePersisterLogger.Error("Device registry persistence failed", "device_id", evt.DeviceID, "error", err)
			}
		}
	}
}

func persistDeviceRegistryEvent(ctx context.Context, evt eventbus.Event, s *store.DB) (returnErr error) {
	var d device.Device
	switch evt.Type {
	case eventbus.EventDeviceAdded, eventbus.EventDeviceSynced:
		var ok bool
		d, ok = evt.Payload.(device.Device)
		if !ok {
			return nil
		}
	case eventbus.EventDeviceRemoved:
		var err error
		if evt.Payload == device.PermanentRemoval {
			return nil
		}
		d, err = s.GetDevice(ctx, device.DeviceID(evt.DeviceID))
		if err != nil {
			return err
		}
	default:
		return nil
	}
	origin := audit.Origin{Source: "integration", ActorID: string(d.Source), ActorName: string(d.Source)}
	proposal, err := json.Marshal(struct {
		DeviceID device.DeviceID `json:"deviceId"`
	}{d.ID})
	if err != nil {
		return err
	}
	ctx, err = s.BeginAudit(audit.WithOrigin(ctx, origin), "syncDevice", string(proposal))
	if err != nil {
		return err
	}
	defer func() {
		status := "succeeded"
		if returnErr != nil {
			status = "failed"
		}
		audit.Finish(ctx, s, status, devicePersisterLogger)
	}()
	if evt.Type == eventbus.EventDeviceRemoved {
		_, err := s.UpdateDevice(ctx, store.UpdateDeviceParams{ID: d.ID, Removed: true})
		return err
	}
	return s.UpsertDevice(ctx, store.CreateDeviceParams{ID: d.ID, FriendlyName: d.FriendlyName, Source: d.Source, Type: d.Type, Capabilities: d.Capabilities})
}

func (m *adapterManager) ReconnectDreame(ctx context.Context) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	cfg, err := m.store.GetDreameConfig(ctx)
	if err != nil {
		return err
	}

	if cfg == nil || !cfg.Enabled {
		if m.dreame != nil {
			if m.output != nil {
				m.output.UnregisterActuator(device.SourceDreame, m.dreame)
			}
			m.dreame.Stop()
			m.dreame = nil
		}
		return nil
	}
	session, err := dreame.NewSession(dreame.Credentials{Email: cfg.Email, Password: cfg.Password, Region: cfg.Region})
	if err != nil {
		return err
	}
	adapter := dreame.NewAdapter(session, m.bus, m.memStore, m.store)
	adapter.Admit = m.store.Discover
	if m.output != nil {
		adapter.SetOutputObserver(m.output)
	}
	runtimeCtx := m.ctx
	if runtimeCtx == nil {
		runtimeCtx = context.WithoutCancel(ctx)
	}
	startErr := adapter.Start(runtimeCtx)
	if m.dreame != nil {
		if startErr != nil {
			adapter.Retire()
			return startErr
		}
		m.dreame.Retire()
	}
	m.dreame = adapter
	if m.output != nil {
		m.output.RegisterActuator(device.SourceDreame, adapter, output.Policy{InteractivePerSecond: 1, ContinuousPerSecond: 1})
	}
	return startErr
}
func (m *adapterManager) TestDreame(ctx context.Context, cfg store.DreameConfig) error {
	session, err := dreame.NewSession(dreame.Credentials{Email: cfg.Email, Password: cfg.Password, Region: cfg.Region})
	if err != nil {
		return err
	}
	_, err = session.Discover(ctx)
	return err
}
func (m *adapterManager) DreameConnected() bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.dreame != nil && m.dreame.Connected()
}
