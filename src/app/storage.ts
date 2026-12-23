/**
 * Versioned local saves.
 *
 * Every save is wrapped in an envelope with a version number. Why: when the
 * shape of saved data changes in a future release, old saves can be migrated
 * or safely ignored instead of crashing the app on a returning visitor.
 */
import { useEffect, useState } from "react";

/**
 * Versioned on-device saves.
 * Every save is wrapped as { version, value } so a future shape can
 * migrate instead of breaking. Storage is best-effort: blocked or full
 * storage must never break the app, and nothing here leaves the device.
 */
export const SAVE_PREFIX = "corvi-stack:";
export const SAVE_VERSION = 1;

interface Envelope<T> {
  version: number;
  value: T;
}

/**
 * loadSave — load save.
 * Props: key, fallback. Optional props fall back to the calm default,
 * so the common case stays a one-line usage.
 */
export function loadSave<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(SAVE_PREFIX + key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<Envelope<T>> | T;
    if (
      parsed !== null &&
      typeof parsed === "object" &&
      "version" in parsed &&
      "value" in parsed
    ) {
      // Future migrations branch on parsed.version here.
      return (parsed as Envelope<T>).value;
    }
    return parsed as T; // Pre-versioning saves still load.
  } catch {
    return fallback;
  }
}

/**
 * writeSave — write save.
 * Props: key, value. Optional props fall back to the calm default,
 * so the common case stays a one-line usage.
 */
export function writeSave<T>(key: string, value: T): void {
  try {
    const envelope: Envelope<T> = { version: SAVE_VERSION, value };
    window.localStorage.setItem(SAVE_PREFIX + key, JSON.stringify(envelope));
  } catch {
    /* Storage blocked/full: keep working in-session. */
  }
}

/**
 * Remove every Corvi Stack save, including the older settings key.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function resetSaves(): void {
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key?.startsWith(SAVE_PREFIX) || key === "corvi-stack-settings")
        keys.push(key);
    }
    keys.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    /* best-effort */
  }
}

/**
 * useState that remembers itself on this device.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function useSavedState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => loadSave(key, fallback));
  useEffect(() => writeSave(key, value), [key, value]);
  return [value, setValue] as const;
}

/**
 * Export every save as JSON so it can move to a new browser/device.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function exportSaves(): string {
  const data: Record<string, unknown> = {};
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key?.startsWith(SAVE_PREFIX)) {
        data[key.slice(SAVE_PREFIX.length)] = JSON.parse(
          window.localStorage.getItem(key) ?? "null",
        );
      }
    }
  } catch {
    /* return what we have */
  }
  return JSON.stringify({ app: "corvi-stack", version: SAVE_VERSION, data }, null, 2);
}

/**
 * Import a validated export. Returns false on anything unexpected.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function importSaves(json: string): boolean {
  try {
    const parsed = JSON.parse(json) as { app?: string; data?: Record<string, unknown> };
    if (parsed.app !== "corvi-stack" || !parsed.data) return false;
    Object.entries(parsed.data).forEach(([key, value]) => {
      window.localStorage.setItem(SAVE_PREFIX + key, JSON.stringify(value));
    });
    return true;
  } catch {
    return false;
  }
}
