import { expect, it } from "bun:test";
import { conversationTurns } from "$lib/components/assistant/turns";
import {
  AssistantRunState,
  AssistantActionStatus,
  type AssistantConversationFieldsFragment,
} from "$lib/gql/graphql";

function conversation(): AssistantConversationFieldsFragment {
  const run = {
    id: "a",
    state: AssistantRunState.Failed,
    activity: "",
    model: "",
    startedAt: "",
    finishedAt: "",
  };
  const message = {
    id: "1",
    runId: run.id,
    role: "user",
    text: "Which light?",
    createdAt: "",
    attachments: [{ id: "image", name: "test.png", mime: "image/png" }],
  };
  return {
    id: "chat",
    autoTitle: "",
    titleOverride: "",
    revision: 1,
    updatedAt: "",
    messages: [message],
    actions: [],
    forms: [],
    runs: [run],
  };
}

it("offers the original request with its images unless the run issued an action", () => {
  const chat = conversation();
  expect(conversationTurns(chat)[0].retry).toEqual(chat.messages[0]);
  chat.actions.push({
    id: "cmd",
    runId: "a",
    status: AssistantActionStatus.Completed,
    title: "Toggle light",
    description: "",
    buttonLabel: "",
    targets: [],
    inputs: [],
    needsConfirmation: false,
    result: "",
    hasPrivateResult: false,
  });
  expect(conversationTurns(chat)[0].retry).toBeUndefined();
});

it("shows one copy of a retried question and preserves distinct images and partial replies", () => {
  const chat = conversation();
  chat.runs.push({ ...chat.runs[0], id: "b", state: AssistantRunState.Completed });
  chat.messages.push({ ...chat.messages[0], id: "2", runId: "b" });
  expect(conversationTurns(chat).map(({ run }) => run.id)).toEqual(["b"]);
  chat.messages[1].attachments = [];
  expect(conversationTurns(chat)).toHaveLength(2);
  chat.messages[1].attachments = chat.messages[0].attachments;
  chat.messages.push({
    ...chat.messages[0],
    id: "3",
    role: "assistant",
    text: "A lamp",
    attachments: [],
  });
  expect(conversationTurns(chat)).toHaveLength(2);
});
