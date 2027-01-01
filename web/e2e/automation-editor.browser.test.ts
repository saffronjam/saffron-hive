import { revision } from "./revision";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "bun:test";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright-core";
import { graphql } from "$lib/gql";
import { Language } from "$lib/gql/graphql";
import { getContext } from "./setup.js";
const CREATE_AUTOMATION = graphql(`
  mutation BrowserAutomationEditorCreate($input: CreateAutomationInput!) {
    createAutomation(input: $input) {
      id
    }
  }
`);
const AUTOMATION_CONFIG = graphql(`
  query BrowserAutomationEditorConfig($id: ID!) {
    automation(id: $id) {
      definitions
      nodes {
        id
        type
        config {
          ...AutomationConfigFields
        }
      }
    }
  }
`);
const DELETE_AUTOMATION = graphql(`
  mutation BrowserAutomationEditorDelete($id: ID!) {
    deleteAutomation(id: $id) {
      count
    }
  }
`);
const SET_LANGUAGE = graphql(`
  mutation BrowserAutomationEditorSetLanguage($language: Language!, $expectedRevision: Int!) {
    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {
      language
    }
  }
`);
let browser: Browser;
let context: BrowserContext;
let page: Page;
let automationId: string | null = null;
const triggerId = "t1";
const actionId = "a1";
let pageErrors: string[] = [];
beforeAll(async () => {
  browser = await chromium.launch({ channel: "chrome", headless: true });
});
beforeEach(async () => {
  pageErrors = [];
  const { graphqlClient, token, appUrl } = getContext();
  await graphqlClient
    .mutation(SET_LANGUAGE, {
      expectedRevision: await revision(graphqlClient, "me"),
      language: Language.En,
    })
    .toPromise();
  const created = await graphqlClient
    .mutation(CREATE_AUTOMATION, {
      input: {
        name: "Compact node editor",
        enabled: false,
        nodes: [
          {
            id: triggerId,
            type: "trigger",
            config: {
              trigger: {
                mode: "schedule",
                scheduleSubmode: "custom",
                cronExpr: "0 13 7 * * TUE",
              },
            },
          },
          {
            id: actionId,
            type: "action",
            config: {
              action: {
                actionType: "toggle_device_state",
                targetType: "device",
                targetId: "0x00158d0001a2b3c4",
              },
            },
          },
        ],
        edges: [{ fromNodeId: triggerId, toNodeId: actionId }],
      },
    })
    .toPromise();
  if (created.error || !created.data)
    throw created.error ?? new Error("Automation fixture missing");
  automationId = created.data.createAutomation.id;
  context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    serviceWorkers: "block",
  });
  await context.addInitScript((authToken) => localStorage.setItem("hive.token", authToken), token);
  page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(`${appUrl}/automations/${automationId}`, { waitUntil: "domcontentloaded" });
  await page.locator(".svelte-flow__node").nth(1).waitFor();
});
afterEach(async () => {
  await context?.close();
  const { graphqlClient } = getContext();
  if (automationId)
    await graphqlClient.mutation(DELETE_AUTOMATION, { id: automationId }).toPromise();
  automationId = null;
  expect(pageErrors).toEqual([]);
});
afterAll(async () => {
  await browser?.close();
});
function node(id: string) {
  return page.locator(`.svelte-flow__node[data-id="${id}"]`);
}
const panel = () => page.locator("[data-node-panel]");
async function nodeHeights(): Promise<number[]> {
  return page
    .locator(".svelte-flow__node")
    .evaluateAll((nodes) =>
      nodes.map((element) => Math.round(element.getBoundingClientRect().height)),
    );
}
/** A point on empty canvas below the graph, clear of the panel and controls. */
async function emptyCanvasPoint(): Promise<{
  x: number;
  y: number;
}> {
  const pane = await page.locator(".svelte-flow__pane").boundingBox();
  if (!pane) throw new Error("canvas pane missing");
  return { x: pane.x + pane.width * 0.35, y: pane.y + pane.height - 60 };
}
it("keeps the automation header and early edits in place while the graph loads", async () => {
  const saved = "Compact node editor";
  await page.getByRole("link", { name: "Automations", exact: true }).first().click();
  const hold = Promise.withResolvers<void>();
  const name = page.getByPlaceholder("Automation name", { exact: true });
  const save = page.getByRole("button", { name: "Save", exact: true });
  await page.route("**/graphql*", async (route) => {
    const request = route.request();
    const operation =
      request.method() === "GET"
        ? new URL(request.url()).searchParams.get("operationName")
        : request.postDataJSON()?.operationName;
    if (operation === "Automation") await hold.promise;
    await route.continue();
  });
  try {
    await page.getByRole("link", { name: saved, exact: true }).click();
    await name.waitFor();
    expect(await node(triggerId).count()).toBe(0);
    expect(await name.inputValue()).toBe(saved);
    expect(await save.isDisabled()).toBe(true);
    await name.fill("Quick rename");
    expect(await save.isDisabled()).toBe(true);
  } finally {
    hold.resolve();
  }
  await node(triggerId).waitFor();
  expect(await name.evaluate((input) => input === document.activeElement)).toBe(true);
  expect(await name.inputValue()).toBe("Quick rename");
  expect(await save.isEnabled()).toBe(true);
  await name.blur();
  await page.keyboard.press("Control+z");
  expect(await name.inputValue()).toBe(saved);
  expect(await save.isDisabled()).toBe(true);
  expect(await node(actionId).count()).toBe(1);
});

