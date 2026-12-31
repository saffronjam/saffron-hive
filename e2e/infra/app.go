package infra

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"time"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/handler/transport"
	"github.com/golang-migrate/migrate/v4"
	"github.com/golang-migrate/migrate/v4/database/sqlite"
	"github.com/golang-migrate/migrate/v4/source/iofs"
	"github.com/google/uuid"
	"github.com/saffronjam/saffron-hive/internal/activity"
	"github.com/saffronjam/saffron-hive/internal/adapter/zigbee"
	"github.com/saffronjam/saffron-hive/internal/alarms"
	"github.com/saffronjam/saffron-hive/internal/auth"
	"github.com/saffronjam/saffron-hive/internal/automation"
	"github.com/saffronjam/saffron-hive/internal/device"
	"github.com/saffronjam/saffron-hive/internal/effect"
	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/graph"
	"github.com/saffronjam/saffron-hive/internal/history"
	"github.com/saffronjam/saffron-hive/internal/nativeeffect"
	"github.com/saffronjam/saffron-hive/internal/output"
	"github.com/saffronjam/saffron-hive/internal/outputowner"
	"github.com/saffronjam/saffron-hive/internal/providergroup"
	"github.com/saffronjam/saffron-hive/internal/scene"
	"github.com/saffronjam/saffron-hive/internal/spatial"
	"github.com/saffronjam/saffron-hive/internal/store"
	"github.com/saffronjam/saffron-hive/internal/testdb"
	"github.com/saffronjam/saffron-hive/internal/topology"
	"github.com/saffronjam/saffron-hive/internal/webhook"
	"github.com/saffronjam/saffron-hive/internal/zigbeemetadata"
	_ "modernc.org/sqlite"
)

// App holds references to all running components for the e2e test.
type App struct {
	GraphQLURL string
	// AuthToken is a pre-minted JWT for the seed user — e2e helpers use this
	// on every HTTP and WS request so the whole stack (middleware + resolver
	// auth) is exercised, not bypassed.
	AuthToken string
	UserID    string
	// Store is the app's persistence layer, exposed for test steps that have
	// no GraphQL surface (e.g. deleting a device row the way an integration
	// purge does).
	Store   *store.DB
	cancel  context.CancelFunc
	db      *sql.DB
	dbPath  string
	adapter *zigbee.ZigbeeAdapter
	server  *http.Server
}

