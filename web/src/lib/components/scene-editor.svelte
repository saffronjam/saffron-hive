<script lang="ts">
  import FieldHint from "$lib/components/field-hint.svelte";
  import { watchErrorToast } from "$lib/error-toast.svelte";
  let authoringError = $state<string | null>(null);
  import { authorSceneStates, createSceneTargetEditor, hasSceneOutput } from "$lib/scene-authoring";
  import { onMount } from "svelte";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import { cubicInOut } from "svelte/easing";
  import { fade, slide } from "svelte/transition";
  import { Button } from "$lib/components/ui/button/index.js";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
  } from "$lib/components/ui/select/index.js";
  import { Slider } from "$lib/components/ui/slider/index.js";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import SegmentedControl from "./segmented-control.svelte";
  import DynamicIcon from "./icons/dynamic-icon.svelte";
  import { compareLocalized } from "$lib/i18n/format";
  import { Input } from "$lib/components/ui/input/index.js";
  import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
  } from "$lib/components/ui/dialog/index.js";
  import HiveDrawer from "$lib/components/hive-drawer.svelte";
  import type { DrawerGroup } from "$lib/components/hive-drawer";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import HiveIcon from "$lib/components/hive-icon.svelte";
  import SceneCaptureButton from "./scene-capture-button.svelte";
  import SceneLightControls from "./scene-light-controls.svelte";
  import { effectsStore } from "$lib/stores/effects.svelte";
  const patterns = $derived(effectsStore.items.filter((e) => !!e.pattern));
  import TargetSelectorField from "$lib/components/target-selector-field.svelte";
  import VibePreview from "$lib/components/vibe-preview.svelte";
  import VibeSourcePicker from "$lib/components/vibe-source-picker.svelte";
  import DeviceStateEditor from "$lib/components/graph/device-state-editor.svelte";
  import {
    isSceneSupportingDevice,
    newTargetUid,
    resolveSceneTargetLights,
    type DesiredSceneState,
    type DynamicLighting,
    type EditorState,
    type SceneLightOverride,
    type ScenePreview,
  } from "$lib/scene-editable";
  import {
    deviceSceneCapabilities,
    deviceStore,
    isLightControlDevice,
    type Device,
  } from "$lib/stores/devices";
  import type { Clause, GroupLite, RoomLite } from "$lib/target-resolve";
  import { deviceDisplayName, deviceIcon, entityDisplayName, groupDisplayName } from "$lib/utils";
  import { randomVibeSeed } from "$lib/vibe-seed";
  import {
    cycleSecondsToPacePosition,
    formatVibeCycle,
    minimumMovingCycle,
    motionBands,
    pacePositionToCycleSeconds,
  } from "$lib/vibe-preview";
  import { vibeCatalog } from "$lib/stores/vibe-catalog.svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { vibePresetLabel } from "$lib/i18n/vibe";
  import {
    Check,
    DoorOpen,
    Eye,
    Filter,
    Group as GroupIcon,
    Pencil,
    Plus,
    Shuffle,
    X,
  } from "@lucide/svelte";

  const SCENE_OUTPUT_RATE_QUERY = graphql(`
    query SceneOutputRate {
      zigbee2MqttConfig {
        continuousCommandsPerSecond
        activeContinuousDeviceIds
      }
    }
  `);

  type DirectTargetKind = "device" | "group" | "room";

  interface Props {
    editor: EditorState;
    incomplete?: boolean;
    preview: ScenePreview;
    devices: Device[];
    groups: GroupLite[];
    rooms: RoomLite[];
    onchange: (state: EditorState) => void;
    onpreviewchange?: (preview: ScenePreview) => void;
    vibePickerOpen?: boolean;
    showAddVibe?: boolean;
    authoringBusy?: boolean;
  }

  let {
    editor,
    incomplete = false,
    preview,
    devices,
    groups,
    rooms,
    onchange,
    onpreviewchange,
    vibePickerOpen = $bindable(false),
    showAddVibe = true,
    authoringBusy = $bindable(false),
  }: Props = $props();
  const client = getContextClient();

  let authoringRequests = 0;
  async function authoredStates(ids: string[], source: "current" | "defaults", fallback = false) {
    authoringRequests++;
    authoringBusy = true;
    try {
      authoringError = null;
      return await authorSceneStates(client, ids, source, fallback);
    } catch (caught) {
      authoringError = caught instanceof Error ? caught.message : String(caught);
      return new Map<string, DesiredSceneState>();
    } finally {
      authoringRequests--;
      authoringBusy = authoringRequests > 0;
    }
  }

  let targetDrawerOpen = $state(false);
  const opts = $derived(locale.messageOptions());
  let mode = $state<"edit" | "live">("edit");
  let reducedMotion = $state(false);
  let rowTransitionsReady = $state(false);
  const rowMotion = $derived({
    duration: reducedMotion || !rowTransitionsReady ? 0 : 160,
    easing: cubicInOut,
  });
  let selectorEditor = $state<{ uid: string | null; name: string; expression: Clause[] } | null>(
    null,
  );
  let previewBrightness = $state(1);
  let previewMovement = $state(0);
  let previewCycleSeconds = $state(720);
  let previewPacePosition = $state(cycleSecondsToPacePosition(720));
  let previewSeed = $state("0");
  let continuousCommandsPerSecond = $state(2);
  let activeContinuousDeviceIds = $state<string[]>([]);

  onMount(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => (reducedMotion = media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    requestAnimationFrame(() => (rowTransitionsReady = true));
    const loadOutputRate = () =>
      client
        .query(SCENE_OUTPUT_RATE_QUERY, {}, { requestPolicy: "network-only" })
        .toPromise()
        .then((result) => {
          continuousCommandsPerSecond =
            result.data?.zigbee2MqttConfig?.continuousCommandsPerSecond ?? 2;
          activeContinuousDeviceIds =
            result.data?.zigbee2MqttConfig?.activeContinuousDeviceIds ?? [];
        });
    void loadOutputRate();
    const outputRateTimer = setInterval(() => void loadOutputRate(), 5000);
    return () => {
      media.removeEventListener("change", syncMotion);
      clearInterval(outputRateTimer);
    };
  });

  $effect(() => {
    void vibeCatalog.load(client);
  });

  $effect(() => {
    const dynamic = editor.dynamicSource;
    if (!dynamic) return;
    previewBrightness = dynamic.brightness;
    previewMovement = dynamic.movement;
    previewCycleSeconds = dynamic.cycleSeconds;
    previewPacePosition = cycleSecondsToPacePosition(dynamic.cycleSeconds);
    previewSeed = dynamic.seed;
  });

  const devicesById = $derived(new Map(devices.map((device) => [device.id, device])));
  const sources = $derived.by(() => {
    const lights = editor.targets.map((target) => {
      const device = target.type === "device" ? devicesById.get(target.id) : undefined;
      return {
        target,
        key: target.uid,
        id: target.id,
        name: targetDisplayName(target),
        icon: device?.icon ?? target.icon,
        deviceType: device?.type ?? target.deviceType,
        members: resolveEditorTargets([target]),
      };
    });
    const appliances = Array.from(editor.supportingStates.keys(), (id) => {
      const device = devicesById.get(id) ?? $deviceStore[id];
      return {
        target: null,
        key: "appliance:" + id,
        id,
        name: device ? deviceDisplayName(device) : id,
        icon: device?.icon,
        deviceType: device?.type,
        members: device && !device.detached ? [device] : [],
      };
    });
    return [...lights, ...appliances];
  });
  const rows = $derived.by(() => {
    const byId = new Map<string, { device: Device; labels: string[] }>();
    for (const source of sources) {
      for (const device of source.members) {
        const row = byId.get(device.id) ?? { device, labels: [] };
        if (source.target && source.target.type !== "device") row.labels.push(source.name);
        byId.set(device.id, row);
      }
    }
    return [...byId.values()].sort((a, b) =>
      compareLocalized(deviceDisplayName(a.device), deviceDisplayName(b.device)),
    );
  });
  const includedIds = $derived(
    new Set(
      rows
        .map(({ device }) => device.id)
        .filter((id) => !editor.excludedDeviceIds.has(id) && hasSceneOutput(editor, id)),
    ),
  );
  const dynamicZigbeeLightIds = $derived.by(() => {
    const excluded = new Set<string>();
    for (const override of editor.overrides.values()) {
      if (override.state?.on === false) {
        excluded.add(override.deviceId);
        continue;
      }
      if (override.kind === "state") continue;
      if (
        override.kind === "effect" &&
        patterns.some((pattern) => pattern.id === override.effectId)
      )
        continue;
      excluded.add(override.deviceId);
    }
    return rows
      .map(({ device }) => device)
      .filter(
        (device) =>
          includedIds.has(device.id) &&
          isLightControlDevice(device) &&
          device.source === "zigbee2mqtt" &&
          !device.disabled &&
          !device.detached &&
          !excluded.has(device.id),
      )
      .map((device) => device.id);
  });
  const dynamicZigbeeLightCount = $derived(dynamicZigbeeLightIds.length);
  const projectedContinuousZigbeeLightCount = $derived(
    new Set([...activeContinuousDeviceIds, ...dynamicZigbeeLightIds]).size,
  );
  const zigbeeRevisitSeconds = $derived(
    projectedContinuousZigbeeLightCount / Math.max(1, continuousCommandsPerSecond),
  );
  const zigbeeMotionBands = $derived(
    dynamicZigbeeLightCount === 0 ? 3 : motionBands(previewCycleSeconds, zigbeeRevisitSeconds),
  );
  const minimumCycle = $derived(minimumMovingCycle(zigbeeRevisitSeconds));

  const targetDrawerGroups = $derived.by((): DrawerGroup<DirectTargetKind>[] => {
    void locale.currentLanguage;
    const existing = new Set(
      editor.targets
        .filter((target) => target.type !== "expression")
        .map((target) => `${target.type}:${target.id}`),
    );
    return [
      {
        heading: m.scene_editor_devices({}, locale.messageOptions()),
        items: devices
          .filter(
            (device) =>
              (isLightControlDevice(device) || isSceneSupportingDevice(device)) &&
              !existing.has(`device:${device.id}`) &&
              !editor.supportingStates.has(device.id),
          )
          .map((device) => ({
            type: "device" as const,
            id: device.id,
            name: deviceDisplayName(device),
            icon: deviceIcon(device.type, device.roles.contact),
            iconRef: device.icon,
          })),
      },
      {
        heading: m.scene_editor_groups({}, locale.messageOptions()),
        items: groups
          .filter((group) => !group.removed && !existing.has(`group:${group.id}`))
          .map((group) => ({
            type: "group" as const,
            id: group.id,
            name: groupDisplayName(group),
            icon: GroupIcon,
            iconRef: group.icon,
          })),
      },
      {
        heading: m.scene_editor_rooms({}, locale.messageOptions()),
        items: rooms
          .filter((room) => !existing.has(`room:${room.id}`))
          .map((room) => ({
            type: "room" as const,
            id: room.id,
            name: entityDisplayName("room", room, room.id),
            icon: DoorOpen,
            iconRef: room.icon,
          })),
      },
    ];
  });

  function update(next: Partial<EditorState>) {
    onchange({ ...editor, ...next });
  }

  function updateDynamic(values: Partial<DynamicLighting>) {
    if (!editor.dynamicSource) return;
    update({ dynamicSource: { ...editor.dynamicSource, ...values } });
  }

  function shuffleVibe() {
    previewSeed = randomVibeSeed();
    updateDynamic({ seed: previewSeed });
  }

  const targetEditor = createSceneTargetEditor(
    () => editor,
    resolveEditorTargets,
    (ids, fallback) => authoredStates(ids, "current", fallback),
    update,
  );

  function addTarget(type: DirectTargetKind, id: string) {
    let name = id;
    let icon: string | null | undefined;
    let deviceType: string | undefined;
    if (type === "device") {
      const device = devices.find((candidate) => candidate.id === id);
      if (!device) return;
      if (!isLightControlDevice(device)) {
        void addSupporting(id);
        return;
      }
      name = deviceDisplayName(device);
      icon = device.icon;
      deviceType = device.type;
    } else if (type === "group") {
      const group = groups.find((candidate) => candidate.id === id);
      if (!group) return;
      name = groupDisplayName(group);
      icon = group.icon;
    } else {
      const room = rooms.find((candidate) => candidate.id === id);
      if (!room) return;
      name = room.name ?? id;
      icon = room.icon;
    }
    void targetEditor.change([
      ...editor.targets,
      { uid: newTargetUid(), type, id, name, icon, deviceType },
    ]);
  }

  function addSelector() {
    selectorEditor = { uid: null, name: "", expression: [] };
  }

  function targetDisplayName(target: EditorState["targets"][number]): string {
    if (target.type === "device") {
      const device = devicesById.get(target.id);
      if (device) return deviceDisplayName(device);
    } else if (target.type === "group") {
      const group = groups.find((candidate) => candidate.id === target.id);
      if (group) return groupDisplayName(group);
    } else if (target.type === "room") {
      const room = rooms.find((candidate) => candidate.id === target.id);
      if (room) return entityDisplayName("room", room, room.id);
    }
    return target.name || m.scene_editor_selector({}, locale.messageOptions());
  }

  function editSelector(uid: string) {
    const target = editor.targets.find((candidate) => candidate.uid === uid);
    if (!target || target.type !== "expression") return;
    selectorEditor = {
      uid,
      name: target.name,
      expression: target.expression ?? [],
    };
  }

  function saveSelector() {
    const selection = selectorEditor;
    if (!selection) return;
    const name = selection.name.trim();
    const targets =
      selection.uid === null
        ? [
            ...editor.targets,
            {
              uid: newTargetUid(),
              type: "expression" as const,
              id: "",
              name,
              expression: selection.expression,
            },
          ]
        : editor.targets.map((target) =>
            target.uid === selection.uid
              ? { ...target, name, expression: selection.expression }
              : target,
          );
    void targetEditor.change(targets);
    selectorEditor = null;
  }

  function removeTarget(uid: string) {
    void targetEditor.change(editor.targets.filter((target) => target.uid !== uid));
  }

  function changeOverride(deviceId: string, value: SceneLightOverride | null) {
    targetEditor.cancelCapture(deviceId);
    const overrides = new Map(editor.overrides);
    if (value) overrides.set(deviceId, value);
    else overrides.delete(deviceId);
    update({ overrides });
  }

  function resolveEditorTargets(targets: EditorState["targets"]): Device[] {
    return resolveSceneTargetLights(targets, devices, groups, rooms, { includeDisabled: true });
  }

  async function addSupporting(id: string) {
    const state = (await authoredStates([id], "current", true)).get(id);
    if (!state || editor.supportingStates.has(id)) return;
    updateSupporting(id, state);
  }

  function updateSupporting(deviceId: string, state: DesiredSceneState | null) {
    targetEditor.cancelCapture(deviceId);
    const supportingStates = new Map(editor.supportingStates);
    if (!state || Object.keys(state).length === 0) supportingStates.delete(deviceId);
    else supportingStates.set(deviceId, { deviceId, state });
    const excludedDeviceIds = new Set(editor.excludedDeviceIds);
    excludedDeviceIds.delete(deviceId);
    update({ supportingStates, excludedDeviceIds });
  }

  function chooseVibe() {
    vibePickerOpen = true;
  }

  function setDynamicSource(dynamicSource: DynamicLighting, nextPreview: ScenePreview) {
    update({ dynamicSource, patternId: null });
    onpreviewchange?.(nextPreview);
    vibePickerOpen = false;
  }

  watchErrorToast(() => authoringError);
