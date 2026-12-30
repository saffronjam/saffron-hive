# web/

Svelte frontend for the Saffron Hive dashboard. Uses bun as package manager and runtime.

Product artwork uses generic `Device.image` metadata and the authenticated Hive image cache; components never build provider image URLs. External product/model names and vendor metadata come from the API. Never add a hardcoded identifier-to-display-name catalog in UI code. Show the supplied display value or its reported identifier; keep user nicknames distinct from model names. Finite Hive-owned enums, internal errors, and their localized labels are separate from external catalogs.

Device detail pages place Power first among capability cards when on/off control is supported. Reported battery percentages use the shared Battery card and progress bar, outside Status. Electrical measurements (power usage, voltage, current and energy) belong in Diagnostics. Editable roles occupy a separate card beside name and enabled state on desktop and stack below them on mobile.

Active cleaning cards expand the shared `MapPage` with `cleaningRobot` to scope a read-only view to one vacuum. Its path is always shown, and the initial map and position/path response appear together. The Cleaning page preloads active maps into the cleaning store's shared memory cache; expanded views reuse the same data and in-flight requests. Embedded maps do not claim page navigation, editor controls, or map-view preferences.

Device settings use the shared `DeviceConfigurationEditor` row layout and Apply flow. Adapters advertise configuration capabilities, choices, access and reported values; pages render them dynamically. Do not build provider-specific settings cards. Momentary capability actions belong in a separate shared Control card; Power and Color retain their dedicated controls. Cleaning controls come from the generic cleaning capability, including backend-derived availability, and UI code must not branch on a vacuum brand or model.

## Reusable building blocks — search before you write

The codebase has matured patterns for the things people repeatedly need to build. Search and reuse before writing anything in this list.

