import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "../src/app/App";

// Smoke test: the demo page renders its primitives.
describe("App", () => {
  it("renders title, theme control, and states", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Corvi Stack" })).toBeTruthy();
    expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeTruthy();
    expect(screen.getByRole("switch", { name: "Alerts" })).toBeTruthy();
    expect(screen.getByText("Nothing here yet")).toBeTruthy();
  });
});
