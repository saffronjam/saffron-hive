<script lang="ts" generics="Row">
  import { flip } from "svelte/animate";
  import { prefersReducedMotion } from "svelte/motion";
  import { slide } from "svelte/transition";
  import { onDestroy, type Snippet } from "svelte";
  import { get } from "svelte/store";
  import { createWindowVirtualizer } from "@tanstack/svelte-virtual";
  import { Table, TableBody, TableHeader, TableRow } from "$lib/components/ui/table/index.js";
  import ColumnVisibilityMenu from "./column-visibility-menu.svelte";
  import { ArrowDown, ArrowUp, ChevronsUpDown } from "@lucide/svelte";
  import type { ColumnDef, TableState } from "$lib/utils/table-state.svelte";
  import { cn } from "$lib/utils.js";

  interface Props {
    tableState: TableState<Row>;
    columns: ColumnDef<Row>[];
    rows: Row[];
    rowId: (row: Row) => string;
    rowAttrs?: (row: Row) => Record<string, string | null | undefined>;
    rowDetails?: {
      visible: (row: Row) => boolean;
      column?: (row: Row) => string | undefined;
      content: Snippet<[Row]>;
    };
    class?: string;
  }

  let {
    tableState,
    columns,
    rows,
    rowId,
    rowAttrs,
    rowDetails,
    class: className,
  }: Props = $props();

  const columnByKey = $derived(new Map(columns.map((c) => [c.key, c])));

  // Only long lists window. A short table costs little to build and keeps
  // find-in-page working across all of it.
  const VIRTUALIZE_ABOVE = 30;
  // Small on purpose: the whole point is to render fewer rows than fit on
  // screen plus a margin. A large overscan on a tall viewport renders the
  // entire list and saves nothing.
  const OVERSCAN = 3;
  const FALLBACK_ROW_HEIGHT = 48;

  let bodyEl = $state<HTMLElement | null>(null);
  const virtualized = $derived(rows.length > VIRTUALIZE_ABOVE);

  // Use one row to estimate the height of unmounted rows.
  let rowHeight = $state(FALLBACK_ROW_HEIGHT);
  $effect(() => {
    if (!virtualized || !bodyEl) return;
    const first = bodyEl.querySelector<HTMLElement>("tr[data-virtual-row]");
    const measured = first?.offsetHeight ?? 0;
    if (measured > 0 && Math.abs(measured - rowHeight) > 1) rowHeight = measured;
  });

  // Neither wrapper caps its height, so despite `overflow-x-auto` computing
  // `overflow-y` to `auto` they never scroll vertically — the document does.
  // The virtualizer therefore needs the table's offset from the top of the
  // page, remeasured whenever what sits above it reflows.
  let scrollMargin = $state(0);
  $effect(() => {
    const el = bodyEl;
    if (!virtualized || !el) return;
    void rows.length;

    const remeasure = () => {
      scrollMargin = el.getBoundingClientRect().top + window.scrollY;
    };
    remeasure();
    const observer = new ResizeObserver(remeasure);
    observer.observe(document.body);
    // Also the table itself: a kept-alive page toggles between display:none
    // and visible, which zeroes and restores this element's own size without
    // necessarily changing the body's.
    observer.observe(el);
    window.addEventListener("resize", remeasure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", remeasure);
    };
  });

  const virtualizer = createWindowVirtualizer({
    count: 0,
    estimateSize: () => FALLBACK_ROW_HEIGHT,
    overscan: OVERSCAN,
  });

  // The virtualizer treats a record and its optional details as one item.
  function measureDetails(index: number) {
    return (details: HTMLElement) => {
      const row = details.previousElementSibling;
      if (!virtualized || !(row instanceof HTMLElement)) return;
      const observer = new ResizeObserver(() => {
        if (row.offsetHeight)
          get(virtualizer).resizeItem(index, row.offsetHeight + details.offsetHeight);
      });
      observer.observe(row);
      observer.observe(details);
      return () => {
        observer.disconnect();
        if (row.offsetHeight) get(virtualizer).resizeItem(index, row.offsetHeight);
      };
    };
  }

  $effect(() => {
    get(virtualizer).setOptions({
      count: virtualized ? rows.length : 0,
      estimateSize: () => rowHeight,
      overscan: OVERSCAN,
      scrollMargin,
      getItemKey: (index) => {
        const row = rows[index];
        return row ? rowId(row) : index;
      },
    });
    get(virtualizer).measure();
  });

  const virtualItems = $derived(virtualized ? $virtualizer.getVirtualItems() : []);
  // Spacers stand in for the rows outside the window so the page still scrolls
  // the full height of the list. They are `<tr>`s rather than absolute
  // positioning because a table takes its column widths from its rows.
  const padTop = $derived(virtualItems.length ? virtualItems[0].start - scrollMargin : 0);
  const padBottom = $derived(
    virtualItems.length
      ? get(virtualizer).getTotalSize() - (virtualItems[virtualItems.length - 1].end - scrollMargin)
      : 0,
  );

  let dragKey = $state<string | null>(null);
  // Ephemeral override of the visible column order while a drag is in
  // progress. Non-null values drive the {#each} loop so animate:flip can
  // animate cells into their new slots as the pointer crosses midpoints.
  // The authoritative tableState.order is only updated on pointerup.
  let dragVisualOrder = $state<string[] | null>(null);
  // Pixels to translate the dragged header so it follows the pointer.
  let dragTranslateX = $state(0);
  let dropBeforeKey: string | null = null;
  let suppressSortClick = false;
  let suppressTimer: ReturnType<typeof setTimeout> | null = null;

  let pressState: { key: string; x: number; y: number } | null = null;
  let headerRowEl = $state<HTMLElement | null>(null);
  // Pixel offset into the grabbed cell where the pointer first landed,
  // captured at pointerdown and used to keep the pointer at the same
  // relative position within the cell for the duration of the drag.
  let grabOffsetX = 0;
  // Widths captured once at pointerdown. Midpoints are then computed
  // analytically (headerRow.left + cumulative widths) instead of via
  // getBoundingClientRect, so the flip animation's transforms can't feed
  // back into drop-target detection and cause oscillation.
  const widthsByKey = new Map<string, number>();

  const visibleColumns = $derived(
    (dragVisualOrder ?? tableState.visibleOrderedKeys())
      .map((k) => columnByKey.get(k))
      .filter((c): c is ColumnDef<Row> => c !== undefined),
  );

  const DRAG_THRESHOLD = 6;
  const FLIP_OPTS = { duration: 220 };

  function isPinned(key: string): boolean {
    return columnByKey.get(key)?.hideable === false;
  }

  function onHeadPointerDown(e: PointerEvent, key: string) {
    if (e.button !== 0) return;
    if (isPinned(key)) return;
    if (e.currentTarget instanceof HTMLElement) {
      grabOffsetX = e.clientX - e.currentTarget.getBoundingClientRect().left;
    } else {
      grabOffsetX = 0;
    }
    captureWidths();
    pressState = { key, x: e.clientX, y: e.clientY };
    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp, { once: true });
  }

  function captureWidths() {
    widthsByKey.clear();
    if (!headerRowEl) return;
    for (const el of Array.from(headerRowEl.querySelectorAll("[data-col-key]"))) {
      if (!(el instanceof HTMLElement)) continue;
      const k = el.dataset.colKey;
      if (typeof k !== "string") continue;
      widthsByKey.set(k, el.offsetWidth);
    }
  }

  function onWindowPointerMove(e: PointerEvent) {
    if (!pressState) return;
    const dx = e.clientX - pressState.x;
    const dy = e.clientY - pressState.y;
    if (dragKey === null) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      dragKey = pressState.key;
    }
    updateDropTarget(e.clientX);
    updateDragTranslate(e.clientX);
  }

  function updateDragTranslate(pointerX: number) {
    if (!headerRowEl || dragKey === null) {
      dragTranslateX = 0;
      return;
    }
    const currentOrder = dragVisualOrder ?? tableState.visibleOrderedKeys();
    let accLeft = headerRowEl.getBoundingClientRect().left;
    for (const k of currentOrder) {
      if (k === dragKey) break;
      accLeft += widthsByKey.get(k) ?? 0;
    }
    dragTranslateX = pointerX - accLeft - grabOffsetX;
  }

  function updateDropTarget(pointerX: number) {
    if (!headerRowEl || dragKey === null) return;
    const currentOrder = dragVisualOrder ?? tableState.visibleOrderedKeys();
    const rowLeft = headerRowEl.getBoundingClientRect().left;
    let accLeft = rowLeft;
    let chosenBefore: string | null = null;
    for (const k of currentOrder) {
      const w = widthsByKey.get(k) ?? 0;
      if (k === dragKey || isPinned(k)) {
        accLeft += w;
        continue;
      }
      const mid = accLeft + w / 2;
      if (pointerX < mid) {
        chosenBefore = k;
        break;
      }
      accLeft += w;
    }
    if (chosenBefore === null) {
      // Pointer past every non-pinned midpoint: place at the end of the
      // non-pinned range, i.e. immediately before the first right-pinned
      // column (or null if none exists).
      const order = tableState.orderedKeys();
      for (let i = order.length - 1; i >= 0; i--) {
        const k = order[i];
        if (k === dragKey) continue;
        if (!isPinned(k)) {
          chosenBefore = i + 1 < order.length ? order[i + 1] : null;
          break;
        }
      }
    }
    if (chosenBefore === dropBeforeKey) return;
    dropBeforeKey = chosenBefore;
    dragVisualOrder = computeVisualOrder(dragKey, chosenBefore);
  }

  function computeVisualOrder(draggedKey: string, beforeKey: string | null): string[] {
    const base = tableState.visibleOrderedKeys().filter((k) => k !== draggedKey);
    let insertAt = base.length;
    if (beforeKey !== null) {
      const idx = base.indexOf(beforeKey);
      if (idx !== -1) insertAt = idx;
    }
    const next = base.slice();
    next.splice(insertAt, 0, draggedKey);
    return next;
  }

  function onWindowPointerUp() {
    window.removeEventListener("pointermove", onWindowPointerMove);
    if (dragKey !== null) {
      tableState.moveColumnBefore(dragKey, dropBeforeKey);
      suppressSortClick = true;
      if (suppressTimer !== null) clearTimeout(suppressTimer);
      suppressTimer = setTimeout(() => {
        suppressSortClick = false;
        suppressTimer = null;
      }, 50);
    }
    dragKey = null;
    dragVisualOrder = null;
    dragTranslateX = 0;
    dropBeforeKey = null;
    grabOffsetX = 0;
    pressState = null;
  }

  onDestroy(() => {
    window.removeEventListener("pointermove", onWindowPointerMove);
    if (suppressTimer !== null) clearTimeout(suppressTimer);
  });

  function ariaSort(key: string): "ascending" | "descending" | "none" {
    const dir = tableState.sortDir(key);
    if (dir === "asc") return "ascending";
    if (dir === "desc") return "descending";
    return "none";
  }

  // Wrap `flip` so the dragged header's animation is a no-op. Its visual
  // position is driven by the inline `translateX` that tracks the pointer,
  // and flip's own transform would fight it during mid-drag swaps.
  function flipUnlessDragged(
    node: Element,
    rect: { from: DOMRect; to: DOMRect },
    params: Parameters<typeof flip>[2],
  ) {
    const key = node instanceof HTMLElement ? node.dataset.colKey : undefined;
    if (key !== undefined && key === dragKey) {
      return { duration: 0 };
    }
    return flip(node, rect, params);
  }

  // Body cells flip only while a column drag is reordering them. Outside a
  // drag the same directive would also animate vertical movement when rows
  // are deleted or re-sorted, producing an unwanted translate.
  function flipDuringColumnDrag(
    node: Element,
    rect: { from: DOMRect; to: DOMRect },
    params: Parameters<typeof flip>[2],
  ) {
    if (dragVisualOrder === null) {
      return { duration: 0 };
    }
    return flip(node, rect, params);
  }

  function onSortClick(key: string) {
    if (dragKey !== null || suppressSortClick) return;
    tableState.toggleSort(key);
  }