| Need | Use |
|---|---|
| Search, including text-only search | Prefer `HiveSearchbar` in `src/lib/components/hive-searchbar.svelte`. Omit `chips` for text-only search. Set `surface="card"` inside cards and dialogs. |
| Dropdowns for fixed choices | Use the shared `Select` components in `src/lib/components/ui/select/`. Avoid native `<select>` menus. Label the trigger and give the empty option a meaningful name. |
| Brightness slider with anti-flicker + 250 ms throttle + trailing edge | `src/lib/components/bulk-brightness-slider.svelte`. Pass a single-element `devices` for per-device control. |
| Throttle a user-driven mutation (colour, temp, brightness drag, …) | `src/lib/throttle.ts` — `Throttle` interface + `throttle()` + `flushThrottle()` (use on drag-release for an immediate final commit). |
| Card layout (icon + name + actions + footer + tint) | `src/lib/components/entity-card.svelte`. Has `iconArea` snippet for custom icon controls, `dragOpts` for press-and-drag, `brightnessFill` for left → right horizontal fill mode. |
| Card tint / brightness fill | CSS classes in `src/app.css`: `.tint-1` / `.tint-2` / `.tint-3` (radial), `.tint-fill-horizontal` (linear horizontal fill at `--brightness-fill`). All driven by the `--tint-color` / `--tint-strength` / `--brightness-fill` `@property`-registered CSS variables. Use `color-mix(in srgb, ${c} 50%, var(--card))` for fades — never bake colours into inline `background:` literals. |
| Press-and-drag to set a numeric value on a card | `src/lib/actions/brightness-drag.ts` — Svelte action. Wire on `EntityCard` via the `dragOpts` prop. |
| Colour / colour-temp picker | `src/lib/components/light-color-picker.svelte`. Capability flags come from `capabilityUnion()` in `src/lib/target-resolve.ts`. |
| Card colour / temp picker that fans out to a group | Reuse `LightColorPicker` inside a Popover whose handlers call `commitGroupColor` / `commitGroupTemp` from `src/lib/group-commands.ts` through the shared `throttle()`. |
| Group / room → device fan-out commits | `src/lib/group-commands.ts`: `commitGroupBrightness`, `commitGroupToggle`, `commitGroupColor`, `commitGroupTemp`, `flattenGroupDevices`. |
| Resolve a scene/group/room target to its flattened device list | `src/lib/target-resolve.ts` — `resolveTargetDevices`, `capabilityUnion`. |
| Render a canonical Scene field preview | `src/lib/components/vibe-preview.svelte`; pure raster/tint helpers live in `src/lib/vibe-preview.ts`. |
| Summarize Vibe target adaptation | `src/lib/scene-capability-summary.ts` — deduplicated Full colour / Tunable white / Dimming / Switch only / Skipped classification. |
| Aggregate sensor readings or live light appearance across a device list | `src/lib/device-tint.ts` — `aggregateSensorReadings`, `aggregateLightAppearance`. Picker swatches use `rememberedLightPalette`; individual brightness uses `brightnessToTintStrength`. |
| Drawer for picking from grouped lists | `src/lib/components/hive-drawer.svelte`. For a layout drawer with custom content: shadcn `Sheet` directly with `side="bottom"`. |
| Popover outside-click on a whole-card-clickable surface | bits-ui Popover is non-modal — outside clicks bubble to underlying handlers. Stamp with `markPopoverDismissed()` (from `src/lib/popover-guard.ts`) inside the popover's `onOpenChange(open=false)`, and gate the card's `onclick` with `popoverDismissedRecently()`. |
| Tag / badge with type-coloured palette (`light`, `sensor`, `room`, …) | `src/lib/components/hive-chip.svelte`. |
| Numeric input | `src/lib/components/number-input.svelte` (with `allowDecimal` / `allowNegative` / `nullable`). |
| Mobile detection | `IsMobile` in `src/lib/hooks/is-mobile.svelte.ts` (768 px breakpoint). |
| Live device state | `deviceStore` (writable store) + `devicesHydrated` (readable boolean) in `src/lib/stores/devices.ts`. |
| Rooms, groups, scenes, automations, effects, floor plan | The shared stores in `src/lib/stores/` — `roomsStore`, `groupsStore`, `scenesStore`, `automationsStore`, `effectsStore`, `floorplanStore`. Read `.items` / `.byId` / `.hydrated`; write through their methods. Never query these root fields from a page. |
| A new shared list of entities | `createEntityStore` in `src/lib/stores/entity-store.svelte.ts` — snapshot persistence, network refresh and teardown come with it. The root layout refreshes shared stores after WebSocket recovery. |
| Editor keyboard guard | `isEditableTarget` (skip global shortcuts when typing). |
| Snapshot-based undo/redo | `HistoryStack`. |

When in doubt, search first with `rg -n "<thing-you-want>" src/lib/` and inspect the matching implementation before adding another.



## Stack

- Svelte 5 + SvelteKit
- shadcn-svelte for UI components
- Tailwind for styling
- `@urql/svelte` for GraphQL over HTTP (queries/mutations) and WebSocket (subscriptions) via `graphql-ws`
- `@graphql-codegen/client-preset` generates TypeScript types from `api/schema.graphql` into `web/src/lib/gql/`

## Build

The built output (`web/build/`) is embedded into the Go binary via `go:embed`. The Go server serves the frontend — no separate web server needed.

## GraphQL

`api/schema.graphql` is the single source of truth. graphql-codegen's `client-preset` scans all `.svelte` and `.ts` files for `graphql(\`…\`)` calls, and emits:

- `src/lib/gql/graphql.ts` — all schema types (`Device`, `Scene`, etc.) + operation types (`DevicesListQuery`, `UpdateSceneMutation`, …).
- `src/lib/gql/gql.ts` + `index.ts` — the `graphql()` helper that takes a query string and returns a `TypedDocumentNode<Data, Variables>`.

Fragment spreads are inlined into the parent type because `web/codegen.ts` sets `fragmentMasking: false`.

Regenerate with `just codegen` (or `cd web && bun run codegen`). `just codegen-check` fails when the committed output drifts from the GraphQL schema or documents; it runs in `prepare-for-commit` and CI.

