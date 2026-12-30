<script lang="ts">
  import type { Snippet } from "svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import type { PatternInput } from "$lib/gql/graphql";
  import { patternMotions } from "$lib/pattern";
  import NumberInput from "./number-input.svelte";
  import { Select, SelectContent, SelectItem, SelectTrigger } from "./ui/select/index.js";
  import { Slider } from "./ui/slider/index.js";
  import { Switch } from "./ui/switch/index.js";

  let { pattern = $bindable(), animated }: { pattern: PatternInput; animated: boolean } = $props();
  const opts = $derived(locale.messageOptions());
  const motions = $derived(patternMotions());
  const paths = $derived({ path: m.pattern_path({}, opts), sweep: m.pattern_sweep({}, opts) });
</script>

{#snippet reveal(open: boolean, content: Snippet)}
  <div
    class={[
      "grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
    ]}
    inert={!open}
    aria-hidden={!open}
  >
    <div class="min-h-0 overflow-clip [overflow-clip-margin:4px]">
      <div class="pt-4">{@render content()}</div>
    </div>
  </div>
{/snippet}

{#if animated}
  <section class="rounded-lg bg-card p-4 shadow-card">
    <h2 class="mb-4 text-base font-semibold">{m.pattern_motion({}, opts)}</h2>
    <Select type="single" bind:value={pattern.motion}>
      <SelectTrigger aria-label={m.pattern_motion({}, opts)} class="w-full"
        >{motions[pattern.motion as keyof typeof motions]}</SelectTrigger
      >
      <SelectContent>
        {#each Object.entries(motions) as [key, title]}
          <SelectItem value={key}>{title}</SelectItem>
        {/each}
      </SelectContent>
    </Select>
    {#snippet cycle()}
      <label class="flex items-center justify-between gap-2">
        {m.pattern_cycle({}, opts)}
        <NumberInput
          class="w-20 text-right tabular-nums"
          value={pattern.speed}
          min={0.1}
          max={3600}
          allowDecimal
          onValueChange={(v) => (pattern.speed = v ?? 12)}
        />
      </label>
    {/snippet}
    {@render reveal(pattern.motion !== "static", cycle)}
    {#snippet width()}
      <div class="grid gap-2">
        <div class="flex items-center justify-between">
          {m.pattern_width({}, opts)}
          <span class="text-muted-foreground tabular-nums">{Math.round(pattern.width * 100)}%</span>
        </div>
        <Slider
          type="single"
          class="h-5"
          aria-label={m.pattern_width({}, opts)}
          min={0.01}
          max={1}
          step={0.01}
          bind:value={pattern.width}
        />
      </div>
    {/snippet}
    {@render reveal(["chase", "expand", "bounce"].includes(pattern.motion), width)}
  </section>

  <section class="rounded-lg bg-card p-4 shadow-card">
    <h2 class="mb-4 text-base font-semibold">{m.pattern_layout({}, opts)}</h2>
    <Select type="single" bind:value={pattern.arrangement}>
      <SelectTrigger aria-label={m.pattern_layout({}, opts)} class="w-full"
        >{paths[pattern.arrangement as keyof typeof paths]}</SelectTrigger
      >
      <SelectContent>
        {#each Object.entries(paths) as [key, title]}
          <SelectItem value={key}>{title}</SelectItem>
        {/each}
      </SelectContent>
    </Select>
    {#snippet angle()}
      <label class="flex items-center justify-between gap-2">
        {m.pattern_angle({}, opts)}
        <NumberInput
          class="w-20 text-right tabular-nums"
          min={0}
          max={360}
          value={pattern.angle}
          onValueChange={(v) => (pattern.angle = v ?? 0)}
        />
      </label>
    {/snippet}
    {@render reveal(pattern.arrangement === "sweep", angle)}
    <div class="mt-4 grid gap-4">{@render transforms()}</div>
  </section>
{:else}
  <div class="grid gap-3 border-t border-border pt-3">
    {@render transforms()}
  </div>
{/if}

{#snippet transforms()}
  <label class="flex items-center justify-between gap-2">
    {m.pattern_repeat({}, opts)}
    <NumberInput
      class="w-20 text-right tabular-nums"
      min={1}
      max={128}
      value={pattern.repeat}
      onValueChange={(v) => (pattern.repeat = v ?? 1)}
    />
  </label>
  <label class="flex items-center justify-between gap-2"
    >{m.pattern_reverse({}, opts)}<Switch bind:checked={pattern.reverse} /></label
  >
  <label class="flex items-center justify-between gap-2"
    >{m.pattern_mirror({}, opts)}<Switch bind:checked={pattern.mirror} /></label
  >
{/snippet}
