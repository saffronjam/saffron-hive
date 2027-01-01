<script lang="ts">
  import FieldError from "$lib/components/field-error.svelte";
  import { deviceDisplayName, entityDisplayName, groupDisplayName } from "$lib/utils";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
  } from "$lib/components/ui/select/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import NumberInput from "$lib/components/number-input.svelte";
  import { Badge } from "$lib/components/ui/badge/index.js";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import HiveSelectAutocomplete from "$lib/components/hive-select-autocomplete.svelte";
  import { getGraphEditorContext } from "./node-data";
  import HiveOptionSelect from "../hive-option-select.svelte";
  import DeviceOptionRow from "./device-option-row.svelte";
  import CapabilityOptionRow from "./capability-option-row.svelte";
  import { conditionOptions } from "./automation-node-options";
  import { automationValidationMessage } from "$lib/i18n/automation-validation";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { chipLabel, historyFieldLabel, identifierLabel } from "$lib/i18n/vocabulary";
  import { roomLabelsByDevice } from "$lib/memberships";
  import type { Device, Capability } from "$lib/stores/devices";
  import {
    type ConditionConfig,
    type ConditionMode,
    type ConditionTargetType,
    validateConditionConfig,
  } from "./condition-expr";
  import { capabilityToExprProperty, reportsState, weekdayLabel } from "./trigger-expr";
  import type { GroupLite, RoomLite } from "$lib/target-resolve";
  import { CapabilityCategory } from "$lib/gql/graphql";

  export interface ConditionEditorData {
    config: ConditionConfig;
    readOnly: boolean;
    devices: Device[];
    groups?: GroupLite[];
    rooms?: (RoomLite & { name: string })[];
    onConfigChange?: (config: ConditionConfig) => void;
  }

  interface TargetItem {
    kind: ConditionTargetType;
    id: string;
    name: string;
    deviceType?: string;
    roomLabel?: string;
    removed?: boolean;
  }

  function targetKey(t: TargetItem): string {
    return `${t.kind}:${t.id}`;
  }

  const ON_OFF_CAPABILITY: Capability = {
    name: "on_off",
    type: "binary",
    label: null,
    description: null,
    category: CapabilityCategory.State,
    reportsValue: true,
    canSet: false,
    canGet: false,
    values: null,
    valueMin: null,
    valueMax: null,
    unit: null,
  };

  interface Props {
    data: ConditionEditorData;
    id: string;
  }

  let { data, id }: Props = $props();

  const modes = $derived.by(() => conditionOptions());
  const messageOptions = $derived(locale.messageOptions());

  const comparators = [
    { value: "==", label: "=" },
    { value: "!=", label: "\u2260" },
    { value: ">", label: ">" },
    { value: "<", label: "<" },
    { value: ">=", label: "\u2265" },
    { value: "<=", label: "\u2264" },
  ];

  const weekdayFullNames = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const weekdayCodes = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const weekdayShort = $derived(weekdayCodes.map((code) => weekdayLabel(code, "narrow")));

  function update(patch: Partial<ConditionConfig>) {
    if (!data.onConfigChange) return;
    data.onConfigChange({ ...data.config, ...patch });
  }

  function handleModeChange(value: string | undefined) {
    if (!value || !data.onConfigChange) return;
    data.onConfigChange({ mode: value as ConditionMode, negate: data.config.negate });
  }

  function toggleWeekday(day: string) {
    const current = data.config.weekdays ?? [];
    const next = current.includes(day) ? current.filter((d) => d !== day) : [...current, day];
    update({ weekdays: next });
  }

  function handleTargetChange(value: string | undefined) {
    if (!value) return;
    const [kind, ...idParts] = value.split(":");
    const id = idParts.join(":");
    const item = targetItems.find((t) => t.kind === kind && t.id === id);
    if (!item) return;
    update({
      targetType: kind as ConditionTargetType,
      targetId: id,
      targetName: item.name,
      property: undefined,
      comparator: undefined,
      value: undefined,
    });
  }

  function handlePropertyChange(value: string | undefined) {
    if (!value) return;
    const cap = availableCapabilities.find((c) => capabilityToExprProperty(c.name) === value);
    let defaultComparator = "==";
    let defaultValue: string | undefined;
    if (cap?.type === "binary") defaultValue = "true";
    else if (cap?.type === "numeric") {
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

  const deviceRoomLabels = $derived(roomLabelsByDevice(data.rooms ?? []));
  const targetItems = $derived.by<TargetItem[]>(() => {
    const items: TargetItem[] = [];
    for (const d of data.devices ?? []) {
      items.push({
        kind: "device",
        id: d.id,
        name: deviceDisplayName(d),
        deviceType: d.type,
        roomLabel: deviceRoomLabels.get(d.id),
      });
    }
    for (const g of data.groups ?? []) {
      items.push({ kind: "group", id: g.id, name: groupDisplayName(g) });
    }
    for (const r of data.rooms ?? []) {
      items.push({ kind: "room", id: r.id, name: entityDisplayName("room", r) });
    }
    return items;
  });

  const selectedTargetKey = $derived(
    data.config.targetId ? `${data.config.targetType ?? "device"}:${data.config.targetId}` : "",
  );
  const selectedTargetFallback = $derived.by<TargetItem | null>(() => {
    if (data.config.targetType !== "group" || !data.config.targetId) return null;
    if (targetItems.some((item) => targetKey(item) === selectedTargetKey)) return null;
    return {
      kind: "group",
      id: data.config.targetId,
      name: data.config.targetName || data.config.targetId,
      removed: true,
    };
  });

  const selectedDevice = $derived.by<Device | undefined>(() => {
    if (data.config.targetType !== "device" && data.config.targetType !== undefined)
      return undefined;
    return (data.devices ?? []).find((d) => d.id === data.config.targetId);
  });

  // Devices expose their reported scalar state fields; groups/rooms expose only the
  // binary `on_off` capability since aggregating non-binary capabilities
  // (max? mean? any?) across a target's members has no clear semantics.
  const availableCapabilities = $derived.by((): Capability[] => {
    if (data.config.targetType === "group" || data.config.targetType === "room") {
      return [ON_OFF_CAPABILITY];
    }
    if (!selectedDevice) return [];
    return selectedDevice.capabilities.filter(reportsState);
  });

  const selectedCapability = $derived.by((): Capability | undefined => {
    if (!data.config.property) return undefined;
    return availableCapabilities.find(
      (c) => capabilityToExprProperty(c.name) === data.config.property,
    );
  });

  const editor = getGraphEditorContext();
  const expressionError = $derived(editor.expressionError(id));
  const validationError = $derived(
    editor.deferValidation(id) ? null : validateConditionConfig(data.config),
  );
  const INVALID_CLS = "border-destructive ring-2 ring-destructive/40";
</script>

<fieldset disabled={data.readOnly} class="min-w-0 space-y-2 border-0 p-0">
  {#if data.config.mode !== "macro"}
    <HiveOptionSelect
      onemptyblur={() => editor.showValidation(id)}
      size="sm"
      value={data.config.mode}
      placeholder={m.automation_node_select_condition({}, messageOptions)}
      options={modes}
      selectedFallback={data.config.mode === "custom"
        ? {
            value: "custom",
            label: m.automation_condition_custom({}, messageOptions),
            description: m.automation_condition_custom_description({}, messageOptions),
          }
        : null}
      disabled={data.readOnly}
      invalid={validationError?.field === "mode"}
      onchange={handleModeChange}
    />
  {/if}

  {#if data.config.mode === "time_window"}
    <div class="grid gap-1.5">
      <span class="text-[10px] text-muted-foreground"
        >{m.automation_node_after({}, messageOptions)}</span
      >
      <div class="flex gap-1">
        <NumberInput
          value={data.config.afterHour ?? null}
          onValueChange={(v) => update({ afterHour: v ?? undefined })}
          min={0}
          max={23}
          placeholder={m.common_time_hour_placeholder({}, messageOptions)}
          class="text-xs"
          ariaLabel={m.automation_node_after_hour({}, messageOptions)}
        />
        <span class="flex items-center text-xs text-muted-foreground">:</span>
        <NumberInput
          value={data.config.afterMinute ?? null}
          onValueChange={(v) => update({ afterMinute: v ?? undefined })}
          min={0}
          max={59}
          placeholder={m.common_time_minute_placeholder({}, messageOptions)}
          class="text-xs"
          ariaLabel={m.automation_node_after_minute({}, messageOptions)}
        />
      </div>
    </div>
    <div class="grid gap-1.5">
      <span class="text-[10px] text-muted-foreground"
        >{m.automation_node_before({}, messageOptions)}</span
      >
      <div class="flex gap-1">
        <NumberInput
          value={data.config.beforeHour ?? null}
          onValueChange={(v) => update({ beforeHour: v ?? undefined })}
          min={0}
          max={23}
          placeholder={m.common_time_hour_placeholder({}, messageOptions)}
          class="text-xs"
          ariaLabel={m.automation_node_before_hour({}, messageOptions)}
        />
        <span class="flex items-center text-xs text-muted-foreground">:</span>
        <NumberInput
          value={data.config.beforeMinute ?? null}
          onValueChange={(v) => update({ beforeMinute: v ?? undefined })}
          min={0}
          max={59}
          placeholder={m.common_time_minute_placeholder({}, messageOptions)}
          class="text-xs"
          ariaLabel={m.automation_node_before_minute({}, messageOptions)}
        />
      </div>
    </div>
  {:else if data.config.mode === "weekday"}
    <div class="flex gap-0.5">
      {#each weekdayFullNames as day, i (day)}
        <button
          type="button"
          class="flex-1 rounded px-0 py-0.5 text-[10px] font-medium transition-colors {(
            data.config.weekdays ?? []
          ).includes(day)
            ? 'bg-automation-condition text-primary-foreground'
            : 'bg-muted text-muted-foreground hover:bg-muted/80'}"
          onclick={() => toggleWeekday(day)}
        >
          {weekdayShort[i]}
        </button>
      {/each}
    </div>
  {:else if data.config.mode === "device_state"}
    <HiveSelectAutocomplete
      items={targetItems}
      value={selectedTargetKey}
      selectedFallback={selectedTargetFallback}
      getValue={targetKey}
      getLabel={(t) => t.name}
      placeholder={m.automation_node_select_target({}, messageOptions)}
      size="sm"
      separatedItems
      disabled={data.readOnly}
      class={validationError?.field === "target" ? `text-xs ${INVALID_CLS}` : "text-xs"}
      onchange={(v) => handleTargetChange(v)}
    >
      {#snippet renderSelected(t: TargetItem)}
        <span class="truncate {t.removed ? 'text-muted-foreground' : ''}">{t.name}</span>
        {#if t.removed}
          <Badge variant="outline" class="text-[10px] py-0 shrink-0 text-muted-foreground"
            >{m.automation_node_removed({}, messageOptions)}</Badge
          >
        {:else if t.kind === "device" && t.deviceType}
          <HiveChip type={t.deviceType} class="text-[10px] py-0 shrink-0" />
        {:else}
          <Badge variant="secondary" class="text-[10px] py-0 shrink-0">{chipLabel(t.kind)}</Badge>
        {/if}
      {/snippet}
      {#snippet item(t: TargetItem)}
        {#if t.kind === "device" && t.deviceType}
          <DeviceOptionRow name={t.name} deviceType={t.deviceType} roomLabel={t.roomLabel} />
        {:else}
          <span class="flex w-full items-center gap-1.5 overflow-hidden">
            <span class="truncate">{t.name}</span>
            <Badge variant="secondary" class="ml-auto shrink-0 py-0 text-[10px]"
              >{chipLabel(t.kind)}</Badge
            >
          </span>
        {/if}
      {/snippet}
    </HiveSelectAutocomplete>

    {#if data.config.targetId}
      <HiveSelectAutocomplete
        items={availableCapabilities}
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
    {/if}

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
            placeholder={m.automation_node_value_placeholder({}, messageOptions)}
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
              const t = e.target as HTMLInputElement;
              update({ value: t.value });
            }}
            placeholder={m.automation_node_value_placeholder({}, messageOptions)}
            class="text-xs"
            aria-invalid={validationError?.field === "value" ? "true" : undefined}
          />
        </div>
      {/if}
    {/if}
  {:else if data.config.mode === "custom"}
    <Input
      value={data.config.customExpr ?? ""}
      oninput={(e) => {
        const t = e.target as HTMLInputElement;
        update({ customExpr: t.value });
      }}
      placeholder={m.automation_node_custom_expression_placeholder({}, messageOptions)}
      class="text-xs font-mono"
      aria-invalid={expressionError || validationError?.field === "customExpr" ? "true" : undefined}
    />
  {/if}

  {#if expressionError}
    <FieldError message={expressionError} />
  {:else if validationError && !data.readOnly}
    <FieldError message={automationValidationMessage(validationError.code)} />
  {/if}
  <div class="flex items-center gap-2 pt-2">
    <Switch
      id={`${id}-negate`}
      checked={data.config.negate ?? false}
      disabled={data.readOnly}
      onCheckedChange={(negate) => update({ negate })}
    />
    <label for={`${id}-negate`} class="text-xs"
      >{m.automation_condition_invert({}, messageOptions)}</label
    >
  </div>
</fieldset>
