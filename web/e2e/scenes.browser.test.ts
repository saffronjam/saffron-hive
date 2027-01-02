import { Buffer } from "node:buffer";
import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright-core";
import { graphql } from "$lib/gql";
import {
  getContext,
  publishAvailability,
  publishDeviceState,
  subscribeMQTTCommands,
} from "./setup.js";

const FIXTURE_DATA = graphql(`
  query BrowserSceneFixtures {
    devices {
      id
      friendlyName
      type
    }
    vibePresets {
      id
    }
  }
`);

const CREATE_STRUCTURE = graphql(`
  mutation BrowserSceneCreateStructure($room: CreateRoomInput!, $group: CreateGroupInput!) {
    room: createRoom(input: $room) {
      id
    }
    group: createGroup(input: $group) {
      id
    }
  }
`);

const ADD_ROOM_MEMBER = graphql(`
  mutation BrowserSceneAddRoomMember($input: AddRoomMemberInput!) {
    addRoomMember(input: $input) {
      id
    }
  }
`);

const ADD_GROUP_MEMBER = graphql(`
  mutation BrowserSceneAddGroupMember($input: AddGroupMemberInput!) {
    addGroupMember(input: $input) {
      id
    }
  }
`);

const DELETE_SCENE_FIXTURES = graphql(`
  mutation BrowserSceneDeleteFixtures($roomId: ID!, $groupId: ID!) {
    deleteRoom(id: $roomId)
    deleteGroup(id: $groupId)
  }
`);

const DELETE_SCENE = graphql(`
  mutation BrowserSceneDelete($id: ID!) {
    deleteScene(id: $id)
  }
`);

const ROOM_NAME = "Browser Vibe Room";
const GROUP_NAME = "Browser Vibe Group";
const VALID_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  "base64",
);

let browser: Browser;
let browserContext: BrowserContext;
let page: Page;
let roomId = "";
let groupId = "";
let presetLabel = "";
const sceneIds: string[] = [];

async function openCreation(): Promise<void> {
  const { appUrl } = getContext();
  await page.goto(`${appUrl}/scenes/new`, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /Gallery/ }).waitFor();
}