</script>

<div
  class={cn(
    "relative overflow-x-auto rounded-lg shadow-card bg-card",
    dragKey !== null && "[&_*]:pointer-events-none",
    className,
  )}
>
  <Table>
    <TableHeader>
      <TableRow bind:ref={headerRowEl}>
        {#each visibleColumns as col (col.key)}
          {@const sorted = tableState.sortDir(col.key)}
          {@const isDragged = dragKey === col.key}
          <th
            animate:flipUnlessDragged={FLIP_OPTS}
            data-col-key={col.key}
            aria-sort={ariaSort(col.key)}
            class={cn(
              "h-9 px-2 text-left align-middle text-xs font-medium uppercase tracking-wide text-muted-foreground whitespace-nowrap [&:has([role=checkbox])]:pr-0",
              col.headClass,
              isDragged && "relative z-10 bg-card/95 opacity-80 shadow-md ring-1 ring-primary/40",
              !isPinned(col.key) && !isDragged && "select-none",
            )}
            style={isDragged ? `transform: translateX(${dragTranslateX}px);` : undefined}
            onpointerdown={(e) => onHeadPointerDown(e, col.key)}
          >
            {#if col.head}
              {@render col.head()}
            {:else if col.sortValue}
              <button
                type="button"
                onclick={() => onSortClick(col.key)}
                class={cn(
                  "group inline-flex items-center gap-1 select-none bg-transparent p-0 font-medium uppercase tracking-wide transition-colors focus:outline-none",
                  sorted
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground focus-visible:text-foreground",
                )}
              >
                {col.label}
                {#if sorted === "asc"}
                  <ArrowUp class="size-3.5" />
                {:else if sorted === "desc"}
                  <ArrowDown class="size-3.5" />
                {:else}
                  <ChevronsUpDown
                    class="size-3.5 opacity-0 transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60"
                  />
                {/if}
              </button>
            {:else}
              {col.label}
            {/if}
          </th>
        {/each}
        <th
          class="h-9 w-10 px-2 text-right align-middle text-xs font-medium uppercase tracking-wide text-muted-foreground whitespace-nowrap"
        >
          <ColumnVisibilityMenu {tableState} {columns} />
        </th>
      </TableRow>
    </TableHeader>
    <TableBody bind:ref={bodyEl}>
      {#if virtualized}
        {#if padTop > 0}
          <tr aria-hidden="true" style="height: {padTop}px;"></tr>
        {/if}
        {#each virtualItems as item (item.key)}
          {@const row = rows[item.index]}
          {#if row}
            {@render bodyRow(row, item.index)}
          {/if}
        {/each}
        {#if padBottom > 0}
          <tr aria-hidden="true" style="height: {padBottom}px;"></tr>
        {/if}
      {:else}
        {#each rows as row, index (rowId(row))}
          {@render bodyRow(row, index)}
        {/each}
      {/if}
    </TableBody>
  </Table>
</div>

{#snippet bodyRow(row: Row, index: number)}
  {@const extra = rowAttrs?.(row) ?? {}}
  <TableRow
    data-virtual-row=""
    {...extra}
    class={cn(
      rowDetails && ["even:bg-transparent", index % 2 && "bg-muted/40 even:bg-muted/40"],
      extra.class,
    )}
  >
    {#each visibleColumns as col (col.key)}
      <td
        animate:flipDuringColumnDrag={FLIP_OPTS}
        data-col-key={col.key}
        class={cn(
          "px-2 py-1.5 align-middle text-sm whitespace-nowrap [&:has([role=checkbox])]:pr-0",
          col.cellClass,
          dragKey === col.key && "opacity-70",
        )}
      >
        {#if col.cell}
          {@render col.cell(row, col.key)}
        {/if}
      </td>
    {/each}
    <td></td>
  </TableRow>
  {#if rowDetails?.visible(row)}
    {@const key = rowDetails.column?.(row)}
    {@const column = visibleColumns.findIndex((col) => col.key === key)}
    <tr class={index % 2 ? "bg-muted/40" : undefined} {@attach measureDetails(index)}>
      {#if column > 0}<td colspan={column}></td>{/if}
      <td colspan={column < 0 ? visibleColumns.length + 1 : 1} class={column < 0 ? "" : "max-w-0"}>
        <div transition:slide={{ duration: prefersReducedMotion.current ? 0 : 240 }}>
          {@render rowDetails.content(row)}
        </div>
      </td>
      {#if column >= 0}<td colspan={visibleColumns.length - column}></td>{/if}
    </tr>
  {/if}
{/snippet}
