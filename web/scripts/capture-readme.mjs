import assert from "node:assert/strict";
import { resolve } from "node:path";
import { getOperationAST, parse } from "graphql";
import { chromium } from "playwright-core";

const viewport = { width: 1320, height: 888 };
const output = resolve(import.meta.dirname, "../../docs/images/hero.png");
const color = ([r, g, b]) => ({ r, g, b });

function light(name, icon, brightness, rgb) {
  return {
    name,
    icon: "lucide:" + icon,
    type: "light",
    capabilities: ["on_off", "brightness", "color"].map((name) => ({ name, canSet: true })),
    state: { on: brightness > 0, brightness, color: color(rgb) },
  };
}

function appliance(name, icon, on) {
  return {
    name,
    icon: "lucide:" + icon,
    type: "plug",
    roles: { controlledLoad: "APPLIANCE" },
    capabilities: [{ name: "on_off", canSet: true }],
    state: { on },
  };
}

const devices = [];
function room(name, icon, ...items) {
  const members = items.map((item) => {
    const id = String(devices.length + 1);
    devices.push({ id, available: true, seen: true, roles: {}, attributes: [], ...item });
    return { id, memberType: "device", memberId: id };
  });
  return { id: name, name, icon: "lucide:" + icon, members };
}

const rooms = [
  room(
    "Living room",
    "sofa",
    light("Arc lamp", "lamp-floor", 190, [255, 158, 58]),
    light("Bookshelf", "library", 108, [255, 95, 92]),
    light("Ceiling", "lamp-ceiling", 155, [255, 196, 114]),
    light("Media console", "tv", 132, [137, 106, 255]),
    light("Reading lamp", "lamp", 210, [255, 172, 87]),
    light("Window lights", "blinds", 88, [235, 89, 169]),
    appliance("Air purifier", "wind", true),
    appliance("Fan", "fan", false),
    {
      name: "Climate",
      type: "sensor",
      state: { temperature: 21.5, humidity: 46 },
      capabilities: [],
    },
  ),
  ...[
    ["Bedroom", "bed-double", 117, [145, 117, 255]],
    ["Kitchen", "cooking-pot", 210, [255, 202, 107]],
    ["Dining room", "utensils", 166, [255, 130, 77]],
    ["Office", "monitor", 140, [64, 190, 245]],
    ["Hallway", "door-open", 83, [255, 184, 96]],
    ["Bathroom", "bath", 0, [233, 239, 255]],
    ["Balcony", "flower-2", 140, [38, 210, 156]],
    ["Guest room", "bed", 0, [255, 213, 106]],
  ].map(([name, icon, brightness, rgb]) => room(name, icon, light(name, "lamp", brightness, rgb))),
];

const scenes = [
  ["Golden hour", "sunset", [255, 176, 68], [255, 89, 117], [137, 106, 255]],
  ["Movie night", "popcorn", [71, 151, 255], [122, 64, 253]],
  ["Reading", "book-open", [255, 218, 146], [255, 173, 67]],
  ["Northern lights", "sparkles", [49, 236, 179], [55, 162, 255]],
].map(([name, icon, ...colors], index) => ({
  id: name,
  name,
  icon: "lucide:" + icon,
  rooms: [rooms[0]],
  activatedAt: index === 0 ? "2026-09-10T18:00:00Z" : null,
  preview: { swatches: colors.map((rgb) => ({ color: color(rgb) })) },
}));

const me = { id: "demo", name: "Alex", username: "alex", theme: "DARK", language: "EN" };
const fixture = {
  setupStatus: { hasInitialUser: true },
  me,
  devices,
  rooms,
  scenes,
  integrations: [
    { provider: "zigbee2mqtt", kind: "DEVICE_PROVIDER", configured: true, enabled: true },
  ],
  settings: [],
  localizedNameSets: [],
  groups: [],
  effects: [],
  automations: [],
  webhookEndpoints: [],
  floorplan: null,
  cleaningDevices: [],
  alarms: [],
  maintenanceTasks: [],
};

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport,
    deviceScaleFactor: 2,
    colorScheme: "dark",
    locale: "en-US",
    serviceWorkers: "block",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // Serve the production bundle and a fictional home entirely inside Playwright.
  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.hostname !== "hive.test") return route.abort();
    if (url.pathname !== "/graphql") {
      const file = url.pathname === "/" ? "/index.html" : url.pathname;
      return route.fulfill({ path: import.meta.dirname + "/../build" + file });
    }
    const query = url.searchParams.get("query") ?? request.postDataJSON().query;
    const operation = getOperationAST(parse(query));
    const data = {};
    for (const field of operation.selectionSet.selections) {
      const key = field.name.value;
      if (!Object.hasOwn(fixture, key)) errors.push("Missing fixture: " + key);
      data[field.alias?.value ?? key] = fixture[key];
    }
    return route.fulfill({ json: { data } });
  });
  await page.routeWebSocket("**/graphql", (socket) => {
    socket.onMessage((message) => {
      if (JSON.parse(message).type === "connection_init") socket.send('{"type":"connection_ack"}');
    });
  });
  await page.addInitScript((user) => {
    localStorage.setItem(
      "hive.token",
      "demo." + btoa(JSON.stringify({ ...user, sub: user.id, exp: 4102444800 })) + ".demo",
    );
  }, me);
  await page.goto("https://hive.test/");
  await page
    .locator("[data-dashboard-workstation] nav")
    .getByRole("button", { name: /Living room/i })
    .click();
  await page.getByText("Golden hour").waitFor();
  await page.getByText("Air purifier").waitFor();
  await page.mouse.move(0, 0);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
  for (const selector of [
    "[data-sidebar=content]",
    "[data-dashboard-workstation] nav",
    "[data-dashboard-panel]",
  ]) {
    const fits = await page
      .locator(selector)
      .evaluate(
        (node) => node.scrollHeight <= node.clientHeight && node.scrollWidth <= node.clientWidth,
      );
    assert.ok(fits, `Clipped content in ${selector}`);
  }
  const shot = await page.screenshot({ animations: "disabled" });
  assert.deepEqual(errors, []);

  const pad = 44;
  const honeycomb = encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="60" height="34.64">
      <path d="M0 17.32H10L20 0H40L50 17.32H60M10 17.32L20 34.64H40L50 17.32"
        fill="none" stroke="white" stroke-opacity=".18" stroke-width="1.5"/>
    </svg>`);
  const frame = await browser.newPage({
    viewport: { width: viewport.width + 2 * pad, height: viewport.height + 2 * pad },
    deviceScaleFactor: 2,
  });
  await frame.setContent(`<style>
    body { margin: 0; }
    main {
      padding: ${pad}px;
      border-radius: 24px;
      overflow: hidden;
      background:
        url("data:image/svg+xml,${honeycomb}"),
        linear-gradient(128deg, #ffcc68, #ef7a25 47%, #ad3647 93%);
    }
    img {
      display: block;
      width: 100%;
      border-radius: 15px;
      box-shadow: 0 12px 30px #4c140e66, 0 2px 6px #4c140e44;
    }
  </style><main><img src="data:image/png;base64,${shot.toString("base64")}"></main>`);
  await frame.screenshot({ path: output, omitBackground: true });
} finally {
  await browser.close();
}
