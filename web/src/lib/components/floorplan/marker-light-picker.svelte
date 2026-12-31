<script lang="ts">
  import { onDestroy } from "svelte";
  import { getContextClient } from "@urql/svelte";
  import LightColorPicker from "$lib/components/light-color-picker.svelte";
  import { Popover, PopoverContent, PopoverTrigger } from "$lib/components/ui/popover";
  import { tintCardBg, type RGB } from "$lib/device-tint";
  import { compatibleEffects } from "$lib/effect-controls";
  import { CommandTargetType, type Device, type DeviceState } from "$lib/gql/graphql";
  import { commitGroupBrightness, commitGroupColor, commitGroupTemp } from "$lib/group-commands";
  import { m } from "$lib/i18n/messages";
  import { markPopoverDismissed } from "$lib/popover-guard";
  import { isLightControlDevice } from "$lib/stores/devices";
  import { capabilityUnion, hasCapability } from "$lib/target-resolve";
  import { flushThrottle, throttle, type Throttle } from "$lib/throttle";

  interface Props {
    type: "device" | "group";
    id: string;
    name: string;
    devices: Device[];
    tintBase: string | null;
    activePicker: symbol | null;
    onpreviewstate?: (partial: Partial<DeviceState>) => void;
  }

  let {
    type,
    id,
    name,
    devices,
    tintBase,
    activePicker = $bindable(),
    onpreviewstate,
  }: Props = $props();
  const client = getContextClient();
  const owner = Symbol();
  const lights = $derived(devices.filter(isLightControlDevice));
  const caps = $derived(capabilityUnion(lights));
  const hasColor = $derived(hasCapability(caps, "color"));
  const hasColorTemp = $derived(hasCapability(caps, "color_temp"));
  const hasPicker = $derived(
    lights.some((d) => d.available && !d.disabled) &&
      (hasColor ||
        hasColorTemp ||
        (lights.length === 1 && hasCapability(caps, "multizone")) ||
        compatibleEffects(lights).length > 0),
  );
  const target = $derived(
    type === "group" && lights.length === devices.length
      ? { targetType: CommandTargetType.Group, targetId: id }
      : undefined,
  );
  const lit = $derived(type === "device" ? lights : lights.filter((d) => d.state?.on));

  const timer: Throttle = { lastSent: 0, trailing: null };
  let pending: (() => void) | undefined;

  function send() {
    pending?.();
    pending = undefined;
  }

  function preview(state: Partial<DeviceState>, commit: () => void) {
    onpreviewstate?.(state);
    pending = commit;
    throttle(timer, send);
  }

  function commitPending() {
    if (!pending) return;
    flushThrottle(timer);
    send();
  }

  function changeOpen(open: boolean) {
    if (open) activePicker = owner;
    else if (activePicker === owner) activePicker = null;
  }

  $effect(() => {
    if (!hasPicker && activePicker === owner) changeOpen(false);
  });

  onDestroy(() => {
    flushThrottle(timer);
    changeOpen(false);
  });
</script>

{#if hasPicker}
  <foreignObject x="7" y="-21" width="18" height="18">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <span
      onpointerdown={(e: PointerEvent) => e.stopPropagation()}
      onpointerup={(e: PointerEvent) => e.stopPropagation()}
    >
      <Popover
        bind:open={() => activePicker === owner, changeOpen}
        onOpenChange={(open) => {
          if (!open) markPopoverDismissed();
        }}
      >
        <PopoverTrigger>
          {#snippet child({ props })}
            <button
              type="button"
              {...props}
              class="block size-3.5 rounded-full ring-1 ring-border outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring"
              style="background: {tintBase ? tintCardBg(tintBase, 70) : 'var(--muted)'}"
              aria-label={m.room_adjust_color({ name })}
            ></button>
          {/snippet}
        </PopoverTrigger>
        <PopoverContent
          class="w-72 p-3"
          align="start"
          collisionPadding={8}
          onCloseAutoFocus={(event) => {
            if (activePicker !== null && activePicker !== owner) event.preventDefault();
          }}
        >
          <LightColorPicker
            target={{ type, id, devices: lights }}
            color={lit.find((d) => d.state?.color)?.state?.color ?? null}
            colorTemp={lit.find((d) => d.state?.colorTemp != null)?.state?.colorTemp ?? null}
            {hasColor}
            {hasColorTemp}
            hasBrightness={lights.some((d) => d.state?.brightness != null)}
            brightness={lit.find((d) => d.state?.brightness != null)?.state?.brightness ?? null}
            oncolorchange={(c: RGB) =>
              preview({ color: { ...c, x: 0, y: 0 }, colorTemp: null, zones: null, on: true }, () =>
                commitGroupColor(client, lights, c, target),
              )}
            ontempchange={(colorTemp) =>
              preview({ colorTemp, color: null, zones: null, on: true }, () =>
                commitGroupTemp(client, lights, colorTemp, target),
              )}
            onbrightnesschange={(brightness) =>
              preview({ brightness, on: brightness > 0 }, () =>
                commitGroupBrightness(client, lights, brightness, target),
              )}
            oncommit={commitPending}
          />
        </PopoverContent>
      </Popover>
    </span>
  </foreignObject>
{/if}