// StartApp starts the saffron-hive application in-process with a temp SQLite
// database, runs migrations, connects to the given MQTT broker, and starts
// the HTTP server on a random port.
func StartApp(ctx context.Context, brokerURL string) (*App, error) {
	tmpFile, err := os.CreateTemp("", "saffron-hive-e2e-*.db")
	if err != nil {
		return nil, fmt.Errorf("create temp db: %w", err)
	}
	dbPath := tmpFile.Name()
	_ = tmpFile.Close()

	db, err := sql.Open("sqlite", dbPath+"?_pragma=journal_mode(WAL)&_pragma=busy_timeout(5000)&_pragma=foreign_keys(1)&_txlock=immediate")
	if err != nil {
		return nil, fmt.Errorf("open database: %w", err)
	}

	if err := runMigrations(db); err != nil {
		_ = db.Close()
		return nil, fmt.Errorf("run migrations: %w", err)
	}

	appCtx, cancel := context.WithCancel(ctx)

	bus := eventbus.NewChannelBus()

	memStore := device.NewMemoryStore()
	memStore.RunAsync(appCtx, bus)

	sqlStore := store.New(db, testdb.Key)
	deviceCh := bus.Subscribe(
		eventbus.EventDeviceAdded,
		eventbus.EventDeviceSynced,
		eventbus.EventDeviceRemoved,
	)
	go runDevicePersister(appCtx, bus, deviceCh, sqlStore)
	go topology.RunPersister(appCtx, bus, sqlStore)
	providerGroupCh := bus.Subscribe(eventbus.EventProviderGroupsSynced)
	go providergroup.RunPersister(appCtx, bus, sqlStore, providerGroupCh)
	zigbeeMetadataCh := bus.Subscribe(
		eventbus.EventZigbeeMetadataSynced,
		eventbus.EventZigbeeBridgeInfoSynced,
		eventbus.EventZigbeeOTAStatusChanged,
	)
	go zigbeemetadata.RunPersister(appCtx, bus, zigbeeMetadataCh, sqlStore)

	mqttClient, err := zigbee.NewPahoClient(zigbee.PahoConfig{
		Broker:    brokerURL,
		Transport: "TCP",
		ClientID:  "saffron-hive-e2e",
	})
	if err != nil {
		cancel()
		_ = db.Close()
		return nil, err
	}

	adapter := zigbee.NewZigbeeAdapter(mqttClient, bus, memStore, memStore)

	alarmBuffer := alarms.NewBuffer()
	alarmSvc := alarms.NewService(sqlStore, alarmBuffer)
	nativeEffectSupport := nativeeffect.New(bus, sqlStore, memStore)
	if err := nativeEffectSupport.Hydrate(appCtx); err != nil {
		adapter.Stop()
		cancel()
		_ = db.Close()
		return nil, fmt.Errorf("hydrate native effect support: %w", err)
	}
	nativeEffectEvents := bus.Subscribe(
		eventbus.EventNativeEffectResult,
		eventbus.EventZigbeeMetadataUpdated,
		eventbus.EventDeviceSynced,
	)
	go nativeEffectSupport.Run(appCtx, nativeEffectEvents)
	outputOwners := outputowner.New()
	outputController := output.New(bus, sqlStore, memStore, nativeEffectSupport, outputOwners)
	adapter.Admit = sqlStore.Discover
	adapter.SetOutputObserver(outputController)
	go outputController.Run(appCtx)
	if err := adapter.Start(); err != nil {
		cancel()
		_ = db.Close()
		return nil, fmt.Errorf("start adapter: %w", err)
	}
	outputController.RegisterActuator(device.SourceZigbee2MQTT, adapter, output.Policy{})
	targetCommander := outputController
	webhookBuffer := webhook.NewBuffer()
	webhookService := webhook.NewService(sqlStore, bus, webhookBuffer)
	go webhook.RunRetention(appCtx, sqlStore)

	activityBuffer := activity.NewBuffer()
	roomCache := activity.NewRoomCache(sqlStore)
	if err := roomCache.Refresh(appCtx); err != nil {
		log.Printf("initial room-cache refresh failed: %v", err)
	}
	go roomCache.Run(appCtx, bus)
	activityRecorder := activity.NewRecorder(bus, sqlStore, memStore, roomCache, activityBuffer)
	go activityRecorder.Run(appCtx)

	effectRunner := effect.NewRunner(bus, targetCommander, memStore, sqlStore, e2eTerminator{}, outputOwners)
	if err := effectRunner.Hydrate(appCtx); err != nil {
		log.Printf("effect runner hydrate failed: %v", err)
	}
	go effectRunner.Run(appCtx)

	spatialResolver := spatial.NewResolver(sqlStore)
	go spatialResolver.Run(appCtx, bus)
	sceneRunner := scene.NewRunner(bus, sqlStore, targetCommander, targetCommander, memStore, spatialResolver, effectRunner, outputOwners)
	if err := sceneRunner.Hydrate(appCtx); err != nil {
		log.Printf("scene runner hydrate failed: %v", err)
	}
	go sceneRunner.Run(appCtx)

	engine := automation.NewEngine(bus, memStore, sqlStore, targetCommander, alarmSvc, effectRunner, sceneRunner, nil)
	go func() {
		if err := engine.Run(appCtx); err != nil && appCtx.Err() == nil {
			log.Printf("automation engine error: %v", err)
		}
	}()

	go history.RunRecorder(appCtx, bus, sqlStore)
	go auth.RunGuestCleanup(appCtx, sqlStore, bus)

	secret, err := auth.LoadOrInitSecret(appCtx, sqlStore)
	if err != nil {
		adapter.Stop()
		cancel()
		_ = db.Close()
		return nil, fmt.Errorf("init jwt secret: %w", err)
	}
	authSvc := auth.NewService(secret, time.Hour)

	seedUserID := uuid.New().String()
	hash, err := auth.HashPassword("e2e-password")
	if err != nil {
		adapter.Stop()
		cancel()
		_ = db.Close()
		return nil, fmt.Errorf("hash e2e password: %w", err)
	}
	if _, err := sqlStore.CreateUser(appCtx, store.CreateUserParams{
		ID:           seedUserID,
		Username:     "e2e",
		Name:         "E2E",
		PasswordHash: hash,
	}); err != nil {
		adapter.Stop()
		cancel()
		_ = db.Close()
		return nil, fmt.Errorf("create e2e user: %w", err)
	}
	token, err := authSvc.SignUser(seedUserID, "e2e", "E2E", 0)
	if err != nil {
		adapter.Stop()
		cancel()
		_ = db.Close()
		return nil, fmt.Errorf("sign e2e token: %w", err)
	}

	rel := &reloader{engine: engine, ctx: appCtx}
	resolver := &graph.Resolver{InventoryStore: sqlStore, Integrations: &integrationHarness{store: sqlStore, mem: memStore},
		StateReader:         memStore,
		Store:               sqlStore,
		EventBus:            bus,
		Zigbee2MQTT:         &zigbeeController{adapter: adapter, store: sqlStore},
		TargetResolver:      targetCommander,
		TargetCommander:     targetCommander,
		AutomationReloader:  rel,
		AutomationTriggerer: rel,
		EffectRunner:        effectRunner,
		SceneRunner:         sceneRunner,
		NativeEffectSupport: nativeEffectSupport,
		Alarms:              alarmSvc,
		AlarmBuffer:         alarmBuffer,
		ActivityBuffer:      activityBuffer,
		Webhooks:            webhookService,
		WebhookBuffer:       webhookBuffer,
		Auth:                authSvc,
	}

	gqlSrv := handler.New(graph.NewExecutableSchema(graph.Config{
		Resolvers: resolver,
		Directives: graph.DirectiveRoot{
			Auth: graph.AuthDirective,
		},
	}))
	gqlSrv.AddTransport(transport.GET{})
	gqlSrv.AddTransport(transport.POST{})
	gqlSrv.AddTransport(transport.Websocket{
		InitFunc: func(ctx context.Context, init transport.InitPayload) (context.Context, *transport.InitPayload, error) {
			tok, ok := init["authToken"].(string)
			if !ok || tok == "" {
				return ctx, nil, errors.New("missing authToken")
			}
			principal, err := auth.AuthenticateToken(ctx, authSvc, sqlStore, tok, time.Now())
			if err != nil {
				return ctx, nil, errors.New("invalid token")
			}
			if principal.Guest {
				ctx = auth.WithGuestLifecycle(ctx, principal, bus)
			}
			return auth.WithPrincipal(ctx, principal), nil, nil
		},
	})

	mux := http.NewServeMux()
	mux.Handle(webhook.PathPrefix, auth.ClientIPMiddleware(false)(webhookService))
	mux.Handle("/graphql", auth.Middleware(authSvc, sqlStore)(gqlSrv))
	mux.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK)
	})

	listener, err := net.Listen("tcp", ":0")
	if err != nil {
		adapter.Stop()
		cancel()
		_ = db.Close()
		return nil, fmt.Errorf("listen: %w", err)
	}

	srv := &http.Server{
		Handler: mux,
		BaseContext: func(_ net.Listener) context.Context {
			return appCtx
		},
	}

	go func() {
		if err := srv.Serve(listener); err != http.ErrServerClosed {
			log.Printf("http server error: %v", err)
		}
	}()

	port := listener.Addr().(*net.TCPAddr).Port
	graphqlURL := fmt.Sprintf("http://localhost:%d/graphql", port)

	return &App{
		GraphQLURL: graphqlURL,
		AuthToken:  token,
		UserID:     seedUserID,
		Store:      sqlStore,
		cancel:     cancel,
		db:         db,
		dbPath:     dbPath,
		adapter:    adapter,
		server:     srv,
	}, nil
}