**Do not import from `$lib/gql/graphql` directly for schema types unless you need them; prefer letting urql infer operation result/variable types from the `TypedDocumentNode` returned by `graphql()`.**

### Canonical patterns

**Single urql connection.** `routes/+layout.svelte` creates one connection via `createGraphQLConnection()` (which owns `authenticatedFetch`, `graphql-ws` subscriptions, heartbeat recovery, and auth-refresh handling) and publishes its `Client` through `setContextClient`. Every other component pulls the client via `getContextClient()` — **never** call `createGraphQLConnection()` outside the layout. Persistent page-local subscription data registers a network reconciliation with `onGraphQLRecovered()`.

**Queries.**

```ts
import { getContextClient, queryStore } from "@urql/svelte";
import { graphql } from "$lib/gql";

const DEVICES_QUERY = graphql(`
  query Devices {
    devices {
      id
      name
    }
  }
`);
const client = getContextClient();
const devices = queryStore({ client, query: DEVICES_QUERY });
$effect(() => {
  if ($devices.data) {
    /* $devices.data.devices is fully typed */
  }
});
```

**Subscriptions.**

```ts
import { subscriptionStore } from "@urql/svelte";
const changes = subscriptionStore({ client, query: DEVICE_STATE_CHANGED });
$effect(() => {
    if ($changes.data) deviceStore.updateState(...);
});
```

No manual `.subscribe(sink)` + `onDestroy` unsubscribe sweep — `subscriptionStore` handles teardown when the component unmounts.

**Mutations.** Imperative — the caller awaits completion:

```ts
const result = await client.mutation(UPDATE_DEVICE, { id, input }).toPromise();
if (result.data) deviceStore.updateName(id, result.data.updateDevice.name);
```

**Read shared stores before writing a query.** Devices, rooms, groups, scenes,
automations, effects and the floor plan are each fetched once at the root layout
and held in a store under `$lib/stores`. Pages read them synchronously, so
navigation between pages costs no network at all. A page-scoped query is for
fields genuinely specific to that page — an editor's full graph, a chart's
history window — not for a second copy of a list a store already holds.

Every write to a store-backed entity goes through that store's method
(`roomsStore.update`, `scenesStore.apply`, …) rather than a page-level mutation.
The store applies the returned entity to its own cache, which is what lets the
page skip a follow-up refetch.

**Stores hold structure; `deviceStore` holds devices.** A room or group carries
`members { memberType memberId }` and `resolvedDevices { id }` and nothing more.
Join through `$deviceStore` for a device's name, state or capabilities, and
through `roomsStore` / `groupsStore` for a nested room or group. Selecting a
device's fields inside a room query duplicates data that is already live
somewhere else, and the copy goes stale.

**Shared selection sets are fragments.** A selection used by more than one
document — a store's query plus the mutations that return the same entity —
lives in a `fragment` in the store module. Fragment masking is off, so a spread
resolves to a plain inlined type and needs no unwrapping at the point of use.

**Operation names must be unique across the whole document set.** graphql-codegen
rejects duplicates at build time. Name a page-scoped document
`<PageContext><Action>`, e.g. `query EffectsPageNativeOptions { … }`.

**Detail queries that a store cannot cover** (the automation and effect
editors) live in `$lib/graphql/details.ts` so the list page can warm one into
the cache on hover via `prefetchDetail` from `$lib/prefetch-detail`.

## Theme

Dark and light mode are supported via Tailwind's `dark:` class variant. The `<html>` element gets the `dark` class toggled by the theme store (`$lib/stores/theme.ts`), which persists to localStorage.

### Rules

- Every component MUST support both dark and light mode.
- Use shadcn's CSS variable-based color tokens (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, etc.) instead of hardcoded colors.
- Never hardcode color values — always use CSS variables from the shadcn theme system.
- Use Tailwind's `dark:` variant only when a component needs different styling beyond what the CSS variables provide.
- Test both themes when adding or modifying components.

## Optimistic interactions

Trust the user's next action. Reflect choices immediately and keep unrelated
controls, search fields and alternative choices usable while a request runs.
Keep progress local to the action. Only disable controls when a real constraint
prevents their use. Reconcile failures with live state and preserve newer choices
when earlier requests finish.

