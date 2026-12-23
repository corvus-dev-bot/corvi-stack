/**
 * Entry point.
 *
 * Mounts the app and imports global styles in order: tokens first, then base,
 * then components, so later layers can rely on earlier custom properties.
 */
import "@fontsource-variable/inter";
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
