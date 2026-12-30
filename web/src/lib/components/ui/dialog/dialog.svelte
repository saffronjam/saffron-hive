<script lang="ts">
  import { Dialog as DialogPrimitive } from "bits-ui";
  import { hasContext } from "svelte";
  import { dismissPopovers, POPOVER_CONTENT } from "$lib/popover-guard";

  let { open = $bindable(false), ...restProps }: DialogPrimitive.RootProps = $props();
  const insidePopover = hasContext(POPOVER_CONTENT);
  let wasOpen = false;

  $effect(() => {
    // Dismissing an ancestor popover would unmount its dialog.
    if (open && !wasOpen && !insidePopover) dismissPopovers();
    wasOpen = open;
  });
</script>

<DialogPrimitive.Root bind:open {...restProps} />
