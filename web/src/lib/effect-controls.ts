import { get } from "svelte/store";
import type { Client } from "@urql/svelte";
import { toast } from "svelte-sonner";
import { graphql } from "$lib/gql";
import { EffectKind, NativeEffectRunStatus } from "$lib/gql/graphql";
import type { EffectSummary } from "$lib/effect-editable";

import { effectsStore, type Effect } from "$lib/stores/effects.svelte";
import { controlIntents } from "$lib/stores/control-intents.svelte";
import {
  deviceStore,
  isLightControlDevice,
  isRuntimeEnabledDevice,
  type Device,
} from "$lib/stores/devices";
import type { TargetKind } from "$lib/target-resolve";
import { frame } from "$lib/pattern";
import { compareLocalized, formatList } from "$lib/i18n/format";
import { entityDisplayName } from "$lib/utils";
import { m } from "$lib/i18n/messages";
import { locale } from "$lib/i18n/locale.svelte";
import { auth } from "$lib/stores/auth.svelte";

export type EffectPickerSelection =
  { kind: "timeline"; effectId: string } | { kind: "native"; nativeName: string };

export interface EffectTarget {
  type: TargetKind;
  id: string;
}

export function supportsSavedEffect(
  device: Device,
  caps: readonly string[],
  effect?: Effect,
): boolean {
  if (effect?.pattern)
    return (
      isLightControlDevice(device) &&
      device.capabilities.some(
        (c) => c.canSet && ["color", "brightness", "color_temp"].includes(c.name),
      )
    );
  if (!caps.every((name) => device.capabilities.some((c) => c.canSet && c.name === name)))
    return false;
  return (
    !effect ||
    effect.tracks.every((t) =>
      t.clips.every((clip) => {
        const name = clip.config.nativeEffect?.name;
        return (
          !name ||
          effectsStore.nativeOptions.some(
            (o) => o.name === name && o.eligibleDeviceIds.includes(device.id),
          )
        );
      }),
    )
  );
}

export function effectSelection(effect: EffectSummary): EffectPickerSelection {
  return effect.kind === EffectKind.Native && effect.nativeName
    ? { kind: "native", nativeName: effect.nativeName }
    : { kind: "timeline", effectId: effect.id };
}

export function effectName(effect: EffectSummary): string {
  return effect.kind === EffectKind.Native ? effect.name : entityDisplayName("effect", effect);
}

export function compatibleEffects(devices: Device[]): EffectSummary[] {
  if (auth.isGuest()) return [];
  const lights = devices.filter((d) => isRuntimeEnabledDevice(d) && isLightControlDevice(d));
  if (!lights.length) return [];
  const saved = effectsStore.items.filter(
    (e) =>
      (e.pattern || e.tracks.some((t) => t.clips.length)) &&
      lights.some((d) => supportsSavedEffect(d, e.requiredCapabilities, e)),
  );
  const native = effectsStore.nativeOptions
    .filter((o) => lights.some((d) => o.eligibleDeviceIds.includes(d.id)))
    .map((o) => ({
      id: "native:" + o.name,
      name: o.displayName,
      nativeName: o.name,
      kind: EffectKind.Native,
      loop: false,
      requiredCapabilities: [],
    }));
  const order = (a: EffectSummary, b: EffectSummary) =>
    compareLocalized(effectName(a), effectName(b));
  return [...saved.sort(order), ...native.sort(order)];
}

const RUN_EFFECT = graphql(`
  mutation RunEffect($effectId: ID!, $targetType: String!, $targetId: ID!) {
    runEffect(effectId: $effectId, targetType: $targetType, targetId: $targetId) {
      id
    }
  }
`);

const RUN_NATIVE_EFFECT = graphql(`
  mutation RunNativeEffect($nativeName: String!, $targetType: String!, $targetId: ID!) {
    runNativeEffect(nativeName: $nativeName, targetType: $targetType, targetId: $targetId) {
      runId
      devices {
        deviceId
        status
      }
    }
  }
`);

const STOP_EFFECT = graphql(`
  mutation StopLightEffect($targetType: String!, $targetId: ID!) {
    stopEffect(targetType: $targetType, targetId: $targetId)
  }
`);

export async function stopEffect(client: Client, target: EffectTarget) {
  const result = await client
    .mutation(STOP_EFFECT, { targetType: target.type, targetId: target.id })
    .toPromise();
  if (result.error) toast.error(m.effects_stop_failed({}, locale.messageOptions()));
}

export async function runEffect(
  client: Client,
  target: EffectTarget,
  selection: EffectPickerSelection,
): Promise<boolean> {
  const variables = { targetType: target.type, targetId: target.id };
  if (selection.kind === "native") {
    const result = await client
      .mutation(RUN_NATIVE_EFFECT, { ...variables, nativeName: selection.nativeName })
      .toPromise();
    if (result.error) {
      toast.error(m.effects_start_failed({}, locale.messageOptions()));
      return false;
    }
    const devices = result.data?.runNativeEffect.devices ?? [];
    const confirmed = devices.filter(
      (device) => device.status === NativeEffectRunStatus.Confirmed,
    ).length;
    const unsupported = devices.filter(
      (device) => device.status === NativeEffectRunStatus.Unsupported,
    ).length;
    const unconfirmed = devices.filter(
      (device) => device.status === NativeEffectRunStatus.Unconfirmed,
    ).length;
    if (confirmed === devices.length && devices.length > 0) return true;
    if (confirmed > 0) {
      const details = [
        unsupported > 0
          ? m.effects_unsupported_count({ count: unsupported }, locale.messageOptions())
          : "",
        unconfirmed > 0
          ? m.effects_unconfirmed_count({ count: unconfirmed }, locale.messageOptions())
          : "",
      ].filter(Boolean);
      toast.warning(
        m.effects_started_partial({ confirmed, total: devices.length }, locale.messageOptions()),
        { description: formatList(details) },
      );
    } else if (unsupported === devices.length && devices.length > 0) {
      toast.error(m.effects_target_unsupported({}, locale.messageOptions()));
      return false;
    } else {
      toast.warning(m.effects_no_confirmation({}, locale.messageOptions()), {
        description:
          unsupported > 0
            ? m.effects_unsupported_count({ count: unsupported }, locale.messageOptions())
            : undefined,
      });
    }

    return true;
  }
  const effectId = selection.effectId;
  const pattern = effectsStore.byId.get(effectId)?.pattern;
  const device = target.type === "device" ? get(deviceStore)[target.id] : undefined;
  const count = device?.capabilities.find((c) => c.name === "multizone")?.valueMax;
  let success = false;
  const start = async () => {
    const result = await client.mutation(RUN_EFFECT, { ...variables, effectId }).toPromise();
    success = !!result.data?.runEffect.id && !result.error;
    if (!success) toast.error(m.effects_start_failed({}, locale.messageOptions()));
    return result;
  };
  if (pattern && device && count) {
    await controlIntents.zones(
      device,
      frame(pattern, count),
      pattern.motion !== "static",
      start,
      () => deviceStore.refresh(client),
    );
  } else {
    await start();
  }
  return success;
}
