import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "../src/app/App";

// jsdom has no scrolling; the app calls scrollTo on page change.
window.scrollTo = () => {};

// Smoke test: pages switch instead of one long scroll; settings popup opens.
describe("App", () => {
  it("renders start page, switches pages, opens settings", () => {
    window.location.hash = "";
    render(<App />);
    expect(screen.getByRole("heading", { name: "Corvi Stack" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /States/ }));
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    expect(screen.getByText("Nothing here yet")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Open settings" }));
    expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Saffron amber/ })).toBeTruthy();
    expect(screen.getByRole("switch", { name: "Reduce motion" })).toBeTruthy();
  });
});

import { catalogue, catalogueCounts } from "../src/data/catalogue";
import { loadSave, resetSaves, writeSave } from "../src/app/storage";

describe("Wave 1 saves and catalogue", () => {
  it("round-trips versioned saves and resets them", () => {
    writeSave("probe", { ok: true });
    expect(loadSave("probe", { ok: false })).toEqual({ ok: true });
    resetSaves();
    expect(loadSave("probe", { ok: false })).toEqual({ ok: false });
  });
  it("maps 100+ entries with honest live/planned counts", () => {
    expect(catalogueCounts.total).toBeGreaterThanOrEqual(100);
    expect(catalogueCounts.live + catalogueCounts.planned).toBe(catalogueCounts.total);
    expect(catalogue.every((entry) => entry.detail.length > 0)).toBe(true);
  });
});

describe("Wave 1 interactions", () => {
  it("opens palette, filters catalogue, bookmarks glossary", () => {
    window.localStorage.clear();
    window.location.hash = "#/start";
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open command palette" }));
    expect(screen.getByRole("dialog", { name: /Jump to/ })).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/Search pages/), {
      target: { value: "dropdown" },
    });
    expect(screen.getByText("Select")).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });

    fireEvent.click(screen.getByRole("button", { name: "Browse catalogue" }));
    expect(screen.getByRole("heading", { name: "Catalogue" })).toBeTruthy();
    expect(screen.getByText(/105 mapped/)).toBeTruthy();

    fireEvent.click(screen.getAllByRole("button", { name: "Glossary" })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: /Bookmark/ })[0]);
    expect(loadSave<string[]>("glossary-bookmarks", []).length).toBe(1);
  });
});