it("dismisses the icon picker on navigation and keeps table actions readable", async () => {
  const name = "Compact node editor";
  await page.getByRole("link", { name: "Automations", exact: true }).first().click();
  const link = page.getByRole("link", { name, exact: true });
  const card = page.locator("main .shadow-card").filter({ has: link });
  await card.locator('[data-slot="popover-trigger"]').first().click();
  const icons = page.getByPlaceholder("Search icons…");
  await icons.waitFor();
  await link.click();
  await node(triggerId).waitFor();
  await page.goBack();
  await link.waitFor();
  await icons.waitFor({ state: "hidden" });

  await page.getByRole("button", { name: "Table view", exact: true }).click();
  const row = page.getByRole("row").filter({ has: link });
  const checkbox = row.getByRole("checkbox");
  await checkbox.click();
  const selected = page.getByText("1 selected", { exact: true });
  await selected.waitFor();
  await checkbox.click();
  expect(await selected.count()).toBe(1);

  await row.getByRole("button", { name: "Actions", exact: true }).click();
  const menu = page.getByRole("menu");
  await menu.getByText("Delete automation", { exact: true }).waitFor();
  expect(await menu.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
});

describe("automation editor nodes", () => {
  for (const action of ["blur", "save"] as const) {
    it(`defers validation of a blank trigger until ${action}`, async () => {
      await page.getByRole("button", { name: "Trigger", exact: true }).click();
      const picker = panel().getByPlaceholder("Select trigger");
      await picker.waitFor();
      const cardError = page.locator(".svelte-flow__node .text-destructive");
      expect(await cardError.count()).toBe(0);
      expect(await panel().getByRole("alert").count()).toBe(0);
      if (action === "blur") {
        await picker.click();
        await page.keyboard.press("Escape");
      } else {
        await page.getByRole("button", { name: "Save", exact: true }).click();
      }
      await cardError.filter({ hasText: "Pick a trigger" }).waitFor();
    });
  }

  it("shows compact summaries and edits in a panel that a canvas click closes", async () => {
    expect(await nodeHeights()).toEqual([72, 72]);
    expect(await node(triggerId).textContent()).toContain("07:13");
    expect(await page.locator('.svelte-flow__node [data-slot="select-trigger"]').count()).toBe(0);
    await node(triggerId).dblclick();
    await panel().waitFor();
    expect(await panel().locator('[data-slot="select-trigger"]').count()).toBeGreaterThan(0);
    const start = await emptyCanvasPoint();
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(start.x + 80, start.y - 40, { steps: 8 });
    await page.mouse.up();
    expect(await panel().count()).toBe(1);
    // The pan library swallows a click that lands right after a pan ends.
    await page.waitForTimeout(500);
    const point = await emptyCanvasPoint();
    await page.mouse.click(point.x, point.y);
    await panel().waitFor({ state: "detached" });
    await node(actionId).dblclick();
    await panel().waitFor();
    await page.keyboard.press("Escape");
    await panel().waitFor({ state: "detached" });
  });
  it("keeps node sizes in Live and opens the panel read-only", async () => {
    await page.getByRole("button", { name: "Live", exact: true }).click();
    expect(await nodeHeights()).toEqual([72, 72]);
    await node(triggerId).dblclick();
    await panel().waitFor();
    const triggers = panel().locator('[data-slot="select-trigger"]');
    expect(await triggers.count()).toBeGreaterThan(0);
    expect(await triggers.first().isDisabled()).toBe(true);
  });
  it("shows the automation by name in the Code view and completes keys by display name", async () => {
    await page.getByRole("button", { name: "Code", exact: true }).click();
    const editor = page.locator(".cm-content");
    await editor.waitFor();
    const printed = await editor.innerText();
    expect(printed).toContain('"toggle"');
    expect(printed).not.toContain("0x00158d0001a2b3c4");
    const deviceName = /"toggle": \{ "device": "([^"]+)"/.exec(printed)?.[1];
    expect(deviceName).toBeTruthy();
    await editor.click();
    await page.keyboard.press("Control+a");
    await page.keyboard.press("Delete");
    await page.keyboard.insertText(`{
  "name": "Compact node editor",
  "define": { "night": { "time": { "between": ["22:00", "06:00"] } } },
  "rules": [
    {
      "when": { "schedule": { "at": "07:13", "days": ["tue"] } },
      "if": "$night",
      "do": { "to`);
    await page.keyboard.type("g");
    const option = page.locator(".cm-tooltip-autocomplete li", { hasText: "Toggle state" });
    await option.waitFor();
    // The completion list ignores Enter for a moment after it opens.
    await page.waitForTimeout(200);
    await page.keyboard.press("Enter");
    await page.keyboard.insertText(`"device": ${JSON.stringify(deviceName)}`);
    await page.keyboard.press("Control+End");
    await page.keyboard.insertText(" }\n    }\n  ]\n}");
    expect(await editor.innerText()).toContain('"toggle": { "device"');
    await page.getByRole("button", { name: "Visual", exact: true }).click();
    await page.locator(".svelte-flow__node", { hasText: "$night" }).waitFor();
    await page.getByRole("button", { name: "Save", exact: true }).click();
    const { graphqlClient } = getContext();
    let saved: {
      definitions: string;
      nodes: {
        type: string;
        config: import("../src/lib/gql/graphql").AutomationConfigInput;
      }[];
    } | null = null;
    for (let attempt = 0; attempt < 20 && !saved?.definitions.includes("night"); attempt++) {
      await page.waitForTimeout(200);
      const result = await graphqlClient
        .query(AUTOMATION_CONFIG, { id: automationId! }, { requestPolicy: "network-only" })
        .toPromise();
      saved = result.data?.automation ?? null;
    }
    expect(JSON.parse(saved!.definitions)).toEqual({
      night: { kind: "condition", expr: 'time.between("22:00", "06:00")' },
    });
    const configs = saved!.nodes.map((node) => node.config);
    expect(configs).toContainEqual(
      expect.objectContaining({
        macro: expect.objectContaining({ name: "night", negate: false, arguments: [] }),
      }),
    );
    expect(configs).toContainEqual(
      expect.objectContaining({
        action: expect.objectContaining({
          actionType: "toggle_device_state",
          targetId: "0x00158d0001a2b3c4",
        }),
      }),
    );
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator(".svelte-flow__node").nth(1).waitFor();
    await page.getByRole("button", { name: "Code", exact: true }).click();
    await editor.waitFor();
    const reopened = await editor.innerText();
    expect(reopened).toContain('"night": { "time": { "between": ["22:00", "06:00"] } }');
    expect(reopened).toContain('"if": "$night"');
  });
});
it("keeps dirty edits when another client changes the automation", async () => {
  const { graphqlClient } = getContext();
  const name = page.getByPlaceholder("Automation name", { exact: true });
  await name.fill("Local draft");
  const result = await graphqlClient
    .mutation(
      `mutation($id:ID!,$input:UpdateAutomationInput!) { updateAutomation(id:$id,input:$input) { revision } }`,
      {
        id: automationId!,
        input: {
          expectedRevision: await revision(graphqlClient, "automation", automationId!),
          name: "Remote name",
        },
      },
    )
    .toPromise();
  expect(result.error).toBeUndefined();
  const reload = page.getByRole("button", {
    name: "Reload saved version",
    exact: true,
  });
  await reload.waitFor();
  expect(await page.getByRole("alert").innerText()).toContain(
    "Reloading will discard your unsaved edits.",
  );
  expect(await name.inputValue()).toBe("Local draft");
  expect(await page.getByRole("button", { name: "Save", exact: true }).isDisabled()).toBe(true);
  await page.screenshot({ path: "/tmp/hive-automation-conflict-dark.png", animations: "disabled" });
  await page.evaluate(() => document.documentElement.classList.remove("dark"));
  await page.screenshot({
    path: "/tmp/hive-automation-conflict-light.png",
    animations: "disabled",
  });
  await reload.click();
  await expect.poll(() => name.inputValue()).toBe("Remote name");
  expect(await reload.count()).toBe(0);
});