async function addDrawerTarget(name: string): Promise<void> {
  await page.getByRole("button", { name: "Add target" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByText(name, { exact: true }).click();
  await dialog.getByRole("button", { name: "Add 1 item" }).click();
}

async function saveAndReopen(): Promise<void> {
  const save = page.getByRole("button", { name: "Save", exact: true });
  const saved = page.waitForResponse((response) =>
    (response.request().postData() ?? "").includes("ScenesStoreUpdate"),
  );
  await save.click();
  const result = await saved;
  expect((await result.json()).errors).toBeUndefined();
  await expect.poll(() => save.isDisabled()).toBe(true);
  await page.reload({ waitUntil: "domcontentloaded" });
}

async function finishCreation(name: string): Promise<string> {
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.locator("#scene-name").fill(name);
  const request = page.waitForRequest(
    (candidate) =>
      candidate.url().endsWith("/graphql") &&
      (candidate.postData() ?? "").includes("ScenesStoreCreate"),
    { timeout: 5_000 },
  );
  const response = page.waitForResponse(
    (candidate) =>
      candidate.url().endsWith("/graphql") &&
      (candidate.request().postData() ?? "").includes("ScenesStoreCreate"),
    { timeout: 10_000 },
  );
  await page.getByRole("button", { name: "Create scene" }).click();
  try {
    await request;
  } catch {
    throw new Error(`Scene ${JSON.stringify(name)} did not issue its create mutation.`);
  }
  try {
    const result = await response;
    const body = await result.text();
    if (!result.ok() || body.includes('"errors"')) {
      throw new Error(`Scene ${JSON.stringify(name)} create response: ${body}`);
    }
  } catch (caught) {
    if (caught instanceof Error && caught.message.includes("create response:")) throw caught;
    throw new Error(`Scene ${JSON.stringify(name)} create mutation did not return.`, {
      cause: caught,
    });
  }
  try {
    await page.waitForURL(
      (url) => url.pathname.startsWith("/scenes/") && url.pathname !== "/scenes/new",
      { timeout: 10_000 },
    );
  } catch {
    throw new Error(
      `Scene ${JSON.stringify(name)} did not save:\n${await page.locator("main").last().innerText()}`,
    );
  }
  await page.getByRole("textbox", { name: "Scene name" }).waitFor();
  const id = new URL(page.url()).pathname.split("/").at(-1);
  if (!id) throw new Error("created Scene URL has no id");
  sceneIds.push(id);
  return id;
}

async function selectGuidedRounds(count: 3 | 5): Promise<void> {
  for (let round = 1; round <= count; round++) {
    const choices = page.locator(`[aria-label="Guided vibe choices ${round}"] button`);
    try {
      await expect.poll(() => choices.count(), { timeout: 10_000 }).toBe(5);
    } catch {
      throw new Error(
        `Guided round ${round} did not load:\n${await page.locator("main").last().innerText()}`,
      );
    }
    await choices.first().press("Enter");
  }
  if (count === 5) {
    await page.getByRole("button", { name: "Add target", exact: true }).waitFor();
    return;
  }
  const use = page.getByRole("button", { name: "Use this vibe" });
  await use.waitFor();
  await expect.poll(() => use.isEnabled()).toBe(true);
  await use.click();
  await page.getByRole("button", { name: "Add target", exact: true }).waitFor();
}

async function selectGuidedRoundsByClick(count: 3 | 5): Promise<void> {
  for (let round = 1; round <= count; round++) {
    const choices = page.locator(`[aria-label="Guided vibe choices ${round}"] button`);
    await expect.poll(() => choices.count(), { timeout: 10_000 }).toBe(5);
    await choices.first().click();
  }
  if (count === 5) {
    await page.getByRole("button", { name: "Add target", exact: true }).waitFor();
    return;
  }
  const use = page.getByRole("button", { name: "Use this vibe" });
  await use.waitFor();
  await expect.poll(() => use.isEnabled()).toBe(true);
  await use.click();
  await page.getByRole("button", { name: "Add target", exact: true }).waitFor();
}

async function setCapabilitySelector(): Promise<void> {
  await page.getByRole("button", { name: "Add selector" }).click();
  let input = page.getByPlaceholder("Add a rule…");
  await input.fill("Room");
  await input.press("Enter");
  input = page.getByPlaceholder("is / is not…");
  await input.fill("is");
  await input.press("Enter");
  input = page.getByPlaceholder("value…");
  await input.fill(ROOM_NAME);
  await input.press("Enter");
  input = page.getByPlaceholder("and / or…");
  await input.fill("and");
  await input.press("Enter");
  input = page.getByPlaceholder("field…");
  await input.fill("Can set");
  await input.press("Enter");
  input = page.getByPlaceholder("includes…");
  await input.fill("includes");
  await input.press("Enter");
  input = page.getByPlaceholder("value…");
  await input.fill("Full colour");
  await input.press("Enter");
}

beforeAll(async () => {
  const { graphqlClient, appUrl, token } = getContext();
  const fixtures = await graphqlClient
    .query(FIXTURE_DATA, {}, { requestPolicy: "network-only" })
    .toPromise();
  if (fixtures.error || !fixtures.data)
    throw fixtures.error ?? new Error("Scene fixtures unavailable");
  const bedroom = fixtures.data.devices.find((device) => device.friendlyName === "Bedroom Light");
  const living = fixtures.data.devices.find(
    (device) => device.friendlyName === "Living Room Light",
  );
  if (!bedroom || !living) throw new Error("Scene browser lights unavailable");
  const presetId = fixtures.data.vibePresets[0]?.id ?? "";
  presetLabel = presetId === "sunset-glow" ? "Sunset Glow" : presetId;
  if (!presetLabel) throw new Error("Vibe catalogue is empty");

  const structure = await graphqlClient
    .mutation(CREATE_STRUCTURE, { room: { name: ROOM_NAME }, group: { name: GROUP_NAME } })
    .toPromise();
  if (structure.error || !structure.data)
    throw structure.error ?? new Error("Scene structure unavailable");
  roomId = structure.data.room.id;
  groupId = structure.data.group.id;
  const roomMember = await graphqlClient
    .mutation(ADD_ROOM_MEMBER, { input: { roomId, memberType: "device", memberId: bedroom.id } })
    .toPromise();
  const groupMember = await graphqlClient
    .mutation(ADD_GROUP_MEMBER, { input: { groupId, memberType: "device", memberId: living.id } })
    .toPromise();
  if (roomMember.error || groupMember.error) throw roomMember.error ?? groupMember.error;

  browser = await chromium.launch({ channel: "chrome", headless: true });
  browserContext = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    serviceWorkers: "block",
  });
  await browserContext.addInitScript((authToken) => {
    localStorage.setItem("hive.token", authToken);
  }, token);
  page = await browserContext.newPage();
  await page.goto(appUrl, { waitUntil: "domcontentloaded" });
}, 120_000);