// Stop shuts down the app, closes the database, and removes the temp file.
func (a *App) Stop() {
	a.adapter.Stop()
	a.cancel()
	_ = a.server.Shutdown(context.Background())
	_ = a.db.Close()
	_ = os.Remove(a.dbPath)
}

func runMigrations(db *sql.DB) error {
	sourceDriver, err := iofs.New(store.Migrations, "migrations")
	if err != nil {
		return fmt.Errorf("create migration source: %w", err)
	}

	dbDriver, err := sqlite.WithInstance(db, &sqlite.Config{})
	if err != nil {
		return fmt.Errorf("create migration db driver: %w", err)
	}

	m, err := migrate.NewWithInstance("iofs", sourceDriver, "sqlite", dbDriver)
	if err != nil {
		return fmt.Errorf("create migrator: %w", err)
	}

	if err := m.Up(); err != nil && err != migrate.ErrNoChange {
		return fmt.Errorf("migrate up: %w", err)
	}

	return nil
}

type reloader struct {
	engine *automation.Engine
	ctx    context.Context
}

func (r *reloader) Reload() error {
	return r.engine.Reload(r.ctx)
}

func (r *reloader) FireTrigger(ctx context.Context, automationID, nodeID string) error {
	return r.engine.FireTrigger(ctx, automationID, automation.NodeID(nodeID))
}

type e2eTerminator struct{}

func (e2eTerminator) TerminatorFor(dev device.Device) string {
	return zigbee.TerminatorFor(dev)
}
