import { vi } from "bun:test";
import { compile, compileModule } from "svelte/compiler";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ts = new Bun.Transpiler({ loader: "ts" });
Bun.plugin({
  name: "svelte",
  setup(build) {
    build.onResolve({ filter: /^\$app\/(state|navigation)$/ }, ({ path }) => ({
      path: resolve(
        path === "$app/state" ? "tests/mocks/app-state.svelte.ts" : "tests/mocks/app-navigation.ts",
      ),
    }));
    build.onLoad({ filter: /\.svelte(\.(test\.)?[jt]s)?$/ }, ({ path }) => {
      const source = readFileSync(path, "utf8");
      const result = path.endsWith(".svelte")
        ? compile(source, { filename: path })
        : compileModule(path.endsWith(".ts") ? ts.transformSync(source) : source, {
            filename: path,
          });
      return { contents: result.js.code, loader: "js" };
    });
  },
});

Object.defineProperty(globalThis, "matchMedia", {
  configurable: true,
  writable: true,
  value: vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

Object.defineProperty(window, "scrollTo", {
  configurable: true,
  writable: true,
  value: vi.fn(),
});