</script>

{#snippet deviceRow(device: Device, labels: string[])}
  {@const name = deviceDisplayName(device)}
  {@const live = mode === "live"}
  {@const included = includedIds.has(device.id)}
  {@const supporting = editor.supportingStates.get(device.id)}
  {@const power = live ? device.state?.on : (supporting?.state.on ?? true)}
  {@const extraControls = supporting
    ? device.capabilities.filter(
        (c) =>
          c.canSet &&
          [
            "target_temperature",
            "hvac_mode",
            "fan_mode",
            "swing",
            "brightness",
            "color",
            "color_temp",
          ].includes(c.name),
      )
    : []}
  <div
    class="rounded-md px-2 py-1.5 transition-colors duration-200 hover:bg-muted/60"
    in:fade={{ delay: rowMotion.duration / 2, duration: rowMotion.duration / 2 }}
    out:fade={{ duration: rowMotion.duration / 2 }}
  >
    <div class="flex min-h-8 flex-wrap items-center gap-x-2 gap-y-1">
      <div
        class="flex min-w-0 grow items-center gap-2 transition-opacity duration-200"
        class:basis-32={included}
        class:basis-0={!included}
        class:opacity-50={!included}
      >
        <HiveIcon
          type={device.type}
          contactRole={device.roles.contact}
          iconOverride={device.icon}
          class="size-4 shrink-0 text-muted-foreground"
        />
        <div class="min-w-0">
          <div class="text-sm [overflow-wrap:anywhere]">{name}</div>
          {#if sources.length > 1 && labels.length}
            <div class="text-xs text-muted-foreground [overflow-wrap:anywhere]">
              {labels.join(", ")}
            </div>
          {/if}
        </div>
      </div>
      <div class="ml-auto flex max-w-full items-center justify-end gap-2 empty:hidden">
        {#if included}
          {#if !supporting}
            <SceneLightControls
              {device}
              {live}
              override={editor.overrides.get(device.id)}
              onchange={(value) => changeOverride(device.id, value)}
              defaultBrightness={async () =>
                (await authoredStates([device.id], "defaults")).get(device.id)?.brightness}
            />
          {:else if deviceSceneCapabilities(device).hasOnOff && power != null}
            <Switch
              class="after:inset-x-0"
              checked={power}
              disabled={live}
              aria-label={live
                ? m.scene_editor_live_power({ name }, opts)
                : m.scene_editor_set_power({ name }, opts)}
              onCheckedChange={(on) => updateSupporting(device.id, { ...supporting.state, on })}
            />
          {/if}
        {/if}
        {#if !live}
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={included
              ? m.scene_editor_exclude({ name }, opts)
              : m.scene_editor_include({ name }, opts)}
            onclick={() => targetEditor.setIncluded(device.id, !included)}
          >
            {#if included}<X class="size-3.5" />{:else}<Plus class="size-4" />{/if}
          </Button>
        {/if}
      </div>
    </div>
    {#if included && supporting && !live && extraControls.length}
      <DeviceStateEditor
        target={null}
        capabilities={extraControls}
        value={JSON.stringify(supporting.state)}
        onchange={(payload) =>
          updateSupporting(device.id, JSON.parse(payload) as DesiredSceneState)}
        {devices}
        {groups}
        {rooms}
        compact
      />
    {/if}
  </div>
{/snippet}

{#snippet devicesPanel()}
  <div class="min-w-0 space-y-6">
    <section class="space-y-3 rounded-lg bg-card p-4 shadow-card select-none sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-medium">{m.scene_editor_sources({}, opts)}</h2>
        <div class="ml-auto flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onclick={addSelector}
            aria-label={m.scene_editor_add_selector({}, opts)}
          >
            <Filter class="size-3.5" /><span class="hidden sm:inline"
              >{m.scene_editor_add_selector({}, opts)}</span
            >
          </Button>
          <Button variant="outline" size="sm" onclick={() => (targetDrawerOpen = true)}>
            <Plus class="size-4" />{m.scene_add_source({}, opts)}
          </Button>
        </div>
      </div>
      {#if sources.length}
        <div class="flex flex-wrap gap-2">
          {#each sources as source (source.key)}
            {@const target = source.target}
            {@const name = source.name}
            {@const Icon =
              target?.type === "expression"
                ? Filter
                : target?.type === "room"
                  ? DoorOpen
                  : target?.type === "group"
                    ? GroupIcon
                    : deviceIcon(source.deviceType ?? "device")}
            <div
              class="inline-flex max-w-full items-center gap-1.5 rounded-md bg-muted py-1 pr-1 pl-2.5 text-sm"
            >
              <DynamicIcon icon={source.icon} class="size-4 shrink-0 text-muted-foreground">
                {#snippet fallback()}
                  <Icon class="size-4 shrink-0 text-muted-foreground" />
                {/snippet}
              </DynamicIcon>
              <span class="truncate">{name}</span>
              {#if target?.type === "expression"}
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onclick={() => editSelector(target.uid)}
                  aria-label={m.scene_editor_edit_item({ name }, opts)}
                  ><Pencil class="size-3.5" /></Button
                >
              {/if}
              <Button
                variant="ghost"
                size="icon-xs"
                class="text-muted-foreground"
                onclick={() =>
                  target ? removeTarget(target.uid) : updateSupporting(source.id, null)}
                aria-label={m.scene_editor_remove_item({ name }, opts)}
                ><X class="size-3.5" /></Button
              >
            </div>
          {/each}
        </div>
      {:else}
        <p class="text-sm text-muted-foreground">{m.scene_editor_source_description({}, opts)}</p>
      {/if}
      {#if incomplete}<FieldHint warning message={m.scene_incomplete({}, opts)} />{/if}
    </section>
    <section class="space-y-3 rounded-lg bg-card p-4 shadow-card select-none sm:p-5">
      <div class="flex flex-wrap items-center gap-2">
        <h2 class="text-lg font-medium">{m.scene_editor_devices({}, opts)}</h2>
        <div class="ml-auto flex flex-wrap items-center justify-end gap-2">
          {#if patterns.length && !editor.dynamicSource}
            {@const none = m.pattern_none({}, locale.messageOptions())}
            <Select
              type="single"
              value={editor.patternId ?? ""}
              onValueChange={(id) => update({ patternId: id || null, dynamicSource: null })}
            >
              <SelectTrigger
                size="sm"
                class="max-w-40"
                aria-label={m.pattern_name({}, locale.messageOptions())}
              >
                <span class="truncate"
                  >{patterns.find((p) => p.id === editor.patternId)?.name ?? none}</span
                >
              </SelectTrigger>
              <SelectContent align="end" class="max-w-[min(20rem,90vw)]">
                <SelectItem value="">{none}</SelectItem>
                {#each patterns as p (p.id)}
                  <SelectItem value={p.id} label={p.name}
                    ><span class="truncate">{p.name}</span></SelectItem
                  >
                {/each}
              </SelectContent>
            </Select>
          {/if}
          {#if showAddVibe && !editor.dynamicSource && !editor.patternId}<Button
              variant="outline"
              size="sm"
              onclick={chooseVibe}
              ><Plus class="size-4" /> {m.scene_add_vibe({}, locale.messageOptions())}</Button
            >{/if}

          {#if mode === "live" && includedIds.size}
            <SceneCaptureButton
              capture={() =>
                targetEditor.captureCurrent(
                  rows
                    .filter(({ device }) => includedIds.has(device.id) && !device.disabled)
                    .map(({ device }) => device.id),
                )}
              disabled={authoringBusy}
            />
          {/if}
          <SegmentedControl
            value={mode}
            onchange={(value) => (mode = value)}
            options={[
              {
                value: "edit",
                label: m.scene_editor_edit({}, opts),
                icon: Pencil,
                hideLabelOnMobile: true,
              },
              {
                value: "live",
                label: m.scene_editor_live({}, opts),
                icon: Eye,
                hideLabelOnMobile: true,
              },
            ]}
          />
        </div>
      </div>
      <div class="divide-y divide-border/60">
        {#each rows as { device, labels } (device.id)}
          <div
            class="py-0.5"
            inert={device.disabled}
            class:opacity-50={device.disabled}
            transition:slide={rowMotion}
          >
            {@render deviceRow(device, labels)}
          </div>
        {:else}
          <p class="text-sm text-muted-foreground" transition:slide={rowMotion}>
            {m.scene_editor_empty({}, opts)}
          </p>
        {/each}
      </div>
    </section>
  </div>
{/snippet}

{#if editor.dynamicSource}
  <div class="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_min(42%,32rem)]">
    <section class="min-w-0 space-y-5 rounded-lg bg-card p-4 shadow-card sm:p-5">
      <div class="flex items-start justify-between gap-3">
        <div class="flex min-w-0 flex-col flex-wrap items-start gap-2 sm:flex-row sm:items-center">
          <h2 class="text-lg font-medium">
            {m.scene_editor_lighting({}, locale.messageOptions())}
          </h2>
          <div class="flex flex-wrap items-center gap-2">
            <HiveChip
              type="color"
              label={editor.dynamicSource.domain === "white_ambience"
                ? m.vibe_whites({}, locale.messageOptions())
                : m.vibe_colors({}, locale.messageOptions())}
            /><HiveChip
              type="scene"
              label={editor.dynamicSource.presetId
                ? vibePresetLabel(editor.dynamicSource.presetId)
                : editor.dynamicSource.sourceKind === "photo"
                  ? m.vibe_photo({}, locale.messageOptions())
                  : m.vibe_guided({}, locale.messageOptions())}
            />
          </div>
        </div>
        <div class="flex shrink-0 gap-1 sm:gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            class="sm:w-auto sm:gap-1 sm:px-2.5"
            onclick={chooseVibe}
            aria-label={m.scene_editor_change_vibe({}, locale.messageOptions())}
            ><Pencil class="size-4" /><span class="hidden sm:inline"
              >{m.scene_editor_change({}, locale.messageOptions())}</span
            ></Button
          >
          <Button
            variant="ghost"
            size="icon-sm"
            class="text-destructive hover:bg-destructive/10 hover:text-destructive sm:w-auto sm:gap-1 sm:px-2.5"
            onclick={() => update({ dynamicSource: null })}
            aria-label={m.scene_editor_remove_vibe({}, locale.messageOptions())}
            ><X class="size-4" /><span class="hidden sm:inline"
              >{m.scene_editor_remove({}, locale.messageOptions())}</span
            ></Button
          >
        </div>
      </div>
      <div class="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div class="min-h-80 overflow-hidden rounded-lg">
          <VibePreview
            {preview}
            brightness={previewBrightness}
            movement={previewMovement}
            cycleSeconds={previewCycleSeconds}
            seed={previewSeed}
            maximumTemporalFrequency={zigbeeMotionBands}
          />
        </div>
        <div class="space-y-5">
          <div class="space-y-2">
            <div class="flex justify-between text-sm">
              <label for="scene-vibe-brightness"
                >{m.scene_editor_brightness({}, locale.messageOptions())}</label
              ><span class="tabular-nums text-muted-foreground"
                >{Math.round(previewBrightness * 100)}%</span
              >
            </div>
            <Slider
              id="scene-vibe-brightness"
              type="single"
              min={0.05}
              max={1}
              step={0.01}
              bind:value={previewBrightness}
              onValueCommit={(value) => updateDynamic({ brightness: value })}
            />
          </div>
          <div class="space-y-2">
            <div class="flex justify-between text-sm">
              <label for="scene-vibe-movement"
                >{m.scene_editor_movement({}, locale.messageOptions())}</label
              ><span class="text-muted-foreground"
                >{previewMovement === 0
                  ? m.scene_editor_movement_still({}, locale.messageOptions())
                  : previewMovement < 0.4
                    ? m.scene_editor_movement_gentle({}, locale.messageOptions())
                    : previewMovement < 0.75
                      ? m.scene_editor_movement_flowing({}, locale.messageOptions())
                      : m.scene_editor_movement_alive({}, locale.messageOptions())}</span
              >
            </div>
            <Slider
              id="scene-vibe-movement"
              type="single"
              min={0}
              max={1}
              step={0.01}
              bind:value={previewMovement}
              onValueCommit={(value) => updateDynamic({ movement: value })}
            />
          </div>
          <div class="space-y-2">
            <div class="flex justify-between text-sm">
              <label for="scene-vibe-pace">{m.scene_editor_pace({}, locale.messageOptions())}</label
              ><span class="tabular-nums text-muted-foreground"
                >{formatVibeCycle(previewCycleSeconds, locale.currentLanguage)}</span
              >
            </div>
            <Slider
              id="scene-vibe-pace"
              type="single"
              min={0}
              max={100}
              step={1}
              bind:value={previewPacePosition}
              onValueChange={(value) => (previewCycleSeconds = pacePositionToCycleSeconds(value))}
              onValueCommit={(value) => {
                previewCycleSeconds = pacePositionToCycleSeconds(value);
                updateDynamic({ cycleSeconds: previewCycleSeconds });
              }}
              disabled={previewMovement === 0}
            />
            {#if previewMovement > 0 && zigbeeMotionBands === 0}
              <FieldHint
                message={minimumCycle === null
                  ? m.scene_editor_output_overloaded({}, locale.messageOptions())
                  : m.scene_editor_output_too_fast(
                      { duration: formatVibeCycle(minimumCycle, locale.currentLanguage) },
                      locale.messageOptions(),
                    )}
              />
            {:else if previewMovement > 0 && dynamicZigbeeLightCount > 0 && minimumCycle !== null && minimumCycle > pacePositionToCycleSeconds(0)}
              <p role="status" class="flex items-center gap-2 text-sm text-status-online">
                <Check class="size-4 shrink-0" aria-hidden="true" />
                {m.scene_editor_motion_enabled({}, locale.messageOptions())}
              </p>
            {/if}
          </div>
          <Button variant="outline" size="sm" onclick={shuffleVibe}
            ><Shuffle class="size-4" />
            {m.scene_editor_shuffle({}, locale.messageOptions())}</Button
          >
        </div>
      </div>
    </section>

    {@render devicesPanel()}
  </div>
{:else}
  {@render devicesPanel()}
{/if}

<HiveDrawer
  bind:open={targetDrawerOpen}
  title={m.scene_add_source({}, opts)}
  description={m.scene_editor_source_description({}, opts)}
  multiple
  groups={targetDrawerGroups}
  onselect={addTarget}
/>
<Dialog bind:open={vibePickerOpen}>
  <DialogContent
    class="h-[38rem] max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] gap-4 overflow-hidden p-4 sm:max-w-4xl sm:gap-6 sm:p-6 lg:h-[27rem]"
  >
    <DialogHeader
      ><DialogTitle
        >{editor.dynamicSource
          ? m.scene_editor_change_vibe({}, locale.messageOptions())
          : m.scene_add_vibe({}, locale.messageOptions())}</DialogTitle
      ></DialogHeader
    >
    <VibeSourcePicker onselect={setDynamicSource} />
  </DialogContent>
</Dialog>

<Dialog
  open={selectorEditor !== null}
  onOpenChange={(open) => {
    if (!open) selectorEditor = null;
  }}
>
  <DialogContent class="sm:max-w-lg">
    <DialogHeader
      ><DialogTitle
        >{selectorEditor?.uid
          ? m.scene_editor_edit_selector({}, locale.messageOptions())
          : m.scene_editor_add_selector({}, locale.messageOptions())}</DialogTitle
      ></DialogHeader
    >
    {#if selectorEditor}
      <div class="space-y-4">
        <Input
          value={selectorEditor.name}
          oninput={(event) =>
            (selectorEditor = { ...selectorEditor!, name: event.currentTarget.value })}
          placeholder={m.scene_editor_selector_name({}, locale.messageOptions())}
          aria-label={m.scene_editor_selector_name({}, locale.messageOptions())}
        />
        <TargetSelectorField
          value={selectorEditor.expression}
          onchange={(expression) => (selectorEditor = { ...selectorEditor!, expression })}
          {devices}
          {groups}
          {rooms}
        />
      </div>
    {/if}
    <DialogFooter>
      <Button variant="ghost" size="sm" onclick={() => (selectorEditor = null)}
        >{m.common_cancel({}, locale.messageOptions())}</Button
      >
      <Button size="sm" onclick={saveSelector}
        >{m.scene_editor_done({}, locale.messageOptions())}</Button
      >
    </DialogFooter>
  </DialogContent>
</Dialog>
