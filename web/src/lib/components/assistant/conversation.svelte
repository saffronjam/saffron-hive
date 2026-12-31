<script lang="ts">
  import { withMinimumFeedback } from "$lib/minimum-feedback";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { onMount, tick, untrack } from "svelte";
  import { getContextClient, subscriptionStore } from "@urql/svelte";
  import type { AssistantConversationFieldsFragment } from "$lib/gql/graphql";
  import {
    CHAT_CREATE,
    CHAT_GET,
    CHAT_WATCH,
    CHAT_SEND,
    CHAT_STOP,
    uploadAssistantImage,
  } from "$lib/assistant";
  import { onGraphQLRecovered } from "$lib/graphql/app-recovery";
  import Message from "./message.svelte";
  import Action from "./action.svelte";
  import Image from "./image.svelte";
  import Composer from "./composer.svelte";
  import { conversationTurns } from "./turns";
  import ChatForm from "./chat-form.svelte";
  import { Button } from "$lib/components/ui/button";
  import { toast } from "svelte-sonner";
  import { CircleAlert, RotateCcw } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  let {
    id,
    enabled,
    initial,
    oncreated,
    onemptychange,
    onchange,
  }: {
    id: string;
    enabled: boolean;
    initial?: AssistantConversationFieldsFragment;
    onemptychange: (empty: boolean) => void;
    oncreated: (conversation: AssistantConversationFieldsFragment) => Promise<void>;
    onchange: (conversation: AssistantConversationFieldsFragment) => void;
  } = $props();
  const options = $derived(locale.messageOptions());
  const client = getContextClient();
  let conversation = $state<AssistantConversationFieldsFragment | null>(
    untrack(() => initial ?? null),
  );
  const firstRun = untrack(() => initial?.runs[0]?.id);
  let error = $state("");
  let scroller = $state<HTMLDivElement>();
  let nearBottom = true;
  let hasScrolled = false;
  const events = subscriptionStore({
    client,
    query: CHAT_WATCH,
    pause: untrack(() => !id),
    variables: { id: untrack(() => id) },
  });
  let retrySnapshot = $state.raw<AssistantConversationFieldsFragment | null>(null);
  const retrying = $derived(!!retrySnapshot);
  const displayed = $derived(retrySnapshot ?? conversation);
  const active = $derived(
    displayed?.runs.find((r) => r.state === "RUNNING" || r.state === "WAITING") ??
      displayed?.runs.find((r) => r.state === "QUEUED"),
  );
  const activity = $derived(
    active?.state === "WAITING"
      ? m.assistant_waiting({}, options)
      : active?.state === "QUEUED"
        ? m.assistant_queued({}, options)
        : active?.activity === "classifying"
          ? m.assistant_classifying({}, options)
          : active?.activity === "retrying"
            ? m.assistant_retrying({}, options)
            : active?.activity === "writing"
              ? m.assistant_writing({}, options)
              : active?.activity === "reading"
                ? m.assistant_reading({}, options)
                : m.assistant_thinking({}, options),
  );
  function apply(c: AssistantConversationFieldsFragment) {
    if (!conversation || c.revision > conversation.revision) {
      conversation = c;
      onchange(c);
    }
  }
  async function load() {
    if (!id) return;
    const r = await client.query(CHAT_GET, { id }, { requestPolicy: "network-only" }).toPromise();
    if (r.error) error = graphqlErrorMessage(r.error, m.assistant_error({}, options));
    else if (r.data) {
      error = "";
      apply(r.data.assistantConversation);
    }
  }
  const fieldFlushers = new Map<string, () => Promise<void>>();
  function registerField(key: string, flush: () => Promise<void>) {
    fieldFlushers.set(key, flush);
    return () => {
      if (fieldFlushers.get(key) === flush) fieldFlushers.delete(key);
    };
  }
  const turns = $derived(displayed ? conversationTurns(displayed) : []);
  const retryMessage = $derived(turns.at(-1)?.retry);
  let sending = $state(false);
  const empty = $derived(!sending && (displayed ? displayed.messages.length === 0 : !id));
  $effect(() => onemptychange(empty));
  let retryAttempt: { messageId: string; clientId: string } | undefined;
  async function retry() {
    const message = retryMessage;
    if (!message || !enabled || active || sending || retrying) return;
    retrySnapshot = conversation;
    const toastId = "assistant-retry-" + message.id;
    toast.dismiss(toastId);
    if (retryAttempt?.messageId !== message.id)
      retryAttempt = { messageId: message.id, clientId: crypto.randomUUID() };
    try {
      await withMinimumFeedback(
        submitMessage(
          message.text,
          message.attachments.map((file) => file.id),
          retryAttempt.clientId,
        ),
      );
    } catch (e) {
      toast.error(graphqlErrorMessage(e, m.assistant_send_failed({}, options)), { id: toastId });
    } finally {
      retrySnapshot = null;
    }
  }
  let draftId = "";
  const uploads = new Map<string, string[]>();
  async function send(text: string, files: File[], clientId: string) {
    sending = true;
    try {
      if (!id && !draftId) {
        const r = await client.mutation(CHAT_CREATE, {}).toPromise();
        if (r.error || !r.data) throw r.error ?? new Error(m.assistant_error({}, options));
        draftId = r.data.createAssistantConversation.id;
      }
      let ids = uploads.get(clientId) ?? [];
      for (let i = ids.length; i < files.length; i++) {
        const a = await uploadAssistantImage(id || draftId, files[i]);
        ids = [...ids, a.id];
        uploads.set(clientId, ids);
      }
      await submitMessage(text, ids, clientId);
      uploads.delete(clientId);
    } finally {
      sending = false;
    }
  }
  async function submitMessage(text: string, ids: string[], clientId: string) {
    await Promise.all([...fieldFlushers.values()].map((flush) => flush()));
    const r = await client
      .mutation(CHAT_SEND, {
        input: { conversationId: id || draftId, clientId, text, attachmentIds: ids },
      })
      .toPromise();
    if (r.error) throw r.error;
    if (r.data) {
      const chat = r.data.sendAssistantMessage;
      if (id) apply(chat);
      else await oncreated(chat);
    }
  }
  async function stop() {
    const r = await client.mutation(CHAT_STOP, { id }).toPromise();
    if (r.error) error = graphqlErrorMessage(r.error, m.assistant_error({}, options));
    await load();
  }
  $effect(() => {
    const snapshot = $events.data?.assistantConversationChanged;
    if (snapshot) untrack(() => apply(snapshot));
  });
  $effect(() => {
    if (displayed?.revision !== undefined && nearBottom)
      void tick().then(() => {
        if (scroller) {
          scroller.scrollTo({
            top: scroller.scrollHeight,
            behavior: hasScrolled ? "auto" : "instant",
          });
          hasScrolled = true;
        }
      });
  });
  onMount(() => {
    void load();
  });
  onGraphQLRecovered(() => {
    void load();
  });
  watchErrorToast(() => error);
