<script lang="ts">
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { toast } from "svelte-sonner";
  import { createEditorRefresh } from "$lib/editor-refresh.svelte";
  import ExternalChangeBanner from "$lib/components/external-change-banner.svelte";
  import { onMount } from "svelte";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import NumberInput from "$lib/components/number-input.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import FieldError from "$lib/components/field-error.svelte";
  import { Checkbox } from "$lib/components/ui/checkbox/index.js";
  import UnsavedGuard from "$lib/components/unsaved-guard.svelte";
  import HiveSelectAutocomplete from "$lib/components/hive-select-autocomplete.svelte";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
  } from "$lib/components/ui/select/index.js";
  import { Info, Save } from "@lucide/svelte";
  import { Tooltip, TooltipContent, TooltipTrigger } from "$lib/components/ui/tooltip/index.js";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { m, languageName, type Language } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { localizedNamesStore } from "$lib/stores/localized-names.svelte";

  const SETTINGS_QUERY = graphql(`
    query Settings {
      settings {
        revision
        key
        value
      }
    }
  `);

  const UPDATE_SETTING = graphql(`
    mutation UpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {
      updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {
        key
        value
      }
    }
  `);

  const client = getContextClient();

  let logLevel = $state("INFO");
  let origLogLevel = $state("");

  let historyRetentionDays = $state<number | null>(365);
  let origHistoryRetentionDays = $state(365);
  let defaultContentLanguage = $state<Language>("en");
  let origDefaultContentLanguage = $state<Language>("en");
  let translateStandardRoomNames = $state(false);
  let origTranslateStandardRoomNames = $state(false);
  let timeZone = $state("");
  let origTimeZone = $state("");

  const browserTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  /** Picker value for the server's local time, stored as an empty setting. */
  const SERVER_TIME = "server";
  /** The server's local time first, then the browser's zone, then every zone. */
  const timeZones = [
    SERVER_TIME,
    browserTimeZone,
    ...Intl.supportedValuesOf("timeZone").filter((zone) => zone !== browserTimeZone),
  ];

  function timeZoneLabel(zone: string): string {
    if (zone === SERVER_TIME) return m.settings_time_zone_server({}, locale.messageOptions());
    const name = zone.replaceAll("_", " ");
    return zone === browserTimeZone
      ? m.settings_time_zone_browser({ zone: name }, locale.messageOptions())
      : name;
  }

  let saving = $state(false);
  let loaded = $state(false);
  let revisions = $state<Record<string, number>>({});

  // Nothing counts as edited until the server values are in hand. Without this
  // the field defaults differ from the empty originals, so the page would arm
  // the unsaved-changes guard and enable Save before the user touched anything.
  const isDirty = $derived(
    loaded &&
      (logLevel !== origLogLevel ||
        historyRetentionDays !== origHistoryRetentionDays ||
        defaultContentLanguage !== origDefaultContentLanguage ||
        translateStandardRoomNames !== origTranslateStandardRoomNames ||
        timeZone !== origTimeZone),
  );

  const logLevelOptions = $derived([
    { value: "DEBUG", label: m.settings_log_debug({}, locale.messageOptions()) },
    { value: "INFO", label: m.settings_log_info({}, locale.messageOptions()) },
    { value: "WARN", label: m.settings_log_warn({}, locale.messageOptions()) },
    { value: "ERROR", label: m.settings_log_error({}, locale.messageOptions()) },
  ]);
  const contentLanguages: readonly Language[] = ["en", "sv", "ru"];

  type SettingValues = { key: string; value: string; revision: number }[];
  function applySettings(values: SettingValues) {
    revisions = Object.fromEntries(values.map((s) => [s.key, s.revision]));

    for (const s of values) {
      if (s.key === "log_level") {
        logLevel = origLogLevel = s.value;
      } else if (s.key === "history.retention_days") {
        const parsed = Number(s.value);
        const days = Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 365;
        historyRetentionDays = origHistoryRetentionDays = days;
      } else if (
        s.key === "i18n.default_content_language" &&
        contentLanguages.includes(s.value as Language)
      ) {
        defaultContentLanguage = origDefaultContentLanguage = s.value as Language;
      } else if (s.key === "i18n.translate_standard_room_names") {
        translateStandardRoomNames = origTranslateStandardRoomNames = s.value === "true";
      } else if (s.key === "timezone") {
        timeZone = origTimeZone = s.value;
      }
    }
    // Sync the baselines for any key the server did not return, so an absent
    // setting reads as "unchanged" rather than as an edit.
    origLogLevel = logLevel;
    origHistoryRetentionDays = historyRetentionDays ?? 365;
    origDefaultContentLanguage = defaultContentLanguage;
    origTranslateStandardRoomNames = translateStandardRoomNames;
    origTimeZone = timeZone;
    loaded = true;
  }

  async function readSettings(): Promise<SettingValues> {
    const result = await client
      .query(SETTINGS_QUERY, {}, { requestPolicy: "network-only" })
      .toPromise();
    if (result.error || !result.data) throw result.error ?? new Error("Settings unavailable");
    return result.data.settings;
  }
  const refreshGuard = createEditorRefresh({
    read: readSettings,
    apply: applySettings,
    dirty: () => isDirty,
    busy: () => saving || !loaded,
  });
  async function loadData() {
    try {
      const values = await readSettings();
      applySettings(values);
      refreshGuard.accept(values);
    } catch (error) {
      toast.error(
        graphqlErrorMessage(error, m.common_error_load_data({}, locale.messageOptions())),
      );
    }
  }

  let retentionError = $state<string | null>(null);
  $effect(() => {
    if (
      historyRetentionDays != null &&
      Number.isFinite(historyRetentionDays) &&
      historyRetentionDays > 0
    )
      retentionError = null;
  });
  async function save() {
    if (refreshGuard.conflict) return;
    saving = true;
    try {
      if (logLevel !== origLogLevel) {
        const result = await client
          .mutation(UPDATE_SETTING, {
            key: "log_level",
            expectedRevision: revisions["log_level"] ?? 0,
            value: logLevel,
          })
          .toPromise();
        if (result.error) {
          throw result.error;
        }
        origLogLevel = logLevel;
      }
      if (historyRetentionDays !== origHistoryRetentionDays) {
        const parsed = historyRetentionDays;
        if (parsed === null || !Number.isFinite(parsed) || parsed <= 0) {
          retentionError = m.settings_retention_invalid({}, locale.messageOptions());
          return;
        }
        const result = await client
          .mutation(UPDATE_SETTING, {
            key: "history.retention_days",
            expectedRevision: revisions["history.retention_days"] ?? 0,
            value: String(parsed),
          })
          .toPromise();
        if (result.error) {
          throw result.error;
        }
        origHistoryRetentionDays = parsed;
      }
      if (defaultContentLanguage !== origDefaultContentLanguage) {
        const result = await client
          .mutation(UPDATE_SETTING, {
            key: "i18n.default_content_language",
            expectedRevision: revisions["i18n.default_content_language"] ?? 0,
            value: defaultContentLanguage,
          })
          .toPromise();
        if (result.error) throw result.error;
        origDefaultContentLanguage = defaultContentLanguage;
        localizedNamesStore.setDefaultContentLanguage(defaultContentLanguage);
      }
      if (translateStandardRoomNames !== origTranslateStandardRoomNames) {
        const result = await client
          .mutation(UPDATE_SETTING, {
            key: "i18n.translate_standard_room_names",
            expectedRevision: revisions["i18n.translate_standard_room_names"] ?? 0,
            value: String(translateStandardRoomNames),
          })
          .toPromise();
        if (result.error) throw result.error;
        origTranslateStandardRoomNames = translateStandardRoomNames;
        localizedNamesStore.setTranslateStandardRoomNames(translateStandardRoomNames);
      }
      if (timeZone !== origTimeZone) {
        const result = await client
          .mutation(UPDATE_SETTING, {
            key: "timezone",
            expectedRevision: revisions["timezone"] ?? 0,
            value: timeZone,
          })
          .toPromise();
        if (result.error) throw result.error;
        origTimeZone = timeZone;
      }
      await loadData();
    } catch (error) {
      toast.error(graphqlErrorMessage(error, m.settings_save_failed({}, locale.messageOptions())));
    } finally {
      saving = false;
    }
  }

  $effect(() => {
    pageHeader.actions = [
      {
        label: m.common_save({}, locale.messageOptions()),
        icon: Save,
        onclick: save,
        disabled: refreshGuard.conflict || !isDirty || saving,
        hideLabelOnMobile: true,
      },
    ];
  });

  onMount(() => {
    pageHeader.breadcrumbs = [{ label: m.nav_settings({}, locale.messageOptions()) }];
    loadData();
  });
