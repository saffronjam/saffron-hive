import { afterAll, beforeAll, expect } from "bun:test";
import { chromium, type Browser, type Page } from "playwright-core";
import { browserDiagnostics, testWithDiagnostics } from "./browser-diagnostics";
import { getContext } from "./setup";

const diagnostics = browserDiagnostics("mqtt-discovery");
const it = testWithDiagnostics(diagnostics.capture);
let browser: Browser;
let page: Page;

beforeAll(async () => {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  page = await browser.newPage({ serviceWorkers: "block", locale: "en-US" });
  page.setDefaultTimeout(7500);
  await diagnostics.start(page);
  await page.addInitScript(
    (token) => localStorage.setItem("hive.token", token),
    getContext().token,
  );
});

afterAll(async () => {
  await browser?.close();
});

it("waits for an explicit connection check and shows failed checks and retries inline", async () => {
  const { appUrl, graphqlUrl, token } = getContext();
  const response = await page.request.post(graphqlUrl, {
    headers: { Authorization: `Bearer ${token}` },
    data: {
      query: `mutation($input: Zigbee2MqttConfigInput!){
        updateZigbee2MqttConfig(input:$input, expectedRevision:1) { config { revision } }
      }`,
      variables: {
        input: {
          broker: "old.example:443/mqtt",
          username: "old-user",
          password: "old-password",
          transport: "WSS",
          enabled: false,
          scanScheduleEnabled: false,
        },
      },
    },
  });
  expect((await response.json()).data.updateZigbee2MqttConfig.config.revision).toBe(2);

  const brokers = [
    {
      name: "Workshop",
      host: "workshop.local",
      address: "192.0.2.20",
      port: 2883,
      transport: "TCP",
    },
    { name: "Office", host: "office.local", address: "192.0.2.21", port: 9883, transport: "TLS" },
  ];
  const scans: unknown[] = [];
  const tests: unknown[] = [];
  const firstScan = Promise.withResolvers<void>();
  const retry = Promise.withResolvers<void>();
  const saving = Promise.withResolvers<void>();
  let saves = 0;
  await page.route("**/graphql", async (route) => {
    const { operationName, variables } = route.request().postDataJSON();
    if (operationName === "DiscoverMqttBrokers") {
      scans.push(variables);
      if (scans.length === 1) await firstScan.promise;
      const data = {
        discoverMqttBrokers: {
          available: scans.length !== 2,
          brokers: scans.length < 3 ? [] : brokers,
        },
      };
      return route.fulfill({ json: { data } });
    }
    if (operationName === "TestZigbee2MqttConnection") {
      tests.push(variables.input);
      const success = tests.length > 1;
      if (success) await retry.promise;
      return route.fulfill({
        json: {
          data: {
            testZigbee2MqttConnection: {
              success,
              code: success ? "CONNECTED" : "AUTHENTICATION_FAILED",
              diagnostic: null,
            },
          },
        },
      });
    }
    if (operationName === "UpdateZigbee2MqttConfig") {
      saves++;
      await saving.promise;
    }
    return route.continue();
  });
  await page.addInitScript(() => {
    const observe = new MutationObserver(() => {
      const field = document.getElementById("z2m-scan-schedule");
      const enabled = document.querySelector("main section [role=switch]");
      if (!field || !enabled) return;
      document.documentElement.dataset.initialEnabled = enabled.getAttribute("aria-checked") ?? "";
      observe.disconnect();
    });
    observe.observe(document, { subtree: true, childList: true });
  });
  await page.goto(appUrl + "/integrations/zigbee2mqtt");
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  const find = button("Find brokers");
  const dialog = page.getByRole("dialog", { name: "Find brokers" });
  const table = dialog.getByRole("table");
  const rescan = button("Scan again");
  const check = button("Test connection");
  const save = button("Save");
  const broker = page.getByLabel("Broker address");
  const transport = page.getByLabel("Transport", { exact: true });
  const username = page.getByLabel("Username", { exact: true });
  const password = page.getByLabel("Password", { exact: true });
  const controls = [find, broker, transport, username, password];
  const controlOpacity = () =>
    Promise.all(
      controls.map((control) => control.evaluate((element) => getComputedStyle(element).opacity)),
    );
  await expect.poll(() => broker.inputValue()).toBe("old.example:443/mqtt");
  await page.getByText("Secure WebSocket (WSS)", { exact: true }).waitFor();
  expect(await page.locator("html").getAttribute("data-initial-enabled")).toBe("false");
  expect(await password.getAttribute("placeholder")).toContain(". Leave blank");
  expect(scans).toHaveLength(0);
  await find.click();
  await dialog.getByText(/Searching the Hive server/).waitFor();
  expect(await rescan.isDisabled()).toBe(true);
  firstScan.resolve();
  await dialog.getByText(/No brokers found/).waitFor();
  await rescan.click();
  await dialog.getByText(/Discovery is unavailable/).waitFor();
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  expect(await broker.inputValue()).toBe("old.example:443/mqtt");
  expect(await password.getAttribute("placeholder")).toContain(". Leave blank");
  await broker.fill("manual.example:9001/mqtt");
  await page.getByText("Transport", { exact: true }).click();
  expect(await transport.evaluate((input) => document.activeElement === input)).toBe(false);
  expect(await page.getByRole("option").count()).toBe(0);
  await transport.click();
  const ws = page.getByRole("option", { name: /WebSocket \(WS\)/ });
  expect(await ws.innerText()).toContain("without encryption");
  const highlighted = page.getByRole("option", { selected: true });
  expect(await highlighted.count()).toBe(0);
  await transport.press("ArrowUp");
  expect(await highlighted.innerText()).toContain("Secure WebSocket (WSS)");
  await transport.press("ArrowDown");
  expect(await highlighted.innerText()).toContain("MQTT (TCP)");
  await ws.hover();
  await expect.poll(() => ws.getAttribute("aria-selected")).toBe("true");
  expect(await page.getByRole("option", { name: /MQTT over TLS/ }).innerText()).toContain(
    "TLS encrypts",
  );
  await ws.click();
  expect(await check.isEnabled()).toBe(true);
  await password.fill("draft-secret");
  await find.click();
  const plain = table.getByRole("button", { name: /Workshop/ });
  await plain.waitFor();
  expect(await table.getByRole("row").count()).toBe(3);
  expect(await table.innerText()).toContain("office.local:9883");
  expect(await table.innerText()).toContain("MQTT over TLS");
  await page.screenshot({ path: "../tmp/mqtt/discovery.png", animations: "disabled" });
  await page.setViewportSize({ width: 360, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  expect(await table.evaluate((el) => el.scrollWidth <= el.parentElement!.clientWidth)).toBe(true);
  await page.screenshot({ path: "../tmp/mqtt/discovery-mobile.png", animations: "disabled" });
  await button("Cancel").click();
  await dialog.waitFor({ state: "hidden" });
  expect(await broker.inputValue()).toBe("manual.example:9001/mqtt");
  expect(await password.inputValue()).toBe("draft-secret");
  await find.click();
  await plain.press("Enter");
  await dialog.waitFor({ state: "hidden" });
  await expect.poll(() => broker.inputValue()).toBe("workshop.local:2883");
  await expect.poll(() => username.evaluate((el) => document.activeElement === el)).toBe(true);
  await page.getByText("Hive will connect to 192.0.2.20.").waitFor();
  await page.getByText("MQTT (TCP)", { exact: true }).waitFor();
  expect(await username.inputValue()).toBe("");
  expect(await password.inputValue()).toBe("");
  expect(await page.getByText(/without encryption/).count()).toBe(0);
  expect(await check.isEnabled()).toBe(true);
  await page.setViewportSize({ width: 1280, height: 920 });
  expect(await save.isEnabled()).toBe(true);
  await find.click();
  const office = table.getByRole("row", { name: /Office/ });
  await office.waitFor();
  const bounds = await office.boundingBox();
  if (!bounds) throw new Error("Missing broker row");
  await page.mouse.click(bounds.x + bounds.width - 30, bounds.y + bounds.height / 2);
  await dialog.waitFor({ state: "hidden" });
  expect(scans).toEqual([{}, {}, {}, {}, {}]);
  await expect.poll(() => broker.inputValue()).toBe("office.local:9883");
  await page.getByText("MQTT over TLS", { exact: true }).waitFor();
  await username.fill("new-user");
  await password.fill("new-secret");
  expect(await page.getByText(/without encryption/).count()).toBe(0);
  expect(await check.isEnabled()).toBe(true);
  expect(await save.isEnabled()).toBe(true);
  expect(tests).toHaveLength(0);
  expect(saves).toBe(0);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.evaluate(() => document.documentElement.classList.remove("dark"));
  await check.click();
  await expect.poll(() => tests.length).toBe(1);
  expect(tests[0]).toMatchObject({
    broker: "office.local:9883",
    brokerIp: "192.0.2.21",
    transport: "TLS",
    username: "new-user",
    password: "new-secret",
  });
  const failure = page
    .getByRole("alert")
    .filter({ hasText: "Authentication failed. Check the credentials." });
  await failure.waitFor();
  expect(await page.locator('[data-sonner-toast][data-type="error"]').count()).toBe(0);
  const nav = page.locator(".mobile-navigation");
  await expect
    .poll(async () => {
      const message = await failure.boundingBox();
      const bar = await nav.boundingBox();
      return !!message && !!bar && message.y + message.height <= bar.y;
    })
    .toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.screenshot({
    path: "../tmp/mqtt/connection-error-mobile.png",
    animations: "disabled",
  });
  await page.setViewportSize({ width: 1280, height: 920 });
  await page.evaluate(() => document.documentElement.classList.add("dark"));
  await page.screenshot({ path: "../tmp/mqtt/connection-error.png", animations: "disabled" });
  const idleOpacity = await controlOpacity();
  await check.click();
  await expect.poll(() => tests.length).toBe(2);
  expect(await check.isDisabled()).toBe(true);
  expect(await failure.isVisible()).toBe(false);
  expect(await controlOpacity()).toEqual(idleOpacity);
  for (const control of controls) expect(await control.isEnabled()).toBe(true);
  await username.fill("corrected-user");
  retry.resolve();
  const success = page.getByRole("status").filter({ hasText: "Connected" });
  await expect.poll(() => check.isEnabled()).toBe(true);
  expect(await success.isVisible()).toBe(false);
  expect(await username.inputValue()).toBe("corrected-user");
  await check.click();
  await success.waitFor();
  await save.click();
  await expect.poll(() => saves).toBe(1);
  expect(await controlOpacity()).toEqual(idleOpacity);
  saving.resolve();
  await expect.poll(() => password.getAttribute("placeholder")).toContain(". Leave blank");
  expect(saves).toBe(1);
  await page.reload();
  await expect.poll(() => broker.inputValue()).toBe("office.local:9883");
  await page.getByText("MQTT over TLS", { exact: true }).waitFor();
  await page.getByText("Hive will connect to 192.0.2.21.").waitFor();
  expect(await username.inputValue()).toBe("corrected-user");
  expect(await password.inputValue()).toBe("");
  expect(scans).toHaveLength(5);
});