it("opens API-authored motion holds as standard controls and preserves them on save", async () => {
  const { graphqlClient } = getContext();
  const response = await graphqlClient
    .mutation(
      `mutation($id:ID!,$input:UpdateAutomationInput!) {
    updateAutomation(id:$id,input:$input){id}
  }`,
      {
        id: automationId!,
        input: {
          expectedRevision: await revision(graphqlClient, "automation", automationId!),
          nodes: [
            {
              id: triggerId,
              type: "trigger",
              config: {
                trigger: {
                  mode: "device_state",
                  deviceId: "0x00158d0008a9bac0",
                  property: "occupancy",
                  comparator: "==",
                  value: { booleanValue: false },
                  holdMs: 600000,
                },
              },
            },
            {
              id: actionId,
              type: "action",
              config: {
                action: {
                  actionType: "toggle_device_state",
                  targetType: "device",
                  targetId: "0x00158d0001a2b3c4",
                },
              },
            },
          ],
          edges: [{ fromNodeId: triggerId, toNodeId: actionId }],
        },
      },
    )
    .toPromise();
  expect(response.error).toBeUndefined();
  await page.reload({ waitUntil: "domcontentloaded" });
  await node(triggerId).waitFor();
  await expect.poll(() => node(triggerId).textContent()).toContain("Hallway Motion Sensor");
  expect(await node(triggerId).textContent()).not.toContain("trigger.payload");
  await node(triggerId).dblclick();
  await panel().waitFor();
  expect(await panel().innerText()).toContain("Hallway Motion Sensor");
  expect(await panel().innerText()).toContain("Off");
  expect(await panel().locator(`#trigger-${triggerId}-hold`).innerText()).toMatch(/10/);
  await page.screenshot({ path: "/tmp/hive-authoring-hold-dark.png", animations: "disabled" });
  await page.evaluate(() => document.documentElement.classList.remove("dark"));
  await page.screenshot({ path: "/tmp/hive-authoring-hold-light.png", animations: "disabled" });
  await page.keyboard.press("Escape");
  await page.getByPlaceholder("Automation name", { exact: true }).fill("Hallway motion hold");
  const savedResponse = page.waitForResponse((response) =>
    (response.request().postData() ?? "").includes("AutomationEditUpdate"),
  );
  await page.getByRole("button", { name: "Save", exact: true }).click();
  expect((await (await savedResponse).json()).errors).toBeUndefined();
  await expect
    .poll(async () => {
      const result = await graphqlClient
        .query(AUTOMATION_CONFIG, { id: automationId! }, { requestPolicy: "network-only" })
        .toPromise();
      return result.data?.automation?.nodes.find((n) => n.id === triggerId)?.config.trigger;
    })
    .toMatchObject({
      mode: "device_state",
      holdMs: 600000,
      deviceId: "0x00158d0008a9bac0",
      value: { booleanValue: false },
    });
  await page.reload({ waitUntil: "domcontentloaded" });
  await node(triggerId).dblclick();
  await panel().waitFor();
  expect(await panel().locator(`#trigger-${triggerId}-hold`).innerText()).toMatch(/10/);
});

