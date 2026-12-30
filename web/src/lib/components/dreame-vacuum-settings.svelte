<script lang="ts">
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { getContextClient } from "@urql/svelte";
  import { Button } from "$lib/components/ui/button";
  import { Switch } from "$lib/components/ui/switch";
  import { Crosshair, Link2, Loader2 } from "@lucide/svelte";
  import EmptyBinIcon from "$lib/components/icons/empty-bin-icon.svelte";
  import {
    CleaningAction,
    type CleaningMapViewQuery,
    type CleaningCalibrationInput,
  } from "$lib/gql/graphql";
  import { cleaningStore, CLEANING_MAP, type CleaningRobot } from "$lib/stores/cleaning.svelte";
  import { floorplanStore } from "$lib/stores/floorplan.svelte";
  import { cleaningMapId } from "$lib/cleaning";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  let {
    robot,
    disabled = false,
    draft = $bindable(),
    savedRevision,
  }: {
    robot: CleaningRobot;
    disabled?: boolean;
    draft?: CleaningCalibrationInput;
    savedRevision?: number;
  } = $props();
  const client = getContextClient(),
    options = $derived(locale.messageOptions());
  const mapId = $derived(cleaningMapId(robot));
  let data = $state<CleaningMapViewQuery | null>(null),
    error = $state("");
  const calibration = $derived(data?.cleaningCalibration);
  const overlayReady = $derived(
    !mapId || (floorplanStore.hydrated && !floorplanStore.current) || data !== null,
  );
  function setOverlay(enabled: boolean) {
    const c = calibration;
    if (!c?.valid) return;
    error = "";
    draft =
      enabled === c.enabled
        ? undefined
        : {
            enabled,
            deviceId: robot.id,
            mapId: c.mapId,
            floorplanId: c.floorplanId,
            expectedRevision: c.revision,
            mapRevision: c.mapRevision,
            floorplanRevision: c.floorplanRevision,
            mapRotation: c.mapRotation,
            anchors: c.anchors.map((a) => ({
              robot: { x: a.robot.x, y: a.robot.y },
              hive: { x: a.hive.x, y: a.hive.y },
            })),
          };
  }
  $effect(() => {
    const id = robot.id,
      map = mapId,
      floorplanId = floorplanStore.current?.id,
      revision = floorplanStore.current?.revision;
    if (!map || !floorplanId) {
      data = null;
      return;
    }
    let active = true;
    data = null;
    void revision;
    void savedRevision;
    client
      .query(CLEANING_MAP, { id, mapId: map, floorplanId }, { requestPolicy: "network-only" })
      .toPromise()
      .then((result) => {
        if (!active) return;
        data = result.data ?? null;
        if (result.error) error = graphqlErrorMessage(result.error, m.cleaning_failed({}, options));
      });
    return () => {
      active = false;
    };
  });
  async function emptyBin() {
    try {
      await cleaningStore.control(client, robot.id, CleaningAction.EmptyBin);
    } catch (e) {
      error = graphqlErrorMessage(e, m.cleaning_failed({}, options));
    }
  }
  watchErrorToast(() => error);
</script>

<div class="flex flex-wrap items-center justify-between gap-3 px-2 py-3 whitespace-normal">
  <div class="flex max-w-full shrink-0 flex-wrap items-center gap-2">
    <Button
      href={`/integrations/dreame/${robot.id}/rooms`}
      variant="outline"
      size="sm"
      class="w-8 px-0 md:w-auto md:px-2.5"
      aria-label={m.cleaning_link_rooms({}, options)}
      ><Link2 class="size-4" /><span class="hidden md:inline"
        >{m.cleaning_link_rooms({}, options)}</span
      ></Button
    >
    <Button
      href={`/integrations/dreame/${robot.id}/align`}
      variant="outline"
      size="sm"
      class="w-8 px-0 md:w-auto md:px-2.5"
      aria-label={m.cleaning_align({}, options)}
      disabled={!floorplanStore.current}
      ><Crosshair class="size-4" /><span class="hidden md:inline"
        >{m.cleaning_align({}, options)}</span
      ></Button
    >
    {#if robot.controls?.some((control) => control.action === CleaningAction.EmptyBin)}<Button
        variant="outline"
        size="sm"
        class="w-8 px-0 md:w-auto md:px-2.5"
        aria-label={m.cleaning_empty_bin({}, options)}
        disabled={!robot.controls?.find((control) => control.action === CleaningAction.EmptyBin)
          ?.enabled || !!cleaningStore.pending[robot.id]}
        onclick={emptyBin}
        >{#if cleaningStore.pending[robot.id]}<Loader2
            class="size-4 animate-spin"
          />{:else}<EmptyBinIcon />{/if}<span class="hidden md:inline"
          >{m.cleaning_empty_bin({}, options)}</span
        ></Button
      >{/if}
  </div>
  <div
    class="flex min-w-36 flex-1 items-center justify-end gap-3 text-sm"
    aria-busy={!overlayReady}
  >
    {#if overlayReady}
      <Switch
        id={`cleaning-overlay-${robot.id}`}
        checked={draft?.enabled ?? calibration?.enabled ?? false}
        disabled={disabled || !calibration?.valid}
        onCheckedChange={setOverlay}
      />
    {:else}
      <div class="h-5 w-8 shrink-0"></div>
    {/if}
    <label for={`cleaning-overlay-${robot.id}`}>{m.cleaning_show_on_map({}, options)}</label>
  </div>
</div>
