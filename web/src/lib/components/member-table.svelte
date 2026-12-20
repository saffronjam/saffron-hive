<script lang="ts">
  import ResourceLink from "$lib/components/resource-link.svelte";
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "$lib/components/ui/table/index.js";
  import { Popover, PopoverContent, PopoverTrigger } from "$lib/components/ui/popover/index.js";
  import { Badge } from "$lib/components/ui/badge/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import { Plus, X, Search } from "@lucide/svelte";
  import { m } from "$lib/paraglide/messages.js";
  import { locale } from "$lib/i18n/locale.svelte";
  import { collator } from "$lib/i18n/format";

  interface RelatedItem {
    id: string;
    name: string;
    href: string;
  }

  interface MemberRow {
    id: string;
    name: string;
    type: string;
    related: RelatedItem[];
    href?: string;
  }

  interface Props {
    rows: MemberRow[];
    relatedLabel?: string;
    emptyMessage?: string;
    searchPlaceholder?: string;
    addLabel?: string;
    onadd?: () => void;
    onremove?: (id: string) => void;
    disabled?: boolean;
  }

  let {
    rows,
    relatedLabel,
    emptyMessage,
    searchPlaceholder,
    addLabel,
    onadd,
    onremove,
    disabled = false,
  }: Props = $props();

  const showRelated = $derived(relatedLabel !== undefined);
  const resolvedEmptyMessage = $derived(
    emptyMessage ?? m.member_empty({}, locale.messageOptions()),
  );
  const resolvedAddLabel = $derived(addLabel ?? m.group_member_add({}, locale.messageOptions()));

  let search = $state("");

  const MAX_CHIPS = 3;

  const filteredRows = $derived.by(() => {
    const nameCollator = collator({ numeric: true });
    const sorted = [...rows].sort((a, b) => nameCollator.compare(a.name, b.name));
    if (!search) return sorted;
    const q = search.toLowerCase();
    return sorted.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        (showRelated && r.related.some((rel) => rel.name.toLowerCase().includes(q))),
    );
  });
</script>

<div class="space-y-3">
  <div class="flex items-center gap-2">
    <div class="relative flex-1">
      <Search class="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        bind:value={search}
        placeholder={searchPlaceholder ?? m.member_search({}, locale.messageOptions())}
        class="pl-9"
      />
    </div>
    {#if onadd}
      <Button variant="outline" size="sm" onclick={onadd} class="shrink-0" {disabled}>
        <Plus class="size-4" />
        <span>{resolvedAddLabel}</span>
      </Button>
    {/if}
  </div>

  {#if rows.length === 0}
    <p class="py-6 text-center text-sm text-muted-foreground">
      {resolvedEmptyMessage}
    </p>
  {:else if filteredRows.length === 0}
    <p class="py-6 text-center text-sm text-muted-foreground">
      {m.shared_no_matches({}, locale.messageOptions())}
    </p>
  {:else}
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead class="w-24">{m.field_type({}, locale.messageOptions())}</TableHead>
          <TableHead>{m.field_name({}, locale.messageOptions())}</TableHead>
          {#if showRelated}
            <TableHead>{relatedLabel}</TableHead>
          {/if}
          {#if onremove}<TableHead class="w-10"></TableHead>{/if}
        </TableRow>
      </TableHeader>
      <TableBody>
        {#each filteredRows as row (row.id)}
          <tr
            data-slot="table-row"
            class={disabled
              ? "even:bg-muted/40 data-[state=selected]:bg-muted"
              : "even:bg-muted/40 hover:bg-muted/70 data-[state=selected]:bg-muted transition-colors"}
          >
            <TableCell>
              <HiveChip type={row.type} />
            </TableCell>
            <TableCell>
              {#if row.href}
                <ResourceLink href={row.href} class="text-left">
                  <span class="truncate">{row.name}</span>
                </ResourceLink>
              {:else}
                <span class="truncate">{row.name}</span>
              {/if}
            </TableCell>
            {#if showRelated}
              <TableCell>
                {#if row.related.length === 0}
                  <span class="text-muted-foreground">—</span>
                {:else}
                  <div class="flex flex-wrap items-center gap-1">
                    {#each row.related.slice(0, MAX_CHIPS) as rel (rel.id)}
                      <a href={rel.href} class="inline-flex">
                        <Badge variant="outline" class="hover:bg-muted">
                          {rel.name}
                        </Badge>
                      </a>
                    {/each}
                    {#if row.related.length > MAX_CHIPS}
                      {@const overflow = row.related.slice(MAX_CHIPS)}
                      <Popover>
                        <PopoverTrigger>
                          <Badge variant="outline" class="hover:bg-muted">
                            {m.member_more({ count: overflow.length }, locale.messageOptions())}
                          </Badge>
                        </PopoverTrigger>
                        <PopoverContent class="w-56 p-0">
                          <div class="max-h-48 overflow-y-auto p-2 space-y-1">
                            {#each overflow as rel (rel.id)}
                              <a
                                href={rel.href}
                                class="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
                              >
                                {rel.name}
                              </a>
                            {/each}
                          </div>
                        </PopoverContent>
                      </Popover>
                    {/if}
                  </div>
                {/if}
              </TableCell>
            {/if}
            {#if onremove}<TableCell>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onclick={() => onremove?.(row.id)}
                  {disabled}
                  aria-label={m.common_remove({}, locale.messageOptions())}
                >
                  <X class="size-4" />
                </Button>
              </TableCell>{/if}
          </tr>
        {/each}
      </TableBody>
    </Table>
  {/if}
</div>
