import { useEffect, useSyncExternalStore } from "react";

export type Theme = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Runs in the document head, before the first paint, so the page never flashes
 * the wrong theme. Keep it in step with `applyTheme`.
 */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}document.documentElement.classList.toggle("dark",t==="dark"||(t!=="light"&&matchMedia("${DARK_QUERY}").matches))})()`;

// Kept in memory too, so the picker works when storage is blocked.
let current: Theme | undefined;
const listeners = new Set<() => void>();

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function getTheme() {
  return (current ??= readStoredTheme());
}

function applyTheme() {
  const theme = getTheme();
  const isDark =
    theme === "dark" || (theme === "system" && matchMedia(DARK_QUERY).matches);
  document.documentElement.classList.toggle("dark", isDark);
}

function setTheme(theme: Theme) {
  current = theme;
  try {
    if (theme === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage is blocked: the choice lasts until the page reloads.
  }
  applyTheme();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The user's choice; "system" until they pick a theme. */
export function useTheme() {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    getTheme,
    () => "system",
  );
  return { theme, setTheme };
}

/** Follows changes to the system setting, and to the choice in other tabs. */
export function useThemeSync() {
  useEffect(() => {
    const systemTheme = matchMedia(DARK_QUERY);

    function handleStorage(event: StorageEvent) {
      // The key is null when all storage is cleared.
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      current = readStoredTheme();
      applyTheme();
      listeners.forEach((listener) => listener());
    }

    systemTheme.addEventListener("change", applyTheme);
    window.addEventListener("storage", handleStorage);
    return () => {
      systemTheme.removeEventListener("change", applyTheme);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);
}
