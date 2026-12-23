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

describe("Wave 2 catalogue and pages", () => {
  it("counts 105 live and zero planned", () => {
    expect(catalogueCounts.total).toBe(105);
    expect(catalogueCounts.live).toBe(105);
    expect(catalogueCounts.planned).toBe(0);
  });
  it("opens data, recipes, and project tree pages", () => {
    window.localStorage.clear();
    window.location.hash = "#/data";
    render(<App />);
    expect(screen.getByRole("heading", { name: "Data" })).toBeTruthy();
    expect(screen.getByRole("table")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Recipes/ }));
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    expect(screen.getByText("Login (demo pattern)")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Project tree/ }));
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    expect(screen.getByRole("heading", { name: "Finished project tree" })).toBeTruthy();
    expect(screen.getAllByText(/Committed vs generated/).length).toBeGreaterThan(0);
  });
});

describe("Wave 2 keyboard models", () => {
  it("combobox arrows, tabs arrows, rating arrows, menu Esc", () => {
    window.localStorage.clear();
    window.location.hash = "#/forms";
    render(<App />);
    const combo = screen.getByRole("combobox", { name: "Fruit" });
    fireEvent.focus(combo);
    fireEvent.keyDown(combo, { key: "ArrowDown" });
    fireEvent.keyDown(combo, { key: "Enter" });
    expect((combo as HTMLInputElement).value).toBe("Apricot");

    fireEvent.click(screen.getAllByRole("button", { name: "Navigation" })[0]);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    const tab = screen.getByRole("tab", { name: "Overview" });
    fireEvent.keyDown(tab, { key: "ArrowRight" });
    expect(
      screen.getByRole("tab", { name: "Details" }).getAttribute("aria-selected"),
    ).toBe("true");

    fireEvent.click(screen.getAllByRole("button", { name: "Data" })[0]);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    const star = screen.getByRole("radio", { name: "4 of 5" });
    fireEvent.keyDown(star, { key: "ArrowRight" });
    expect(
      screen.getByRole("radio", { name: "5 of 5" }).getAttribute("aria-checked"),
    ).toBe("true");

    fireEvent.click(screen.getAllByRole("button", { name: "Actions" })[0]);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    fireEvent.click(screen.getByRole("button", { name: /More actions/ }));
    expect(screen.getByRole("menu")).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
  });
});
