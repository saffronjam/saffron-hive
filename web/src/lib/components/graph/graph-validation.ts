import type { Node, Edge } from "@xyflow/svelte";
import { m } from "$lib/i18n/messages";
import { locale } from "$lib/i18n/locale.svelte";
import type { TriggerConfig } from "./trigger-expr";
import type { ConditionConfig } from "./condition-expr";
import { automationValidationMessage } from "$lib/i18n/automation-validation";

/** Connection errors for runnable graphs, keyed by the node to repair. */
export function graphConnectionErrors(nodes: Node[], edges: Edge[]): Map<string, string> {
  const reachable = new Set(nodes.filter((n) => n.type === "trigger").map((n) => n.id));
  const outgoing = new Map<string, string[]>();
  for (const edge of edges)
    outgoing.set(edge.source, [...(outgoing.get(edge.source) ?? []), edge.target]);
  const queue = [...reachable];
  for (let i = 0; i < queue.length; i++) {
    for (const next of outgoing.get(queue[i]) ?? []) {
      if (!reachable.has(next)) {
        reachable.add(next);
        queue.push(next);
      }
    }
  }
  const errors = new Map<string, string>();
  for (const node of nodes) {
    if (node.type !== "trigger" && !reachable.has(node.id)) {
      errors.set(node.id, m.automation_graph_input_required({}, locale.messageOptions()));
    }
    if (node.type === "operator") {
      const config = node.data.config as { operator: string };
      if (!["AND", "OR"].includes(config.operator)) {
        errors.set(node.id, m.automation_graph_invalid_operator({}, locale.messageOptions()));
      }
    }
  }
  return errors;
}

function expressionKey(node: Node, definitions: string): string {
  const config = node.data.config as TriggerConfig | ConditionConfig;
  if (config.mode === "macro") return JSON.stringify([config.macro, definitions]);
  return JSON.stringify([
    node.type,
    config.mode,
    "eventType" in config ? config.eventType : null,
    config.customExpr,
  ]);
}

/** A server diagnosis applies to the expression it checked, even across header edits and undo. */
export function stateReadIssues(
  issues: readonly { nodeId?: string | null; code: string }[],
  nodes: Node[],
  definitions: string,
) {
  const result = new Map<
    string,
    { key: string; code: "button_as_state" | "invalid_state_field" }
  >();
  for (const issue of issues) {
    if (!issue.nodeId || (issue.code !== "BUTTON_AS_STATE" && issue.code !== "INVALID_STATE_FIELD"))
      continue;
    const node = nodes.find((n) => n.id === issue.nodeId);
    if (node)
      result.set(node.id, {
        key: expressionKey(node, definitions),
        code: issue.code === "BUTTON_AS_STATE" ? "button_as_state" : "invalid_state_field",
      });
  }
  return result;
}

export function stateReadErrors(
  issues: ReturnType<typeof stateReadIssues>,
  nodes: Node[],
  definitions: string,
) {
  const errors = new Map<string, string>();
  for (const node of nodes) {
    const issue = issues.get(node.id);
    if (issue && issue.key === expressionKey(node, definitions))
      errors.set(node.id, automationValidationMessage(issue.code));
  }
  return errors;
}
