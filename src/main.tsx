/**
 * Entry point.
 *
 * Mounts the app and imports global styles in order: tokens first, then base,
 * then components, so later layers can rely on earlier custom properties.
 */
/*
 * Forma's default type pairing, sourced from the upstream Fontsource
 * packages rather than copied out of Forma:
 * - Instrument Sans Variable is Forma's default body/main face.
 * - Bricolage Grotesque Variable is Forma's default heading face.
 * Both are SIL Open Font License 1.1; see THIRD_PARTY_NOTICES.md.
 */
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/bricolage-grotesque";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import "./styles/base.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
