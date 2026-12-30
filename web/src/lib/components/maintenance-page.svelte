<script lang="ts">
  import { deviceTypeFilterOptions } from "$lib/list-helpers";
  import { page } from "$app/state";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { maintenanceStore, type MaintenanceTask } from "$lib/stores/maintenance.svelte";
  import { MaintenanceKind } from "$lib/gql/graphql";
  import { Card, CardContent, CardHeader, CardTitle } from "$lib/components/ui/card/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Separator } from "$lib/components/ui/separator/index.js";
  import HiveIcon from "$lib/components/hive-icon.svelte";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import HiveSearchbar from "$lib/components/hive-searchbar.svelte";
  import type { ChipConfig, ChipOption } from "$lib/components/hive-searchbar";
  import { delayedLoading } from "$lib/delayed-loading.svelte";
  import { createUrlSearchState } from "$lib/search-state.svelte";
  import { deviceDisplayName } from "$lib/utils";
  import { prefersReducedMotion } from "svelte/motion";
  import { CircleCheck, ExternalLink, Loader2 } from "@lucide/svelte";
  import type { Action } from "svelte/action";
  import { slide } from "svelte/transition";
  import { maintenancePresentation } from "$lib/i18n/maintenance";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { chipLabel } from "$lib/i18n/vocabulary";
  import { compareLocalized } from "$lib/i18n/format";

  interface Props {
    visible: boolean;
  }

  let { visible }: Props = $props();

  const messageOptions = $derived(locale.messageOptions());
  const groups = $derived.by<{ kind: MaintenanceKind; title: string }[]>(() => [
    { kind: MaintenanceKind.Cleaning, title: m.maintenance_group_cleaning({}, messageOptions) },
    { kind: MaintenanceKind.Battery, title: m.maintenance_group_batteries({}, messageOptions) },
    { kind: MaintenanceKind.Firmware, title: m.maintenance_group_updates({}, messageOptions) },
    { kind: MaintenanceKind.Posture, title: m.maintenance_group_posture({}, messageOptions) },
    { kind: MaintenanceKind.Storage, title: m.maintenance_group_system({}, messageOptions) },
  ]);
  const kindOptions = $derived(groups.map((group) => ({ value: group.kind, label: group.title })));
  const statusOptions = $derived.by(() => [
    { value: "online", label: m.maintenance_status_online({}, messageOptions) },
    { value: "offline", label: m.maintenance_status_offline({}, messageOptions) },
    { value: "disabled", label: m.maintenance_status_disabled({}, messageOptions) },
    { value: "system", label: m.maintenance_status_system({}, messageOptions) },
  ]);

  const searchController = createUrlSearchState({
    active: () => visible && page.url.pathname === "/maintenance",
  });
  const loader = delayedLoading(() => !maintenanceStore.hydrated);
  const masonryItem: Action<HTMLElement> = (node) => {
    const card = node.firstElementChild;
    if (!(card instanceof HTMLElement)) return;

    const measure = () => {
      const grid = node.parentElement;
      const rowGap = grid ? Number.parseFloat(getComputedStyle(grid).rowGap) || 0 : 0;
      const span = Math.ceil((card.getBoundingClientRect().height + rowGap) / (1 + rowGap));
      node.style.setProperty("--maintenance-row-span", String(span));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    return {
      destroy() {
        observer.disconnect();
      },
    };
  };

  function filterOptions(input: string, options: ChipOption[]): ChipOption[] {
    const query = input.toLowerCase();
    if (!query) return options;
    return options.filter(
      (option) =>
        option.value.toLowerCase().includes(query) || option.label.toLowerCase().includes(query),
    );
  }

  const deviceOptions = $derived.by(() => {
    const devices = new Map<string, ChipOption>();
    for (const task of maintenanceStore.items) {
      if (!task.device) continue;
      devices.set(task.device.id, {
        value: task.device.id,
        label: deviceDisplayName(task.device),
      });
    }
    return [...devices.values()].sort((a, b) => compareLocalized(a.label, b.label));
  });
  const deviceTypeOptions = $derived(
    deviceTypeFilterOptions(
      maintenanceStore.items.flatMap((task) => (task.device ? [task.device] : [])),
    ),
  );
  const searchChipConfigs = $derived.by<ChipConfig[]>(() => [
    {
      keyword: "maintenance",
      label: m.maintenance_filter_kind({}, messageOptions),
      variant: "secondary",
      options: (input) => filterOptions(input, kindOptions),
      resolveLabel: (value) => kindOptions.find((option) => option.value === value)?.label ?? null,
    },
    {
      keyword: "device",
      label: m.maintenance_filter_device({}, messageOptions),
      variant: "secondary",
      options: (input) => filterOptions(input, deviceOptions),
      resolveLabel: (value) =>
        deviceOptions.find((option) => option.value === value)?.label ?? null,
    },
    {
      keyword: "device-type",
      label: m.maintenance_filter_device_type({}, messageOptions),
      variant: "secondary",
      options: (input) => filterOptions(input, deviceTypeOptions),
      resolveLabel: (value) =>
        deviceTypeOptions.find((option) => option.value === value)?.label ?? null,
    },
    {
      keyword: "status",
      label: m.maintenance_filter_status({}, messageOptions),
      variant: "secondary",
      options: (input) => filterOptions(input, statusOptions),
      resolveLabel: (value) =>
        statusOptions.find((option) => option.value === value)?.label ?? null,
    },
  ]);

  function taskStatus(task: MaintenanceTask): string {
    if (!task.device) return "system";
    if (task.device.disabled) return "disabled";
    return task.device.available ? "online" : "offline";
  }

  const filteredTasks = $derived.by(() => {
    const kindFilters = searchController.value.chips
      .filter((chip) => chip.keyword === "maintenance")
      .map((chip) => chip.value.toUpperCase());
    const deviceFilters = searchController.value.chips
      .filter((chip) => chip.keyword === "device")
      .map((chip) => chip.value);
    const typeFilters = searchController.value.chips
      .filter((chip) => chip.keyword === "device-type")
      .map((chip) => chip.value.toLowerCase());
    const statusFilters = searchController.value.chips
      .filter((chip) => chip.keyword === "status")
      .map((chip) => chip.value.toLowerCase());
    const freeText = searchController.value.freeText.trim().toLowerCase();

    return maintenanceStore.items.filter((task) => {
      const presentation = maintenancePresentation(task);
      if (kindFilters.length > 0 && !kindFilters.includes(task.kind)) return false;
      if (deviceFilters.length > 0 && !deviceFilters.includes(task.device?.id ?? "")) return false;
      if (typeFilters.length > 0 && !typeFilters.includes(task.device?.type.toLowerCase() ?? "")) {
        return false;
      }
      if (statusFilters.length > 0 && !statusFilters.includes(taskStatus(task))) return false;
      if (freeText) {
        const deviceName = task.device
          ? deviceDisplayName(task.device)
          : m.common_brand_name({}, messageOptions);
        const haystack = [
          presentation.title,
          presentation.detail,
          presentation.action,
          task.kind,
          task.currentValue,
          task.targetValue,
          task.device?.id,
          deviceName,
          task.device?.type,
          taskStatus(task),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(freeText)) return false;
      }
      return true;
    });
  });

  $effect(() => {
    if (visible) pageHeader.breadcrumbs = [{ label: m.nav_maintenance({}, messageOptions) }];
  });

  function external(url: string): boolean {
    return url.startsWith("http://") || url.startsWith("https://");
  }
</script>

<div class="page-enter flex flex-col gap-4">
  <HiveSearchbar
    controller={searchController}
    chips={searchChipConfigs}
    placeholder={m.maintenance_search({}, messageOptions)}
    debounceMs={300}
    commitOnBlur
  />

  {#if !maintenanceStore.hydrated}
    {#if loader.visible}
      <p class="text-sm text-muted-foreground">{m.maintenance_loading({}, messageOptions)}</p>
    {/if}
  {:else if maintenanceStore.actionableCount === 0}
    <div class="rounded-lg shadow-card bg-card p-12 text-center">
      <CircleCheck class="mx-auto size-6 text-muted-foreground" />
      <p class="mt-3 text-foreground">{m.maintenance_empty({}, messageOptions)}</p>
    </div>
  {:else if filteredTasks.length === 0}
    <div class="rounded-lg shadow-card bg-card p-12 text-center">
      <p class="text-muted-foreground">{m.maintenance_no_match({}, messageOptions)}</p>
    </div>
  {:else}
    <div class="maintenance-grid">
      {#each groups as group (group.kind)}
        {@const tasks = filteredTasks.filter((task) => task.kind === group.kind)}
        {#if tasks.length > 0}
          <div class="maintenance-grid-item" use:masonryItem>
            <Card class="flex max-h-[calc(100dvh-10rem)] flex-col gap-0 overflow-hidden">
              <div class="min-h-0 flex-1 overflow-y-auto">
                <div class="sticky top-0 z-20 bg-card">
                  <CardHeader class="pb-4">
                    <div class="flex items-center justify-between gap-4 px-3">
                      <CardTitle>{group.title}</CardTitle>
                      <Button
                        variant="outline"
                        size="xs"
                        haptic="execute"
                        disabled={tasks.some((task) => maintenanceStore.isPending(task.id)) ||
                          !tasks.some((task) => task.canComplete)}
                        onclick={() =>
                          void maintenanceStore.completeMany(
                            tasks.filter((task) => task.canComplete).map((task) => task.id),
                          )}
                      >
                        {#if tasks.some((task) => maintenanceStore.isPending(task.id))}<Loader2
                            class="size-3.5 animate-spin"
                          />{/if}{m.maintenance_mark_all_done({}, messageOptions)}
                      </Button>
                    </div>
                  </CardHeader>
                  <div class="px-6"><Separator /></div>
                </div>
                <CardContent>
                  <div class="divide-y divide-border">
                    {#each tasks as task (task.id)}
                      {@const presentation = maintenancePresentation(task)}
                      <div
                        class="flex flex-col gap-3 px-3 py-5 last:pb-0 sm:flex-row sm:items-center"
                        out:slide|global={{ duration: prefersReducedMotion.current ? 0 : 200 }}
                      >
                        <div class="flex min-w-0 flex-1 items-center gap-4">
                          {#if task.device}
                            <div
                              class="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"
                            >
                              <HiveIcon
                                type={task.device.type}
                                contactRole={task.device.roles.contact}
                                iconOverride={task.device.icon}
                                class="size-5"
                              />
                            </div>
                          {/if}
                          <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                              {#if task.device}
                                <a
                                  href={`/devices/${task.device.id}`}
                                  class="font-medium hover:underline"
                                >
                                  {deviceDisplayName(task.device)}
                                </a>
                              {:else}
                                <span class="font-medium"
                                  >{m.common_brand_name({}, messageOptions)}</span
                                >
                              {/if}
                              <HiveChip type={task.kind.toLowerCase()} />
                            </div>
                            <p class="mt-1 text-sm text-muted-foreground">{presentation.detail}</p>
                            <div class="mt-3 flex items-center gap-1.5 text-sm">
                              <span>{presentation.action}</span>
                              {#if task.actionUrl}
                                <span class="text-muted-foreground">·</span>
                                <a
                                  href={task.actionUrl}
                                  target={external(task.actionUrl) ? "_blank" : undefined}
                                  rel={external(task.actionUrl) ? "noreferrer" : undefined}
                                  class="inline-flex items-center gap-1 text-primary hover:underline"
                                >
                                  {external(task.actionUrl)
                                    ? m.maintenance_open({}, messageOptions)
                                    : m.maintenance_view_device(
                                        {},
                                        messageOptions,
                                      )}{#if external(task.actionUrl)}<ExternalLink
                                      class="size-3"
                                    />{/if}
                                </a>
                              {/if}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="xs"
                          haptic="execute"
                          disabled={!task.canComplete || maintenanceStore.isPending(task.id)}
                          onclick={() => void maintenanceStore.completeOne(task.id)}
                        >
                          {#if maintenanceStore.isPending(task.id)}<Loader2
                              class="size-3.5 animate-spin"
                            />{/if}{task.kind === MaintenanceKind.Cleaning
                            ? task.context === "sensors"
                              ? m.cleaning_mark_cleaned({}, messageOptions)
                              : m.cleaning_mark_replaced({}, messageOptions)
                            : m.maintenance_mark_done({}, messageOptions)}
                        </Button>
                      </div>
                    {/each}
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        {/if}
      {/each}
    </div>
  {/if}
</div>

<style>
  .maintenance-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }

  .maintenance-grid-item {
    min-width: 0;
  }

  @media (min-width: 64rem) {
    .maintenance-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-auto-flow: row dense;
      grid-auto-rows: 1px;
    }

    .maintenance-grid-item {
      align-self: start;
      grid-row-end: span var(--maintenance-row-span, 1);
    }
  }
</style>
