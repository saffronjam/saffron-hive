<script lang="ts">
  import { untrack } from "svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { Button } from "../ui/button/index.js";
  import { Dialog, DialogContent, DialogFooter, DialogTitle } from "../ui/dialog/index.js";
  import { straightPath, zonePositions, type StripPoint } from "$lib/strip-path";
  let {
    path,
    count,
    onsave,
    oncancel,
  }: {
    path?: StripPoint[];
    count: number;
    onsave: (p: StripPoint[]) => void;
    oncancel: () => void;
  } = $props();
  let points = $state(untrack(() => (path?.length ? path.map((p) => ({ ...p })) : straightPath())));
  let selected = $state(0),
    drag = $state(-1);
  let extent = $state(
    untrack(() => Math.max(3, ...points.flatMap((p) => [Math.abs(p.x) + 1, Math.abs(p.y) + 1]))),
  );
  const opts = $derived(locale.messageOptions());
  const scale = $derived(150 / extent);
  function move(e: PointerEvent) {
    if (drag < 0) return;
    const svg = e.currentTarget as SVGSVGElement;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const offset = (v: number) =>
      Math.round(Math.min(extent - 0.2, Math.max(-extent + 0.2, v / scale)) * 20) / 20;
    points[drag] = { x: offset(p.x), y: offset(p.y) };
  }
  function bend() {
    const i = Math.min(points.length - 2, selected);
    const a = points[i],
      b = points[i + 1];
    points.splice(i + 1, 0, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    selected = i + 1;
  }
</script>

<Dialog
  bind:open={
    () => true,
    (v) => {
      if (!v) oncancel();
    }
  }
  ><DialogContent class="max-h-[90dvh] overflow-auto">
    <DialogTitle>{m.pattern_path({}, opts)} · {count}</DialogTitle>
    <svg
      viewBox="-160 -160 320 320"
      class="max-h-[50dvh] w-full touch-none rounded-lg bg-muted"
      role="group"
      onpointermove={move}
      onpointerup={() => (drag = -1)}
      onpointercancel={() => (drag = -1)}
    >
      {#each Array(2 * Math.floor(extent) + 1) as _, i}
        {@const v = (i - Math.floor(extent)) * scale}
        <path
          d={"M" + v + " -150v300 M-150 " + v + "h300"}
          stroke="currentColor"
          opacity={v === 0 ? 0.35 : 0.08}
        />
      {/each}
      <polyline
        points={points.map((p) => [p.x * scale, p.y * scale].join(",")).join(" ")}
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      />
      {#each zonePositions(points, count) as p}<circle
          cx={p.x * scale}
          cy={p.y * scale}
          r="3"
          fill="var(--primary)"
        />{/each}
      {#each points as p, i}
        <circle
          role="button"
          aria-label={String(i + 1)}
          tabindex="0"
          cx={p.x * scale}
          cy={p.y * scale}
          r="10"
          stroke="currentColor"
          fill={i === selected ? "var(--primary)" : "var(--card)"}
          onpointerdown={(e) => {
            selected = drag = i;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onkeydown={(e) => {
            selected = i;
            if (e.key.startsWith("Arrow")) {
              e.preventDefault();
              p.x += e.key === "ArrowLeft" ? -0.05 : e.key === "ArrowRight" ? 0.05 : 0;
              p.y += e.key === "ArrowUp" ? -0.05 : e.key === "ArrowDown" ? 0.05 : 0;
            }
          }}
        />
        <text
          pointer-events="none"
          text-anchor="middle"
          x={p.x * scale}
          y={p.y * scale + 4}
          font-size="11"
          fill={i === selected ? "var(--primary-foreground)" : "currentColor"}>{i + 1}</text
        >
      {/each}
    </svg>
    <div class="flex flex-wrap items-center gap-2 text-sm">
      <Button variant="outline" size="sm" onclick={() => (extent = Math.min(100, extent + 1))}
        >−</Button
      >{m.path_span({ span: extent * 2 }, opts)}<Button
        variant="outline"
        size="sm"
        disabled={extent <= 1}
        onclick={() => extent--}>+</Button
      >
      <Button variant="outline" size="sm" onclick={bend} disabled={points.length >= 128}
        >{m.pattern_bend({}, opts)}</Button
      >
      <Button
        variant="outline"
        size="sm"
        onclick={() => {
          points.splice(selected, 1);
          selected = 0;
        }}
        disabled={points.length <= 2}>{m.common_remove({}, opts)}</Button
      >
      <Button
        variant="outline"
        size="sm"
        onclick={() => {
          points.reverse();
          selected = 0;
        }}>{m.pattern_reverse({}, opts)}</Button
      >
    </div>
    <DialogFooter
      ><Button variant="outline" onclick={oncancel}>{m.common_cancel({}, opts)}</Button><Button
        onclick={() => onsave(points)}>{m.pattern_apply({}, opts)}</Button
      ></DialogFooter
    >
  </DialogContent></Dialog
>
