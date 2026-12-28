import { readFile, writeFile } from "node:fs/promises";

// The static SPA fallback only preloads the router. Follow static imports so
// dashboard assets start downloading alongside it, including on the first visit.
const manifest = JSON.parse(
  await readFile(".svelte-kit/output/client/.vite/manifest.json", "utf8"),
);
const shell = await readFile("build/index.html", "utf8");
const assets = new Set();

function collect(chunk) {
  if (assets.has(chunk.file)) return;
  assets.add(chunk.file);
  for (const css of chunk.css ?? []) assets.add(css);
  for (const dependency of chunk.imports ?? []) collect(manifest[dependency]);
}

// SvelteKit assigns the root layout, error boundary and index page the first three nodes.
for (const name of ["nodes/0", "nodes/1", "nodes/2"]) {
  const entry = Object.values(manifest).find((chunk) => chunk.name === name);
  if (!entry) throw new Error(`Missing dashboard entry ${name}`);
  collect(entry);
}

const links = [...assets]
  .filter((file) => !shell.includes(`href="/${file}"`))
  .map((file) => {
    const rel = file.endsWith(".css")
      ? 'rel="preload" as="style" crossorigin'
      : 'rel="modulepreload"';
    return `<link href="/${file}" ${rel}>`;
  });

await writeFile("build/index.html", shell.replace("</head>", links.join("\n") + "\n</head>"));
