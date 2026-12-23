import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Pages workflow sets VITE_BASE to "/<repo>/" for project sites.
export default defineConfig(({ mode }) => ({
  base: loadEnv(mode, ".", "VITE_").VITE_BASE ?? "/",
  plugins: [react()],
  test: { environment: "jsdom", globals: true },
}));
