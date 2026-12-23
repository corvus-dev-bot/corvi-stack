import { useEffect, useState } from "react";

export type ThemeChoice = "system" | "light" | "dark";
const KEY = "corvi-stack-theme";

/** Theme choice persisted on-device; applied as data-theme on <html>. */
export function useTheme() {
  const [theme, setTheme] = useState<ThemeChoice>(() => {
    try {
      const saved = window.localStorage.getItem(KEY);
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch {
      return "system"; // Storage can be blocked; theme still works in-session.
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(KEY, theme);
    } catch {
      // Ignore: persistence is best-effort.
    }
  }, [theme]);

  return { theme, setTheme };
}