afterAll(async () => {
  await browserContext?.close();
  await browser?.close();
  const { graphqlClient } = getContext();
  for (const id of sceneIds) await graphqlClient.mutation(DELETE_SCENE, { id }).toPromise();
  if (roomId && groupId) {
    await graphqlClient.mutation(DELETE_SCENE_FIXTURES, { roomId, groupId }).toPromise();
  }
});

describe("advanced Scene browser journeys", () => {
  it("saves and applies Off for untouched lights added by room and group", async () => {
    const lights = ["Bedroom Light", "Living Room Light"];
    for (const name of lights) {
      await publishAvailability(name, true);
      await publishDeviceState(name, { state: "OFF", brightness: 198, color_temp: 400 });
    }
    await openCreation();
    await page.getByRole("button", { name: /Individual lights/ }).click();
    await addDrawerTarget(ROOM_NAME);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishCreation("Untouched lights");

    const section = page
      .getByRole("heading", { name: "Sources" })
      .locator("xpath=ancestor::section[1]");
    await section.getByRole("button", { name: "Add source", exact: true }).click();
    const drawer = page.getByRole("dialog");
    await drawer.getByText(GROUP_NAME, { exact: true }).click();
    await drawer.getByRole("button", { name: "Add 1 item" }).click();
    await saveAndReopen();
    for (const name of lights) await publishDeviceState(name, { state: "ON" });
    const apply = page.getByRole("button", { name: "Apply", exact: true });
    await apply.waitFor();
    expect(await apply.isEnabled()).toBe(true);
    const commands = await subscribeMQTTCommands();
    try {
      await apply.click();
      for (const name of lights) {
        await expect
          .poll(() =>
            commands.messages.some(
              (m) => m.topic === `zigbee2mqtt/${name}/set` && JSON.parse(m.payload).state === "OFF",
            ),
          )
          .toBe(true);
      }
    } finally {
      await commands.cleanup();
    }
  }, 60_000);

  it("filters scenes by resolved devices and skips excluded lights", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Individual lights/ }).click();
    await addDrawerTarget(ROOM_NAME);
    await addDrawerTarget(GROUP_NAME);
    await page.getByRole("button", { name: "Add", exact: true }).click();
    const drawer = page.getByRole("dialog");
    await drawer.getByText("Lava Lamp", { exact: true }).click();
    await drawer.getByRole("button", { name: "Add 1 item" }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishCreation("Device filter");
    await page.getByRole("button", { name: "Exclude Bedroom Light from scene" }).click();
    await saveAndReopen();
    await page.getByRole("button", { name: "Add Bedroom Light to scene" }).waitFor();

    await page.goto(getContext().appUrl + "/scenes");
    const scene = page.getByRole("button", { name: "Actions for Device filter" });
    const filterByDevice = async (name: string) => {
      await page.getByRole("button", { name: "Filters", exact: true }).click();
      await page.getByRole("option", { name: "Device", exact: true }).click();
      await page.getByRole("option", { name, exact: true }).click();
    };
    for (const name of ["Living Room Light", "Lava Lamp"]) {
      await scene.waitFor();
      await filterByDevice("Bedroom Light");
      await scene.waitFor({ state: "detached" });
      await filterByDevice(name);
      await scene.waitFor();
      await page.getByRole("button", { name: "Clear search", exact: true }).click();
    }
  }, 60_000);

  it("keeps device rows separate and inside the card while removing a source", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Individual lights/ }).click();
    await addDrawerTarget(ROOM_NAME);
    await addDrawerTarget(GROUP_NAME);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishCreation("Remove a room");

    const devices = page
      .getByRole("heading", { name: "Devices", exact: true })
      .locator("xpath=ancestor::section[1]");
    const remove = page.getByRole("button", { name: `Remove ${ROOM_NAME}`, exact: true });
    await devices.getByText("Bedroom Light", { exact: true }).waitFor();
    await devices.getByText("Living Room Light", { exact: true }).waitFor();
    const overlap = await devices.evaluate(
      async (card, button) => {
        const [departing, remaining] = card.lastElementChild!.children;
        (button as HTMLButtonElement).click();
        let worst = 0;
        while (departing.isConnected) {
          await new Promise(requestAnimationFrame);
          if (!departing.isConnected) break;
          const first = departing.getBoundingClientRect();
          const second = remaining.getBoundingClientRect();
          worst = Math.max(
            worst,
            first.bottom - second.top,
            second.bottom - card.getBoundingClientRect().bottom,
          );
        }
        return worst;
      },
      await remove.elementHandle(),
    );
    expect(overlap).toBeLessThanOrEqual(1);
    await saveAndReopen();
    await devices.getByText("Living Room Light", { exact: true }).waitFor();
    expect(await devices.getByText("Bedroom Light", { exact: true }).count()).toBe(0);
  }, 60_000);

  it("skips an excluded room light on apply and restores its saved power with Add", async () => {
    for (const name of ["Bedroom Light", "Living Room Light"]) {
      await publishAvailability(name, true);
      await publishDeviceState(name, { state: "OFF", brightness: 190 });
    }
    await openCreation();
    await page.getByRole("button", { name: /Individual lights/ }).click();
    await addDrawerTarget(ROOM_NAME);
    await addDrawerTarget(GROUP_NAME);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishCreation("Exclude a light");

    const exclude = page.getByRole("button", { name: "Exclude Bedroom Light from scene" });
    const restore = page.getByRole("button", { name: "Add Bedroom Light to scene" });
    const power = page.getByRole("switch", { name: "Set Bedroom Light power" });
    await page.setViewportSize({ width: 226, height: 938 });
    try {
      const label = page.getByText("Bedroom Light", { exact: true });
      const lines = await label.evaluate(
        (node) => node.clientHeight / parseFloat(getComputedStyle(node).lineHeight),
      );
      expect(lines).toBeLessThanOrEqual(2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(226);
      await exclude.click();
      await restore.click();
      await power.waitFor();
    } finally {
      await page.setViewportSize({ width: 1440, height: 1000 });
    }
    await exclude.click();
    await restore.waitFor();
    expect(await power.count()).toBe(0);
    await saveAndReopen();
    await restore.waitFor();
    for (const name of ["Bedroom Light", "Living Room Light"]) {
      await publishDeviceState(name, { state: "ON" });
    }
    const commands = await subscribeMQTTCommands();
    try {
      await page.getByRole("button", { name: "Apply", exact: true }).click();
      await expect
        .poll(() =>
          commands.messages.some(
            (m) =>
              m.topic === "zigbee2mqtt/Living Room Light/set" &&
              JSON.parse(m.payload).state === "OFF",
          ),
        )
        .toBe(true);
      await page.getByRole("button", { name: "Stop", exact: true }).click();
      expect(commands.messages.some((m) => m.topic === "zigbee2mqtt/Bedroom Light/set")).toBe(
        false,
      );
    } finally {
      await commands.cleanup();
    }
    await restore.click();
    await saveAndReopen();
    await exclude.waitFor();
    expect(await power.getAttribute("aria-checked")).toBe("false");

    await exclude.click();
    await page.getByRole("button", { name: "Exclude Living Room Light from scene" }).click();
    await saveAndReopen();
    await restore.waitFor();
    expect(await page.getByRole("button", { name: "Apply", exact: true }).isDisabled()).toBe(true);
    const editorUrl = page.url();
    await page.goto(new URL("/scenes", editorUrl).href);
    const actions = page.getByRole("button", { name: "Actions for Exclude a light" });
    await actions.waitFor();
    const cardApply = actions.locator("..").getByRole("button", { name: "Apply scene" });
    expect(await cardApply.isDisabled()).toBe(true);
    await actions.click();
    await page.getByRole("menuitem", { name: "Add target" }).click();
    const drawer = page.getByRole("dialog");
    await drawer.getByText("Lava Lamp", { exact: true }).click();
    const saved = page.waitForResponse((response) =>
      (response.request().postData() ?? "").includes("ScenesStoreUpdate"),
    );
    await drawer.getByRole("button", { name: "Add 1 item" }).click();
    expect((await (await saved).json()).errors).toBeUndefined();
    await expect.poll(() => cardApply.isEnabled()).toBe(true);
    await page.goto(editorUrl);
    await restore.waitFor();
    await page.getByRole("button", { name: "Add Living Room Light to scene" }).waitFor();
    await page.getByRole("switch", { name: "Set Lava Lamp power" }).waitFor();
  }, 60_000);

  it("keeps the Vibe dialog steady while Guided loads and sources change", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Individual lights/ }).click();
    await addDrawerTarget(ROOM_NAME);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishCreation("Vibe picker");

    await page.getByRole("button", { name: "Add Vibe", exact: true }).click();
    const dialog = page.getByRole("dialog");
    const source = (name: string) => dialog.getByRole("button", { name, exact: true });
    await source(presetLabel).waitFor();
    await dialog.evaluate((el) =>
      Promise.all(el.getAnimations().map((animation) => animation.finished)).then(() => {}),
    );
    const bounds = await dialog.boundingBox();
    const guided = source("Guided");
    const buttonBounds = await guided.boundingBox();
    let release!: () => void;
    const gate = new Promise<void>((resolve) => (release = resolve));
    await page.route("**/graphql*", async (route) => {
      const request = route.request();
      if ((request.url() + request.postData()).includes("GuidedVibeChoices")) await gate;
      await route.continue();
    });
    try {
      await guided.click();
      await dialog.locator('[aria-busy="true"]').waitFor();
      expect(await dialog.boundingBox()).toEqual(bounds);
      expect(await guided.boundingBox()).toEqual(buttonBounds);
    } finally {
      release();
    }
    const choices = dialog.locator('[aria-label="Guided vibe choices 1"] button');
    await expect.poll(() => choices.count()).toBe(5);
    await page.unroute("**/graphql*");
    expect(await dialog.boundingBox()).toEqual(bounds);
    await source("Whites").click();
    await expect.poll(() => choices.first().isEnabled()).toBe(true);
    expect(await dialog.boundingBox()).toEqual(bounds);
    await source("Gallery").click();
    await source(presetLabel).waitFor();
    expect(await dialog.boundingBox()).toEqual(bounds);
    await source(presetLabel).click();
    await page.getByRole("button", { name: "Change Vibe" }).waitFor();
    await saveAndReopen();
    await page.getByRole("button", { name: "Change Vibe" }).waitFor();
  }, 60_000);

  it("uses a single power switch for each Vibe light and saves Off independently of exclusion", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Gallery/ }).click();
    await page.getByRole("button", { name: new RegExp(presetLabel) }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await addDrawerTarget(ROOM_NAME);
    await addDrawerTarget(GROUP_NAME);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    const power = page.getByRole("switch", { name: "Set Bedroom Light power" });
    const other = page.getByRole("switch", { name: "Set Living Room Light power" });
    expect(await power.isChecked()).toBe(true);
    expect(await other.isChecked()).toBe(true);
    expect(await page.getByRole("button", { name: /^(On|Off)$/ }).count()).toBe(0);
    await power.click();
    await finishCreation("Vibe power");
    expect(await power.isChecked()).toBe(false);
    expect(await other.isChecked()).toBe(true);
    const panel = page
      .getByRole("heading", { name: "Devices", exact: true })
      .locator("xpath=ancestor::section[1]");
    const panelBounds = await panel.boundingBox();
    expect(panelBounds!.x + panelBounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    await page.getByRole("button", { name: "Exclude Bedroom Light from scene" }).click();
    await saveAndReopen();
    const add = page.getByRole("button", { name: "Add Bedroom Light to scene" });
    await add.waitFor();
    expect(await power.count()).toBe(0);
    await add.click();
    expect(await power.isChecked()).toBe(false);
    await saveAndReopen();
    expect(await power.isChecked()).toBe(false);
    expect(await other.isChecked()).toBe(true);
    await publishDeviceState("Bedroom Light", { state: "ON" });
    const commands = await subscribeMQTTCommands();
    try {
      await page.getByRole("button", { name: "Apply", exact: true }).click();
      await expect
        .poll(() =>
          commands.messages.some(
            (message) =>
              message.topic === "zigbee2mqtt/Bedroom Light/set" &&
              JSON.parse(message.payload).state === "OFF",
          ),
        )
        .toBe(true);
      await page.getByRole("button", { name: "Stop", exact: true }).click();
    } finally {
      await commands.cleanup();
    }
  }, 60_000);

  it("maps wizard steps onto browser back and forward history", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Gallery/ }).click();
    const preset = page.getByRole("button", { name: new RegExp(presetLabel) });
    await preset.waitFor();
    await expect.poll(() => page.getByRole("button", { name: /Gallery/ }).count()).toBe(0);

    await page.evaluate(() => history.back());
    await page.getByRole("button", { name: /Gallery/ }).waitFor();
    await page.evaluate(() => history.forward());
    await preset.waitFor();

    await page.getByRole("button", { name: "Back", exact: true }).click();
    await page.getByRole("button", { name: /Gallery/ }).waitFor();
  });

  it("creates, adjusts, reloads, applies, and stops a Gallery Vibe with a capability Selector", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Gallery/ }).click();
    const preset = page.getByRole("button", { name: new RegExp(presetLabel) });
    await preset.waitFor();
    let previewRequests = 0;
    const countPreviewRequest = (request: import("playwright-core").Request) => {
      if ((request.postData() ?? "").includes("SceneCreateVibePreview")) previewRequests++;
    };
    page.on("request", countPreviewRequest);
    await preset.click();
    await expect.poll(() => page.locator(".vibe-choice.selected").count()).toBe(1);
    expect(previewRequests).toBe(0);
    page.off("request", countPreviewRequest);
    const lookContinue = page.getByRole("button", { name: "Continue", exact: true });
    await expect.poll(() => lookContinue.isEnabled()).toBe(true);
    await lookContinue.click();

    await setCapabilitySelector();
    await expect.poll(() => page.getByText("Selector", { exact: true }).count()).toBeGreaterThan(0);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    const previewElement = page.locator(".vibe-preview").last();
    const brightnessBefore = await previewElement.evaluate((element) =>
      element.getAttribute("style"),
    );
    await page.locator("#scene-vibe-brightness").getByRole("slider").focus();
    await page.keyboard.press("ArrowLeft");
    await expect
      .poll(() => previewElement.evaluate((element) => element.getAttribute("style")))
      .not.toBe(brightnessBefore);
    await page.locator("#scene-vibe-movement").getByRole("slider").focus();
    await page.keyboard.press("ArrowRight");
    await page.locator("#scene-vibe-pace").getByRole("slider").focus();
    await page.keyboard.press("ArrowLeft");
    await page.getByRole("button", { name: "Shuffle", exact: true }).click();
    await finishCreation("Browser Gallery Vibe");

    const movementSlider = page.locator("#scene-vibe-movement").getByRole("slider");
    const movementBox = await page.locator("#scene-vibe-movement").boundingBox();
    if (!movementBox) throw new Error("Movement slider has no bounds");
    const movementBefore = await movementSlider.getAttribute("aria-valuenow");
    await page.mouse.move(
      movementBox.x + movementBox.width * 0.5,
      movementBox.y + movementBox.height / 2,
    );
    await page.mouse.down();
    await page.mouse.move(
      movementBox.x + movementBox.width * 0.25,
      movementBox.y + movementBox.height / 2,
      { steps: 5 },
    );
    await page.mouse.up();
    const movementAfter = await movementSlider.getAttribute("aria-valuenow");
    expect(movementAfter).not.toBe(movementBefore);
    await page.mouse.move(
      movementBox.x + movementBox.width * 0.9,
      movementBox.y + movementBox.height / 2,
    );
    await page.waitForTimeout(100);
    expect(await movementSlider.getAttribute("aria-valuenow")).toBe(movementAfter);

    const brightnessSlider = page.locator("#scene-vibe-brightness").getByRole("slider");
    const brightnessBox = await page.locator("#scene-vibe-brightness").boundingBox();
    if (!brightnessBox) throw new Error("Brightness slider has no bounds");
    const brightnessBeforeEdit = await brightnessSlider.getAttribute("aria-valuenow");
    await page.mouse.move(
      brightnessBox.x + brightnessBox.width * 0.5,
      brightnessBox.y + brightnessBox.height / 2,
    );
    await page.mouse.down();
    await page.mouse.move(
      brightnessBox.x + brightnessBox.width * 0.35,
      brightnessBox.y + brightnessBox.height / 2,
      { steps: 5 },
    );
    await page.mouse.up();
    expect(await brightnessSlider.getAttribute("aria-valuenow")).not.toBe(brightnessBeforeEdit);

    const save = page.getByRole("button", { name: "Save", exact: true });
    await expect.poll(() => save.isEnabled()).toBe(true);
    await save.click();
    await expect.poll(() => save.isDisabled()).toBe(true);

    await page.getByRole("button", { name: "Apply", exact: true }).click();
    await page.getByRole("button", { name: "Stop", exact: true }).waitFor();
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Stop", exact: true }).waitFor();
    await page.getByRole("button", { name: "Stop", exact: true }).click();
    await page.getByRole("button", { name: "Apply", exact: true }).waitFor();

    await page.getByRole("button", { name: "Cancel", exact: true }).click();
    const sceneActions = page.getByRole("button", { name: "Actions for Browser Gallery Vibe" });
    await sceneActions.waitFor();
    await sceneActions.click();
    await page.getByRole("menuitem", { name: "Edit", exact: true }).click();
    await page.getByRole("heading", { name: "Lighting" }).waitFor();
    expect(await page.getByText("Loading scene…", { exact: true }).count()).toBe(0);
    expect(await sceneActions.isVisible()).toBe(false);

    const targetSection = page
      .getByRole("heading", { name: "Sources", exact: true })
      .locator("xpath=ancestor::section[1]");
    await targetSection.getByRole("button", { name: "Add source", exact: true }).click();
    const targetDrawer = page.getByRole("dialog");
    await targetDrawer.getByText(ROOM_NAME, { exact: true }).click();
    await targetDrawer.getByRole("button", { name: "Add 1 item" }).click();
    const removeRoom = targetSection.getByRole("button", {
      name: `Remove ${ROOM_NAME}`,
      exact: true,
    });
    await removeRoom.waitFor();
    await removeRoom.click();
    await expect.poll(() => removeRoom.count()).toBe(0);
    await expect
      .poll(() => page.getByRole("button", { name: "Save", exact: true }).isDisabled())
      .toBe(true);
  }, 90_000);

  it("uploads a private photo as Whites only against a group on mobile dark reduced-motion UI", async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await openCreation();
    await page.getByRole("button", { name: /Photo/ }).click();
    await page.getByRole("button", { name: "Whites only" }).click();
    const file = page.locator('input[type="file"]');
    await file.setInputFiles({
      name: "broken.png",
      mimeType: "image/png",
      buffer: Buffer.from("broken"),
    });
    await page.getByText("Couldn’t read this photo. Choose another image.").waitFor();
    await file.setInputFiles({
      name: "private-colours.png",
      mimeType: "image/png",
      buffer: VALID_PNG,
    });
    const continueButton = page.getByRole("button", { name: "Continue", exact: true });
    try {
      await expect.poll(() => continueButton.isEnabled(), { timeout: 10_000 }).toBe(true);
    } catch {
      throw new Error(
        `Photo preview did not complete:\n${await page.locator("main").last().innerText()}`,
      );
    }
    await continueButton.click();
    await addDrawerTarget(GROUP_NAME);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishCreation("Browser Photo Whites");
    await expect.poll(() => page.getByText("Whites", { exact: true }).count()).toBeGreaterThan(0);
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
  }, 90_000);

  it("finishes a keyboard-only Guided Vibe after three choices", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Guided/ }).focus();
    await page.keyboard.press("Enter");
    await selectGuidedRounds(3);
    await addDrawerTarget("Bedroom Light");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishCreation("Browser Guided Three");
    await expect.poll(() => page.getByText("Guided", { exact: true }).count()).toBeGreaterThan(0);
  }, 90_000);

  it("refines a Guided Vibe through all five choices", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Guided/ }).click();
    await page.getByRole("button", { name: "Whites" }).click();
    await selectGuidedRoundsByClick(5);
    await addDrawerTarget("Living Room Light");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishCreation("Browser Guided Five");
    await expect.poll(() => page.getByText("Whites", { exact: true }).count()).toBeGreaterThan(0);
  }, 90_000);

  it("creates Individual lights with captured state and an explicit supporting appliance plug", async () => {
    await openCreation();
    await page.getByRole("button", { name: /Individual lights/ }).click();
    await addDrawerTarget(ROOM_NAME);
    await page.getByRole("button", { name: "Add", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByText("Lava Lamp", { exact: true }).click();
    let releaseAuthoring!: () => void;
    const authoringGate = new Promise<void>((resolve) => {
      releaseAuthoring = resolve;
    });
    let requested = false;
    await page.route("**/graphql*", async (route) => {
      if (
        `${route.request().url()} ${route.request().postData() ?? ""}`.includes("SceneAuthoring")
      ) {
        requested = true;
        await authoringGate;
      }
      await route.continue();
    });
    try {
      await dialog.getByRole("button", { name: "Add 1 item" }).click();
      await expect.poll(() => requested).toBe(true);
      expect(await page.getByRole("button", { name: "Continue", exact: true }).isDisabled()).toBe(
        true,
      );
    } finally {
      releaseAuthoring();
    }
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.unroute("**/graphql*");
    await finishCreation("Browser Individual Scene");
    await page.screenshot({ path: "/tmp/hive-authoring-scene.png", animations: "disabled" });
    await page.getByRole("heading", { name: "Sources", exact: true }).waitFor();
    await page.getByRole("heading", { name: "Devices", exact: true }).waitFor();
    await page.getByRole("button", { name: `Remove ${ROOM_NAME}`, exact: true }).waitFor();
    const power = page.getByRole("switch", { name: "Set Lava Lamp power" });
    const remove = page.getByRole("button", { name: "Remove Lava Lamp" });
    await power.waitFor();
    expect(await page.getByRole("button", { name: "Adjust Lava Lamp" }).count()).toBe(0);
    await page.getByRole("button", { name: "Exclude Lava Lamp from scene" }).click();
    await power.waitFor({ state: "detached" });
    await saveAndReopen();
    await page.getByRole("button", { name: "Add Lava Lamp to scene" }).click();
    await power.waitFor();
    await remove.click();
    await power.waitFor({ state: "detached" });
    await page.getByRole("button", { name: "Add source", exact: true }).click();
    await dialog.getByText("Lava Lamp", { exact: true }).click();
    await dialog.getByRole("button", { name: "Add 1 item" }).click();
    await power.waitFor();
    const before = await power.getAttribute("aria-checked");
    await power.click();
    const updated = before === "true" ? "false" : "true";
    await expect.poll(() => power.getAttribute("aria-checked")).toBe(updated);
    await saveAndReopen();
    await page.getByRole("button", { name: `Remove ${ROOM_NAME}`, exact: true }).waitFor();
    expect(await page.getByText(roomId, { exact: true }).count()).toBe(0);
    await expect.poll(() => power.getAttribute("aria-checked")).toBe(updated);
  }, 90_000);
});
