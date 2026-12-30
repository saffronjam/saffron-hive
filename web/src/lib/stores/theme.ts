import { writable } from "svelte/store";

/** Available theme values. */
export type Theme = "light" | "dark";

const STORAGE_KEY = "saffron-hive-theme";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") return stored;
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
  return "light";
}

/** Status bar tint in the installed app, matching `--background` per theme. */
const THEME_COLORS: Record<Theme, string> = { dark: "#09090b", light: "#ffffff" };

function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const dark = theme === "dark";
  if (root.classList.contains("dark") !== dark) {
    root.classList.add("theme-switching");
    root.classList.toggle("dark", dark);
    // Resolve the palette together before restoring per-control hover transitions.
    void root.offsetWidth;
    root.classList.remove("theme-switching");
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
}

export function transitionTheme(update: () => void) {
  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    update();
    return;
  }
  const root = document.documentElement;
  root.classList.add("theme-reveal");
  const transition = document.startViewTransition(update);
  void transition.finished.finally(() => root.classList.remove("theme-reveal"));
}

export function createThemeStore() {
  const initial = getInitialTheme();
  const { subscribe, set, update } = writable<Theme>(initial);

  applyTheme(initial);

  function persist(theme: Theme) {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, theme);
    }
    applyTheme(theme);
    set(theme);
  }

  return {
    subscribe,

    /** Set the theme to a specific value and persist locally. */
    setTheme(theme: Theme) {
      persist(theme);
    },

    /** Toggle between light and dark themes. */
    toggle() {
      update((current) => {
        const next: Theme = current === "dark" ? "light" : "dark";
        persist(next);
        return next;
      });
    },

    /**
     * Align the store with the server-side preference. Called when `me` loads
     * and after `updateCurrentUser` so the local cache always reflects the
     * signed-in user's saved theme. The localStorage mirror persists across
     * reloads and is used as the pre-auth fallback on the next visit.
     */
    syncFromProfile(theme: Theme) {
      persist(theme);
    },
  };
}

/** Global theme store with localStorage persistence. */
export const theme = createThemeStore();
