import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// For a GitHub Pages project site, set base to "/<repo>/" before deploying.
export default defineConfig({
  base: "/",
  plugins: [react()],
  test: { environment: "jsdom", globals: true },
});
