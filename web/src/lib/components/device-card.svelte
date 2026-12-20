<script lang="ts">
  import { getContextClient } from "@urql/svelte";
  import { onDestroy } from "svelte";
  import { commitGroupBrightness } from "$lib/group-commands";
  import { controlIntents } from "$lib/stores/control-intents.svelte";
  import { type Device } from "$lib/stores/devices";
  import {
    aggregateSensorReadings,
    brightnessToTintStrength,
    deviceTintBase,
    tintIconGradient,
  } from "$lib/device-tint";
  import { Card, CardContent, CardHeader } from "$lib/components/ui/card/index.js";
  import IconCell from "$lib/components/table-cells/icon-cell.svelte";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import { deviceIcon, deviceDisplayName } from "$lib/utils";
  import { Button } from "$lib/components/ui/button/index.js";
  import BulkBrightnessSlider from "$lib/components/bulk-brightness-slider.svelte";
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "$lib/components/ui/dropdown-menu/index.js";
  import SensorHistoryPopover from "$lib/components/sensor-history-popover.svelte";
  import InlineEditName from "$lib/components/inline-edit-name.svelte";
  import DeviceQuickControls from "$lib/components/device-quick-controls.svelte";
  import DeviceActionMenu from "$lib/components/device-action-menu.svelte";
  import { me } from "$lib/stores/me.svelte";
  import {
    Ban,
    CircleCheck,
    EllipsisVertical,
    Pencil,
    Plus,
    TextCursorInput,
    Trash2,
    Undo2,
  } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface MembershipChip {
    id: string;
    name: string;
    icon?: string | null;
  }

  interface Props {
    device: Device;
    roomChips?: MembershipChip[];
    groupChips?: MembershipChip[];
    onrename: (id: string, newName: string) => void;
    oniconchange: (id: string, icon: string | null) => void;
    onAddTo: (device: Device) => void;
    ontoggleenabled: (device: Device) => void;
    ondelete: (device: Device) => void;
    onrestore: (device: Device) => void;
    /** Set from the list's mount-time snapshot, so the chip does not vanish mid-visit. */
    isNew?: boolean;
  }

  let {
    device,
    roomChips = [],
    groupChips = [],
    onrename,
    oniconchange,
    onAddTo,
    ontoggleenabled,
    ondelete,
    onrestore,
    isNew = false,
  }: Props = $props();

  let nameEditor: InlineEditName | undefined = $state();
  let localBrightness = $state<number | undefined>(undefined);
  let interacting = $state(false);
  let interactingTimer: ReturnType<typeof setTimeout> | null = null;
  const INTERACT_COOLDOWN_MS = 1500;

  function noteInteract() {
    interacting = true;
    if (interactingTimer) clearTimeout(interactingTimer);
    interactingTimer = setTimeout(() => {
      interactingTimer = null;
      interacting = false;
    }, INTERACT_COOLDOWN_MS);
  }
  $effect(() => {
    if (controlIntents.has([device], "power")) interacting = false;
  });
  onDestroy(() => {
    if (interactingTimer) clearTimeout(interactingTimer);
  });

  // Disabled and offline both mean the card is not actionable right now, so
  // they share one muted treatment. The Ban icon and the offline dot say which.
  const muted = $derived(device.disabled || device.deleted || !device.available);

  const isSensor = $derived(device.type === "sensor");
  const hasBrightness = $derived(device.state?.brightness != null);
  const actionValues = $derived(device.capabilities.find((c) => c.name === "action")?.values ?? []);

  // Closed bits-ui menus still mount their portals, so a grid of cards pays
  // for every menu nobody has opened. This menu is click-activated:
  // dormant is an identical-looking plain button, and the first click mounts
  // the real menu already open. Closing works normally from there — the
  // menu's own dismiss layer exists once it is mounted.
  let actionsMenuArmed = $state(false);
  let actionsMenuOpen = $state(false);

  function openActionsMenu() {
    actionsMenuArmed = true;
    actionsMenuOpen = true;
  }
  const sensorReadings = $derived(
    isSensor
      ? aggregateSensorReadings([device], me.user?.temperatureUnit ?? "celsius", {
          includeGeneralContact: true,
        })
      : [],
  );
  const displayDevice = $derived(controlIntents.device(device));
  const tintDevice = $derived(
    interacting && localBrightness !== undefined
      ? {
          ...displayDevice,
          state: { ...displayDevice.state, on: true, brightness: localBrightness },
        }
      : displayDevice,
  );
  const tintColor = $derived(device.disabled || device.deleted ? null : deviceTintBase(tintDevice));
  const tintStrength = $derived.by(() => {
    if (!tintDevice.state?.on) return 0;
    return hasBrightness ? brightnessToTintStrength(tintDevice.state?.brightness ?? 0) : 1;
  });
  const cardStyle = $derived(
    tintColor ? `--tint-color: ${tintColor}; --tint-strength: ${tintStrength}` : "",
  );
  const iconGradient = $derived(tintIconGradient(tintColor ? [tintColor] : []));
  const mutedTextClass = $derived(tintColor ? "text-foreground/70" : "text-muted-foreground");

  const client = getContextClient();

  const hasSensorReading = $derived(sensorReadings.length > 0);
</script>

<Card
  size="sm"
  class="h-full min-h-28 transition-all {isNew ? 'ring-new' : 'hover:shadow-card-hover'} {tintColor
    ? 'tint-1'
    : ''} {muted ? 'opacity-60' : ''}"
  style={cardStyle}
