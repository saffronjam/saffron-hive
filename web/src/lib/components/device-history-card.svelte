<script lang="ts">
  import HiveChip from "$lib/components/hive-chip.svelte";
  import { prefersReducedMotion } from "svelte/motion";
  import { untrack } from "svelte";
  import { Card, CardContent, CardHeader, CardTitle } from "$lib/components/ui/card/index.js";
  import type { Device } from "$lib/stores/devices";
  import { loadSessionSnapshot, saveSessionSnapshot } from "$lib/session-cache";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import StateHistoryChart, {
    DEVICE_DEFAULT_OFF_FIELDS,
    fieldLabel,
  } from "$lib/components/state-history-chart.svelte";
  import BucketResolutionSelect from "$lib/components/bucket-resolution-select.svelte";
  import DateRangePicker from "$lib/components/date-range-picker.svelte";

  let { device }: { device: Device } = $props();

  let historyCard = $state<HTMLDivElement | null>(null);
  let showHistory = $state(false);
  $effect(() => {
    if (!historyCard || showHistory) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) showHistory = true;
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(historyCard);
    return () => observer.disconnect();
  });

  let historyFrom = $state<Date>(new Date(Date.now() - 24 * 60 * 60 * 1000));
  let historyTo = $state<Date>(new Date());
  let historyBucketSeconds = $state<number>(0);

  const cacheKey = untrack(() => `device-history-size:${device.id}`);
  const size = loadSessionSnapshot<{ width: number; height: number }>(
    window.sessionStorage,
    cacheKey,
    1,
  );
  let height = $state(size?.width === window.innerWidth ? size.height : 0);

  const reserved = $derived(height ? `${height}px` : undefined);
  let placeholderElement = $state<HTMLDivElement>();

  $effect(() => {
    if (!placeholderElement && height > 0) {
      saveSessionSnapshot(window.sessionStorage, cacheKey, 1, { width: window.innerWidth, height });
    }
  });

  // Let the browser wrap the chip labels at the actual card width on a first visit.
  const fields = untrack(() =>
    Object.entries(device.state ?? {})
      .filter(
        ([key, value]) =>
          key !== "__typename" &&
          key !== "transition" &&
          key !== "cleaningStatus" &&
          (typeof value === "boolean" || typeof value === "string" || typeof value === "number"),
      )
      .sort(([a], [b]) => a.localeCompare(b)),
  );
  const lanes = fields.filter(([, value]) => typeof value !== "number");
  const plot =
    !lanes.length ||
    fields.some(([key, value]) => typeof value === "number" && !DEVICE_DEFAULT_OFF_FIELDS.has(key));
</script>

<Card bind:ref={historyCard}>
  <CardHeader class="grid-cols-1">
    <div
      class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 @min-[30rem]/card-header:grid-cols-[auto_minmax(0,1fr)]"
    >
      <CardTitle class="@min-[30rem]/card-header:col-span-full"
        >{m.device_history({}, locale.messageOptions())}</CardTitle
      >
      <BucketResolutionSelect bind:value={historyBucketSeconds} />
      <div class="col-span-full min-w-0 @min-[30rem]/card-header:col-span-1">
        <DateRangePicker bind:from={historyFrom} bind:to={historyTo} compact />
      </div>
    </div>
  </CardHeader>
  <CardContent>
    <div
      class="overflow-clip transition-[height] duration-200 ease-out motion-reduce:transition-none"
      style:height={reserved}
    >
      <div
        class="flow-root"
        class:list-view-fade={!placeholderElement && !prefersReducedMotion.current}
        bind:clientHeight={height}
      >
        <StateHistoryChart
          enabled={showHistory}
          sources={[{ kind: "device", id: device.id }]}
          from={historyFrom}
          to={historyTo}
          bucketSeconds={historyBucketSeconds > 0 ? historyBucketSeconds : undefined}
        >
          {#snippet placeholder(status)}
            <div bind:this={placeholderElement} class="relative" style:height={reserved}>
              {#if !height}
                <div class="invisible flow-root" aria-hidden="true">
                  {#if plot}<div class="h-64"></div>{/if}
                  {#if lanes.length}
                    <div class="mt-3 space-y-2">
                      {#if !plot}<div class="h-5"></div>{/if}
                      {#each lanes as [field, value] (field)}
                        <div class={typeof value === "boolean" ? "h-10" : "h-7"}></div>
                      {/each}
                    </div>
                  {/if}
                  {#if fields.length}
                    <div class="mt-2 flex flex-wrap gap-1.5">
                      {#each fields as [field] (field)}
                        <HiveChip
                          type={field}
                          label={fieldLabel(field)}
                          contactRole={device.roles.contact}
                        />
                      {/each}
                    </div>
                  {/if}
                </div>
              {/if}
              <div
                class="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground"
              >
                {@render status()}
              </div>
            </div>
          {/snippet}
        </StateHistoryChart>
      </div>
    </div>
  </CardContent>
</Card>
