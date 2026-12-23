/**
 * Appearance settings: theme, accent, density, motion.
 *
 * Settings are applied as data attributes on the root element and CSS tokens
 * do the rest. Why attributes instead of inline styles: one token change
 * re-skins every component at once, in light and dark, with no re-render cost.
 */
import { useEffect, useState } from "react";
import { loadSave, writeSave } from "./storage";

export type ThemeChoice = "system" | "light" | "dark";
export type AccentChoice = "amber" | "teal" | "mono";
export type DensityChoice = "comfortable" | "compact";

export interface Settings {
  theme: ThemeChoice;
  accent: AccentChoice;
  density: DensityChoice;
  still: boolean; // true = reduce motion everywhere
}
/**
 * defaultSettings — default settings.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export const defaultSettings: Settings = {
  theme: "system",
  accent: "amber",
  density: "comfortable",
  still: false,
};

function load(): Settings {
  // New versioned save first, older unversioned key as migration source.
  const saved = loadSave<Partial<Settings>>("settings", {});
  let legacy: Partial<Settings> = {};
  try {
    legacy = JSON.parse(window.localStorage.getItem("corvi-stack-settings") ?? "{}");
  } catch {
    /* ignore */
  }
  const merged = { ...legacy, ...saved };
  return {
    theme: ["system", "light", "dark"].includes(merged.theme ?? "")
      ? merged.theme!
      : defaultSettings.theme,
    accent: ["amber", "teal", "mono"].includes(merged.accent ?? "")
      ? merged.accent!
      : defaultSettings.accent,
    density: merged.density === "compact" ? "compact" : "comfortable",
    still: merged.still === true,
  };
}

/**
 * Appearance settings persisted on-device, applied as data attributes on <html>.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function useSettings() {
  const [settings, setSettings] = useState<Settings>(load);
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = settings.theme;
    el.dataset.accent = settings.accent;
    el.dataset.density = settings.density;
    el.dataset.motion = settings.still ? "still" : "full";
    writeSave("settings", settings);
  }, [settings]);
  const update = (patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch }));
  const reset = () => setSettings(defaultSettings);
  return { settings, update, reset };
}
