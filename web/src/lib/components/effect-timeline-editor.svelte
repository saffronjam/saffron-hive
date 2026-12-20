<script lang="ts">
  import { onMount, tick, untrack } from "svelte";
  import { toast } from "svelte-sonner";
  import { getContextClient, queryStore, subscriptionStore } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import { onGraphQLRecovered } from "$lib/graphql/app-recovery";
  import { nativeEffectSupportSummary } from "$lib/native-effect";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import EffectCapabilityChip from "$lib/components/effect-capability-chip.svelte";
  import InlineEditName from "$lib/components/inline-edit-name.svelte";
  import LightColorPicker from "$lib/components/light-color-picker.svelte";
  import NumberInput from "$lib/components/number-input.svelte";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
  } from "$lib/components/ui/select/index.js";
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "$lib/components/ui/dropdown-menu/index.js";
  import {
    ClipboardPaste,
    Copy,
    Lightbulb,
    Maximize2,
    Minus,
    Palette,
    Plus,
    Redo2,
    Sun,
    Thermometer,
    Trash2,
    Undo2,
    Zap,
  } from "@lucide/svelte";
  import { HistoryStack } from "$lib/stores/history.svelte";
  import { isEditableTarget } from "$lib/utils/keyboard";
  import {
    clampPanelPos,
    placeBesideRect,
    type PanelPlaceBounds,
    type PanelPos,
  } from "$lib/panel-place";
  import {
    CLIP_LABEL_THRESHOLD_PX,
    MIN_CLIP_VISUAL_PX,
    computeRequiredCapabilities,
    findFreeStartOnTrack,
    maxClipEnd,
    newEditableClip,
    newEditableTrack,
    type ClipKind,
    type EditableClip,
    type EditableTrack,
  } from "$lib/effect-editable";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { formatShortDuration } from "$lib/i18n/format";

  interface Props {
    tracks: EditableTrack[];
    loop: boolean;
    durationMs: number;
    disabled?: boolean;
  }

  let {
    tracks = $bindable(),
    loop = $bindable(),
    durationMs = $bindable(),
    disabled = false,
  }: Props = $props();

  const TRACK_HEIGHT = 56;
  const HEADER_WIDTH = 160;
  const RULER_HEIGHT = 32;

  const MIN_PX_PER_MS = 0.005;
  const MAX_PX_PER_MS = 4;

  const SNAP_PX = 6;

  const NATIVE_EFFECT_OPTIONS_QUERY = graphql(`
    query EffectTimelineEditorNativeOptions {
      nativeEffectOptions {
        name
        displayName
        confirmedDeviceCount
        untestedDeviceCount
        unsupportedDeviceCount
      }
    }
  `);
  const NATIVE_EFFECT_SUPPORT_CHANGED = graphql(`
    subscription EffectTimelineNativeSupportChanged {
      nativeEffectSupportChanged
    }
  `);
  const nativeEffectClient = getContextClient();
  const optionsStore = queryStore({
    client: nativeEffectClient,
    query: NATIVE_EFFECT_OPTIONS_QUERY,
  });
  const nativeSupportUpdates = subscriptionStore({
    client: nativeEffectClient,
    query: NATIVE_EFFECT_SUPPORT_CHANGED,
  });
  $effect(() => {
    if (!$nativeSupportUpdates.data?.nativeEffectSupportChanged) return;
    optionsStore.reexecute({ requestPolicy: "network-only" });
  });
  onGraphQLRecovered(() => {
    optionsStore.reexecute({ requestPolicy: "network-only" });
  });
  const nativeOptions = $derived($optionsStore.data?.nativeEffectOptions ?? []);

  let pxPerMs = $state(0.05);
  let viewportEl = $state<HTMLDivElement | null>(null);
  let timelineEl = $state<HTMLDivElement | null>(null);
  let editorRootEl = $state<HTMLDivElement | null>(null);
  let viewportWidth = $state(800);
  let activeClipUid = $state<string | null>(null);
  let randomMap = $state<Record<string, boolean>>({});
  let initialized = $state(false);

  const PANEL_WIDTH = 288;
  const PANEL_FALLBACK_HEIGHT = 360;
  let panelPos = $state<PanelPos>({ x: 0, y: 0 });
  let panelEl = $state<HTMLDivElement | null>(null);

  type ClipboardEntry = {
    kind: ClipKind;
    transitionMinMs: number;
    transitionMaxMs: number;
    config: EditableClip["config"];
  };
  let clipboardClip = $state<ClipboardEntry | null>(null);

  type TimelineSnapshot = {
    tracks: EditableTrack[];
    loop: boolean;
    durationMs: number;
  };
  const history = new HistoryStack<TimelineSnapshot>();
  let restoringSnapshot = false;
  let snapshotPending = false;
  let snapshotSuppressed = false;
  let historySeeded = false;

  function cloneTracks(value: EditableTrack[]): EditableTrack[] {
    return JSON.parse(JSON.stringify(value));
  }

  function snapshotTimeline(): TimelineSnapshot {
    return {
      tracks: cloneTracks(tracks),
      loop,
      durationMs,
    };
  }

  function takeSnapshot() {
    if (restoringSnapshot) return;
    history.push(snapshotTimeline());
  }

  function takeSnapshotSoon() {
    if (restoringSnapshot || snapshotSuppressed || snapshotPending) return;
    snapshotPending = true;
    queueMicrotask(() => {
      snapshotPending = false;
      if (restoringSnapshot || snapshotSuppressed) return;
      history.push(snapshotTimeline());
    });
  }

  function applySnapshot(snap: TimelineSnapshot) {
    restoringSnapshot = true;
    tracks = cloneTracks(snap.tracks);
    loop = snap.loop;
    durationMs = snap.durationMs;
    activeClipUid = null;
    queueMicrotask(() => {
      restoringSnapshot = false;
    });
  }

  function undo() {
    const snap = history.undo();
    if (snap) applySnapshot(snap);
  }

  function redo() {
    const snap = history.redo();
    if (snap) applySnapshot(snap);
  }

  type ContextMenuState = { x: number; y: number } & (
    | { kind: "canvas" }
    | { kind: "track"; trackUid: string; startMs: number }
    | { kind: "clip"; trackUid: string; clipUid: string }
  );
  let contextMenuOpen = $state(false);
  let contextMenuState = $state<ContextMenuState | null>(null);
  let contextMenuRequest = 0;

  const clipTypes = $derived.by<{ kind: ClipKind; label: string }[]>(() => [
    { kind: "set_on_off", label: m.effect_timeline_on_off({}, locale.messageOptions()) },
    { kind: "set_brightness", label: m.scene_editor_brightness({}, locale.messageOptions()) },
    { kind: "set_color", label: m.scene_editor_color({}, locale.messageOptions()) },
    { kind: "native_effect", label: m.effect_timeline_native({}, locale.messageOptions()) },
  ]);

  const requiredCaps = $derived(computeRequiredCapabilities(tracks));

  const lastClipEndMs = $derived(maxClipEnd(tracks));

  const effectiveDurationMs = $derived(loop ? durationMs : Math.max(durationMs, lastClipEndMs));

  const minDurationMsAllowed = $derived(loop ? lastClipEndMs : 0);

  $effect(() => {
    const want = lastClipEndMs;
    untrack(() => {
      if (!loop && durationMs !== want) {
        durationMs = want;
      }
      if (loop && durationMs < lastClipEndMs) {
        durationMs = lastClipEndMs;
      }
    });
  });

  $effect(() => {
    const isLoop = loop;
    untrack(() => {
      if (isLoop && durationMs === 0) {
        durationMs = Math.max(lastClipEndMs + 200, 1000);
      }
    });
  });

  function fitToViewport() {
    const span = Math.max(effectiveDurationMs, 1000);
    const usable = Math.max(viewportWidth - 32, 200);
    const next = (usable * 0.9) / span;
    pxPerMs = clamp(next, MIN_PX_PER_MS, MAX_PX_PER_MS);
  }

  onMount(() => {
    history.reset(snapshotTimeline());
    historySeeded = true;
    if (typeof ResizeObserver !== "undefined" && viewportEl) {
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          viewportWidth = entry.contentRect.width;
        }
        if (!initialized) {
          initialized = true;
          fitToViewport();
        }
      });
      ro.observe(viewportEl);
      return () => ro.disconnect();
    }
    if (viewportEl) {
      viewportWidth = viewportEl.clientWidth;
    }
    initialized = true;
    fitToViewport();
  });

  let prevLoop = loop;
  $effect(() => {
    const cur = loop;
    untrack(() => {
      if (cur === prevLoop) return;
      prevLoop = cur;
      if (!historySeeded || restoringSnapshot) return;
      takeSnapshot();
    });
  });

  function clamp(v: number, lo: number, hi: number): number {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
  }

  function clipIcon(c: EditableClip | { kind: ClipKind }) {
    switch (c.kind) {
      case "set_on_off":
        return Lightbulb;
      case "set_brightness":
        return Sun;
      case "set_color": {
        const cfg = (c as EditableClip).config;
        if (cfg && cfg.kind === "set_color" && cfg.config.mode === "temp") return Thermometer;
        return Palette;
      }
      case "native_effect":
        return Zap;
    }
  }

  function miredToRGB(mireds: number): { r: number; g: number; b: number } {
    const min = 150;
    const max = 500;
    const c = Math.min(max, Math.max(min, mireds));
    const t = (max - c) / (max - min);
    const warm = { r: 255, g: 138, b: 54 };
    const cool = { r: 160, g: 200, b: 255 };
    return {
      r: Math.round(warm.r + (cool.r - warm.r) * t),
      g: Math.round(warm.g + (cool.g - warm.g) * t),
      b: Math.round(warm.b + (cool.b - warm.b) * t),
    };
  }

  function textOnColor(r: number, g: number, b: number): string {
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    return lum > 140 ? "#1a1a1a" : "#fafafa";
  }

  function clipStyle(c: EditableClip): string {
    if (c.kind === "set_on_off" && c.config.kind === "set_on_off") {
      return c.config.config.value
        ? "background-color: rgba(234,179,8,0.22); border-color: rgba(234,179,8,0.7); color: #fde68a;"
        : "background-color: rgba(115,115,115,0.22); border-color: rgba(115,115,115,0.7); color: #e5e5e5;";
    }
    if (c.kind === "set_brightness" && c.config.kind === "set_brightness") {
      const v = Math.max(0, Math.min(254, c.config.config.value));
      const t = v / 254;
      const alpha = 0.2 + t * 0.8;
      const text = t > 0.55 ? "#1a1a1a" : "#fafafa";
      return `background-color: rgba(255,255,255,${alpha.toFixed(3)}); border-color: rgba(255,255,255,${Math.min(1, alpha + 0.15).toFixed(3)}); color: ${text};`;
    }
    if (c.kind === "set_color" && c.config.kind === "set_color") {
      let r = 255;
      let g = 255;
      let b = 255;
      if (c.config.config.mode === "rgb") {
        ({ r, g, b } = c.config.config.rgb);
      } else {
        ({ r, g, b } = miredToRGB(c.config.config.temp.mireds));
      }
      const text = textOnColor(r, g, b);
      return `background-color: rgba(${r},${g},${b},0.65); border-color: rgb(${r},${g},${b}); color: ${text};`;
    }
    if (c.kind === "native_effect") {
      return "background-color: rgba(59,130,246,0.22); border-color: rgba(59,130,246,0.7); color: #bfdbfe;";
    }
    return "";
  }

  function clipKindLabel(kind: ClipKind): string {
    switch (kind) {
      case "set_on_off":
        return m.effect_timeline_on_off({}, locale.messageOptions());
      case "set_brightness":
        return m.scene_editor_brightness({}, locale.messageOptions());
      case "set_color":
        return m.scene_editor_color({}, locale.messageOptions());
      case "native_effect":
        return m.effect_timeline_native({}, locale.messageOptions());
    }
  }

  function clipSummaryLabel(c: EditableClip): string {
    switch (c.config.kind) {
      case "set_on_off":
        return c.config.config.value
          ? m.state_on({}, locale.messageOptions())
          : m.state_off({}, locale.messageOptions());
      case "set_brightness":
        return m.effect_timeline_brightness_summary(
          { value: c.config.config.value },
          locale.messageOptions(),
        );
      case "set_color": {
        const cfg = c.config.config;
        if (cfg.mode === "rgb") {
          const { r, g, b } = cfg.rgb;
          return `RGB ${r},${g},${b}`;
        }
        return `${cfg.temp.mireds} mired`;
      }
      case "native_effect":
        return (
          c.config.config.name || m.effect_timeline_native_fallback({}, locale.messageOptions())
        );
    }
  }

  function clipWidthPx(clip: EditableClip): number {
    return Math.max(MIN_CLIP_VISUAL_PX, clip.transitionMaxMs * pxPerMs);
  }

  function clipLeftPx(clip: EditableClip): number {
    return clip.startMs * pxPerMs;
  }

  function chooseTickIntervalMs(): number {
    const candidates = [10, 25, 50, 100, 250, 500, 1000, 2000, 5000, 10000, 30000, 60000];
    const targetTicks = 10;
    const usable = Math.max(viewportWidth - 32, 200);
    const ms = usable / pxPerMs;
    const want = ms / targetTicks;
    for (const c of candidates) {
      if (c >= want) return c;
    }
    return candidates[candidates.length - 1];
  }

  function visibleEndMs(): number {
    const usable = Math.max(viewportWidth - 32, 200);
    const fromZoom = usable / pxPerMs;
    return Math.max(fromZoom, effectiveDurationMs + 1000);
  }

  const tickIntervalMs = $derived.by(() => {
    void pxPerMs;
    void viewportWidth;
    return chooseTickIntervalMs();
  });

  const ticks = $derived.by(() => {
    const interval = tickIntervalMs;
    const end = visibleEndMs();
    const out: { ms: number; major: boolean }[] = [];
    const labelEvery = interval < 100 ? 2 : 1;
    let i = 0;
    for (let ms = 0; ms <= end; ms += interval) {
      out.push({ ms, major: i % labelEvery === 0 });
      i++;
    }
    return out;
  });

  function formatMs(ms: number): string {
    if (ms < 1000) return formatShortDuration(ms, "millisecond", locale.currentLanguage);
    const s = ms / 1000;
    return formatShortDuration(s, "second", locale.currentLanguage);
  }

  function addTrack() {
    tracks = [...tracks, newEditableTrack()];
    takeSnapshot();
  }

  function removeTrack(uid: string) {
    tracks = tracks.filter((t) => t.uid !== uid);
    takeSnapshot();
  }

  function renameTrack(uid: string, newName: string) {
    updateTrack(uid, (t) => ({ ...t, name: newName }));
    takeSnapshot();
  }

  function addClipToTrackAt(trackUid: string, kind: ClipKind, desiredStartMs: number) {
    const track = tracks.find((t) => t.uid === trackUid);
    if (!track) return;
    const probe = newEditableClip(kind, 0);
    const interval = tickIntervalMs;
    const snapped = Math.max(0, Math.round(desiredStartMs / interval) * interval);
    const start = findFreeStartOnTrack(track, snapped, probe.transitionMaxMs);
    if (start === null) {
      toast.error(m.effect_timeline_no_space_new({}, locale.messageOptions()));
      return;
    }
    probe.startMs = start;
    updateTrack(trackUid, (t) => ({ ...t, clips: [...t.clips, probe] }));
    takeSnapshot();
  }

  function updateTrack(uid: string, mut: (t: EditableTrack) => EditableTrack) {
    tracks = tracks.map((t) => (t.uid === uid ? mut(t) : t));
  }

  function updateClip(trackUid: string, clipUid: string, mut: (c: EditableClip) => EditableClip) {
    updateTrack(trackUid, (t) => ({
      ...t,
      clips: t.clips.map((c) => (c.uid === clipUid ? mut(c) : c)),
    }));
    takeSnapshotSoon();
  }

  function removeClip(trackUid: string, clipUid: string) {
    updateTrack(trackUid, (t) => ({ ...t, clips: t.clips.filter((c) => c.uid !== clipUid) }));
    takeSnapshot();
  }

  function moveClipBetweenTracks(fromUid: string, toUid: string, clipUid: string) {
    const fromTrack = tracks.find((t) => t.uid === fromUid);
    const clip = fromTrack?.clips.find((c) => c.uid === clipUid);
    if (!fromTrack || !clip) return;
    tracks = tracks.map((t) => {
      if (t.uid === fromUid) {
        return { ...t, clips: t.clips.filter((c) => c.uid !== clipUid) };
      }
      if (t.uid === toUid) {
        return { ...t, clips: [...t.clips, clip] };
      }
      return t;
    });
  }

  function clipsOverlap(a: { startMs: number; transitionMaxMs: number }, b: EditableClip): boolean {
    const aEnd = a.startMs + Math.max(a.transitionMaxMs, 0);
    const bEnd = b.startMs + Math.max(b.transitionMaxMs, 0);
    return a.startMs < bEnd && b.startMs < aEnd;
  }

  function trackHasOverlap(
    track: EditableTrack,
    ignoreUid: string,
    candidate: { startMs: number; transitionMaxMs: number },
  ): boolean {
    for (const c of track.clips) {
      if (c.uid === ignoreUid) continue;
      if (clipsOverlap(candidate, c)) return true;
    }
    return false;
  }

  function snapMs(candidate: number, ignoreUid: string, ownTrack: EditableTrack): number {
    const candidates: number[] = [];
    const interval = tickIntervalMs;
    const tick = Math.round(candidate / interval) * interval;
    candidates.push(tick);
    for (const c of ownTrack.clips) {
      if (c.uid === ignoreUid) continue;
      candidates.push(c.startMs);
      candidates.push(c.startMs + Math.max(c.transitionMaxMs, 0));
    }
    if (loop) candidates.push(durationMs);
    const px = candidate * pxPerMs;
    let best = candidate;
    let bestDelta = Infinity;
    for (const cand of candidates) {
      const delta = Math.abs(cand * pxPerMs - px);
      if (delta < SNAP_PX && delta < bestDelta) {
        bestDelta = delta;
        best = cand;
      }
    }
    return Math.max(0, Math.round(best));
  }

  function startClipDrag(
    evt: PointerEvent,
    trackUid: string,
    clip: EditableClip,
    mode: "move" | "resize",
  ) {
    if (disabled || evt.button !== 0) return;
    const target = evt.currentTarget as HTMLElement;
    const startX = evt.clientX;
    const startY = evt.clientY;
    const initialStart = clip.startMs;
    const initialMax = clip.transitionMaxMs;
    const initialMin = clip.transitionMinMs;
    const isRandom = randomMap[clip.uid] ?? clip.transitionMinMs !== clip.transitionMaxMs;
    let lastTrackUid = trackUid;
    let dragHappened = false;
    let pointerCaptured = false;

    function handleMove(e: PointerEvent) {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!dragHappened && (Math.abs(dx) > 2 || Math.abs(dy) > 2)) {
        dragHappened = true;
        snapshotSuppressed = true;
        target.setPointerCapture?.(e.pointerId);
        pointerCaptured = true;
      }
      if (!dragHappened) return;
      if (mode === "move") {
        const ownTrack = tracks.find((t) => t.uid === lastTrackUid);
        if (!ownTrack) return;
        const dms = dx / pxPerMs;
        let proposed = Math.max(0, initialStart + dms);
        proposed = snapMs(proposed, clip.uid, ownTrack);
        if (loop && proposed + Math.max(clip.transitionMaxMs, 0) > durationMs) {
          proposed = Math.max(0, durationMs - Math.max(clip.transitionMaxMs, 0));
        }
        const candidate = { startMs: proposed, transitionMaxMs: clip.transitionMaxMs };
        if (trackHasOverlap(ownTrack, clip.uid, candidate)) return;

        const targetUid = trackUidAtClientY(e.clientY);
        if (targetUid && targetUid !== lastTrackUid) {
          const targetTrack = tracks.find((t) => t.uid === targetUid);
          if (targetTrack && !trackHasOverlap(targetTrack, clip.uid, candidate)) {
            moveClipBetweenTracks(lastTrackUid, targetUid, clip.uid);
            lastTrackUid = targetUid;
          }
        }
        updateClip(lastTrackUid, clip.uid, (c) => ({ ...c, startMs: proposed }));
      } else {
        const ownTrack = tracks.find((t) => t.uid === lastTrackUid);
        if (!ownTrack) return;
        const dms = dx / pxPerMs;
        let proposedMax = Math.max(0, initialMax + dms);
        const snapTarget = snapMs(initialStart + proposedMax, clip.uid, ownTrack) - initialStart;
        if (snapTarget >= 0 && Math.abs(snapTarget * pxPerMs - proposedMax * pxPerMs) < SNAP_PX) {
          proposedMax = snapTarget;
        }
        if (loop && initialStart + proposedMax > durationMs) {
          proposedMax = Math.max(0, durationMs - initialStart);
        }
        const candidate = { startMs: initialStart, transitionMaxMs: proposedMax };
        if (trackHasOverlap(ownTrack, clip.uid, candidate)) return;
        const newMin = isRandom ? Math.min(initialMin, proposedMax) : proposedMax;
        updateClip(lastTrackUid, clip.uid, (c) => ({
          ...c,
          transitionMaxMs: Math.max(0, Math.round(proposedMax)),
          transitionMinMs: Math.max(0, Math.round(newMin)),
        }));
      }
    }

    function handleUp(e: PointerEvent) {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      if (pointerCaptured) target.releasePointerCapture?.(e.pointerId);
      if (dragHappened) {
        snapshotSuppressed = false;
        takeSnapshot();
        const suppress = (ev: Event) => {
          ev.stopPropagation();
          ev.preventDefault();
          window.removeEventListener("click", suppress, true);
        };
        window.addEventListener("click", suppress, true);
        setTimeout(() => window.removeEventListener("click", suppress, true), 0);
      }
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  }

  function trackUidAtClientY(clientY: number): string | null {
    if (!viewportEl) return null;
    const rect = viewportEl.getBoundingClientRect();
    const y = clientY - rect.top - RULER_HEIGHT;
    const idx = Math.floor(y / TRACK_HEIGHT);
    if (idx < 0 || idx >= tracks.length) return null;
    return tracks[idx].uid;
  }

  function startEndLineDrag(evt: PointerEvent) {
    if (disabled || !loop) return;
    evt.preventDefault();
    const target = evt.currentTarget as HTMLElement;
    target.setPointerCapture(evt.pointerId);
    const startX = evt.clientX;
    const initial = durationMs;
    let dragHappened = false;

    function handleMove(e: PointerEvent) {
      const dx = e.clientX - startX;
      const dms = dx / pxPerMs;
      let proposed = Math.max(minDurationMsAllowed, initial + dms);
      proposed = Math.round(proposed);
      const interval = tickIntervalMs;
      const tickSnap = Math.round(proposed / interval) * interval;
      if (
        Math.abs(tickSnap * pxPerMs - proposed * pxPerMs) < SNAP_PX &&
        tickSnap >= minDurationMsAllowed
      ) {
        proposed = tickSnap;
      }
      if (proposed !== durationMs) dragHappened = true;
      durationMs = proposed;
    }

    function handleUp(e: PointerEvent) {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      target.releasePointerCapture?.(e.pointerId);
      if (dragHappened) takeSnapshot();
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  }

  function closeContextMenu() {
    contextMenuRequest += 1;
    contextMenuOpen = false;
    contextMenuState = null;
  }

  async function openContextMenu(state: ContextMenuState) {
    if (disabled) return;
    const request = ++contextMenuRequest;
    contextMenuOpen = false;
    contextMenuState = state;
    await tick();
    if (request === contextMenuRequest && !disabled && timelineEl) contextMenuOpen = true;
  }

  function contextMenuAt(target: Element | null, x: number, y: number): ContextMenuState | null {
    if (!timelineEl || !viewportEl) return null;
    const containsPoint = (element: Element) => {
      const bounds = element.getBoundingClientRect();
      return x >= bounds.left && x < bounds.right && y >= bounds.top && y < bounds.bottom;
    };
    if (!containsPoint(timelineEl) || target?.closest("input, textarea, [contenteditable=true]"))
      return null;
    if (!containsPoint(viewportEl)) return { kind: "canvas", x, y };
    const trackElement = Array.from(
      timelineEl.querySelectorAll<HTMLElement>("[data-track-uid]"),
    ).find(containsPoint);
    const trackUid = trackElement?.dataset.trackUid;
    if (!trackUid) return { kind: "canvas", x, y };
    const clipUid = Array.from(trackElement.querySelectorAll<HTMLElement>("[data-clip-uid]")).find(
      containsPoint,
    )?.dataset.clipUid;
    if (clipUid) return { kind: "clip", trackUid, clipUid, x, y };
    const rect = viewportEl.getBoundingClientRect();
    const startMs = Math.max(0, (x - rect.left + viewportEl.scrollLeft) / pxPerMs);
    return { kind: "track", trackUid, startMs, x, y };
  }

  function handleTimelineContextMenu(event: MouseEvent) {
    if (disabled) return;
    const state = contextMenuAt(
      event.target instanceof Element ? event.target : null,
      event.clientX,
      event.clientY,
    );
    if (!state) return;
    event.preventDefault();
    event.stopPropagation();
    void openContextMenu(state);
  }

  async function handleOpenContextMenu(event: MouseEvent) {
    if (!contextMenuOpen) return;
    event.preventDefault();
    const { clientX, clientY } = event;
    closeContextMenu();
    const request = contextMenuRequest;
    await tick();
    if (request !== contextMenuRequest || disabled) return;
    const state = contextMenuAt(document.elementFromPoint(clientX, clientY), clientX, clientY);
    if (state) await openContextMenu(state);
  }

  function handleContextMenuPick(kind: ClipKind) {
    const state = contextMenuState;
    closeContextMenu();
    if (disabled || state?.kind !== "track") return;
    addClipToTrackAt(state.trackUid, kind, state.startMs);
  }

  function copyFromContextMenu() {
    const state = contextMenuState;
    closeContextMenu();
    if (disabled || state?.kind !== "clip") return;
    const clip = tracks
      .find((track) => track.uid === state.trackUid)
      ?.clips.find((clip) => clip.uid === state.clipUid);
    if (clip) copyClip(clip);
  }

  function deleteFromContextMenu() {
    const state = contextMenuState;
    closeContextMenu();
    if (disabled || state?.kind !== "clip") return;
    removeClip(state.trackUid, state.clipUid);
    if (activeClipUid === state.clipUid) activeClipUid = null;
  }

  function pasteFromContextMenu() {
    const state = contextMenuState;
    closeContextMenu();
    if (disabled || state?.kind !== "track") return;
    pasteClipOnTrack(state.trackUid, state.startMs);
  }

  $effect(() => {
    if (disabled) untrack(closeContextMenu);
  });

  function handleWheel(e: WheelEvent) {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    if (!viewportEl) return;
    const rect = viewportEl.getBoundingClientRect();
    const cursorViewportX = e.clientX - rect.left;
    const cursorGridX = cursorViewportX + viewportEl.scrollLeft;
    const cursorMs = cursorGridX / pxPerMs;
    const factor = e.deltaY > 0 ? 0.9 : 1.1;
    pxPerMs = clamp(pxPerMs * factor, MIN_PX_PER_MS, MAX_PX_PER_MS);
    viewportEl.scrollLeft = cursorMs * pxPerMs - cursorViewportX;
  }

  function zoomBy(factor: number) {
    pxPerMs = clamp(pxPerMs * factor, MIN_PX_PER_MS, MAX_PX_PER_MS);
  }

  const totalGridWidth = $derived(visibleEndMs() * pxPerMs + 64);

  const endLineGapMs = $derived(loop ? Math.max(0, durationMs - lastClipEndMs) : 0);

  function setRandom(uid: string, on: boolean) {
    randomMap = { ...randomMap, [uid]: on };
    if (!on) {
      for (const t of tracks) {
        const c = t.clips.find((c) => c.uid === uid);
        if (c) {
          updateClip(t.uid, uid, (cc) => ({ ...cc, transitionMinMs: cc.transitionMaxMs }));
          break;
        }
      }
    }
    takeSnapshot();
  }

  function setClipStart(trackUid: string, clipUid: string, v: number | null) {
    const value = v ?? 0;
    updateClip(trackUid, clipUid, (c) => ({ ...c, startMs: Math.max(0, value) }));
  }

  function setClipTransitionMin(trackUid: string, clipUid: string, v: number | null) {
    const value = v ?? 0;
    updateClip(trackUid, clipUid, (c) => ({
      ...c,
      transitionMinMs: Math.max(0, Math.min(value, c.transitionMaxMs)),
    }));
  }

  function setClipTransitionMax(trackUid: string, clipUid: string, v: number | null) {
    const value = v ?? 0;
    updateClip(trackUid, clipUid, (c) => ({
      ...c,
      transitionMaxMs: Math.max(value, c.transitionMinMs),
    }));
  }

  function setClipTransition(trackUid: string, clipUid: string, v: number | null) {
    const value = v ?? 0;
    updateClip(trackUid, clipUid, (c) => ({
      ...c,
      transitionMaxMs: Math.max(0, value),
      transitionMinMs: Math.max(0, value),
    }));
  }

  const totalClips = $derived(tracks.reduce((sum, t) => sum + t.clips.length, 0));

  const activeClip = $derived.by(() => {
    if (!activeClipUid) return null;
    for (const t of tracks) {
      const c = t.clips.find((c) => c.uid === activeClipUid);
      if (c) return { trackUid: t.uid, clip: c };
    }
    return null;
  });

  function panelBounds(): PanelPlaceBounds {
    return {
      panelWidth: PANEL_WIDTH,
      panelHeight: panelEl?.offsetHeight ?? PANEL_FALLBACK_HEIGHT,
      minX: editorRootEl?.getBoundingClientRect().left,
    };
  }

  function openClipPanel(uid: string, triggerRect: DOMRect) {
    activeClipUid = uid;
    panelPos = placeBesideRect(triggerRect, panelBounds());
  }

  function closeClipPanel() {
    activeClipUid = null;
  }

  function startPanelDrag(evt: PointerEvent) {
    if (disabled) return;
    const target = evt.currentTarget as HTMLElement;
    evt.preventDefault();
    target.setPointerCapture(evt.pointerId);
    const startX = evt.clientX;
    const startY = evt.clientY;
    const initial = panelPos;

    function handleMove(e: PointerEvent) {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      panelPos = clampPanelPos(initial.x + dx, initial.y + dy, panelBounds());
    }

    function handleUp(e: PointerEvent) {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      target.releasePointerCapture?.(e.pointerId);
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  }

  function copyClip(clip: EditableClip) {
    clipboardClip = {
      kind: clip.kind,
      transitionMinMs: clip.transitionMinMs,
      transitionMaxMs: clip.transitionMaxMs,
      config: $state.snapshot(clip.config),
    };
  }

  function pasteClipOnTrack(trackUid: string, desiredStartMs: number) {
    const entry = clipboardClip;
    if (!entry) return;
    const track = tracks.find((t) => t.uid === trackUid);
    if (!track) return;
    const interval = tickIntervalMs;
    const snapped = Math.max(0, Math.round(desiredStartMs / interval) * interval);
    const start = findFreeStartOnTrack(track, snapped, entry.transitionMaxMs);
    if (start === null) {
      toast.error(m.effect_timeline_no_space_paste({}, locale.messageOptions()));
      return;
    }
    const newClip: EditableClip = {
      uid: crypto.randomUUID(),
      startMs: start,
      transitionMinMs: entry.transitionMinMs,
      transitionMaxMs: entry.transitionMaxMs,
      kind: entry.kind,
      config: $state.snapshot(entry.config),
    };
    updateTrack(trackUid, (t) => ({ ...t, clips: [...t.clips, newClip] }));
    takeSnapshot();
  }

  function pasteClipOnFirstTrack() {
    if (!clipboardClip) return;
    if (tracks.length === 0) {
      toast.error(m.effect_timeline_add_track_first({}, locale.messageOptions()));
      return;
    }
    pasteClipOnTrack(tracks[0].uid, lastClipEndMs);
  }

  $effect(() => {
    if (disabled) return;
    const handler = (e: KeyboardEvent) => {
      if (activeClipUid && e.key === "Escape") {
        e.preventDefault();
        closeClipPanel();
        return;
      }
      if (isEditableTarget(document.activeElement)) return;
      const mod = e.metaKey || e.ctrlKey;
      if ((e.key === "Backspace" || e.key === "Delete") && activeClipUid) {
        const uid = activeClipUid;
        for (const t of tracks) {
          if (t.clips.some((c) => c.uid === uid)) {
            e.preventDefault();
            removeClip(t.uid, uid);
            activeClipUid = null;
            break;
          }
        }
        return;
      }
      if (mod && e.key === "z" && !e.shiftKey) {
        if (!history.canUndo) return;
        e.preventDefault();
        undo();
        return;
      }
      if (mod && (e.key === "Z" || e.key === "y")) {
        if (!history.canRedo) return;
        e.preventDefault();
        redo();
        return;
      }
      if (mod && e.key.toLowerCase() === "c") {
        const cur = activeClip;
        if (cur) {
          e.preventDefault();
          copyClip(cur.clip);
        }
        return;
      }
      if (mod && e.key.toLowerCase() === "v") {
        if (!clipboardClip) return;
        e.preventDefault();
        pasteClipOnFirstTrack();
        return;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  $effect(() => {
    if (!activeClipUid) return;
    const handler = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (panelEl && panelEl.contains(target)) return;
      const clipBtn = (e.target as HTMLElement | null)?.closest?.("[data-clip-button]");
      if (clipBtn) return;
      closeClipPanel();
    };
    window.addEventListener("pointerdown", handler, true);
    return () => window.removeEventListener("pointerdown", handler, true);
  });

  $effect(() => {
    if (!activeClipUid || !panelEl) return;
    const uid = activeClipUid;
    const id = requestAnimationFrame(() => {
      const btn = document.querySelector<HTMLElement>(`[data-clip-uid="${uid}"]`);
      if (btn) {
        panelPos = placeBesideRect(btn.getBoundingClientRect(), panelBounds());
      } else {
        panelPos = clampPanelPos(panelPos.x, panelPos.y, panelBounds());
      }
    });
    return () => cancelAnimationFrame(id);
  });
</script>

<svelte:window oncontextmenu={handleOpenContextMenu} />

<div bind:this={editorRootEl} class="flex flex-col gap-3 rounded-lg shadow-card bg-card p-3">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <h2 class="text-sm font-medium text-foreground">
      {m.effect_timeline_title({}, locale.messageOptions())}
    </h2>
    <div class="flex items-center gap-3">
      <div class="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={disabled || !history.canUndo}
          aria-label={m.map_undo({}, locale.messageOptions())}
          title={m.map_undo({}, locale.messageOptions())}
          onclick={undo}
        >
          <Undo2 class="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={disabled || !history.canRedo}
          aria-label={m.map_redo({}, locale.messageOptions())}
          title={m.map_redo({}, locale.messageOptions())}
          onclick={redo}
        >
          <Redo2 class="size-3.5" />
        </Button>
      </div>
      <div class="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={disabled || !activeClip}
          aria-label={m.effect_timeline_copy_clip({}, locale.messageOptions())}
          title={m.effect_timeline_copy_clip({}, locale.messageOptions())}
          onclick={() => {
            if (activeClip) copyClip(activeClip.clip);
          }}
        >
          <Copy class="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={disabled || !clipboardClip || tracks.length === 0}
          aria-label={m.effect_timeline_paste_clip({}, locale.messageOptions())}
          title={m.effect_timeline_paste_clip({}, locale.messageOptions())}
          onclick={pasteClipOnFirstTrack}
        >
          <ClipboardPaste class="size-3.5" />
        </Button>
      </div>
      <div class="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          {disabled}
          aria-label={m.effect_timeline_zoom_out({}, locale.messageOptions())}
          onclick={() => zoomBy(0.8)}
        >
          <Minus class="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          {disabled}
          aria-label={m.effect_timeline_fit({}, locale.messageOptions())}
          onclick={fitToViewport}
        >
          <Maximize2 class="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          {disabled}
          aria-label={m.effect_timeline_zoom_in({}, locale.messageOptions())}
          onclick={() => zoomBy(1.25)}
        >
          <Plus class="size-3.5" />
        </Button>
      </div>
      <label class="flex items-center gap-2 text-sm text-muted-foreground">
        <span>{m.effect_timeline_loop({}, locale.messageOptions())}</span>
        <Switch
          bind:checked={loop}
          {disabled}
          aria-label={m.effect_timeline_loop_effect({}, locale.messageOptions())}
        />
      </label>
    </div>
  </div>

  {#if requiredCaps.length > 0}
    <div class="flex flex-wrap items-center gap-1.5">
      <span class="text-xs text-muted-foreground"
        >{m.effect_timeline_required({}, locale.messageOptions())}</span
      >
      {#each requiredCaps as cap (cap)}
        <EffectCapabilityChip capability={cap} />
      {/each}
    </div>
  {/if}

  <div
    bind:this={timelineEl}
    oncontextmenu={handleTimelineContextMenu}
    role="presentation"
    class="flex w-full max-w-full overflow-hidden rounded-md bg-background"
  >
    <div
      class="flex shrink-0 flex-col border-r border-border bg-background"
      style="width: {HEADER_WIDTH}px;"
    >
      <div
        class="flex items-end px-2 pb-1 text-[11px] font-medium text-muted-foreground"
        style="height: {RULER_HEIGHT}px;"
      >
        {m.effect_timeline_tracks({}, locale.messageOptions())}
      </div>
      {#each tracks as track, trackIndex (track.uid)}
        <div
          class="flex items-center justify-between gap-1 border-t border-border/50 px-2"
          style="height: {TRACK_HEIGHT}px;"
        >
          <InlineEditName
            class="flex-1 text-sm"
            name={track.name === ""
              ? m.effect_timeline_track({ number: trackIndex + 1 }, locale.messageOptions())
              : track.name}
            entityType="effect_track"
            entityId={track.uid}
            onsave={(newName) => renameTrack(track.uid, newName)}
          />
          <div class="flex items-center">
            <Button
              variant="ghost"
              size="icon-sm"
              {disabled}
              aria-haspopup="menu"
              aria-expanded={contextMenuOpen &&
                contextMenuState?.kind === "track" &&
                contextMenuState.trackUid === track.uid}
              aria-label={m.effect_timeline_add_clip_to(
                {
                  name:
                    track.name === ""
                      ? m.effect_timeline_track({ number: trackIndex + 1 }, locale.messageOptions())
                      : track.name,
                },
                locale.messageOptions(),
              )}
              onclick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                void openContextMenu({
                  kind: "track",
                  trackUid: track.uid,
                  startMs: 0,
                  x: rect.left,
                  y: rect.bottom,
                });
              }}
            >
              <Plus class="size-3" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              {disabled}
              onclick={() => removeTrack(track.uid)}
              aria-label={m.effect_timeline_remove_track({}, locale.messageOptions())}
            >
              <Trash2 class="size-3" />
            </Button>
          </div>
        </div>
      {/each}
      {#if tracks.length === 0}
        <div
          class="border-t border-border/50 px-2 text-[11px] text-muted-foreground"
          style="height: {TRACK_HEIGHT}px; line-height: {TRACK_HEIGHT}px;"
        >
          &nbsp;
        </div>
      {/if}
    </div>

    <div
      bind:this={viewportEl}
      class="relative min-w-0 flex-1 overflow-x-auto overflow-y-hidden"
      onwheel={handleWheel}
      role="region"
      aria-label={m.effect_timeline_aria({}, locale.messageOptions())}
    >
      <div
        class="relative"
        style="width: {totalGridWidth}px; height: {RULER_HEIGHT +
          Math.max(tracks.length, 1) * TRACK_HEIGHT}px;"
      >
        <div class="relative border-b border-border" style="height: {RULER_HEIGHT}px;">
          {#each ticks as tick (tick.ms)}
            <div class="absolute top-0 h-full" style="left: {tick.ms * pxPerMs}px;">
              <div class="h-3 w-px bg-border"></div>
              {#if tick.major}
                <div
                  class="absolute left-1 top-3 text-[10px] text-muted-foreground whitespace-nowrap"
                >
                  {formatMs(tick.ms)}
                </div>
              {/if}
            </div>
          {/each}
        </div>

        {#each tracks as track (track.uid)}
          <div
            class="relative border-t border-border/50 bg-muted/30"
            style="height: {TRACK_HEIGHT}px;"
            data-track-uid={track.uid}
            ondblclick={handleTimelineContextMenu}
            role="presentation"
          >
            {#each ticks as tick (tick.ms)}
              <div
                class="absolute top-0 h-full w-px bg-border/40"
                style="left: {tick.ms * pxPerMs}px;"
              ></div>
            {/each}

            {#each track.clips as clip (clip.uid)}
              {@const Icon = clipIcon(clip)}
              {@const isActive = activeClipUid === clip.uid}
              {@const widthPx = clipWidthPx(clip)}
              <button
                type="button"
                data-clip-button
                data-clip-uid={clip.uid}
                class="absolute top-1.5 flex h-[calc(100%-12px)] items-center gap-1 rounded border-2 px-1.5 transition-colors duration-200 {isActive
                  ? 'ring-2 ring-primary'
                  : ''}"
                style="left: {clipLeftPx(clip)}px; width: {widthPx}px; {clipStyle(clip)}"
                onpointerdown={(e: PointerEvent) => startClipDrag(e, track.uid, clip, "move")}
                onclick={(e: MouseEvent) => {
                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                  openClipPanel(clip.uid, rect);
                }}
                ondblclick={(e: MouseEvent) => e.stopPropagation()}
                aria-label={m.effect_timeline_edit_clip({}, locale.messageOptions())}
                title={clipSummaryLabel(clip)}
              >
                <Icon class="size-3 shrink-0" />
                {#if widthPx >= CLIP_LABEL_THRESHOLD_PX}
                  <span class="truncate text-[10px] font-medium">
                    {clipSummaryLabel(clip)}
                  </span>
                {/if}
                <div
                  role="separator"
                  aria-label={m.effect_timeline_resize_clip({}, locale.messageOptions())}
                  class="absolute right-0 top-0 h-full w-1.5 bg-primary/30 hover:bg-primary/60 transition-colors duration-200"
                  onpointerdown={(e: PointerEvent) => {
                    e.stopPropagation();
                    startClipDrag(e, track.uid, clip, "resize");
                  }}
                ></div>
              </button>
            {/each}
          </div>
        {/each}

        {#if tracks.length === 0}
          <div
            class="flex items-center justify-center border-t border-border/50 bg-muted/30 text-sm text-muted-foreground"
            style="height: {TRACK_HEIGHT}px;"
          >
            {m.effect_timeline_empty({}, locale.messageOptions())}
          </div>
        {/if}

        {#if loop}
          <div
            role="separator"
            aria-label={m.effect_timeline_drag_loop_end({}, locale.messageOptions())}
            class="absolute top-0 z-20 w-1 -ml-0.5 bg-primary/70 hover:bg-primary transition-colors duration-200"
            style="left: {durationMs * pxPerMs}px; height: {RULER_HEIGHT +
              Math.max(tracks.length, 1) * TRACK_HEIGHT}px;"
            onpointerdown={(e) => startEndLineDrag(e)}
          >
            <div
              class="absolute left-2 top-1 rounded bg-primary/90 px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground whitespace-nowrap"
            >
              {m.effect_timeline_end_gap(
                { end: formatMs(durationMs), gap: formatMs(endLineGapMs) },
                locale.messageOptions(),
              )}
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <DropdownMenu bind:open={contextMenuOpen}>
    <DropdownMenuTrigger
      class="pointer-events-none fixed size-0 opacity-0"
      style="left: {contextMenuState?.x ?? 0}px; top: {contextMenuState?.y ?? 0}px;"
      aria-hidden="true"
      tabindex={-1}
    ></DropdownMenuTrigger>
    <DropdownMenuContent align="start" class="w-max min-w-[12rem]">
      {#if contextMenuState?.kind === "canvas"}
        <DropdownMenuItem
          {disabled}
          onclick={() => {
            closeContextMenu();
            if (!disabled) addTrack();
          }}
        >
          <Plus class="size-3.5" />
          {m.effect_timeline_add_track({}, locale.messageOptions())}
        </DropdownMenuItem>
      {:else if contextMenuState?.kind === "clip"}
        <DropdownMenuItem {disabled} onclick={copyFromContextMenu}>
          <Copy class="size-3.5" />
          {m.common_copy({}, locale.messageOptions())}
        </DropdownMenuItem>
        <DropdownMenuItem {disabled} variant="destructive" onclick={deleteFromContextMenu}>
          <Trash2 class="size-3.5" />
          {m.common_delete({}, locale.messageOptions())}
        </DropdownMenuItem>
      {:else if contextMenuState?.kind === "track"}
        {#each clipTypes as ct (ct.kind)}
          {@const ItemIcon = clipIcon(ct)}
          <DropdownMenuItem {disabled} onclick={() => handleContextMenuPick(ct.kind)}>
            <ItemIcon class="size-3.5" />
            {ct.label}
          </DropdownMenuItem>
        {/each}
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={disabled || !clipboardClip} onclick={pasteFromContextMenu}>
          <ClipboardPaste class="size-3.5" />
          {m.common_paste({}, locale.messageOptions())}
        </DropdownMenuItem>
      {/if}
    </DropdownMenuContent>
  </DropdownMenu>

  <div class="flex flex-wrap items-center justify-between gap-2">
    <Button variant="outline" size="sm" {disabled} onclick={addTrack}>
      <Plus class="size-4" />
      {m.effect_timeline_add_track({}, locale.messageOptions())}
    </Button>
    <div class="flex items-center gap-2 text-xs text-muted-foreground">
      <span
        >{m.effect_timeline_duration(
          { duration: formatMs(effectiveDurationMs) },
          locale.messageOptions(),
        )}</span
      >
      <span>·</span>
      <span>{m.effect_timeline_track_count({ count: tracks.length }, locale.messageOptions())}</span
      >
      <span>·</span>
      <span>{m.effect_timeline_clip_count({ count: totalClips }, locale.messageOptions())}</span>
    </div>
  </div>
</div>

{#if activeClip}
  <div
    bind:this={panelEl}
    class="fixed z-50 flex w-72 flex-col gap-3 rounded-md bg-popover p-3 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden"
    style="left: {panelPos.x}px; top: {panelPos.y}px;"
    role="dialog"
    aria-label={m.effect_timeline_edit_clip({}, locale.messageOptions())}
  >
    {@render clipEditor(activeClip.trackUid, activeClip.clip)}
  </div>
{/if}

{#snippet clipEditor(trackUid: string, clip: EditableClip)}
  {@const isRandom = randomMap[clip.uid] ?? clip.transitionMinMs !== clip.transitionMaxMs}
  <div class="flex flex-col gap-3">
    <div
      class="-m-3 mb-0 flex cursor-grab items-center justify-between gap-2 rounded-t-md border-b border-border/50 bg-muted/40 px-3 py-2 active:cursor-grabbing"
      onpointerdown={startPanelDrag}
      role="presentation"
    >
      <span class="text-sm font-medium">{clipKindLabel(clip.kind)}</span>
      <div
        class="flex items-center gap-1"
        onpointerdown={(e: PointerEvent) => e.stopPropagation()}
        role="presentation"
      >
        <Button
          variant="ghost"
          size="icon-sm"
          {disabled}
          onclick={() => copyClip(clip)}
          aria-label={m.effect_timeline_copy_clip({}, locale.messageOptions())}
          title={m.effect_timeline_copy_clip({}, locale.messageOptions())}
        >
          <Copy class="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          {disabled}
          onclick={() => {
            removeClip(trackUid, clip.uid);
            activeClipUid = null;
          }}
          aria-label={m.effect_timeline_remove_clip({}, locale.messageOptions())}
        >
          <Trash2 class="size-3.5" />
        </Button>
      </div>
    </div>

    <label class="flex flex-col gap-1 text-[11px] text-muted-foreground">
      {m.effect_timeline_start_ms({}, locale.messageOptions())}
      <NumberInput
        value={clip.startMs}
        min={0}
        {disabled}
        ariaLabel={m.effect_timeline_start_ms_aria({}, locale.messageOptions())}
        onValueChange={(v) => setClipStart(trackUid, clip.uid, v)}
      />
    </label>

    {#if clip.kind === "set_on_off" && clip.config.kind === "set_on_off"}
      <div class="flex items-center justify-between text-[11px]">
        <span class="text-muted-foreground"
          >{m.effect_timeline_state({}, locale.messageOptions())}</span
        >
        <Switch
          checked={clip.config.config.value}
          {disabled}
          onCheckedChange={(c) =>
            updateClip(trackUid, clip.uid, (cc) =>
              cc.config.kind === "set_on_off"
                ? { ...cc, config: { kind: "set_on_off", config: { value: c } } }
                : cc,
            )}
        />
      </div>
    {:else if clip.kind === "set_brightness" && clip.config.kind === "set_brightness"}
      <label class="flex flex-col gap-1 text-[11px] text-muted-foreground">
        {m.effect_timeline_brightness_value(
          { value: clip.config.config.value },
          locale.messageOptions(),
        )}
        <input
          type="range"
          min={0}
          max={254}
          value={clip.config.config.value}
          {disabled}
          oninput={(e: Event) => {
            const v = parseInt((e.currentTarget as HTMLInputElement).value, 10) || 0;
            updateClip(trackUid, clip.uid, (cc) =>
              cc.config.kind === "set_brightness"
                ? { ...cc, config: { kind: "set_brightness", config: { value: v } } }
                : cc,
            );
          }}
        />
      </label>
    {:else if clip.kind === "set_color" && clip.config.kind === "set_color"}
      {@const colorCfg = clip.config.config}
      <LightColorPicker
        compact
        hasColor
        hasColorTemp
        color={colorCfg.mode === "rgb" ? colorCfg.rgb : null}
        colorTemp={colorCfg.mode === "temp" ? colorCfg.temp.mireds : null}
        mode={colorCfg.mode === "rgb" ? "color" : "temp"}
        {disabled}
        oncolorchange={(rgb) =>
          updateClip(trackUid, clip.uid, (cc) =>
            cc.config.kind === "set_color"
              ? { ...cc, config: { kind: "set_color", config: { mode: "rgb", rgb } } }
              : cc,
          )}
        ontempchange={(mireds) =>
          updateClip(trackUid, clip.uid, (cc) =>
            cc.config.kind === "set_color"
              ? {
                  ...cc,
                  config: { kind: "set_color", config: { mode: "temp", temp: { mireds } } },
                }
              : cc,
          )}
        onmodechange={(m) =>
          updateClip(trackUid, clip.uid, (cc) => {
            if (cc.config.kind !== "set_color") return cc;
            if (m === "color" && cc.config.config.mode !== "rgb") {
              return {
                ...cc,
                config: { kind: "set_color", config: { mode: "rgb", rgb: { r: 255, g: 0, b: 0 } } },
              };
            }
            if (m === "temp" && cc.config.config.mode !== "temp") {
              return {
                ...cc,
                config: { kind: "set_color", config: { mode: "temp", temp: { mireds: 370 } } },
              };
            }
            return cc;
          })}
      />
      {#if colorCfg.mode === "temp"}
        <div class="text-[11px] text-muted-foreground">
          {m.effect_timeline_mireds({ value: colorCfg.temp.mireds }, locale.messageOptions())}
        </div>
      {/if}
    {:else if clip.kind === "native_effect" && clip.config.kind === "native_effect"}
      {@const nativeName = clip.config.config.name}
      {@const selected = nativeOptions.find((o) => o.name === nativeName) ?? null}
      <div class="flex flex-col gap-1 text-[11px] text-muted-foreground">
        <span>{m.effect_timeline_native({}, locale.messageOptions())}</span>
        {#if nativeOptions.length === 0}
          <span class="text-[11px]">{m.effect_timeline_no_native({}, locale.messageOptions())}</span
          >
        {:else}
          <Select
            type="single"
            value={nativeName}
            onValueChange={(v: string) => {
              if (!v) return;
              updateClip(trackUid, clip.uid, (cc) =>
                cc.config.kind === "native_effect"
                  ? { ...cc, config: { kind: "native_effect", config: { name: v } } }
                  : cc,
              );
            }}
            {disabled}
          >
            <SelectTrigger class="w-full text-xs">
              {selected
                ? selected.displayName
                : m.effects_select_effect({}, locale.messageOptions())}
            </SelectTrigger>
            <SelectContent>
              {#each nativeOptions as opt (opt.name)}
                <SelectItem value={opt.name}>
                  <div class="flex items-center justify-between gap-3 w-full">
                    <span>{opt.displayName}</span>
                    <span class="text-xs text-muted-foreground">
                      {nativeEffectSupportSummary(opt)}
                    </span>
                  </div>
                </SelectItem>
              {/each}
            </SelectContent>
          </Select>
        {/if}
      </div>
    {/if}

    {#if clip.kind !== "set_on_off" && clip.kind !== "native_effect"}
      <div class="flex items-center justify-between text-[11px]">
        <span class="text-muted-foreground"
          >{m.effect_timeline_random_transition({}, locale.messageOptions())}</span
        >
        <Switch checked={isRandom} {disabled} onCheckedChange={(v) => setRandom(clip.uid, v)} />
      </div>

      {#if isRandom}
        <label class="flex flex-col gap-1 text-[11px] text-muted-foreground">
          {m.effect_timeline_transition_min({}, locale.messageOptions())}
          <NumberInput
            value={clip.transitionMinMs}
            min={0}
            {disabled}
            ariaLabel={m.effect_timeline_transition_min_aria({}, locale.messageOptions())}
            onValueChange={(v) => setClipTransitionMin(trackUid, clip.uid, v)}
          />
        </label>
        <label class="flex flex-col gap-1 text-[11px] text-muted-foreground">
          {m.effect_timeline_transition_max({}, locale.messageOptions())}
          <NumberInput
            value={clip.transitionMaxMs}
            min={clip.transitionMinMs}
            {disabled}
            ariaLabel={m.effect_timeline_transition_max_aria({}, locale.messageOptions())}
            onValueChange={(v) => setClipTransitionMax(trackUid, clip.uid, v)}
          />
        </label>
      {:else}
        <label class="flex flex-col gap-1 text-[11px] text-muted-foreground">
          {m.effect_timeline_transition({}, locale.messageOptions())}
          <NumberInput
            value={clip.transitionMaxMs}
            min={0}
            {disabled}
            ariaLabel={m.effect_timeline_transition_aria({}, locale.messageOptions())}
            onValueChange={(v) => setClipTransition(trackUid, clip.uid, v)}
          />
        </label>
      {/if}
    {/if}
  </div>
{/snippet}
