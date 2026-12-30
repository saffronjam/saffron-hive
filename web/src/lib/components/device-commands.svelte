<script lang="ts">
  import type { Capability } from "$lib/stores/devices";
  import { Loader2 } from "@lucide/svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { toast } from "svelte-sonner";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import { historyFieldLabel } from "$lib/i18n/vocabulary";
  import { sentenceCase } from "$lib/utils";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface Props {
    deviceId: string;
    commands: Capability[];
    disabled?: boolean;
  }

  let { deviceId, commands, disabled = false }: Props = $props();

  const RUN_DEVICE_COMMAND = graphql(`
    mutation DeviceRunCommand($deviceId: ID!, $capability: String!, $value: String!) {
      runDeviceCommand(deviceId: $deviceId, capability: $capability, value: $value)
    }
  `);

  const client = getContextClient();
  const prefix = $props.id();
  let running = $state<string | null>(null);

  interface CommandButton {
    key: string;
    capability: Capability;
    value: string;
    label: string;
  }

  /**
   * One button per command value. A single-valued command ("identify",
   * "Restart Device") is named after the capability; a command with several
   * values names each button after its value.
   */
  const buttons = $derived(
    commands.flatMap((capability): CommandButton[] => {
      const name = historyFieldLabel(capability.name, capability.label);
      const values = capability.type === "binary" ? ["true"] : (capability.values ?? []);
      if (values.length === 1) {
        return [{ key: capability.name, capability, value: values[0], label: name }];
      }
      return values.map((value) => ({
        key: `${capability.name}:${value}`,
        capability,
        value,
        label: `${name}: ${sentenceCase(value)}`,
      }));
    }),
  );

  async function run(button: CommandButton) {
    running = button.key;
    const result = await client
      .mutation(RUN_DEVICE_COMMAND, {
        deviceId,
        capability: button.capability.name,
        value: button.value,
      })
      .toPromise();
    running = null;
    if (result.error) {
      console.error(result.error);
      toast.error(m.device_command_failed({ name: button.label }, locale.messageOptions()));
      return;
    }
    toast.success(m.device_command_sent({ name: button.label }, locale.messageOptions()));
  }
</script>

<div class="flex flex-wrap gap-2">
  {#each buttons as button, i (button.key)}
    {@const descriptionId = button.capability.description ? `${prefix}-${i}` : undefined}
    {#if descriptionId}<span hidden id={descriptionId}>{button.capability.description}</span>{/if}
    <Button
      variant="outline"
      size="sm"
      disabled={disabled || running !== null}
      aria-busy={running === button.key}
      aria-describedby={descriptionId}
      onclick={() => run(button)}
    >
      {#if running === button.key}<Loader2 class="size-4 animate-spin" />{/if}{button.label}
    </Button>
  {/each}
</div>
