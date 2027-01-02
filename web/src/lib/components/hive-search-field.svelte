<script lang="ts" generics="O">
  import { onMount, tick, type Snippet } from "svelte";
  import { X } from "@lucide/svelte";
  import { Popover, PopoverContent, PopoverTrigger } from "$lib/components/ui/popover/index.js";
  import { badgeVariants } from "$lib/components/ui/badge/index.js";
  import { cn } from "$lib/utils.js";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { matchChipKeyword, type ChipConfig, type ChipOption, type Token } from "./hive-searchbar";

  interface Props<O> {
    tokens?: Token[];
    open?: boolean;
    chipConfigs?: ChipConfig[];
    items?: O[];
    getKey?: (o: O) => string;
    getLabel?: (o: O) => string;
    labelledBy?: string;
    placeholder?: string;
    disabled?: boolean;
    inputRef?: HTMLInputElement | null;
    class?: string;
    popoverAnchor?: HTMLElement;
    popoverContentClass?: string;
    inputClass?: string;
    size?: number;
    separatedItems?: boolean;
    item?: Snippet<[O, { active: boolean }]>;
    trailing?: Snippet;
    onpick?: (o: O) => void;
    onchipremove?: (index: number) => void;
    onchipedit?: (index: number) => void;
    onchipcommit?: (tokens: Token[]) => void;
    onfreetextcommit?: (tokens: Token[]) => void;
    onblur?: () => void;
  }

  let {
    tokens = $bindable([{ text: "" }]),
    open = $bindable(false),
    chipConfigs = [],
    items = [],
    getKey,
    getLabel,
    labelledBy,
    placeholder = "",
    disabled = false,
    inputRef = $bindable(null),
    class: className,
    popoverAnchor,
    popoverContentClass,
    inputClass,
    size,
    separatedItems = false,
    item,
    trailing,
    onpick,
    onchipremove,
    onchipedit,
    onchipcommit,
    onfreetextcommit,
    onblur: onblurProp,
  }: Props<O> = $props();

  let listbox = $state<HTMLUListElement>();

  const chipKeywords = $derived(chipConfigs.map((c) => c.keyword));

  function chipConfigForText(text: string): ChipConfig | null {
    const kw = matchChipKeyword(text, chipKeywords);
    if (!kw) return null;
    return chipConfigs.find((c) => c.keyword === kw) ?? null;
  }

  const committed = $derived(tokens.slice(0, -1));
  const liveText = $derived(tokens[tokens.length - 1]?.text ?? "");
  const filterQuery = $derived(tokens.at(-1)?.keywordQuery);
  const liveChip = $derived(chipConfigForText(liveText));
  const liveValue = $derived(
    filterQuery ?? (liveChip ? liveText.slice(liveChip.keyword.length + 1) : liveText),
  );

  const keywordQuery = $derived.by<string | null>(() => {
    if (filterQuery !== undefined) return filterQuery;
    if (!liveText.startsWith(":")) return null;
    const rest = liveText.slice(1);
    if (rest.includes(":")) return null;
    return rest;
  });

  type SuggestionMode = "keyword" | "value" | "item" | "none";
  const suggestionMode = $derived<SuggestionMode>(
    keywordQuery !== null ? "keyword" : liveChip ? "value" : items.length > 0 ? "item" : "none",
  );

  const keywordSuggestions = $derived<ChipOption[]>(
    keywordQuery === null
      ? []
      : chipConfigs
          .filter((c) => {
            const q = keywordQuery.toLowerCase();
            return !q || c.keyword.toLowerCase().includes(q) || c.label.toLowerCase().includes(q);
          })
          .map((c) => ({ value: c.keyword, label: c.label })),
  );

  const valueSuggestions = $derived<ChipOption[]>(liveChip ? liveChip.options(liveValue) : []);

  const suggestionCount = $derived(
    suggestionMode === "keyword"
      ? keywordSuggestions.length
      : suggestionMode === "value"
        ? valueSuggestions.length
        : suggestionMode === "item" && getKey && getLabel
          ? items.length
          : 0,
  );
  let suggestionIdx = $derived(
    open && (onchipedit ? (keywordQuery ?? liveValue) : (filterQuery ?? liveText)) ? 0 : -1,
  );

  $effect(() => {
    if (disabled) open = false;
  });

  function setLive(text: string) {
    const next = tokens.slice();
    next[next.length - 1] = { text };
    tokens = next;
  }

  function pickKeyword(opt: ChipOption) {
    setLive(`${opt.value}:`);
    open = true;
    tick().then(() => {
      if (inputRef) {
        const len = inputRef.value.length;
        inputRef.setSelectionRange(len, len);
        inputRef.focus();
      }
    });
  }

  function pickValue(opt: ChipOption) {
    if (!liveChip) return;
    const next = [
      ...tokens.slice(0, -1),
      { text: `${liveChip.keyword}:${opt.value}` },
      { text: "" },
    ];
    tokens = next;
    onchipcommit?.(next);
    tick().then(() => inputRef?.focus());
  }

  function commitFreeText() {
    if (liveText === "") return;
    const next = [...tokens, { text: "" }];
    tokens = next;
    open = false;
    onfreetextcommit?.(next);
    tick().then(() => inputRef?.focus());
  }

  function reopenLastCommitted() {
    if (committed.length === 0) return;
    tokens = tokens.slice(0, -1);
    tick().then(() => {
      if (inputRef) {
        const len = inputRef.value.length;
        inputRef.setSelectionRange(len, len);
        inputRef.focus();
      }
    });
  }

  function removeLastCommitted() {
    if (committed.length === 0) return;
    const next = [...tokens.slice(0, -2), tokens[tokens.length - 1]];
    tokens = next;
    open = false;
    onchipcommit?.(next);
    tick().then(() => inputRef?.focus());
  }

  function onInput(value: string) {
    if (filterQuery !== undefined) tokens = [...committed, { text: "", keywordQuery: value }];
    else setLive(liveChip ? liveChip.keyword + ":" + value : value);
    open = true;
  }

  function onFocus() {
    open = true;
  }

  function onBlur() {
    if (filterQuery !== undefined) setLive("");
    onblurProp?.();
  }

  function onTriggerClick() {
    if (disabled) return;
    open = true;
    inputRef?.focus();
  }

  function onTriggerMouseDown(e: MouseEvent) {
    if (e.button === 0) return;
    e.preventDefault();
    open = false;
    inputRef?.blur();
  }

  function dismissForContextMenu() {
    if (!open) return;
    open = false;
    inputRef?.blur();
  }

  onMount(() => {
    window.addEventListener("contextmenu", dismissForContextMenu, true);
    return () => window.removeEventListener("contextmenu", dismissForContextMenu, true);
  });

  function onKeydown(e: KeyboardEvent) {
    if (disabled) return;
    // Keep keystrokes from bubbling to the PopoverTrigger wrapper, whose
    // bits-ui handler preventDefaults Space/Enter to toggle the popover —
    // that would swallow spaces before they land in the input.
    e.stopPropagation();

    const input = e.currentTarget as HTMLInputElement;

    if (e.key === "Backspace" && input.value === "") {
      if (liveChip || filterQuery !== undefined) {
        e.preventDefault();
        setLive("");
        open = false;
        return;
      }
      if (committed.length > 0) {
        e.preventDefault();
        const last = committed[committed.length - 1];
        if (chipConfigForText(last.text)) {
          removeLastCommitted();
        } else {
          reopenLastCommitted();
        }
        return;
      }
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      if (open && suggestionCount > 0) {
        if (suggestionIdx < 0 || suggestionIdx >= suggestionCount) return;
        if (suggestionMode === "keyword") pickKeyword(keywordSuggestions[suggestionIdx]);
        else if (suggestionMode === "value") pickValue(valueSuggestions[suggestionIdx]);
        else onpick?.(items[suggestionIdx]);
        return;
      }
      if (liveText !== "") {
        commitFreeText();
      }
      return;
    }

    if (e.key === "ArrowDown" || e.key === "ArrowUp" || (e.key === "Tab" && open)) {
      if (!suggestionCount) return;
      e.preventDefault();
      const reverse = e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey);
      const current = open ? suggestionIdx : -1;
      open = true;
      if (current < 0 || current >= suggestionCount) {
        suggestionIdx = reverse ? suggestionCount - 1 : 0;
      } else {
        suggestionIdx = (current + (reverse ? -1 : 1) + suggestionCount) % suggestionCount;
      }
      void tick().then(() =>
        listbox?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" }),
      );
      return;
    }

    if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        open = false;
        inputRef?.blur();
      }
      return;
    }
  }

  function handleInteractOutside(e: PointerEvent) {
    const target = e.target as Node | null;
    if (target && inputRef) {
      const wrapper = inputRef.closest("[data-hive-search-trigger]");
      if (wrapper && wrapper.contains(target)) {
        e.preventDefault();
      }
    }
  }
