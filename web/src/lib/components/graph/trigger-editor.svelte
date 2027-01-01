<script lang="ts">
  import { deviceTypeFilterOptions } from "$lib/list-helpers";
  import FieldError from "$lib/components/field-error.svelte";
  import { getContextClient } from "@urql/svelte";
  import { AUTOMATION_NODE_PREVIEW } from "$lib/graphql/authoring";
  import { authoringInput } from "$lib/automation-authoring";
  const client = getContextClient();
  import { deviceDisplayName, entityDisplayName } from "$lib/utils";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
  } from "$lib/components/ui/select/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import NumberInput from "$lib/components/number-input.svelte";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import HiveSelectAutocomplete from "$lib/components/hive-select-autocomplete.svelte";
  import { getGraphEditorContext } from "./node-data";
  import HiveOptionSelect from "../hive-option-select.svelte";
  import DeviceOptionRow from "./device-option-row.svelte";
  import CapabilityOptionRow from "./capability-option-row.svelte";
  import WebhookFilterEditor from "./webhook-filter-editor.svelte";
  import { triggerOptions } from "./automation-node-options";
  import { automationValidationMessage } from "$lib/i18n/automation-validation";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { formatShortDuration } from "$lib/i18n/format";
  import { chipLabel, historyFieldLabel, identifierLabel } from "$lib/i18n/vocabulary";
  import { webhooksStore } from "$lib/stores/webhooks.svelte";
  import { roomLabelsByDevice } from "$lib/memberships";
  import { Tooltip, TooltipContent, TooltipTrigger } from "$lib/components/ui/tooltip/index.js";
  import { ChevronDown, ChevronRight, Info } from "@lucide/svelte";
  import type { Device, Capability } from "$lib/stores/devices";
  import type { ChipConfig } from "$lib/components/hive-searchbar";
  import type { RoomLite } from "$lib/target-resolve";
  import {
    type TriggerConfig,
    type TriggerMode,
    type ScheduleSubmode,
    serializeTriggerConfig,
    humanizeCron,
    eventTypeForMode,
    capabilityToExprProperty,
    supportsDeviceEvents,
    reportsState,
    retargetTrigger,
    validateTriggerConfig,
    timingPresets,
    holdPresets,
    formatHoldDuration,
    weekdayLabel,
  } from "./trigger-expr";

  export interface TriggerEditorData {
    config: TriggerConfig;
    readOnly: boolean;
    devices: Device[];
    rooms?: RoomLite[];
    onConfigChange?: (config: TriggerConfig) => void;
  }

  interface Props {
    data: TriggerEditorData;
    id: string;
  }

  let { data, id }: Props = $props();

  const modes = $derived.by(() => triggerOptions());
  const messageOptions = $derived(locale.messageOptions());
  const webhookEndpoints = $derived(webhooksStore.items);

  const scheduleSubmodes = $derived.by<{ value: ScheduleSubmode; label: string }[]>(() => [
    { value: "at", label: m.automation_node_schedule_at({}, messageOptions) },
    { value: "every", label: m.automation_node_schedule_every({}, messageOptions) },
    { value: "custom", label: m.automation_node_schedule_custom({}, messageOptions) },
  ]);

  const scheduleWeekdayCodes = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const scheduleWeekdayShort = $derived(
    scheduleWeekdayCodes.map((code) => weekdayLabel(code, "narrow")),
  );

  const intervalUnits = $derived.by(() => [
    { value: "seconds", label: m.automation_node_seconds({}, messageOptions) },
    { value: "minutes", label: m.automation_node_minutes({}, messageOptions) },
    { value: "hours", label: m.automation_node_hours({}, messageOptions) },
  ]);

  const comparators = [
    { value: "==", label: "=" },
    { value: "!=", label: "\u2260" },
    { value: ">", label: ">" },
    { value: "<", label: "<" },
    { value: ">=", label: "\u2265" },
    { value: "<=", label: "\u2264" },
  ];

  const eventTypes = $derived.by(() => [
    {
      value: "device.state_changed",
      label: m.automation_node_event_state_changed({}, messageOptions),
    },
    {
      value: "device.availability_changed",
      label: m.automation_node_event_availability({}, messageOptions),
    },
    { value: "device.added", label: m.automation_node_event_device_added({}, messageOptions) },
    { value: "device.removed", label: m.automation_node_event_device_removed({}, messageOptions) },
  ]);

  const devicesForMode = $derived.by((): Device[] => {
    const devs = data.devices ?? [];
    if (data.config.mode === "device_event") {
      return devs.filter(supportsDeviceEvents);
    }
    return devs;
  });

  const deviceTypeOptions = $derived(deviceTypeFilterOptions(devicesForMode));

  const deviceChipConfigs = $derived.by<ChipConfig[]>(() => [
    {
      keyword: "type",
      label: m.automation_node_filter_type({}, messageOptions),
      variant: "secondary",
      options: (q: string) => {
        const lower = q.toLowerCase();
        return deviceTypeOptions.filter(
          (o) => !lower || o.value.includes(lower) || o.label.toLowerCase().includes(lower),
        );
      },
    },
  ]);

  const deviceChipMatchers: Record<string, (d: Device, v: string) => boolean> = {
    type: (d, v) => d.type === v,
  };

  function update(patch: Partial<TriggerConfig>) {
    if (!data.onConfigChange) return;
    data.onConfigChange({ ...data.config, ...patch });
  }

  function handleModeChange(value: string | undefined) {
    if (!value || !data.onConfigChange) return;
    const mode = value as TriggerMode;
    data.onConfigChange({
      mode,
      eventType: eventTypeForMode(mode),
      ...(mode === "schedule" ? { scheduleSubmode: "at" as const } : {}),
    });
  }

  function handleDeviceChange(value: string | undefined) {
    if (!value) return;
    const dev = (data.devices ?? []).find((d) => d.id === value);
    if (!dev) return;
    data.onConfigChange?.(retargetTrigger(data.config, dev.id, deviceDisplayName(dev)));
  }

  function handleWebhookChange(value: string | undefined) {
    if (!value) return;
    update({ endpointId: value });
  }

  function handlePropertyChange(value: string | undefined) {
    if (!value) return;
    const cap = selectedDeviceCapabilities.find((c) => capabilityToExprProperty(c.name) === value);
    let defaultComparator = "==";
    let defaultValue: string | undefined;
    if (cap?.type === "binary") {
      defaultValue = "true";
    } else if (cap?.type === "numeric") {
      defaultComparator = ">";
      defaultValue =
        cap.valueMin !== null && cap.valueMin !== undefined ? String(cap.valueMin) : "";
    }
    update({
      property: value,
      comparator: defaultComparator,
      value: defaultValue,
      valueType: cap?.type === "binary" ? "boolean" : cap?.type === "numeric" ? "number" : "string",
    });
  }

  const selectedDevice = $derived((data.devices ?? []).find((d) => d.id === data.config.deviceId));

  const selectedDeviceCapabilities = $derived.by((): Capability[] => {
    if (!selectedDevice) return [];
    return selectedDevice.capabilities.filter(reportsState);
  });

  const selectedCapability = $derived.by((): Capability | undefined => {
    if (!data.config.property) return undefined;
    return selectedDeviceCapabilities.find(
      (c) => capabilityToExprProperty(c.name) === data.config.property,
    );
  });

  const eventCapability = $derived.by((): Capability | undefined => {
    if (!selectedDevice) return undefined;
    return selectedDevice.capabilities.find((c) => c.name === "action");
  });

  const deviceRoomLabels = $derived(roomLabelsByDevice(data.rooms ?? []));

  let generatedCron = $state("");
  $effect(() => {
    if (data.config.mode !== "schedule") return;
    const config = authoringInput(JSON.parse(serializeTriggerConfig(data.config)));
    let active = true;
    const timer = setTimeout(async () => {
      const result = await client
        .query(
          AUTOMATION_NODE_PREVIEW,
          { type: "trigger", config },
          { requestPolicy: "network-only" },
        )
        .toPromise();
      if (!active) return;
      generatedCron = result.data?.automationNodePreview.cron ?? "";
      if (generatedCron && generatedCron !== data.config.cronExpr)
        update({ cronExpr: generatedCron });
    }, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  });
  const humanSchedule = $derived(humanizeCron(generatedCron));
  const editor = getGraphEditorContext();
  const expressionError = $derived(editor.expressionError(id));
  const validationError = $derived(
    editor.deferValidation(id)
      ? null
      : validateTriggerConfig(
          data.config,
          editor.lookups().devicesHydrated === false ? undefined : data.devices,
        ),
  );
  const timingOptions = $derived.by(() => timingPresets());
  const INVALID_CLS = "border-destructive ring-2 ring-destructive/40";

  function updateScheduleSubmode(value: ScheduleSubmode) {
    // When switching submode, clear fields that don't apply to the new submode
    // so leftover state doesn't leak into the saved cron expression.
    const patch: Partial<TriggerConfig> = { scheduleSubmode: value };
    if (value !== "every") {
      patch.scheduleIntervalValue = undefined;
      patch.scheduleIntervalUnit = undefined;
    }
    if (value === "every") {
      patch.scheduleIntervalValue = data.config.scheduleIntervalValue ?? 1;
      patch.scheduleIntervalUnit = data.config.scheduleIntervalUnit ?? "minutes";
    }
    update(patch);
  }

  function toggleScheduleWeekday(code: string) {
    const current = data.config.scheduleWeekdays ?? [];
    const next = current.includes(code) ? current.filter((d) => d !== code) : [...current, code];
    update({ scheduleWeekdays: next });
  }

  let advancedOpen = $state(false);
  const graceMs = $derived(data.config.graceMs ?? 0);
  const cooldownMs = $derived(data.config.cooldownMs ?? 0);

  function formatTimingValue(ms: number): string {
    const preset = timingOptions.find((p) => p.value === ms);
    if (preset) return preset.label;
    if (ms <= 0) return m.automation_timing_immediate({}, messageOptions);
    if (ms < 1000) return formatShortDuration(ms, "millisecond", locale.currentLanguage);
    return formatShortDuration(ms / 1000, "second", locale.currentLanguage, {
      maximumFractionDigits: 3,
    });
  }

  function setGraceMs(next: number) {
    update({ graceMs: next });
  }

  function setCooldownMs(next: number) {
    update({ cooldownMs: next });
  }

  const holdOptions = $derived.by(() => holdPresets());
  const holdMs = $derived(data.config.holdMs ?? 0);
</script>

<div class="min-w-0">
  <fieldset disabled={data.readOnly} inert={data.readOnly} class="space-y-2 border-0 p-0">
    <HiveOptionSelect
      onemptyblur={() => editor.showValidation(id)}
      size="sm"
      value={data.config.mode}
      placeholder={m.automation_node_select_trigger({}, messageOptions)}
      options={modes}
      selectedFallback={data.config.mode === "custom"
        ? {
            value: "custom",
            label: m.automation_trigger_custom({}, messageOptions),
            description: m.automation_trigger_custom_description({}, messageOptions),
          }
        : null}
      disabled={data.readOnly}
      invalid={validationError?.field === "mode"}
      onchange={handleModeChange}
    />

    {#if data.config.mode === "device_state" || data.config.mode === "device_event" || data.config.mode === "availability"}
      <HiveSelectAutocomplete
        items={devicesForMode}
        value={data.config.deviceId ?? ""}
        selectedFallback={selectedDevice}
        getValue={(d) => d.id}
        getLabel={(d) => deviceDisplayName(d)}
        chipConfigs={deviceChipConfigs}
        chipMatchers={deviceChipMatchers}
        placeholder={m.automation_node_select_device({}, messageOptions)}
        size="sm"
        separatedItems
        disabled={data.readOnly}
        class={validationError?.field === "device" ? `text-xs ${INVALID_CLS}` : "text-xs"}
        onchange={(v) => handleDeviceChange(v)}
      >
        {#snippet renderSelected(d: Device)}
          <span class="truncate">{deviceDisplayName(d)}</span>
          <HiveChip type={d.type} class="text-[10px] py-0 shrink-0" />
        {/snippet}
        {#snippet item(d: Device)}
          <DeviceOptionRow
            name={deviceDisplayName(d)}
            deviceType={d.type}
            roomLabel={deviceRoomLabels.get(d.id)}
          />
        {/snippet}
      </HiveSelectAutocomplete>
    {/if}

    {#if data.config.mode === "webhook"}
      <HiveSelectAutocomplete
        items={webhookEndpoints}
        value={data.config.endpointId ?? ""}
        getValue={(endpoint) => endpoint.id}
        getLabel={(endpoint) => entityDisplayName("webhook", endpoint)}
        placeholder={m.automation_node_select_webhook({}, messageOptions)}
        size="sm"
        separatedItems
        disabled={data.readOnly}
        class={validationError?.field === "endpoint" ? `text-xs ${INVALID_CLS}` : "text-xs"}
        onchange={handleWebhookChange}
      >
        {#snippet item(endpoint)}
          <div class="min-w-0 py-0.5">
            <div class="truncate text-xs">{entityDisplayName("webhook", endpoint)}</div>
            <div class="truncate text-[10px] text-muted-foreground">
              {endpoint.enabled
                ? m.automation_node_webhook_enabled({}, messageOptions)
                : m.automation_node_webhook_disabled({}, messageOptions)}
            </div>
          </div>
        {/snippet}
      </HiveSelectAutocomplete>
      {#if data.config.customExpr && data.config.customExpr !== "true"}
        <Input
          value={data.config.customExpr}
          class="text-xs font-mono"
          aria-label={m.automation_node_condition_expression({}, messageOptions)}
          oninput={(e) => update({ customExpr: e.currentTarget.value })}
        />
      {/if}
      {#if data.config.endpointId}
        <WebhookFilterEditor
          rules={data.config.webhookFilters ?? []}
          disabled={data.readOnly}
          invalid={validationError?.field === "webhookFilter"}
          onchange={(webhookFilters) => update({ webhookFilters })}
        />
      {/if}
    {/if}

    {#if data.config.mode === "device_state" && data.config.deviceId}
      <HiveSelectAutocomplete
        items={selectedDeviceCapabilities}
        value={data.config.property ?? ""}
        getValue={(c) => capabilityToExprProperty(c.name)}
        getLabel={(c) => historyFieldLabel(capabilityToExprProperty(c.name))}
        placeholder={m.automation_node_select_property({}, messageOptions)}
        size="sm"
        separatedItems
        disabled={data.readOnly}
        class={validationError?.field === "property" ? `text-xs ${INVALID_CLS}` : "text-xs"}
        onchange={(v) => handlePropertyChange(v)}
      >
        {#snippet item(c: Capability)}
          <CapabilityOptionRow
            type={capabilityToExprProperty(c.name)}
            label={historyFieldLabel(capabilityToExprProperty(c.name))}
            unit={c.unit}
          />
        {/snippet}
      </HiveSelectAutocomplete>

      {#if data.config.property && selectedCapability}
        {#if selectedCapability.type === "binary" && (!data.config.valueType || data.config.valueType === "boolean")}
          <Select
            type="single"
            value={data.config.value ?? "true"}
            disabled={data.readOnly}
            onValueChange={(v) => v && update({ comparator: "==", value: v })}
          >
            <SelectTrigger size="sm" class="w-full text-xs">
              {data.config.value === "false"
                ? m.state_off({}, messageOptions)
                : m.state_on({}, messageOptions)}
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">{m.state_on({}, messageOptions)}</SelectItem>
              <SelectItem value="false">{m.state_off({}, messageOptions)}</SelectItem>
            </SelectContent>
          </Select>
        {:else if selectedCapability.type === "numeric" && (!data.config.valueType || data.config.valueType === "number")}
          <div class="flex gap-1">
            <Select
              type="single"
              value={data.config.comparator ?? "=="}
              disabled={data.readOnly}
              onValueChange={(v) => v && update({ comparator: v })}
            >
              <SelectTrigger size="sm" class="w-14 shrink-0 text-xs">
                {comparators.find((c) => c.value === data.config.comparator)?.label ?? "="}
              </SelectTrigger>
              <SelectContent>
                {#each comparators as cmp (cmp.value)}
                  <SelectItem value={cmp.value}>{cmp.label}</SelectItem>
                {/each}
              </SelectContent>
            </Select>
            <NumberInput
              allowDecimal
              allowNegative
              nullable
              value={data.config.value !== undefined && data.config.value !== ""
                ? Number(data.config.value)
                : null}
              onValueChange={(v) => update({ value: v === null ? "" : String(v) })}
              min={selectedCapability.valueMin ?? undefined}
              max={selectedCapability.valueMax ?? undefined}
              placeholder={selectedCapability.unit ??
                m.automation_node_value_placeholder({}, messageOptions)}
              class="text-xs"
              ariaInvalid={validationError?.field === "value" ? "true" : undefined}
            />
          </div>
        {:else if selectedCapability.type === "enum" && selectedCapability.values}
          <HiveSelectAutocomplete
            items={selectedCapability.values}
            value={data.config.value ?? ""}
            getValue={(v) => v}
            getLabel={(v) => identifierLabel(v)}
            placeholder={m.automation_node_select_value({}, messageOptions)}
            size="sm"
            disabled={data.readOnly}
            class={validationError?.field === "value" ? `text-xs ${INVALID_CLS}` : "text-xs"}
            onchange={(v) => v && update({ comparator: "==", value: v })}
          />
        {:else}
          <div class="flex gap-1">
            <Select
              type="single"
              value={data.config.comparator ?? "=="}
              disabled={data.readOnly}
              onValueChange={(v) => v && update({ comparator: v })}
            >
              <SelectTrigger size="sm" class="w-14 shrink-0 text-xs">
                {comparators.find((c) => c.value === data.config.comparator)?.label ?? "="}
              </SelectTrigger>
              <SelectContent>
                {#each comparators as cmp (cmp.value)}
                  <SelectItem value={cmp.value}>{cmp.label}</SelectItem>
                {/each}
              </SelectContent>
            </Select>
            <Input
              value={data.config.value ?? ""}
              oninput={(e) => {
                const target = e.target as HTMLInputElement;
                update({ value: target.value });
              }}
              placeholder={m.automation_node_value_placeholder({}, messageOptions)}
              class="text-xs"
              aria-invalid={validationError?.field === "value" ? "true" : undefined}
            />
          </div>
        {/if}
        <div class="flex items-center gap-2">
          <div class="flex shrink-0 items-center gap-1">
            <span id="trigger-{id}-hold-label" class="text-xs text-muted-foreground"
              >{m.automation_node_hold({}, messageOptions)}</span
            >
            <Tooltip>
              <TooltipTrigger
                class="text-muted-foreground"
                aria-label={m.automation_node_hold_about({}, messageOptions)}
              >
                <Info class="size-3" />
              </TooltipTrigger>
              <TooltipContent class="max-w-64"
                >{m.automation_node_hold_help({}, messageOptions)}</TooltipContent
              >
            </Tooltip>
          </div>
          <Select
            type="single"
            value={String(holdMs)}
            disabled={data.readOnly}
            onValueChange={(v) => v !== undefined && update({ holdMs: Number(v) })}
          >
            <SelectTrigger
              size="sm"
              id="trigger-{id}-hold"
              aria-labelledby="trigger-{id}-hold-label"
              class="h-7 w-full text-xs"
            >
              {formatHoldDuration(holdMs)}
            </SelectTrigger>
            <SelectContent>
              {#each holdOptions as p (p.value)}
                <SelectItem value={String(p.value)}>{p.label}</SelectItem>
              {/each}
            </SelectContent>
          </Select>
        </div>
      {/if}
    {/if}

    {#if data.config.mode === "device_event" && data.config.deviceId && eventCapability}
      {#if eventCapability.values && eventCapability.values.length > 0}
        <HiveSelectAutocomplete
          items={eventCapability.values}
          value={data.config.eventValue ?? ""}
          selectedFallback={data.config.eventValue || null}
          getValue={(v) => v}
          getLabel={(v) => identifierLabel(v)}
          placeholder={m.automation_node_select_event({}, messageOptions)}
          size="sm"
          disabled={data.readOnly}
          class={validationError?.field === "eventValue" ? `text-xs ${INVALID_CLS}` : "text-xs"}
          onchange={(v) => v && update({ eventValue: v })}
        />
      {:else}
        <Input
          value={data.config.eventValue ?? ""}
          oninput={(e) => {
            const target = e.target as HTMLInputElement;
            update({ eventValue: target.value });
          }}
          placeholder={m.automation_node_event_value_placeholder({}, messageOptions)}
          class="text-xs"
          aria-invalid={validationError?.field === "eventValue" ? "true" : undefined}
        />
      {/if}
    {/if}

    {#if data.config.mode === "schedule"}
      <Select
        type="single"
        value={data.config.scheduleSubmode ?? "at"}
        disabled={data.readOnly}
        onValueChange={(v) => v && updateScheduleSubmode(v as ScheduleSubmode)}
      >
        <SelectTrigger size="sm" class="w-full text-xs">
          {scheduleSubmodes.find((s) => s.value === (data.config.scheduleSubmode ?? "at"))?.label}
        </SelectTrigger>
        <SelectContent>
          {#each scheduleSubmodes as sm (sm.value)}
            <SelectItem value={sm.value}>{sm.label}</SelectItem>
          {/each}
        </SelectContent>
      </Select>

      {#if (data.config.scheduleSubmode ?? "at") === "at"}
        <div class="flex gap-1">
          <NumberInput
            value={data.config.scheduleHour ?? null}
            onValueChange={(v) => update({ scheduleHour: v ?? undefined })}
            min={0}
            max={23}
            placeholder={m.common_time_hour_placeholder({}, messageOptions)}
            class="text-xs"
            ariaLabel={m.automation_node_schedule_hour({}, messageOptions)}
          />
          <span class="flex items-center text-xs text-muted-foreground">:</span>
          <NumberInput
            value={data.config.scheduleMinute ?? null}
            onValueChange={(v) => update({ scheduleMinute: v ?? undefined })}
            min={0}
            max={59}
            placeholder={m.common_time_minute_placeholder({}, messageOptions)}
            class="text-xs"
            ariaLabel={m.automation_node_schedule_minute({}, messageOptions)}
          />
          <span class="flex items-center text-xs text-muted-foreground">:</span>
          <NumberInput
            value={data.config.scheduleSecond ?? null}
            onValueChange={(v) => update({ scheduleSecond: v ?? undefined })}
            min={0}
            max={59}
            placeholder={m.common_time_second_placeholder({}, messageOptions)}
            class="text-xs"
            ariaLabel={m.automation_node_schedule_second({}, messageOptions)}
          />
        </div>
        <div class="flex gap-0.5">
          {#each scheduleWeekdayCodes as code, i (code)}
            <button
              type="button"
              class="flex-1 rounded px-0 py-0.5 text-[10px] font-medium transition-colors {(
                data.config.scheduleWeekdays ?? []
              ).includes(code)
                ? 'bg-automation-trigger text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'}"
              onclick={() => toggleScheduleWeekday(code)}
            >
              {scheduleWeekdayShort[i]}
            </button>
          {/each}
        </div>
      {:else if data.config.scheduleSubmode === "every"}
        <div class="flex gap-1">
          <NumberInput
            value={data.config.scheduleIntervalValue ?? null}
            onValueChange={(v) => update({ scheduleIntervalValue: v ?? undefined })}
            min={1}
            placeholder="N"
            class="text-xs w-16"
            ariaInvalid={validationError?.field === "interval" ? "true" : undefined}
            ariaLabel={m.automation_node_schedule_interval({}, messageOptions)}
          />
          <Select
            type="single"
            value={data.config.scheduleIntervalUnit ?? "seconds"}
            disabled={data.readOnly}
            onValueChange={(v) =>
              v && update({ scheduleIntervalUnit: v as "seconds" | "minutes" | "hours" })}
          >
            <SelectTrigger size="sm" class="flex-1 text-xs">
              {intervalUnits.find(
                (u) => u.value === (data.config.scheduleIntervalUnit ?? "seconds"),
              )?.label}
            </SelectTrigger>
            <SelectContent>
              {#each intervalUnits as u (u.value)}
                <SelectItem value={u.value}>{u.label}</SelectItem>
              {/each}
            </SelectContent>
          </Select>
        </div>
      {:else}
        <Input
          value={data.config.cronExpr ?? ""}
          oninput={(e) => {
            const t = e.target as HTMLInputElement;
            update({ cronExpr: t.value });
          }}
          placeholder={m.automation_node_cron_placeholder({}, messageOptions)}
          class="text-xs font-mono"
          aria-invalid={validationError?.field === "cronExpr" ? "true" : undefined}
        />
      {/if}

      <p class="text-xs text-muted-foreground">{humanSchedule}</p>
    {/if}

    {#if data.config.mode === "custom"}
      <Select
        type="single"
        value={data.config.eventType}
        disabled={data.readOnly}
        onValueChange={(v) => v && update({ eventType: v })}
      >
        <SelectTrigger size="sm" class="w-full text-xs">
          {eventTypes.find((t) => t.value === data.config.eventType)?.label ??
            m.automation_node_select_event({}, messageOptions)}
        </SelectTrigger>
        <SelectContent>
          {#each eventTypes as et (et.value)}
            <SelectItem value={et.value}>{et.label}</SelectItem>
          {/each}
        </SelectContent>
      </Select>
      {#if data.config.eventType === "device.state_changed"}
        <span id="trigger-{id}-hold-device" class="text-xs text-muted-foreground"
          >{m.automation_node_hold_device({}, messageOptions)}</span
        >
        <HiveSelectAutocomplete
          labelledBy="trigger-{id}-hold-device"
          items={data.devices ?? []}
          value={data.config.deviceId ?? ""}
          getValue={(d) => d.id}
          getLabel={(d) => deviceDisplayName(d)}
          placeholder={m.automation_node_select_device({}, messageOptions)}
          size="sm"
          disabled={data.readOnly}
          onchange={(deviceId) => update({ deviceId })}
        />
        <span id="trigger-{id}-custom-hold-label" class="text-xs text-muted-foreground"
          >{m.automation_node_hold({}, messageOptions)}</span
        >
        <Select
          type="single"
          value={String(holdMs)}
          disabled={data.readOnly}
          onValueChange={(v) => v !== undefined && update({ holdMs: Number(v) })}
        >
          <SelectTrigger
            size="sm"
            id="trigger-{id}-custom-hold"
            aria-labelledby="trigger-{id}-custom-hold-label"
            class="w-full text-xs">{formatHoldDuration(holdMs)}</SelectTrigger
          >
          <SelectContent>
            {#each holdOptions as p (p.value)}
              <SelectItem value={String(p.value)}>{p.label}</SelectItem>
            {/each}
          </SelectContent>
        </Select>
      {/if}
      <Input
        value={data.config.customExpr ?? ""}
        oninput={(e) => {
          const target = e.target as HTMLInputElement;
          update({ customExpr: target.value });
        }}
        placeholder={m.automation_node_condition_expression({}, messageOptions)}
        class="text-xs font-mono"
        aria-invalid={expressionError || validationError?.field === "customExpr"
          ? "true"
          : undefined}
      />
    {/if}

    {#if expressionError}
      <FieldError message={expressionError} />
    {:else if validationError && !data.readOnly}
      <FieldError message={automationValidationMessage(validationError.code)} />
    {/if}
  </fieldset>

  <div class="mt-4 border-t border-border pt-2">
    <button
      type="button"
      class="flex w-full items-center gap-1 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
      onclick={() => (advancedOpen = !advancedOpen)}
    >
      {#if advancedOpen}
        <ChevronDown class="size-3" />
      {:else}
        <ChevronRight class="size-3" />
      {/if}
      {m.automation_node_advanced({}, messageOptions)}
      {#if !advancedOpen && (graceMs > 0 || cooldownMs > 0)}
        <span class="ml-auto text-xs text-muted-foreground">
          {#if graceMs > 0}{m.automation_node_grace_short(
              { duration: formatTimingValue(graceMs) },
              messageOptions,
            )}{/if}{#if graceMs > 0 && cooldownMs > 0}&nbsp;·&nbsp;{/if}{#if cooldownMs > 0}{m.automation_node_cooldown_short(
              { duration: formatTimingValue(cooldownMs) },
              messageOptions,
            )}{/if}
        </span>
      {/if}
    </button>
    {#if advancedOpen}
      <fieldset disabled={data.readOnly} class="space-y-2 border-0 pt-1">
        <div class="grid grid-cols-[auto_1fr] items-center gap-2">
          <div class="flex items-center gap-1">
            <span id="trigger-{id}-grace-label" class="text-xs text-muted-foreground"
              >{m.automation_node_grace({}, messageOptions)}</span
            >
            <Tooltip>
              <TooltipTrigger
                class="text-muted-foreground"
                aria-label={m.automation_node_grace_about({}, messageOptions)}
              >
                <Info class="size-3" />
              </TooltipTrigger>
              <TooltipContent>{m.automation_node_grace_help({}, messageOptions)}</TooltipContent>
            </Tooltip>
          </div>
          <Select
            type="single"
            value={String(graceMs)}
            disabled={data.readOnly}
            onValueChange={(v) => v !== undefined && setGraceMs(Number(v))}
          >
            <SelectTrigger
              size="sm"
              id="trigger-{id}-grace"
              aria-labelledby="trigger-{id}-grace-label"
              class="h-7 w-full text-xs"
            >
              {formatTimingValue(graceMs)}
            </SelectTrigger>
            <SelectContent>
              {#each timingOptions as p (p.value)}
                <SelectItem value={String(p.value)}>{p.label}</SelectItem>
              {/each}
            </SelectContent>
          </Select>
          <div class="flex items-center gap-1">
            <span id="trigger-{id}-cooldown-label" class="text-xs text-muted-foreground"
              >{m.automation_node_cooldown({}, messageOptions)}</span
            >
            <Tooltip>
              <TooltipTrigger
                class="text-muted-foreground"
                aria-label={m.automation_node_cooldown_about({}, messageOptions)}
              >
                <Info class="size-3" />
              </TooltipTrigger>
              <TooltipContent>{m.automation_node_cooldown_help({}, messageOptions)}</TooltipContent>
            </Tooltip>
          </div>
          <Select
            type="single"
            value={String(cooldownMs)}
            disabled={data.readOnly}
            onValueChange={(v) => v !== undefined && setCooldownMs(Number(v))}
          >
            <SelectTrigger
              size="sm"
              id="trigger-{id}-cooldown"
              aria-labelledby="trigger-{id}-cooldown-label"
              class="h-7 w-full text-xs"
            >
              {formatTimingValue(cooldownMs)}
            </SelectTrigger>
            <SelectContent>
              {#each timingOptions as p (p.value)}
                <SelectItem value={String(p.value)}>{p.label}</SelectItem>
              {/each}
            </SelectContent>
          </Select>
        </div>
      </fieldset>
    {/if}
  </div>
</div>
