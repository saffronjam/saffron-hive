<script lang="ts" module>
  export interface DescribedOption<T extends string = string> {
    value: T;
    label: string;
    description: string;
  }
</script>

<script lang="ts" generics="T extends string">
  import Check from "@lucide/svelte/icons/check";
  import HiveSelectAutocomplete from "$lib/components/hive-select-autocomplete.svelte";
  import { cn } from "$lib/utils";

  interface Props {
    labelledBy?: string;
    value: T;
    size?: "sm" | "default";
    placeholder: string;
    options: readonly DescribedOption<T>[];
    selectedFallback?: DescribedOption<T> | null;
    disabled?: boolean;
    invalid?: boolean;
    onemptyblur?: () => void;
    onchange: (value: T) => void;
  }

  let {
    labelledBy,
    size = "default",
    value,
    placeholder,
    options,
    selectedFallback = null,
    disabled = false,
    invalid = false,
    onemptyblur,
    onchange,
  }: Props = $props();
  const items = $derived([...options]);
</script>

<HiveSelectAutocomplete
  {labelledBy}
  {items}
  {value}
  {selectedFallback}
  getValue={(option) => option.value}
  getLabel={(option) => option.label}
  {placeholder}
  {size}
  {disabled}
  separatedItems
  popoverContentClass={size === "sm" ? "w-[22rem]" : undefined}
  class={cn(size === "sm" && "text-xs", invalid && "border-destructive ring-2 ring-destructive/40")}
  onblur={() => {
    if (!value) onemptyblur?.();
  }}
  onchange={(key) => {
    const option = items.find((item) => item.value === key);
    if (option) onchange(option.value);
  }}
>
  {#snippet item(option: DescribedOption<T>)}
    <span class="relative grid min-w-0 gap-0.5 pr-7">
      <span class="text-sm text-foreground">{option.label}</span>
      <span class="text-xs font-normal text-muted-foreground">{option.description}</span>
      {#if option.value === value}
        <Check class="absolute right-0 top-1/2 size-4 -translate-y-1/2" />
      {/if}
    </span>
  {/snippet}
</HiveSelectAutocomplete>
