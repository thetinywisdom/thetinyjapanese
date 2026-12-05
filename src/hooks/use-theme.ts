import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

/**
 * One theme for the whole page: the `dark` class on <html>, which the inline
 * script in index.html sets from localStorage before React starts. Every
 * toggle and the toaster read it through this store, so they can't drift
 * apart (there are two toggles in the header).
 */
const listeners = new Set<() => void>();

function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

/**
 * Swap the class with transitions off, so every colour transition on the page
 * doesn't fire at once and smear the switch.
 */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const style = document.createElement("style");
  style.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(style);
  root.classList.toggle("dark", theme === "dark");
  void window.getComputedStyle(root).opacity; // flush styles
  requestAnimationFrame(() => style.remove());
}

function setThemeValue(theme: Theme) {
  if (theme === readTheme()) return;
  applyTheme(theme);
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* ignore */
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);
  const setTheme = useCallback((t: Theme) => setThemeValue(t), []);
  const toggle = useCallback(() => setThemeValue(readTheme() === "dark" ? "light" : "dark"), []);
  return { theme, setTheme, toggle };
}
