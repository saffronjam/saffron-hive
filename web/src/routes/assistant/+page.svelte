<script lang="ts">
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { IsMobile } from "$lib/hooks/is-mobile.svelte";
  import { onMount } from "svelte";
  import { prefersReducedMotion } from "svelte/motion";
  import { fade, fly } from "svelte/transition";
  import { flip } from "svelte/animate";
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { getContextClient } from "@urql/svelte";
  import { CHAT_LIST, CHAT_RENAME, CHAT_DELETE } from "$lib/assistant";
  import {
    clearSessionSnapshot,
    loadSessionSnapshot,
    saveSessionSnapshot,
  } from "$lib/session-cache";
  import { DropdownMenuItem } from "$lib/components/ui/dropdown-menu";
  import PointMenu from "$lib/components/point-menu.svelte";
  import type {
    AssistantChatListQuery,
    AssistantConversationFieldsFragment,
  } from "$lib/gql/graphql";
  import { onGraphQLRecovered } from "$lib/graphql/app-recovery";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Select, SelectContent, SelectItem, SelectTrigger } from "$lib/components/ui/select";
  import ConfirmDialog from "$lib/components/confirm-dialog.svelte";
  import Conversation from "$lib/components/assistant/conversation.svelte";
  import { MessageCircle, Plus, Pencil, Trash2 } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { formatRelative } from "$lib/time-format";
  const options = $derived(locale.messageOptions());
  const client = getContextClient();
  const compact = new IsMobile(1024);
  let historyList = $state<HTMLDivElement>();
  $effect(() => {
    if (historyList && selected) {
      historyList.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
    }
  });
  type Chat = AssistantChatListQuery["assistantConversations"][number];
  const recentKey = "assistant-last-chat";
  const resumeMs = 10 * 60_000;
  let chats = $state<Chat[]>([]);
  let initial = $state.raw<AssistantConversationFieldsFragment>();
  let showWelcome = $state(false);
  let target = $state<Chat>();
  let menu = $state<{ x: number; y: number } | null>(null);
  let menuOpen = $state(false);
  let mounted = false;
  let enabled = $state(false);
  let loaded = $state(false);
  let error = $state("");
  let busy = $state(false);
  let deleting = $state(false);
  let renaming = $state(false);
  let title = $state("");
  let now = $state(new Date());
  const id = $derived(page.url.searchParams.get("chat") ?? "");
  const selected = $derived(chats.find((c) => c.id === id));
  function chatName(chat: Chat) {
    return chat.titleOverride || chat.autoTitle || m.assistant_new({}, options);
  }
  function updateChat(conversation: AssistantConversationFieldsFragment) {
    if (!conversation.messages.length) return;
    const { id, autoTitle, titleOverride, revision, updatedAt } = conversation;
    const chat = { id, autoTitle, titleOverride, revision, updatedAt };
    const current = chats.find((c) => c.id === chat.id);
    if (!current || chat.revision > current.revision) {
      chats = [...chats.filter((c) => c.id !== chat.id), chat].sort((a, b) =>
        b.updatedAt.localeCompare(a.updatedAt),
      );
    }
  }
  function showMenu(event: MouseEvent, chat: Chat) {
    event.preventDefault();
    target = chat;
    menu = { x: event.clientX, y: event.clientY };
    menuOpen = true;
  }
  function editName(chat: Chat) {
    target = chat;
    title = chat.titleOverride ?? "";
    renaming = true;
  }
  function confirmDelete(chat: Chat) {
    target = chat;
    deleting = true;
  }
  async function load() {
    const r = await client.query(CHAT_LIST, {}, { requestPolicy: "network-only" }).toPromise();
    if (!mounted) return;
    if (r.error) {
      error = graphqlErrorMessage(r.error, m.assistant_error({}, options));
      return;
    }
    error = "";
    chats = (r.data?.assistantConversations ?? []).map((chat) => {
      const current = chats.find((c) => c.id === chat.id);
      return current && current.revision > chat.revision ? current : chat;
    });
    enabled = r.data?.claudeConfig?.enabled ?? false;
    if (!loaded && !id) {
      const last = loadSessionSnapshot<{ id: string; expires: number }>(
        sessionStorage,
        recentKey,
        1,
      );
      if (last && last.expires > Date.now() && chats.some((chat) => chat.id === last.id)) {
        await choose(last.id);
      }
    } else if (id && !selected) {
      await choose("");
    }
    loaded = true;
  }
  async function choose(value: string) {
    await goto(value ? "/assistant?chat=" + encodeURIComponent(value) : "/assistant", {
      replaceState: true,
      noScroll: true,
    });
  }
  async function openCreated(chat: AssistantConversationFieldsFragment) {
    if (!mounted || id) return;
    initial = chat;
    updateChat(chat);
    await choose(chat.id);
    initial = undefined;
  }
  $effect(() => {
    if (!loaded) return;
    if (id)
      saveSessionSnapshot(sessionStorage, recentKey, 1, { id, expires: Date.now() + resumeMs });
    else clearSessionSnapshot(sessionStorage, recentKey);
  });
  async function remove() {
    if (!target) return;
    busy = true;
    const removed = target.id;
    const r = await client.mutation(CHAT_DELETE, { id: removed }).toPromise();
    busy = false;
    if (r.error) {
      error = graphqlErrorMessage(r.error, m.assistant_error({}, options));
      return;
    }
    deleting = false;
    chats = chats.filter((chat) => chat.id !== removed);
    if (mounted && id === removed) await choose("");
  }
  async function rename() {
    if (!target) return;
    busy = true;
    const r = await client.mutation(CHAT_RENAME, { id: target.id, title }).toPromise();
    busy = false;
    if (r.error) {
      error = graphqlErrorMessage(r.error, m.assistant_error({}, options));
      return;
    }
    renaming = false;
    if (r.data) updateChat(r.data.renameAssistantConversation);
  }
  $effect(() => {
    pageHeader.breadcrumbs = [{ label: m.assistant_title({}, options) }];
    pageHeader.viewToggle = null;
    pageHeader.actions =
      compact.current && id
        ? [
            {
              label: m.assistant_new({}, options),
              icon: Plus,
              disabled: !enabled || busy,
              onclick: () => void choose(""),
            },
          ]
        : [];
  });
  onMount(() => {
    mounted = true;
    void load();
    const timer = setInterval(() => {
      now = new Date();
    }, 30_000);
    return () => {
      mounted = false;
      clearInterval(timer);
    };
  });
  onGraphQLRecovered(() => {
    void load();
  });
  watchErrorToast(() => error);
