<script lang="ts">
  import { tick, onDestroy } from "svelte";
  import { X, ListFilter } from "@lucide/svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { cn } from "$lib/utils.js";
  import type { UrlSearchState } from "$lib/search-state.svelte";
  import HiveSearchField from "./hive-search-field.svelte";
  import {
    matchChipKeyword,
    stateToTokens,
    tokensToState,
    type ChipConfig,
    type SearchState,
    type Token,
  } from "./hive-searchbar";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface Props {
    controller: UrlSearchState;
    chips?: ChipConfig[];
    filterControls?: boolean;
    placeholder?: string;
    class?: string;
    surface?: "page" | "card";
    /** When > 0, free-text typing is debounced by this many ms before controller.set runs. Chip commits always run it immediately. */
    debounceMs?: number;
    /** When true, blurring the live input flushes any pending debounced emit. */
    commitOnBlur?: boolean;
  }

  let {
    controller,
    chips = [],
    filterControls = false,
    placeholder,
    class: className,
    surface = "page",
    debounceMs = 0,
    commitOnBlur = false,
  }: Props = $props();

  const resolvedPlaceholder = $derived(placeholder ?? m.common_search({}, locale.messageOptions()));

  const chipKeywords = $derived(chips.map((c) => c.keyword));

  function hydrate(state: SearchState): Token[] {
    return stateToTokens(state).map((text) => ({ text }));
  }

  function stateKey(state: SearchState): string {
    return JSON.stringify([state.chips, state.freeText]);
  }

  let tokens = $state<Token[]>([{ text: "" }]);
  let lastEmitted = $state("");
  let bar = $state<HTMLDivElement>();
  let liveInput = $state<HTMLInputElement | null>(null);
  let open = $state(false);

  $effect(() => {
    const key = stateKey(controller.value);
    if (key !== lastEmitted) {
      tokens = hydrate(controller.value);
      lastEmitted = key;
    }
  });

  const liveText = $derived(tokens[tokens.length - 1]?.text ?? "");
  const pickingFilter = $derived(tokens.at(-1)?.keywordQuery !== undefined);
  const committed = $derived(tokens.slice(0, -1));
  const hasContent = $derived(tokens.length > 1 || liveText !== "");

  function isIncompleteLive(text: string): boolean {
    if (text.startsWith(":") || (filterControls && matchChipKeyword(text, chipKeywords)))
      return true;
    if (text === "") return false;
    // matchChipKeyword result is handled by the field; here we just check if text ends with a bare "keyword:"
    for (const kw of chipKeywords) {
      if (text === `${kw}:`) return true;
    }
    return false;
  }

  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  function clearDebounce() {
    if (debounceTimer !== null) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
  }

  function emitFromTokens(nextTokens: Token[]) {
    const texts = nextTokens.map((t) => t.text);
    const lastIdx = texts.length - 1;
    if (filterControls && isIncompleteLive(texts[lastIdx] ?? "")) return;
    const emitTexts = lastIdx >= 0 && isIncompleteLive(texts[lastIdx]) ? texts.slice(0, -1) : texts;
    const state = tokensToState(emitTexts, chipKeywords);
    const key = stateKey(state);
    if (key === lastEmitted) return;
    lastEmitted = key;
    controller.set(state);
  }

  function emitNow() {
    clearDebounce();
    emitFromTokens(tokens);
  }

  function emitDebounced() {
    if (debounceMs <= 0) {
      emitNow();
      return;
    }
    clearDebounce();
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      emitNow();
    }, debounceMs);
  }

  onDestroy(clearDebounce);

  function handleChipCommit(_next: Token[]) {
    emitNow();
  }

  function handleFreeTextCommit(_next: Token[]) {
    emitNow();
  }

  function handleBlur() {
    if (filterControls && isIncompleteLive(liveText)) {
      clearDebounce();
      tokens = hydrate(controller.value);
    } else if (commitOnBlur) emitNow();
  }

  function pickFilter(index?: number) {
    if (index === undefined && pickingFilter) {
      open = false;
      tokens = [...committed, { text: "" }];
      return;
    }
    const editing = index === undefined ? null : matchChipKeyword(tokens[index].text, chipKeywords);
    const keep = committed.filter((_, i) => i !== index);
    if (liveText && !isIncompleteLive(liveText)) keep.push({ text: liveText });
    tokens = [...keep, editing ? { text: editing + ":" } : { text: "", keywordQuery: "" }];
    open = true;
    liveInput?.focus();
  }

  function removeChip(index: number) {
    tokens = tokens.filter((_, i) => i !== index);
    emitNow();
  }

  function clearAll() {
    tokens = [{ text: "" }];
    emitNow();
    tick().then(() => liveInput?.focus());
  }

  function focusBar(e: MouseEvent) {
    if (e.target === e.currentTarget) liveInput?.focus();
  }

  // Debounced emit for live-text edits (typing without committing).
  $effect(() => {
    // depend on live text
    void liveText;
    // ignore during hydration — emit only when diff from last
    emitDebounced();
  });
</script>

<div class={cn("relative", className)}>
  <div
    bind:this={bar}
    role="presentation"
    class={[
      "flex min-h-9 flex-wrap items-center gap-1 rounded-md border border-input px-2 py-1 text-sm focus-within:border-ring",
      surface === "card" ? "bg-muted/50 dark:bg-input/30" : "bg-background",
    ]}
    onclick={focusBar}
  >
    {#if chips.length}
      <Button
        variant="ghost"
        size="icon"
        class="-my-1 -ml-1 size-8 shrink-0 text-muted-foreground"
        aria-label={m.shared_filters({}, locale.messageOptions())}
        aria-haspopup="listbox"
        aria-expanded={open && pickingFilter}
        onmousedown={(e) => e.preventDefault()}
        onclick={() => pickFilter()}
      >
        <ListFilter class="size-4" />
      </Button>
    {/if}
    <HiveSearchField
      bind:open
      onchipedit={filterControls ? pickFilter : undefined}
      onchipremove={filterControls ? removeChip : undefined}
      bind:tokens
      bind:inputRef={liveInput}
      popoverAnchor={bar}
      popoverContentClass="w-(--bits-popover-anchor-width)"
      chipConfigs={chips}
      placeholder={committed.length === 0 && !pickingFilter ? resolvedPlaceholder : ""}
      class="min-w-0 flex-1"
      onchipcommit={handleChipCommit}
      onfreetextcommit={handleFreeTextCommit}
      onblur={handleBlur}
    />

    {#if hasContent}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        class="ml-auto h-6 w-6 shrink-0"
        onclick={clearAll}
        aria-label={m.common_search_clear({}, locale.messageOptions())}
      >
        <X class="size-4" />
      </Button>
    {/if}
  </div>
</div>
