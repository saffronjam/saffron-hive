<script lang="ts">
  import {
    ActivityComparison as Op,
    type ActivityCondition,
    type ActivityField,
  } from "$lib/gql/graphql";
  import { Popover, PopoverTrigger, PopoverContent } from "$lib/components/ui/popover";
  import { Select, SelectTrigger, SelectContent, SelectItem } from "$lib/components/ui/select";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import NumberInput from "$lib/components/number-input.svelte";
  import { ChartNoAxesCombined, Plus } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { me } from "$lib/stores/me.svelte";
  import {
    activityComparisonLabels,
    activityConditionLabel,
    activityFieldLabel,
    activityValue,
    activityUnit,
    isTemperature,
  } from "$lib/i18n/activity";
  import { temperatureValue } from "$lib/sensor-format";

  let {
    fields,
    condition,
    adding = false,
    onchange,
  }: {
    fields: ActivityField[];
    condition?: ActivityCondition;
    adding?: boolean;
    onchange: (c?: ActivityCondition) => void;
  } = $props();
  const o = $derived(locale.messageOptions());
  let open = $state(false);
  let field = $state("");
  let op = $state<Op>(Op.Any);
  let number = $state<number | null>(null);
  let text = $state("");
  const kind = $derived(fields.find((f) => f.name === field)?.kind);
  const labels = $derived(activityComparisonLabels());
  const ops = $derived([
    Op.Any,
    Op.Eq,
    Op.Ne,
    ...(kind === "number" ? [Op.Gt, Op.Gte, Op.Lt, Op.Lte] : [Op.Enter]),
  ]);
  function choose(name: string) {
    field = name;
    op = kind === "number" ? Op.Any : Op.Eq;
    number = null;
    text = kind === "boolean" ? (field === "contact" ? "false" : "true") : "";
  }
  function edit() {
    choose(condition?.field ?? fields[0]?.name ?? "");
    if (!condition) return;
    op = condition.comparison;
    if (op === Op.Any) return;
    if (kind === "number") {
      const n = Number(condition.values[0]);
      number =
        field === "brightness"
          ? Number(((n * 100) / 254).toFixed(2))
          : isTemperature(field)
            ? Number(temperatureValue(n, me.user?.temperatureUnit ?? "celsius").toFixed(6))
            : n;
    } else text = condition.values.join(", ");
  }
  const values = $derived.by(() => {
    if (op === Op.Any) return [];
    if (kind === "number") {
      if (number === null) return [];
      if (field === "brightness") {
        const threshold = (number * 254) / 100;
        return [
          String(
            op === Op.Eq || op === Op.Ne ? Math.round(threshold) : Number(threshold.toFixed(6)),
          ),
        ];
      }
      return [
        String(
          isTemperature(field) && me.user?.temperatureUnit === "fahrenheit"
            ? (number - 32) / 1.8
            : number,
        ),
      ];
    }
    return text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  });
  const valid = $derived(!!kind && (op === Op.Any || values.length > 0));
  function apply() {
    if (!valid) return;
    onchange({ field, comparison: op, values });
    open = false;
  }
</script>

<Popover
  bind:open
  onOpenChange={(v) => {
    if (v) edit();
  }}
>
  <PopoverTrigger>
    {#snippet child({ props })}
      <Button {...props} variant={condition ? "secondary" : "outline"} size="sm" class="max-w-full">
        {#if adding}
          <Plus />{m.activity_query_add({}, o)}
        {:else}
          <ChartNoAxesCombined />
          {#if condition}
            <span class="truncate">{activityConditionLabel(condition)}</span>
          {:else}
            {m.activity_query_field({}, o)}
          {/if}
        {/if}
      </Button>
    {/snippet}
  </PopoverTrigger>
  <PopoverContent class="grid w-72 gap-3" align="start">
    <Select type="single" value={field} onValueChange={choose}>
      <SelectTrigger aria-label={m.activity_query_field({}, o)} class="w-full"
        >{activityFieldLabel(field)}</SelectTrigger
      >
      <SelectContent>
        {#each fields as f}
          <SelectItem value={f.name} label={activityFieldLabel(f.name)}
            >{activityFieldLabel(f.name)}</SelectItem
          >
        {/each}
      </SelectContent>
    </Select>
    <Select type="single" value={op} onValueChange={(v) => (op = v as Op)}>
      <SelectTrigger aria-label={m.activity_query_comparison({}, o)} class="w-full"
        >{labels[op]}</SelectTrigger
      >
      <SelectContent>
        {#each ops as key}
          <SelectItem value={key} label={labels[key]}>{labels[key]}</SelectItem>
        {/each}
      </SelectContent>
    </Select>
    {#if op !== Op.Any}
      {#if kind === "boolean"}
        <Select type="single" value={text} onValueChange={(v) => (text = v)}>
          <SelectTrigger aria-label={m.automation_change_value({}, o)} class="w-full"
            >{values.map((v) => activityValue(field, v)).join(", ") ||
              m.automation_change_value({}, o)}</SelectTrigger
          >
          <SelectContent>
            {#each ["true", "false"] as v}
              <SelectItem value={v} label={activityValue(field, v)}
                >{activityValue(field, v)}</SelectItem
              >
            {/each}
          </SelectContent>
        </Select>
      {:else if kind === "number"}
        <div class="flex items-center gap-2 text-sm">
          <NumberInput
            bind:value={number}
            live
            nullable
            allowNegative={field !== "brightness"}
            min={field === "brightness" ? 0 : undefined}
            max={field === "brightness" ? 100 : undefined}
            allowDecimal
            ariaLabel={m.automation_change_value({}, o)}
          />{field === "brightness" ? "%" : activityUnit(field)}
        </div>
      {:else}
        <Input bind:value={text} placeholder={m.automation_change_value({}, o)} />
      {/if}
    {/if}
    <div class="flex justify-end gap-2">
      {#if condition}<Button
          variant="ghost"
          size="sm"
          onclick={() => {
            onchange();
            open = false;
          }}>{m.common_clear({}, o)}</Button
        >{/if}
      <Button size="sm" disabled={!valid} onclick={apply}>{m.device_apply({}, o)}</Button>
    </div>
  </PopoverContent>
</Popover>