</script>

<div class="page-enter flex min-h-0 w-full flex-1 gap-6 overflow-hidden">
  {#if !compact.current}
    <nav
      aria-label={m.assistant_history({}, options)}
      class="flex min-h-0 w-56 shrink-0 flex-col gap-2 border-r pr-4 xl:w-64"
    >
      <div class="flex h-9 shrink-0 items-center justify-between pl-3">
        <h2 class="text-xs font-medium text-muted-foreground">
          {m.assistant_history({}, options)}
        </h2>
        {#if id}
          <Button
            variant="ghost"
            size="icon-sm"
            disabled={!enabled || busy}
            aria-label={m.assistant_new({}, options)}
            onclick={() => void choose("")}
          >
            <Plus class="size-4" />
          </Button>
        {/if}
      </div>
      <div bind:this={historyList} class="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {#each chats as chat (chat.id)}
          <a
            href={`/assistant?chat=${encodeURIComponent(chat.id)}`}
            in:fly={{
              y: -4,
              duration: !prefersReducedMotion.current && initial?.id === chat.id ? 200 : 0,
            }}
            animate:flip={{ duration: prefersReducedMotion.current ? 0 : 180 }}
            data-sveltekit-replacestate
            data-sveltekit-noscroll
            data-sveltekit-keepfocus
            oncontextmenu={(event) => showMenu(event, chat)}
            aria-current={chat.id === id ? "page" : undefined}
            class="block rounded-md py-2 pl-3 text-sm text-muted-foreground transition-colors duration-200 hover:bg-accent/70 hover:text-foreground focus-visible:outline-ring focus-visible:-outline-offset-2 aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
          >
            <span
              class="block overflow-hidden pr-4 whitespace-nowrap mask-r-from-[calc(100%-1rem)] mask-r-to-100%"
              >{chatName(chat)}</span
            >
          </a>
        {/each}
      </div>
    </nav>
  {/if}
  <div class="mx-auto flex min-h-0 min-w-0 max-w-5xl flex-1 flex-col gap-4 overflow-hidden">
    <div class="min-h-9 shrink-0 lg:min-h-8">
      {#if (compact.current && chats.length) || selected}
        <div
          class="flex items-center justify-between gap-2 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
        >
          {#if compact.current}
            <div class="min-w-0 flex-1">
              <Select
                type="single"
                value={id}
                disabled={chats.length === 0}
                onValueChange={(v) => {
                  if (v) void choose(v);
                }}
                ><SelectTrigger
                  class="w-full min-w-0 max-w-sm"
                  aria-label={m.assistant_history({}, options)}
                  ><span class="min-w-0 flex-1 truncate text-left"
                    >{selected ? chatName(selected) : m.assistant_history({}, options)}</span
                  ></SelectTrigger
                ><SelectContent class="max-w-[calc(100vw-2rem)]"
                  >{#each chats as chat (chat.id)}<SelectItem
                      value={chat.id}
                      label={chatName(chat)}
                    >
                      <div class="flex w-full min-w-0 items-baseline gap-2">
                        <span class="min-w-0 flex-1 truncate">{chatName(chat)}</span>
                        <time
                          datetime={chat.updatedAt}
                          class="text-muted-foreground shrink-0 text-xs"
                          >{formatRelative(new Date(chat.updatedAt), now, "relative")}</time
                        >
                      </div>
                    </SelectItem>{/each}</SelectContent
                ></Select
              >
            </div>
          {:else if selected}
            <h2 class="min-w-0 flex-1 truncate px-1 text-sm font-medium">{chatName(selected)}</h2>
          {/if}
          {#if selected}<Button
              variant="ghost"
              size="icon-sm"
              class="shrink-0"
              aria-label={m.assistant_rename({}, options)}
              onclick={() => editName(selected!)}><Pencil class="size-4" /></Button
            ><Button
              variant="ghost"
              size="icon-sm"
              class="shrink-0"
              aria-label={m.assistant_delete({}, options)}
              onclick={() => confirmDelete(selected!)}><Trash2 class="size-4" /></Button
            >{/if}
        </div>
      {/if}
    </div>
    {#if loaded && !enabled}<div
        class="bg-card shadow-card flex flex-wrap items-center justify-between gap-3 rounded-lg p-4"
      >
        <p class="text-muted-foreground text-sm">{m.assistant_disabled({}, options)}</p>
        <Button variant="outline" size="sm" href="/integrations/claude"
          >{m.assistant_configure({}, options)}</Button
        >
      </div>{/if}
    {#if id || loaded}
      <div
        class="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_auto] gap-4 overflow-hidden"
      >
        {#if showWelcome}
          <div
            transition:fade={{ duration: prefersReducedMotion.current ? 0 : 180 }}
            class="pointer-events-none col-start-1 row-start-1 flex h-48 max-h-full flex-col items-center justify-center gap-3 overflow-hidden px-1 text-center"
          >
            <MessageCircle class="text-primary size-8" />
            <h2 class="text-xl font-medium">{m.assistant_empty({}, options)}</h2>
            <p class="text-muted-foreground max-w-md text-sm">{m.assistant_hint({}, options)}</p>
          </div>
        {/if}
        {#key id}
          <Conversation
            {id}
            {initial}
            enabled={enabled && !busy}
            onemptychange={(empty) => {
              showWelcome = empty;
            }}
            onchange={updateChat}
            oncreated={openCreated}
          />
        {/key}
      </div>
    {/if}
  </div>
</div>
<PointMenu bind:open={menuOpen} at={menu}>
  {#if target}
    <DropdownMenuItem onclick={() => editName(target!)}
      ><Pencil />{m.common_rename({}, options)}</DropdownMenuItem
    >
    <DropdownMenuItem variant="destructive" onclick={() => confirmDelete(target!)}
      ><Trash2 />{m.common_delete({}, options)}</DropdownMenuItem
    >
  {/if}
</PointMenu>
<ConfirmDialog
  bind:open={deleting}
  title={m.assistant_delete({}, options)}
  description={m.assistant_delete_description({}, options)}
  confirmLabel={m.assistant_delete({}, options)}
  loading={busy}
  onconfirm={() => {
    void remove();
  }}
  oncancel={() => (deleting = false)}
/>
<ConfirmDialog
  bind:open={renaming}
  title={m.assistant_rename({}, options)}
  description={m.assistant_name_hint({}, options)}
  confirmLabel={m.common_save({}, options)}
  variant="default"
  loading={busy}
  onconfirm={() => {
    void rename();
  }}
  oncancel={() => (renaming = false)}
  ><Input
    aria-label={m.assistant_rename({}, options)}
    bind:value={title}
    placeholder={target?.autoTitle || m.assistant_new({}, options)}
    oninput={(event) => {
      event.currentTarget.value = Array.from(event.currentTarget.value).slice(0, 120).join("");
    }}
  /></ConfirmDialog
>