>
  <CardHeader>
    <div class="flex items-center justify-between gap-2">
      <div class="flex min-w-0 flex-1 items-center gap-2">
        <IconCell
          value={device.icon}
          onselect={(icon) => oniconchange(device.id, icon)}
          fallback={deviceIcon(device.type, device.roles.contact)}
          size="sm"
          iconClass="size-4 {mutedTextClass}"
          tintBackground={iconGradient}
          tintVisible={tintDevice.state?.on !== true}
        />
        <InlineEditName
          bind:this={nameEditor}
          href={`/devices/${device.id}`}
          name={deviceDisplayName(device)}
          entityType="device"
          entityId={device.id}
          onsave={(newName) => onrename(device.id, newName)}
        />
        {#if device.deleted}
          <Trash2
            class="size-3.5 shrink-0 text-muted-foreground"
            title={m.field_deleted({}, locale.messageOptions())}
            aria-label={m.field_deleted({}, locale.messageOptions())}
          />
        {:else if device.disabled}
          <Ban
            class="size-3.5 shrink-0 text-muted-foreground"
            title={m.field_disabled({}, locale.messageOptions())}
            aria-label={m.field_disabled({}, locale.messageOptions())}
          />
        {:else if !device.available}
          <HiveChip type="offline" label={m.devices_offline({}, locale.messageOptions())} />
        {/if}
      </div>
      <div class="flex shrink-0 items-center gap-1">
        {#if !device.disabled && !device.deleted}
          <DeviceQuickControls {device} />
        {/if}
        <DeviceActionMenu
          deviceId={device.id}
          name={deviceDisplayName(device)}
          actions={actionValues}
          disabled={device.disabled || device.deleted}
        />
        {#if !actionsMenuArmed}
          {@render actionsButton({ onclick: openActionsMenu })}
        {:else}
          <DropdownMenu bind:open={actionsMenuOpen}>
            <DropdownMenuTrigger class="inline-flex h-8 items-center">
              {@render actionsButton({})}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                {#snippet child({ props })}
                  <a href={`/devices/${device.id}`} {...props}>
                    <Pencil class="size-4" />
                    {m.common_edit({}, locale.messageOptions())}
                  </a>
                {/snippet}
              </DropdownMenuItem>
              <DropdownMenuItem onclick={() => nameEditor?.startEditing()}>
                <TextCursorInput class="size-4" />
                {m.common_rename({}, locale.messageOptions())}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {#if device.deleted}
                <DropdownMenuItem onclick={() => onrestore(device)}>
                  <Undo2 class="size-4" />
                  {m.devices_restore({}, locale.messageOptions())}
                </DropdownMenuItem>
              {:else}
                <DropdownMenuItem onclick={() => onAddTo(device)}>
                  <Plus class="size-4" />
                  {m.common_add_to({}, locale.messageOptions())}
                </DropdownMenuItem>
                <DropdownMenuItem onclick={() => ontoggleenabled(device)}>
                  {#if device.disabled}
                    <CircleCheck class="size-4" />
                    {m.common_enable({}, locale.messageOptions())}
                  {:else}
                    <Ban class="size-4" />
                    {m.common_disable({}, locale.messageOptions())}
                  {/if}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onclick={() => ondelete(device)}>
                  <Trash2 class="size-4" />
                  {m.common_delete({}, locale.messageOptions())}
                </DropdownMenuItem>
              {/if}
            </DropdownMenuContent>
          </DropdownMenu>
        {/if}
      </div>
    </div>
    {#if roomChips.length > 0 || groupChips.length > 0}
      <div class="flex flex-wrap gap-x-2 text-xs {mutedTextClass}">
        {#each roomChips as chip (chip.id)}
          <a href={`/rooms?edit=${chip.id}`} class="transition-colors hover:text-foreground">
            {chip.name}
          </a>
        {/each}
        {#each groupChips as chip (chip.id)}
          <a href={`/groups?edit=${chip.id}`} class="transition-colors hover:text-foreground">
            {chip.name}
          </a>
        {/each}
      </div>
    {/if}
  </CardHeader>
  <CardContent class="mt-auto">
    {#if hasSensorReading}
      <SensorHistoryPopover
        target={{ kind: "device", id: device.id }}
        title={deviceDisplayName(device)}
        align="end"
        triggerClass="group ml-auto block w-fit rounded focus-visible:outline-none"
      >
        <div class="flex items-center justify-end gap-3 text-sm tabular-nums">
          {#each sensorReadings as r (r.label)}
            <span
              class="flex items-center gap-1 {mutedTextClass} transition-colors group-hover:text-foreground group-focus-visible:text-foreground"
            >
              <r.icon class="size-4" />
              <span class="text-foreground">{r.value}</span>
              <span class="ml-0.5 text-xs">{r.unit}</span>
            </span>
          {/each}
        </div>
      </SensorHistoryPopover>
    {:else if hasBrightness}
      <BulkBrightnessSlider
        devices={[device]}
        bind:value={localBrightness}
        oninteract={noteInteract}
        onbrightness={(value) => {
          void commitGroupBrightness(client, [device], value);
        }}
        disabled={!device.available || device.disabled || device.deleted}
        ariaLabel={m.devices_brightness_named(
          { name: deviceDisplayName(device) },
          locale.messageOptions(),
        )}
      />
    {/if}
  </CardContent>
</Card>

{#snippet actionsButton(props: Record<string, unknown>)}
  <Button
    {...props}
    variant="ghost"
    size="icon-sm"
    aria-label={m.devices_actions({}, locale.messageOptions())}
  >
    <EllipsisVertical class="size-4" />
  </Button>
{/snippet}