</script>

{#if refreshGuard.conflict}<ExternalChangeBanner
    onreload={() => {
      void refreshGuard.refresh(true);
    }}
  />{/if}

<UnsavedGuard dirty={isDirty} />

<div class="flex flex-col gap-6">
  <div class="rounded-lg shadow-card bg-card p-6">
    <h2 class="text-lg font-semibold mb-4">{m.settings_history({}, locale.messageOptions())}</h2>
    <div class="grid gap-4 max-w-lg">
      <div class="grid gap-1.5">
        <label for="retention-days" class="text-sm font-medium"
          >{m.settings_retention_days({}, locale.messageOptions())}</label
        >
        <NumberInput
          id="retention-days"
          min={1}
          bind:value={historyRetentionDays}
          ariaLabel={m.settings_retention_aria({}, locale.messageOptions())}
          ariaInvalid={retentionError ? "true" : undefined}
        />
        <FieldError message={retentionError} />
        <p class="text-xs text-muted-foreground">
          {m.settings_retention_help({}, locale.messageOptions())}
        </p>
      </div>
    </div>
  </div>

  <div class="rounded-lg shadow-card bg-card p-6">
    <h2 class="text-lg font-semibold mb-4">{m.nav_automations({}, locale.messageOptions())}</h2>
    <div class="grid gap-4 max-w-lg">
      <div class="grid gap-1.5">
        <span class="text-sm font-medium">{m.settings_time_zone({}, locale.messageOptions())}</span>
        <HiveSelectAutocomplete
          items={timeZones}
          value={timeZone || SERVER_TIME}
          getValue={(zone) => zone}
          getLabel={timeZoneLabel}
          placeholder={m.settings_time_zone_search({}, locale.messageOptions())}
          class="w-72"
          onchange={(zone) => (timeZone = zone === SERVER_TIME ? "" : zone)}
        />
        <p class="text-xs text-muted-foreground">
          {m.settings_time_zone_help({}, locale.messageOptions())}
        </p>
      </div>
    </div>
  </div>

  <div class="rounded-lg shadow-card bg-card p-6">
    <h2 class="text-lg font-semibold mb-4">{m.translation_card({}, locale.messageOptions())}</h2>
    <div class="grid max-w-lg gap-5">
      <div class="grid gap-1.5">
        <div class="flex items-center gap-1.5">
          <label for="content-language" class="text-sm font-medium"
            >{m.translation_default_language({}, locale.messageOptions())}</label
          >
          <Tooltip>
            <TooltipTrigger
              class="text-muted-foreground"
              aria-label={m.translation_default_about({}, locale.messageOptions())}
            >
              <Info class="size-3.5" />
            </TooltipTrigger>
            <TooltipContent
              >{m.translation_default_help({}, locale.messageOptions())}</TooltipContent
            >
          </Tooltip>
        </div>
        <Select
          type="single"
          value={defaultContentLanguage}
          onValueChange={(value) => {
            if (value) defaultContentLanguage = value as Language;
          }}
        >
          <SelectTrigger id="content-language" class="w-48"
            >{languageName(defaultContentLanguage, locale.currentLanguage)}</SelectTrigger
          >
          <SelectContent>
            {#each contentLanguages as language}
              <SelectItem value={language}
                >{languageName(language, locale.currentLanguage)}</SelectItem
              >
            {/each}
          </SelectContent>
        </Select>
      </div>
      <div class="flex items-center gap-3">
        <Checkbox id="translate-standard-room-names" bind:checked={translateStandardRoomNames} />
        <div class="flex items-center gap-1.5">
          <label for="translate-standard-room-names" class="text-sm font-medium"
            >{m.translation_standard_rooms({}, locale.messageOptions())}</label
          >
          <Tooltip>
            <TooltipTrigger
              class="text-muted-foreground"
              aria-label={m.translation_standard_rooms_about({}, locale.messageOptions())}
            >
              <Info class="size-3.5" />
            </TooltipTrigger>
            <TooltipContent
              >{m.translation_standard_rooms_help({}, locale.messageOptions())}</TooltipContent
            >
          </Tooltip>
        </div>
      </div>
    </div>
  </div>

  <div class="rounded-lg shadow-card bg-card p-6">
    <h2 class="text-lg font-semibold mb-4">{m.settings_internals({}, locale.messageOptions())}</h2>
    <div class="grid gap-4 max-w-lg">
      <div class="grid gap-1.5">
        <label for="log-level" class="text-sm font-medium"
          >{m.settings_log_level({}, locale.messageOptions())}</label
        >
        <Select
          type="single"
          value={logLevel}
          onValueChange={(v) => {
            if (v) logLevel = v;
          }}
        >
          <SelectTrigger class="w-48">
            {logLevelOptions.find((o) => o.value === logLevel)?.label ?? logLevel}
          </SelectTrigger>
          <SelectContent>
            {#each logLevelOptions as opt (opt.value)}
              <SelectItem value={opt.value}>{opt.label}</SelectItem>
            {/each}
          </SelectContent>
        </Select>
      </div>
    </div>
  </div>
</div>