## Reserve toasts for notifications that need attention

Use toasts for failed requests, alarms and unexpected events that need
the user's attention. Keep routine saves, refreshes and successful syncs
silent. Show progress on the button and results in the affected view.
Device discovery stays silent even when it arrives over a subscription.
Show discovered devices in the inventory and record them in Activity.

## Form errors belong to their field

A validation error renders under the input it is about, never in a page-level
banner and never as a toast. Use `FieldError`
(`src/lib/components/field-error.svelte`) together with `aria-invalid` on the
input, and clear the error on `oninput` so it disappears as soon as the user
starts fixing it:

```svelte
<Input
  bind:value={password}
  aria-invalid={!!passwordError}
  aria-describedby={passwordError ? "password-error" : undefined}
  oninput={() => (passwordError = null)}
/>
<FieldError id="password-error" message={passwordError} />
```

Failed requests and actions use the shared toast notifications. Reactive loading failures use `watchErrorToast` from `src/lib/error-toast.svelte.ts`, gated by visibility on retained pages, so repeated polling failures do not spam notifications. Errors must not insert page-level banners or shift content. Field and editor validation stays beside its input; persistent device/run failures and external-edit conflicts remain contextual state.

Where the invalid state is obvious without prose, prefer disabling submit over
showing a message. The create dialogs do this: the button stays disabled while
the name is empty, so no error is ever needed.

## Design decisions

Use this project's components, tokens, and interaction patterns. Inspect comparable
surfaces before adding or changing a control; apply shared behavior consistently
across affected variants. Avoid unrelated decoration or speculative workflows.

An absent example is not automatically an approval requirement. If the requested
behavior needs a new composition, build it from existing primitives and make routine
choices independently. Ask when an unresolved choice materially changes product
behavior or design direction. An explicit redesign request authorizes changing the
affected pattern; carry it through consistently.

Resource names in cards and tables open their existing detail or edit destination and show a continuous underline on hover/focus. Dimmed secondary links, such as room metadata, brighten on hover without an underline. Card Rename actions live in the context menu; tables have no rename action or inline rename. Edit stays in context menus. Provider-defined names without an editor remain read-only. Dashboard names are plain text; clicking them follows the card’s dashboard action without navigating to an editor or detail page.

The established visual vocabulary:

- **Cards do not visibly respond to the pointer.** They carry
  `hover:shadow-card-hover`, which swaps one near-black shadow for another. On
  the dark surface that is imperceptible by design. A card that lights up,
  lifts, scales or outlines on hover is a new interaction pattern.
- **Colour comes from tokens**, never from a palette picked for the occasion.
- **State is shown by a chip, an icon or opacity** — see `HiveChip`, the `Ban`
  marker on a disabled device, the muted treatment on an unreachable one.
- **Motion is a `transition-colors duration-200`**, or `duration-300`–`500` for a
  deliberate, user-triggered movement. Decorative entrance animation is not a
  house style.

Explain consequential design decisions and verification limits in the completion
summary; routine details do not need a separate approval loop.

## Interaction completeness

- Expose meaningful choices, not every data-model field. Use shared selectors and
  pickers with clear affordances and search for large option sets. Preserve accessible
  labels, keyboard navigation, focus, and selection feedback.
- Put frequent actions and settings before secondary details. Keep destructive actions
  distinct, labels concise, and secondary metadata visually subordinate. Check long
  names, truncation, alignment, and contrast in both themes and supported layouts.
- Preserve the distinction between inherited defaults and explicit overrides when it
  affects behavior. Omit options that cannot change anything or are inapplicable.
- Keep confirmed device state authoritative. Pending commands and local edits are
  separate interaction state; reconcile confirmations, failures, and timeouts without
  treating a request as success or overwriting newer user intent.
- Background saves, refreshes, and subscription updates must preserve active edits,
  selection, focus, and navigation context unless the underlying operation invalidates
  them. Dragging and typing should remain responsive while requests run.