</script>

<Popover bind:open>
  <PopoverTrigger>
    {#snippet child({ props })}
      <div
        {...props}
        data-hive-search-trigger
        aria-disabled={disabled}
        class={cn("inline-flex min-w-0 w-full max-w-full flex-wrap items-stretch gap-1", className)}
        onmousedown={onTriggerMouseDown}
        onclick={onTriggerClick}
      >
        {#each committed as token, i (i)}
          {@const cfg = chipConfigForText(token.text)}
          {#if cfg}
            {@const raw = token.text.slice(cfg.keyword.length + 1)}
            {@const shown = cfg.resolveLabel?.(raw) ?? raw}
            <span
              class={cn(
                badgeVariants({ variant: cfg.variant ?? "secondary" }),
                "min-w-0 max-w-full justify-start",
              )}
            >
              {#if onchipedit}
                <button
                  type="button"
                  class="cursor-pointer truncate hover:underline"
                  onclick={(e) => {
                    e.stopPropagation();
                    onchipedit?.(i);
                  }}
                  onkeydown={(e) => e.stopPropagation()}>{cfg.label}: {shown}</button
                >
                <button
                  type="button"
                  class="cursor-pointer rounded-full text-muted-foreground hover:text-foreground"
                  aria-label={m.common_remove({}, locale.messageOptions()) + " " + shown}
                  onclick={(e) => {
                    e.stopPropagation();
                    onchipremove?.(i);
                  }}
                  onkeydown={(e) => e.stopPropagation()}><X class="size-3" /></button
                >
              {:else}
                <span class="truncate">{cfg.label}: {shown}</span>
              {/if}
            </span>
          {:else}
            <span class="whitespace-pre text-foreground">{token.text}</span>
          {/if}
        {/each}

        <span
          class={cn(
            "inline-flex min-w-0 max-w-full items-center",
            liveChip
              ? cn(badgeVariants({ variant: liveChip.variant ?? "secondary" }), "gap-0 px-2 py-0.5")
              : "flex-1 min-w-[6ch]",
          )}
        >
          {#if liveChip}
            <span class="mr-1">{liveChip.label}:</span>
          {/if}
          <input
            aria-labelledby={labelledBy}
            type="text"
            bind:this={inputRef}
            bind:value={() => liveValue, onInput}
            placeholder={liveChip ? "" : placeholder}
            {disabled}
            size={liveChip ? Math.max(liveValue.length + 1, 3) : size}
            class={cn(
              "w-full bg-transparent outline-none placeholder:text-muted-foreground",
              liveChip ? "min-w-[2ch] text-inherit" : undefined,
              inputClass,
            )}
            autocomplete="off"
            spellcheck="false"
            autocorrect="off"
            autocapitalize="off"
            onfocus={onFocus}
            onblur={onBlur}
            onkeydown={onKeydown}
          />
        </span>

        {#if trailing}
          {@render trailing()}
        {/if}
      </div>
    {/snippet}
  </PopoverTrigger>
  {#if open && suggestionCount > 0}
    <PopoverContent
      customAnchor={popoverAnchor}
      class={cn(
        "min-w-(--bits-popover-anchor-width) max-w-md max-h-64 overflow-auto p-0 ring-0 shadow-card",
        popoverContentClass,
      )}
      align="start"
      sideOffset={4}
      trapFocus={false}
      onOpenAutoFocus={(e) => e.preventDefault()}
      onCloseAutoFocus={(e) => e.preventDefault()}
      onInteractOutside={handleInteractOutside}
    >
      <ul bind:this={listbox} role="listbox" class="py-1">
        {#if suggestionMode === "keyword"}
          <li
            class="px-3 py-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground"
          >
            {m.shared_filters({}, locale.messageOptions())}
          </li>
          {#each keywordSuggestions as opt, i (opt.value)}
            <li
              role="option"
              aria-selected={i === suggestionIdx}
              class={cn(
                "border-l-2 px-3 py-1.5 text-sm transition-colors",
                i === suggestionIdx
                  ? "border-l-primary bg-primary/10 text-foreground"
                  : "border-l-transparent text-foreground",
              )}
              onmousedown={(e) => {
                e.preventDefault();
                pickKeyword(opt);
              }}
              onpointermove={() => (suggestionIdx = i)}
            >
              {opt.label}
            </li>
          {/each}
        {:else if suggestionMode === "value"}
          {#each valueSuggestions as opt, i (opt.value)}
            <li
              role="option"
              aria-selected={i === suggestionIdx}
              class={cn(
                "border-l-2 px-3 py-1.5 text-sm transition-colors",
                i === suggestionIdx
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-transparent text-foreground",
              )}
              onmousedown={(e) => {
                e.preventDefault();
                pickValue(opt);
              }}
              onpointermove={() => (suggestionIdx = i)}
            >
              {opt.label}
            </li>
          {/each}
        {:else if suggestionMode === "item" && getKey && getLabel}
          {#each items as o, i (getKey(o))}
            <li
              role="option"
              aria-selected={i === suggestionIdx}
              class={cn(
                "border-l-2 px-3 py-1.5 text-sm transition-colors",
                separatedItems && "border-b border-b-border py-2 last:border-b-0",
                i === suggestionIdx
                  ? "border-l-primary bg-primary/10 text-foreground"
                  : "border-l-transparent text-foreground",
              )}
              onmousedown={(e) => {
                e.preventDefault();
                onpick?.(o);
              }}
              onpointermove={() => (suggestionIdx = i)}
            >
              {#if item}
                {@render item(o, { active: i === suggestionIdx })}
              {:else}
                {getLabel(o)}
              {/if}
            </li>
          {/each}
        {/if}
      </ul>
    </PopoverContent>
  {/if}
</Popover>
