import assert from "node:assert/strict";
import { resolve } from "node:path";
import { getOperationAST, parse } from "graphql";
import { chromium } from "playwright-core";

const desktop = { width: 1320, height: 924 };
const phone = { width: 414, height: 836 };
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

function climate(temperature, humidity, name = "Climate") {
  return { name, type: "sensor", state: { temperature, humidity }, capabilities: [] };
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
    climate(21.5, 46),
  ),
  room(
    "Bedroom",
    "bed-double",
    light("Bedside lamp", "lamp", 117, [145, 117, 255]),
    climate(19.2, 50),
  ),
  room("Kitchen", "cooking-pot", light("Counter", "lamp", 210, [255, 202, 107]), climate(22, 47)),
  room("Dining room", "utensils", light("Pendant", "lamp", 166, [255, 130, 77])),
  room("Office", "monitor", light("Desk", "lamp", 140, [64, 190, 245]), climate(21.4, 44)),
  room("Hallway", "door-open", light("Sconce", "lamp", 83, [255, 184, 96])),
  room(
    "Bathroom",
    "bath",
    light("Mirror", "lamp", 0, [233, 239, 255]),
    climate(23.8, 62, "Bath sensor"),
  ),
  room("Balcony", "flower-2", light("String lights", "lamp", 140, [38, 210, 156])),
  room("Guest room", "bed", light("Nightstand", "lamp", 0, [255, 213, 106])),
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
const vacuum = {
  id: "vacuum",
  name: "Robot vacuum",
  type: "vacuum",
  source: "dreame",
  available: true,
  seen: true,
  capabilities: [],
  roles: {},
  attributes: [],
};
const fixture = {
  setupStatus: { hasInitialUser: true },
  me,
  devices: [...devices, vacuum],
  rooms,
  scenes,
  integrations: ["zigbee2mqtt", vacuum.source].map((provider) => ({
    provider,
    kind: "DEVICE_PROVIDER",
    configured: true,
    enabled: true,
  })),
  settings: [],
  localizedNameSets: [],
  groups: [],
  effects: [],
  automations: [],
  webhookEndpoints: [],
  floorplan: null,
  cleaningDevices: [
    {
      id: vacuum.id,
      deviceId: vacuum.id,
      supported: true,
      status: "docked",
      controls: [],
      consumables: [],
      updatedAt: "2026-09-10T18:00:00Z",
      activeMapId: "1",
      maps: [{ id: 1, name: "Apartment", revision: "v1" }],
      roomLinks: [
        {
          mapId: "1",
          mapRevision: "v1",
          revision: 1,
          links: [{ roomId: rooms[0].id, areaId: "1" }],
        },
      ],
    },
  ],
  alarms: [],
  maintenanceTasks: [],
};

async function dashboard(browser, viewport, isMobile) {
  const home = isMobile ? { ...fixture, rooms: rooms.slice(0, 7) } : fixture;
  const page = await browser.newPage({
    viewport,
    isMobile,
    hasTouch: isMobile,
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
      if (!Object.hasOwn(home, key)) errors.push("Missing fixture: " + key);
      data[field.alias?.value ?? key] = home[key];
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
  const livingRoom = page.getByRole("button", { name: /Living room/i });
  await livingRoom.waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
  const shots = [];
  if (isMobile) {
    const lastRoom = await page.getByRole("button", { name: /Bathroom/i }).boundingBox();
    const tabs = await page.locator(".mobile-navigation").boundingBox();
    assert.ok(lastRoom.y + lastRoom.height <= tabs.y, "Mobile navigation covers the last room");
    shots.push(await page.screenshot({ animations: "disabled" }));
    await page.getByRole("link", { name: "Devices", exact: true }).tap();
    await page.waitForURL("**/devices");
    const cards = page.locator("[data-slot=card]");
    await cards.filter({ hasText: "Bookshelf" }).waitFor();
    await page.waitForLoadState("networkidle");
    const fits = await cards.evaluateAll(
      (nodes, bottom) =>
        nodes.every((node) => {
          const rect = node.getBoundingClientRect();
          return rect.top >= bottom || rect.bottom <= bottom;
        }),
      tabs.y,
    );
    assert.ok(fits, "Mobile navigation cuts through a device card");
  } else {
    await page.getByRole("link", { name: "Cleaning", exact: true }).waitFor();
    await livingRoom.click();
    await page.mouse.move(0, 0);
    await page.getByText("Golden hour").waitFor();
    await page.getByText("Air purifier").waitFor();
    const sections = [
      "[data-sidebar=content]",
      "[data-dashboard-workstation] nav",
      "[data-dashboard-panel]",
    ];
    for (const selector of sections) {
      const fits = await page
        .locator(selector)
        .evaluate(
          (node) => node.scrollHeight <= node.clientHeight && node.scrollWidth <= node.clientWidth,
        );
      assert.ok(fits, `Clipped content in ${selector}`);
    }
  }
  shots.push(await page.screenshot({ animations: "disabled" }));
  assert.deepEqual(errors, []);
  await page.close();
  return shots;
}

async function capture(browser, filename, viewport, isMobile) {
  const shots = await dashboard(browser, viewport, isMobile);
  const paddingX = isMobile ? 32 : 50;
  const paddingY = isMobile ? 12 : 18;
  const frame = await browser.newPage({
    viewport: {
      width: viewport.width * shots.length + paddingX * (shots.length + 1),
      height: viewport.height + 2 * paddingY,
    },
    deviceScaleFactor: 2,
  });
  await frame.setContent(`<style>
    body { margin: ${paddingY}px ${paddingX}px; display: flex; gap: ${paddingX}px; }
    img {
      width: ${viewport.width}px;
      border-radius: ${isMobile ? 18 : 26}px;
      outline: 1px solid #ffffff24;
      outline-offset: -1px;
    }
  </style>${shots.map((shot) => `<img src="data:image/png;base64,${shot.toString("base64")}">`).join("")}`);
  await frame.screenshot({
    path: resolve(import.meta.dirname, "../../docs/images", filename),
    omitBackground: true,
  });
  await frame.close();
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  await capture(browser, "mobile.png", phone, true);
  await capture(browser, "hero.png", desktop, false);
} finally {
  await browser.close();
}