- Warnings describe actionable problems. Expected inactivity, deliberate exclusions,
  and normal external dependencies are not failures by themselves. Use the existing
  error and save-feedback patterns; do not invent additional recovery UI by default.
- Layout, highlighting, and animation should agree on the object and scope affected
  by an action. Check shared and nested views for consistent status and interaction.
- Verify the actual workflow with representative content, relevant loading/empty/error
  states, and compact and desktop layouts when affected. Include editing during updates
  and reopening saved data when the change involves persistence. A mocked browser check
  verifies UI behavior, not physical device delivery.

## Card styling

Content cards use `rounded-lg shadow-card bg-card` — no `border`. The `shadow-card` token provides the visual separation. Never use `border` on content cards; it produces a white outline in dark mode that clashes with the rest of the UI.

## Context menus

Keep unavailable destructive or admin actions visible and disabled. Use accessible labels and inline explanations when needed. Only add Hive tooltips on explicit request. Never add native browser tooltips.

## Cursor styling

Enabled buttons, links, menu items, selectable options, toggles, sliders, and
clickable cards use the pointer cursor. Shared defaults live in `src/app.css`;
use semantic elements and roles so controls inherit them.

Text inputs and editable content keep the text cursor. Disabled controls keep
a non-interactive cursor. Drag handles, resize handles, and drawing surfaces keep
cursors suited to those interactions. Pointer cursors accompany the existing
hover and focus feedback.

## Transitions

Use motion to clarify a state change or preserve spatial context. It must not delay
input, obscure live feedback, or introduce unrelated decorative behavior.

- Use `transition-colors duration-200` for colour/background/border changes that benefit
  from continuity. Name the properties when more need animating; avoid `transition-all`
  capturing unrelated layout or interaction changes.
- Keep container dimensions stable through content swaps where practical. Animate a
  necessary expansion or collapse briefly when it helps users follow the change.
- Modals and drawers may use the established `duration-300`–`duration-500` movement.
  Keyboard focus, pointer tracking, and other immediate feedback must remain immediate.
- Respect reduced-motion preferences, including custom CSS and Svelte transitions.

## Number inputs

Numeric input fields use a string-buffered pattern, NOT
`<input type="number">`. The native number input blocks the user from
clearing or partially typing values, which makes editing painful (e.g.
"go from 0 to 1000": users naturally erase the 0, then type 1-0-0-0,
but `type="number"` rejects "" and clamps each keystroke).

Use `web/src/lib/components/number-input.svelte` for any numeric field.
It buffers the typed string, allows invalid intermediate states
(empty, below `min`, lone `-` or `.`), and only clamps + emits a clean
number on blur.

```svelte
<NumberInput bind:value={durationMs} min={50} ariaLabel="Duration" />
```

Opt-ins as needed:
- `allowDecimal` — fractional values (transition seconds, sensor floats).
- `allowNegative` — sign at index 0 (temperature comparators).
- `nullable` — empty buffer commits to `null` instead of falling back
  to `min ?? 0`. Use when "empty" is a meaningful state (e.g. an
  unset capability comparator value that save validation must reject).

Page-level save validation (e.g. `validateTimelineEffect`) is still
responsible for rejecting out-of-range values at submit time.
NumberInput's job is to unblock typing, not to be the gatekeeper.

## Configuration snapshots

Carry `revision` in shared fragments, mutation results and subscription snapshots.
Use the revision captured with the draft as `expectedRevision`, including nested
metadata edited from another surface. Update the cached revision from the
mutation result immediately. Bump persisted cache versions when their required
shape changes.

Use `createEditorRefresh` for form reconciliation and the shared external-change
banner for dirty conflicts. Preserve dirty drafts, selection and focus during
refresh. Reload clean forms from network snapshots; never resubmit a stale draft
with a freshly fetched revision. Automation JSON round trips must preserve
custom expressions, literal types, hold metadata and webhook guards. Shared
fixtures in `testdata/automation-contract.json` exercise Go and TypeScript.