</script>

<div
  bind:this={scroller}
  class="col-start-1 row-start-1 min-h-0 overflow-y-auto overscroll-contain scroll-smooth motion-reduce:scroll-auto"
  onscroll={() => {
    if (scroller)
      nearBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 100;
  }}
>
  <div class="mx-auto max-w-3xl space-y-6 px-1 pb-3">
    {#each turns as { run, messages, actions, forms } (run.id)}<section
        class={[
          "space-y-4",
          run.id === firstRun &&
            "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200",
        ]}
        aria-label={run.model || m.assistant_title({}, options)}
      >
        {#each messages as message (message.id)}{#if message.text.trim() || message.attachments.length}<div
              class={message.role === "user"
                ? "bg-muted ml-auto w-fit max-w-[90%] rounded-lg px-4 py-3"
                : "px-1"}
            >
              <Message
                text={message.text}
                role={message.role}
              />{#if message.attachments.length}<div class="mt-3 flex flex-wrap gap-2">
                  {#each message.attachments as attachment (attachment.id)}<Image
                      id={attachment.id}
                      name={attachment.name}
                    />{/each}
                </div>{/if}
            </div>{/if}{/each}
        {#each actions as action (action.id)}<Action
            {action}
            conversationId={id}
            onchange={apply}
          />{/each}
        {#each forms as form (form.id)}
          <ChatForm {form} conversationId={id} onchange={apply} register={registerField} />
        {/each}
        {#if run.state === "FAILED"}
          <div class="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span class="flex items-center gap-1.5 text-destructive" role="alert">
              <CircleAlert class="size-4 shrink-0" aria-hidden="true" />{m.assistant_reply_failed(
                {},
                options,
              )}
            </span>
            {#if retryMessage?.runId === run.id}
              <Button
                variant="outline"
                size="sm"
                onclick={retry}
                disabled={!enabled || !!active || sending || retrying}
                aria-busy={retrying}
              >
                <RotateCcw
                  class={retrying ? "animate-spin motion-reduce:animate-none" : ""}
                />{m.common_try_again({}, options)}
              </Button>
            {/if}
          </div>
        {:else if run.state === "INTERRUPTED"}<p class="text-muted-foreground text-sm">
            {m.assistant_interrupted({}, options)}
          </p>{:else if run.state === "STOPPED"}<p class="text-muted-foreground text-xs">
            {m.assistant_stopped({}, options)}
          </p>{:else if run.state === "QUEUED"}<p class="text-muted-foreground text-xs">
            {m.assistant_queued({}, options)}
          </p>{/if}
      </section>{/each}
    {#if active}<div
        class="text-muted-foreground flex items-center gap-2 text-sm"
        role="status"
        aria-live="polite"
      >
        <span class="bg-primary size-2 rounded-full motion-safe:animate-pulse"></span>{activity}
      </div>{/if}
  </div>
</div>

<div class="col-start-1 row-start-2 mx-auto min-h-0 w-full max-w-3xl overflow-y-auto p-1">
  <Composer
    disabled={!enabled || (!!id && !conversation) || retrying}
    running={!!active}
    waiting={active?.state === "WAITING"}
    onsend={send}
    onstop={stop}
  />
</div>
