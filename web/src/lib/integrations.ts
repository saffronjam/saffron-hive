import type { Component } from "svelte";
import { PlugZap } from "@lucide/svelte";
import ClaudeIcon from "$lib/components/icons/claude-icon.svelte";
import DreameIcon from "$lib/components/icons/dreame-icon.svelte";
import LifxIcon from "$lib/components/icons/lifx-icon.svelte";
import TuyaIcon from "$lib/components/icons/tuya-icon.svelte";
import Zigbee2MqttIcon from "$lib/components/icons/zigbee2mqtt-icon.svelte";
import { m } from "$lib/i18n/messages";
import { locale } from "$lib/i18n/locale.svelte";

/** Presentation and behaviour that varies per integration provider. */
export interface IntegrationMeta {
  icon: Component<{ class?: string }>;
  readonly description: string;
  readonly deleteDescription: string;
}

const META: Record<string, IntegrationMeta> = {
  lifx: {
    icon: LifxIcon,
    get description() {
      return m.lifx_description({}, locale.messageOptions());
    },
    get deleteDescription() {
      return m.integrations_delete_lifx({}, locale.messageOptions());
    },
  },
  dreame: {
    icon: DreameIcon,
    get description() {
      return m.integrations_description_dreame({}, locale.messageOptions());
    },
    get deleteDescription() {
      return m.integrations_delete_dreame({}, locale.messageOptions());
    },
  },
  claude: {
    icon: ClaudeIcon,
    get description() {
      return m.assistant_description({}, locale.messageOptions());
    },
    get deleteDescription() {
      return m.integrations_delete_claude({}, locale.messageOptions());
    },
  },
  zigbee2mqtt: {
    icon: Zigbee2MqttIcon,
    get description() {
      return m.integrations_description_zigbee2mqtt({}, locale.messageOptions());
    },
    get deleteDescription() {
      return m.integrations_delete_zigbee2mqtt({}, locale.messageOptions());
    },
  },
  tuya: {
    icon: TuyaIcon,
    get description() {
      return m.integrations_description_tuya({}, locale.messageOptions());
    },
    get deleteDescription() {
      return m.integrations_delete_tuya({}, locale.messageOptions());
    },
  },
};

const FALLBACK: IntegrationMeta = {
  icon: PlugZap,
  get description() {
    return m.integrations_description_generic({}, locale.messageOptions());
  },
  get deleteDescription() {
    return m.integrations_delete_generic({}, locale.messageOptions());
  },
};

/** Icon, description and delete semantics for a provider id. */
export function integrationMeta(provider: string): IntegrationMeta {
  return META[provider] ?? FALLBACK;
}

/** Returns a brand icon only for registered integration providers. */
export function integrationIcon(provider: string) {
  return Object.hasOwn(META, provider) ? META[provider].icon : null;
}
