<script lang="ts">
  import type { Capability, DeviceAttributeValue, DeviceState } from "$lib/stores/devices";
  import { Card, CardContent, CardHeader, CardTitle } from "$lib/components/ui/card/index.js";
  import { Separator } from "$lib/components/ui/separator/index.js";
  import { diagnosticCapabilities } from "$lib/device-configuration";
  import { historyFieldLabel, identifierLabel } from "$lib/i18n/vocabulary";
  import DeviceOutages from "./device-outages.svelte";
  import { formatTimestamp } from "$lib/time-format";
  import { me } from "$lib/stores/me.svelte";
  import { formatShortDuration, formatNumber } from "$lib/i18n/format";
  import { capabilityToExprProperty } from "$lib/components/graph/trigger-expr";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface Props {
    deviceId: string;
    capabilities: Capability[];
    attributes: DeviceAttributeValue[];
    state: DeviceState | null | undefined;
  }

  let { deviceId, capabilities, attributes, state }: Props = $props();

  /** Battery and link quality already headline the device information card. */
  const SHOWN_ELSEWHERE = new Set(["battery", "link_quality"]);

  interface Row {
    name: string;
    label: string;
    value: string;
    unit: string;
    sampledAt?: string;
  }

  const monitored = $derived(capabilities.some((c) => c.name === "missed_polls"));
  function timestamp(value: string) {
    return formatTimestamp(new Date(value), me.user?.timeFormat ?? "24h");
  }
  function format(name: string, value: unknown): string | null {
    if (name === "last_poll" && typeof value === "string") return timestamp(value);
    if (name === "device_uptime" && typeof value === "number") {
      if (value < 60) return formatShortDuration(value, "second");
      if (value < 3600) return formatShortDuration(Math.floor(value / 60), "minute");
      return (
        formatShortDuration(Math.floor(value / 3600), "hour") +
        " " +
        formatShortDuration(Math.floor(value / 60) % 60, "minute")
      );
    }
    if (typeof value === "number") return formatNumber(value, { maximumFractionDigits: 2 });
    if (typeof value === "boolean") {
      return value
        ? m.state_on({}, locale.messageOptions())
        : m.state_off({}, locale.messageOptions());
    }
    if (typeof value === "string" && value !== "") return identifierLabel(value);
    return null;
  }

  /**
   * Diagnostic readings from the generic attribute channel, plus diagnostic
   * capabilities Hive also models as typed state (such as voltage).
   */
  const rows = $derived.by((): Row[] => {
    const byCapability = new Map(attributes.map((value) => [value.capability, value]));
    const typed = (state ?? {}) as Record<string, unknown>;
    return diagnosticCapabilities(capabilities).flatMap((capability) => {
      if (SHOWN_ELSEWHERE.has(capability.name)) return [];
      const attribute = byCapability.get(capability.name);
      const raw = attribute
        ? (attribute.numberValue ?? attribute.booleanValue ?? attribute.stringValue)
        : typed[capabilityToExprProperty(capability.name)];
      const value = format(capability.name, raw);
      if (value === null) return [];
      return [
        {
          name: capability.name,
          label: historyFieldLabel(capability.name, capability.label),
          value,
          unit: capability.name === "device_uptime" ? "" : (capability.unit ?? ""),
          sampledAt: attribute?.sampledAt,
        },
      ];
    });
  });
</script>

{#if rows.length > 0 || monitored}
  <Card>
    <CardHeader>
      <CardTitle>{m.device_diagnostics({}, locale.messageOptions())}</CardTitle>
    </CardHeader>
    <CardContent>
      <dl class="space-y-3">
        {#each rows as row, index (row.name)}
          {#if index > 0}<Separator />{/if}
          <div class="flex items-center justify-between gap-4">
            <dt class="text-sm text-muted-foreground">{row.label}</dt>
            <dd class="text-right text-sm text-foreground tabular-nums">
              {row.value}{#if row.unit}<span class="ml-0.5 text-muted-foreground">{row.unit}</span
                >{/if}
              {#if row.sampledAt}
                <span class="block text-xs text-muted-foreground"
                  >{m.device_last_reading(
                    { time: timestamp(row.sampledAt) },
                    locale.messageOptions(),
                  )}</span
                >
              {/if}
            </dd>
          </div>
        {/each}
      </dl>
      {#if monitored}
        {#key deviceId}<DeviceOutages {deviceId} />{/key}
      {/if}
    </CardContent>
  </Card>
{/if}
