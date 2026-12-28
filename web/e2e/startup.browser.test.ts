import { expect, it } from "bun:test";
import { chromium } from "playwright-core";
import { getContext } from "./setup.js";

it("boots the installed dashboard locally and verifies the session before displaying controls", async () => {
  const { appUrl, token } = getContext();
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const first = await context.newPage();
    await first.addInitScript((jwt) => localStorage.setItem("hive.token", jwt), token);
    await first.goto(appUrl);
    await first.locator(".mobile-navigation").waitFor();
    await first.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    await first.close();

    await context.setOffline(true);
    const launch = await context.newPage();
    const errors: string[] = [];
    launch.on("pageerror", (e) => errors.push(e.message));
    const response = await launch.goto(appUrl, { waitUntil: "domcontentloaded" });
    expect(response?.fromServiceWorker()).toBe(true);
    await launch.getByLabel("Loading…", { exact: true }).waitFor();
    expect(await launch.locator(".mobile-navigation").count()).toBe(0);
    await context.setOffline(false);
    await launch.locator(".mobile-navigation").waitFor();
    await launch.getByRole("link", { name: "Devices", exact: true }).click();
    await launch.getByText("Living Room Light", { exact: true }).first().waitFor();
    expect(errors).toEqual([]);
  } finally {
    await browser.close();
  }
}, 60_000);
