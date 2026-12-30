import { afterAll, beforeAll, expect } from "bun:test";
import { chromium, type Browser, type Page } from "playwright-core";
import { browserDiagnostics, testWithDiagnostics } from "./browser-diagnostics";
import { getContext } from "./setup";

const diagnostics = browserDiagnostics("passkeys");
const it = testWithDiagnostics(diagnostics.capture);
let browser: Browser;
let page: Page;
let origin: string;

beforeAll(async () => {
  const app = new URL(getContext().appUrl);
  app.hostname = "localhost";
  origin = app.origin;
  browser = await chromium.launch({ channel: "chrome", headless: true });
  page = await browser.newPage({ serviceWorkers: "block", locale: "en-US" });
  page.setDefaultTimeout(10000);
  await diagnostics.start(page);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("WebAuthn.enable");
  await cdp.send("WebAuthn.addVirtualAuthenticator", {
    options: {
      protocol: "ctap2",
      transport: "internal",
      hasResidentKey: true,
      hasUserVerification: true,
      isUserVerified: true,
      automaticPresenceSimulation: true,
    },
  });
});

afterAll(async () => {
  await browser?.close();
});

function button(name: string) {
  return page.getByRole("button", { name, exact: true });
}

async function passwordLogin() {
  await page.getByLabel("Username").fill("e2e");
  await page.getByLabel("Password", { exact: true }).fill("e2e-password");
  await button("Sign in").click();
  await page.waitForURL(origin + "/");
}

it("enrolls an unnamed key, signs in without a username, edits it and revokes it with a passkey", async () => {
  await page.goto(origin + "/login?mode=guest");
  await page.locator("#guest-name").waitFor();
  const passkeyLogin = button("Sign in with Passkey");
  expect(await passkeyLogin.count()).toBe(0);
  await page.goto(origin + "/login");
  await passwordLogin();
  await page.goto(origin + "/profile");
  const dialog = page.getByRole("dialog");
  const submit = (name: string) => dialog.getByRole("button", { name, exact: true }).click();
  await button("Add passkey").click();
  const name = dialog.getByLabel("Name (optional)");
  const password = dialog.getByLabel("Current password");
  await name.fill("Personal laptop");
  const account = dialog.locator("form").filter({ has: page.getByLabel("Current password") });
  expect(await account.locator('input[autocomplete="username"]').inputValue()).toBe("e2e");
  expect(await account.getByLabel("Name (optional)").count()).toBe(0);
  expect(await account.getByRole("button", { name: "Add passkey" }).count()).toBe(0);
  await password.fill("wrong");
  await password.press("Enter");
  await dialog.getByRole("alert").waitFor();
  expect(await password.getAttribute("aria-invalid")).toBe("true");
  await name.fill("");
  await password.fill("e2e-password");
  await dialog.getByRole("alert").waitFor({ state: "hidden" });
  expect(await password.getAttribute("aria-invalid")).not.toBe("true");
  await submit("Add passkey");
  await button("Rename Passkey").click();
  await name.fill("Work laptop");
  await submit("Save");
  await button("Rename Work laptop").waitFor();
  await page.reload();
  await button("Rename Work laptop").waitFor();
  await button("Sign out everywhere").click();
  await page.waitForURL(origin + "/login");
  expect(await page.getByLabel("Username").inputValue()).toBe("");
  const finished = page.waitForRequest(
    (request) => request.postData()?.includes("FinishPasskeyLogin") === true,
  );
  await passkeyLogin.click();
  await page.waitForURL(origin + "/");
  const replay = await page.request.post(origin + "/graphql", {
    headers: { Origin: origin },
    data: (await finished).postDataJSON(),
  });
  expect((await replay.json()).errors[0].extensions.code).toBe("PASSKEY_FAILED");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/profile");
  await page.getByText(/^Last used /).waitFor();
  await button("Rename Work laptop").click();
  await name.fill("   ");
  await submit("Save");
  await button("Remove Passkey").click();
  await dialog.getByText("Confirm with an existing passkey.").waitFor();
  await submit("Remove passkey");
  await dialog.waitFor({ state: "hidden" });
  await page.getByText(/Use your fingerprint/).waitFor();
  await button("Sign out everywhere").click();
  await page.waitForURL(origin + "/login");
  await passkeyLogin.click();
  await page
    .getByText(/Couldn’t verify this passkey/)
    .first()
    .waitFor();
  await passwordLogin();
});
