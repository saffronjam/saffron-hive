import type { AssistantConversationFieldsFragment as Conversation } from "$lib/gql/graphql";

export function conversationTurns(conversation: Conversation) {
  const turns = conversation.runs.map((run) => {
    const messages = conversation.messages.filter((message) => message.runId === run.id);
    const actions = conversation.actions.filter((action) => action.runId === run.id);
    const forms = conversation.forms.filter((form) => form.runId === run.id);
    const request = messages.find((message) => message.role === "user");
    const retry = run.state === "FAILED" && !actions.length ? request : undefined;
    return { run, messages, actions, forms, request, retry };
  });
  return turns.filter(({ retry, messages, forms }, index) => {
    const next = turns[index + 1]?.request;
    if (!retry || !next || messages.length !== 1 || forms.length) return true;
    return (
      retry.text !== next.text ||
      retry.attachments.length !== next.attachments.length ||
      retry.attachments.some((file, i) => file.id !== next.attachments[i].id)
    );
  });
}
