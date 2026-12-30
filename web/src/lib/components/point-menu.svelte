<script lang="ts">
  import type { Snippet } from "svelte";
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
  } from "$lib/components/ui/dropdown-menu";

  interface Props {
    open: boolean;
    /** Where on screen the menu opens, in client pixels. */
    at: { x: number; y: number } | null;
    /**
     * Fired when the menu closes, so the caller can drop what it was about.
     * A caller whose menu text is derived from that state leaves it in place
     * instead — the content has to hold still while the menu fades out.
     */
    onclose?: () => void;
    children: Snippet;
  }

  let { open = $bindable(), at, onclose, children }: Props = $props();
</script>

<DropdownMenu
  bind:open
  onOpenChange={(next) => {
    if (!next) onclose?.();
  }}
>
  <DropdownMenuTrigger
    class="pointer-events-none fixed size-0 opacity-0"
    style="left: {at?.x ?? 0}px; top: {at?.y ?? 0}px;"
    aria-hidden="true"
    tabindex={-1}
  ></DropdownMenuTrigger>
  <DropdownMenuContent align="start" class="w-max min-w-[12rem]">
    {@render children()}
  </DropdownMenuContent>
</DropdownMenu>
