<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
  } from "$lib/components/ui/select/index.js";
  import NumberInput from "$lib/components/number-input.svelte";
  import {
    capabilityUnionForTarget,
    settableNumericCapabilities,
    type GroupLite,
    type RoomLite,
    type TargetKind,
  } from "$lib/target-resolve";
  import type { Capability, Device } from "$lib/gql/graphql";
  import CapabilityOptionRow from "./capability-option-row.svelte";
  import { historyFieldLabel } from "$lib/i18n/vocabulary";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface Props {
    target: { type: TargetKind; id: string } | null;
    value: string;
    onchange: (payload: string) => void;
    devices: Device[];
    groups: GroupLite[];
    rooms: RoomLite[];
    capabilities?: Capability[];
    disabled?: boolean;
  }

  let {
    target,
    value,
    onchange,
    devices,
    groups,
    rooms,
    capabilities,
    disabled = false,
  }: Props = $props();

  type Mode = "percent" | "absolute";

  interface Payload {
    field: string;
    delta: number;
    mode: Mode;
  }

  function parsePayload(raw: string): Payload {
    try {
      const v = JSON.parse(raw);
      if (typeof v !== "object" || v === null) return { field: "", delta: 0, mode: "percent" };
      const obj = v as Record<string, unknown>;
      const field = typeof obj.field === "string" ? obj.field : "";
      const delta = typeof obj.delta === "number" && Number.isFinite(obj.delta) ? obj.delta : 0;
      const mode: Mode = obj.mode === "absolute" ? "absolute" : "percent";
      return { field, delta, mode };
    } catch {
      return { field: "", delta: 0, mode: "percent" };
    }
  }

  function emit(next: Payload) {
    onchange(JSON.stringify(next));
  }

  const parsed = $derived(parsePayload(value));

  const settableCaps = $derived<Capability[]>(
    capabilities
      ? settableNumericCapabilities(capabilities)
      : target
        ? settableNumericCapabilities(capabilityUnionForTarget(target, devices, groups, rooms))
        : [],
  );

  function fieldLabel(name: string): string {
    return historyFieldLabel(name);
  }

  const selectedCap = $derived(settableCaps.find((c) => c.name === parsed.field) ?? null);

  $effect(() => {
    // Auto-select the sole option when there's exactly one and nothing is
    // chosen yet. Avoids a dead-end where the user is asked to pick from a
    // single-item list.
    if (!target && capabilities === undefined) return;
    if (parsed.field === "" && settableCaps.length === 1) {
      emit({ ...parsed, field: settableCaps[0].name });
    }
  });

  function setField(name: string) {
    emit({ ...parsed, field: name });
  }

  function setDelta(n: number | null) {
    emit({ ...parsed, delta: n ?? 0 });
  }

  function setMode(m: Mode) {
    emit({ ...parsed, mode: m });
  }

  const fieldSelectedLabel = $derived(
    parsed.field
      ? fieldLabel(parsed.field)
      : m.automation_change_select_field({}, locale.messageOptions()),
  );

  const rangeHint = $derived.by(() => {
    if (parsed.mode !== "absolute") return "";
    if (!selectedCap || selectedCap.valueMin == null || selectedCap.valueMax == null) return "";
    return m.automation_change_range(
      { minimum: selectedCap.valueMin, maximum: selectedCap.valueMax },
      locale.messageOptions(),
    );
  });
</script>

{#if settableCaps.length === 0}
  {#if target || capabilities !== undefined}
    <p class="text-[11px] text-muted-foreground">
      {m.automation_change_no_fields({}, locale.messageOptions())}
    </p>
  {/if}
{:else}
  <div class="space-y-2">
    <Select type="single" value={parsed.field} {disabled} onValueChange={(v) => v && setField(v)}>
      <SelectTrigger class="w-full text-sm">{fieldSelectedLabel}</SelectTrigger>
      <SelectContent>
        {#each settableCaps as c (c.name)}
          <SelectItem value={c.name}>
            <CapabilityOptionRow type={c.name} label={fieldLabel(c.name)} unit={c.unit} />
          </SelectItem>
        {/each}
      </SelectContent>
    </Select>

    <div class="flex items-center gap-1.5">
      <NumberInput
        value={parsed.delta}
        allowDecimal
        allowNegative
        ariaLabel={m.automation_change_delta({}, locale.messageOptions())}
        class="flex-1 text-xs"
        {disabled}
        onValueChange={setDelta}
      />
      <div class="flex items-center rounded-md border border-border dark:border-input">
        <Button
          type="button"
          variant={parsed.mode === "percent" ? "secondary" : "ghost"}
          size="sm"
          class="h-7 rounded-r-none border-0 px-2 text-xs"
          {disabled}
          onclick={() => setMode("percent")}
          aria-pressed={parsed.mode === "percent"}
        >
          %
        </Button>
        <Button
          type="button"
          variant={parsed.mode === "absolute" ? "secondary" : "ghost"}
          size="sm"
          class="h-7 rounded-l-none border-0 px-2 text-xs"
          {disabled}
          onclick={() => setMode("absolute")}
          aria-pressed={parsed.mode === "absolute"}
        >
          {m.automation_change_value({}, locale.messageOptions())}
        </Button>
      </div>
    </div>

    {#if rangeHint}
      <p class="text-[10px] text-muted-foreground">{rangeHint}</p>
    {/if}
  </div>
{/if}
