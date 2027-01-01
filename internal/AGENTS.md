# internal/

The private Go packages live here. The `internal/` directory is a Go convention — the compiler prevents any external module from importing these packages, enforcing that this is private application code.

## Packages

- `activity/` — event recorder that enriches bus events with device/room/scene/automation names and persists them; retention loop prunes old rows; in-memory ring buffer feeds the frontend live activity view.
- `adapter/` — protocol adapters that bridge external device protocols to the internal event bus. `zigbee/` (via zigbee2mqtt over MQTT), `tuya/` (cloud discovery and local commands), and `dreame/` (vacuums) provide device integrations. Each adapter stamps devices with the `device.Source` of the integration that owns it, which is also the provider id the GraphQL API exposes.
- `alarms/` — alarm-raising service, live subscription buffer, and system-health monitor. Severity-tagged actionable signals shown on the `/alarms` page; grouped by `alarm_id` in the service so consumers see one logical alarm per group with a count.
- `assistant/` — Claude CLI invocation, per-user conversations, image attachments, the loopback MCP server, action decisions and bundled knowledge. `graph/assistant_gateway.go` mediates domain operations and their confirmation and private-input policies. Run `go generate ./internal/assistant` to refresh authoring guides.
- `auth/` — JWT signing + validation, password hashing, bootstrap (initial user / JWT secret on first boot), HTTP middleware that injects the authenticated user into the request context.
- `automation/` — rule engine: expr evaluation, action executor, cooldown tracking, graph-based triggers (event and cron-scheduled), hold timers for device-state triggers (`hold.go`), per-automation macros (`macro.go`), and the field change tracker behind `since()` (`changes.go`).
- `avatars/` — per-user avatar image serving. Files live on the filesystem under a configurable data directory; the `users` table stores only the filename (UUID + extension), keeping GraphQL focused on structured data.
- `config/` — `HIVE_*` environment-variable parsing.
- `connection/` — per-provider attempts, failure classification, backoff and manual retry.
- `device/` — domain types (DeviceState, LightState, SensorState, etc.), target resolver contracts, and in-memory state store interfaces.
- `effect/` — effect runtime: runs timed multi-track sequences ("timeline" effects) and named on-device programs ("native" effects). Handles preemption, drift detection, and per-target run lifecycle.
- `eventbus/` — event bus interface (Publisher/Subscriber) and the channel-based implementation.
- `graph/` — GraphQL resolver implementations (gqlgen-generated boilerplate + hand-written resolvers).
- `history/` — persists device state samples into SQLite. The recorder decomposes each `EventDeviceStateChanged` into one row per non-nil scalar field so cross-device time series share a single shape.
- `logging/` — custom slog `TeeHandler` that writes to stderr **and** captures entries into a ring buffer, which the frontend `/logs` page streams via a GraphQL subscription.
- `lightfield/` — pure canonical field, source compilers, perceptual interpolation, continuous-time motion, capability projection, and preview sampling for Vibe lighting.
- `output/` — sole physical-write authority: target resolution, ownership preemption, coalescing, provider rate lanes, continuous sampling, retries, confirmation, and delivery events. Protocol adapters implement its actuator boundary.
- `outputowner/` — physical-device lease coordinator shared by dynamic Scene and Effect runs.
- `pubsub/` — tiny in-process fan-out primitives. Used by services (activity, alarms, GraphQL subscription resolvers) to broadcast events to per-subscriber buffered channels.
- `scene/` — coordinated Manual/Vibe Scene runtime: typed plan compilation, active-run persistence, output ownership, continuous rendering, drift/membership handling, hydration, apply, and explicit stop.
- `server/` — starts the application, wires the adapters and services, and serves the HTTP API and embedded dashboard.
- `spatial/` — deterministic group-aware device coordinates built from placements, membership paths, linked room geometry, and seeded fallback layout.
- `topology/` — mesh-topology persister: subscribes to `topology.scanned`, merges each scan with the stored snapshot (carrying stale parent links forward for devices that slept through it), persists, and announces `topology.updated`. Powers the map's connectivity view.
- `store/` — database layer. `queries/*.sql` (sqlc input) → `sqlite/` (sqlc-generated Go, committed). Domain-facing wrapper methods on `*store.DB` live in `users.go`, `scenes.go`, etc. `migrations/` holds the golang-migrate schema migrations (unchanged by the sqlc pipeline). See `store/AGENTS.md` for the query gate patterns.
- `version/` — build-time version string (single const injected via ldflags at build).

## Domain behavior

- Give each rule one authoritative owner. Define what each scope resolves locally and
  what it delegates; shared or nested membership must not duplicate effects on the
  same physical device.
- Keep explicit choices, inherited defaults, calculated state, desired output, and
  confirmed state distinct. Defaults must follow domain meaning, not incidental
  iteration order. Request acceptance is not device confirmation.
- Treat creation, editing, removal, restoration, and restart as one lifecycle. Update
  affected dependents and invalidate derived views while preserving stable identity
  and references required by the domain's retention rules. Remove obsolete derived
  work without deleting still-shared dependencies.
- Separate presentation metadata from runtime behavior. A display-only change should
  not restart work or alter ownership; changes that affect execution must reach every
  affected consumer through the established lifecycle.
- Diagnostics should identify violated constraints or unmet obligations. Expected
  inactivity, deliberate exclusion, or external ownership is not inherently an error.
- Test observable outcomes at relevant boundaries: defaults and overrides, overlapping
  targets, repeated operations, out-of-order updates, cancellation, partial failure,
  and persistence/restart. Cover cleanup as well as the successful start path.

## Dependency direction

Every package depends inward toward `device/` (domain types) and `eventbus/` (the interface). Nothing else is universally depended on.

Consumers that need persistence declare a **narrow interface** locally listing only the store methods they use; `*store.DB` satisfies each implicitly via Go's structural typing. There is no global `Store` interface.

```
device/      ← domain types; depended on by nearly everything.
eventbus/    ← Publisher/Subscriber interface; depended on by every component that emits or listens.

adapter/<protocol>/  → connection/, device/, eventbus/; implements output.Actuator without importing output/
activity/            → device/, eventbus/, automation/ (for payload types), narrow activityStore interface
alarms/              → device/, pubsub/, narrow alarmStore interface
auth/                → store/ types (param/result structs), narrow bootstrapStore interface
automation/          → device/, eventbus/, alarms/, effect/, scene/, narrow automationStore interface
avatars/             → auth/, narrow uploader/reader interfaces (uses *store.DB structurally), stdlib filesystem
effect/              → device/, eventbus/, narrow EffectStore interface
graph/               → connection/, device/, eventbus/, activity/, alarms/, auth/, automation/, effect/, history/, scene/, narrow GraphStore interface
                       Integration lifecycle (reconnect, connection test, delete) goes through the
                       narrow controller interfaces in resolver.go, satisfied by internal/server's
                       adapterManager, so graph/ never imports an adapter package.
history/             → device/, eventbus/, narrow historyStore interface
output/              → device/, eventbus/, outputowner/, narrow Store and actuator interfaces
pubsub/              → stdlib only
scene/               → device/, eventbus/, effect/, lightfield/, outputowner/, spatial/, narrow sceneStore and continuous-output interfaces
spatial/             → device/, eventbus/, narrow spatialStore interface
topology/            → device/, eventbus/, narrow Store interface
store/               → device/, store/sqlite/ (generated)
config/, logging/, version/  → stdlib only
```

The production service is assembled in `internal/server/`. The CLI opens the database separately for migrations and MQTT diagnostics.