it("repairs a disconnected gate and preserves inversion through save and reopen", async () => {
  await page.getByRole("button", { name: "Code", exact: true }).click();
  const editor = page.locator(".cm-content");
  await editor.click();
  await page.keyboard.press("Control+a");
  const { graphqlClient } = getContext();
  const original = await graphqlClient.query(AUTOMATION_CONFIG, { id: automationId! }).toPromise();
  const target = original.data?.automation?.nodes.find((n) => n.id === "a1")?.config.action
    ?.targetId;
  if (!target) throw new Error("missing fixture target");
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText(
    JSON.stringify({
      name: "Gated night lighting",
      graph: [
        { id: "t1", when: { schedule: { at: "01:00" } } },
        { id: "c1", if: { time: { between: ["00:00", "04:00"] } } },
        { id: "a1", do: { toggle: { device: target } }, after: ["c1"] },
      ],
    }),
  );
  await page.getByRole("button", { name: "Visual", exact: true }).click();
  await expect.poll(() => node("c1").innerText()).toContain("Connect an input");
  expect(await page.getByRole("switch").first().isDisabled()).toBe(true);
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect
    .poll(() => page.getByRole("button", { name: "Save", exact: true }).isDisabled())
    .toBe(true);
  await node("t1").locator(".source").hover();
  await node("c1").locator(".target").hover();
  const source = await node("t1").locator(".source").boundingBox();
  const destination = await node("c1").locator(".target").boundingBox();
  if (!source || !destination) throw new Error("missing connection handles");
  await page.mouse.move(source.x + source.width / 2, source.y + source.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    destination.x + destination.width / 2,
    destination.y + destination.height / 2,
    { steps: 16 },
  );
  await page.mouse.up();
  await expect.poll(() => node("c1").innerText()).not.toContain("Connect an input");
  expect(await page.getByRole("switch").first().isDisabled()).toBe(false);
  await node("c1").dblclick();
  await panel().getByRole("switch", { name: "Invert condition" }).click();
  await expect.poll(() => node("c1").innerText()).toContain("NOT (");
  await page.keyboard.press("Escape");
  await panel().waitFor({ state: "detached" });
  await page.keyboard.press("Control+z");
  await expect.poll(() => node("c1").innerText()).not.toContain("NOT (");
  await page.keyboard.press("Control+Shift+z");
  await expect.poll(() => node("c1").innerText()).toContain("NOT (");
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await expect.poll(() => editor.innerText()).toContain('"not"');
  await page.getByRole("button", { name: "Visual", exact: true }).click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect
    .poll(async () => {
      const result = await graphqlClient
        .query(AUTOMATION_CONFIG, { id: automationId! }, { requestPolicy: "network-only" })
        .toPromise();
      return result.data?.automation?.nodes.find((n) => n.id === "c1")?.config.condition?.negate;
    })
    .toBe(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect.poll(() => node("c1").innerText()).toContain("NOT (");
  await node("c1").dblclick();
  expect(await panel().getByRole("switch", { name: "Invert condition" }).isChecked()).toBe(true);
  for (const theme of ["dark", "light"]) {
    await page.evaluate(
      (value) => document.documentElement.classList.toggle("dark", value === "dark"),
      theme,
    );
    await page.screenshot({
      path: `/tmp/hive-condition-gates-${theme}.png`,
      fullPage: true,
      animations: "disabled",
    });
  }
});

it("saves a mismatched button press disabled and enables the repaired draft", async () => {
  const save = page.getByRole("button", { name: "Save", exact: true });
  const enabled = page.getByRole("switch").first();
  const visual = page.getByRole("button", { name: "Visual", exact: true });
  const warning = "Choose a press this button supports.";
  const { graphqlClient } = getContext();
  const savedPress = async () => {
    const result = await graphqlClient
      .query(AUTOMATION_CONFIG, { id: automationId! }, { requestPolicy: "network-only" })
      .toPromise();
    return result.data?.automation?.nodes.find((n) => n.type === "trigger")?.config.trigger
      ?.eventValue;
  };
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await page.locator(".cm-content").click();
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText("{");
  await expect.poll(() => visual.isDisabled()).toBe(true);
  expect(await save.isDisabled()).toBe(true);
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText(
    JSON.stringify({
      name: "Office switch",
      rules: [
        {
          when: { device: "Office Button", event: "on_press" },
          do: { toggle: { device: "0x00158d0001a2b3c4" } },
        },
      ],
    }),
  );
  await page.getByRole("alert").filter({ hasText: warning }).waitFor();
  expect(await enabled.isDisabled()).toBe(true);
  await visual.click();
  await save.click();
  await expect.poll(savedPress).toBe("on_press");
  await page.reload({ waitUntil: "domcontentloaded" });
  const trigger = page.locator(".svelte-flow__node", { hasText: warning });
  await trigger.dblclick();
  expect(await page.getByText(/A target is unavailable/).count()).toBe(0);
  await panel().getByText("On press", { exact: true }).waitFor();
  await panel().getByRole("button", { name: "Open options" }).last().click();
  await page.getByRole("option", { name: /^single$/i }).click();
  await expect.poll(() => enabled.isDisabled()).toBe(false);
  await enabled.click();
  await save.click();
  await expect.poll(savedPress).toBe("single");
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator(".svelte-flow__node", { hasText: /single on Office Button/i }).waitFor();
  expect(await enabled.getAttribute("aria-checked")).toBe("true");
});

it("flags a saved state expression on its trigger and clears the issue on repair", async () => {
  const { graphqlClient } = getContext();
  const result = await graphqlClient
    .mutation(
      `mutation($id:ID!,$input:UpdateAutomationInput!) {updateAutomation(id:$id,input:$input){revision}}`,
      {
        id: automationId!,
        input: {
          expectedRevision: await revision(graphqlClient, "automation", automationId!),
          nodes: [
            {
              id: "t1",
              type: "trigger",
              config: {
                trigger: {
                  mode: "custom",
                  eventType: "device.state_changed",
                  customExpr: 'trigger.payload.state.action == "on_press"',
                },
              },
            },
            {
              id: "a1",
              type: "action",
              config: {
                action: {
                  actionType: "toggle_device_state",
                  targetType: "device",
                  targetId: "0x00158d0001a2b3c4",
                },
              },
            },
          ],
          edges: [{ fromNodeId: "t1", toNodeId: "a1" }],
        },
      },
    )
    .toPromise();
  expect(result.error).toBeUndefined();
  await page.reload({ waitUntil: "domcontentloaded" });
  const message = "Button presses require a Device event trigger";
  await expect.poll(() => node("t1").innerText()).toContain(message);
  const enabled = page.getByRole("switch").first();
  expect(await enabled.isDisabled()).toBe(true);
  await node("t1").dblclick();
  await panel().getByRole("alert").filter({ hasText: message }).waitFor();
  await panel().getByText("Device for hold timing").waitFor();
  await panel().locator("input.font-mono").fill("trigger.payload.state.battery != nil");
  await expect.poll(() => enabled.isDisabled()).toBe(false);
  await expect.poll(() => node("t1").innerText()).not.toContain(message);
});
