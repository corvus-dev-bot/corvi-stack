/**
 * Visual layout checks in a real browser.
 *
 * Why this exists: unit tests run in jsdom, which has no layout, so a
 * clipped header, a header bar stopping short of the window edge, the
 * current page hidden in the nav, and notices stretched into empty boxes
 * all passed CI while looking broken. This script measures geometry in
 * Chromium at the widths next to each breakpoint, light and dark.
 *
 * Run it against a production preview:
 *   npm run build && npm run preview   (one terminal)
 *   npm run test:visual                (another)
 * Set SCREENSHOT_DIR to also save viewport screenshots for eyeballing.
 * URL overrides the base address; CHANNEL picks a browser channel.
 */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const BASE = process.env.URL ?? "http://localhost:4173/";
const SHOTS = process.env.SCREENSHOT_DIR;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const routes = [
  "start",
  "glossary",
  "catalogue",
  "tokens",
  "buttons",
  "controls",
  "forms",
  "feedback",
  "motion",
  "states",
  "actions",
  "navigation",
  "data",
  "layout",
  "media",
  "recipes",
  "github",
  "practice",
  "plan",
  "review",
  "tree",
];
const widths = [360, 700, 768, 1024, 1440, 1920];
const fails = new Set();

const browser = await chromium.launch({ channel: process.env.CHANNEL });

for (const scheme of ["light", "dark"]) {
  for (const width of widths) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      colorScheme: scheme,
    });
    for (const route of routes) {
      await page.goto(`${BASE}#/${route}`);
      await page.waitForTimeout(450);
      const found = await page.evaluate(() => {
        const out = [];
        const W = document.documentElement.clientWidth;
        const box = (el) => el.getBoundingClientRect();
        const visible = (el) => {
          const r = box(el);
          return r.width > 0 && r.height > 0;
        };
        // No sideways page scroll (overflow-x: hidden must not mask it).
        if (document.documentElement.scrollWidth > W + 1)
          out.push(
            `page scrolls sideways (${document.documentElement.scrollWidth} > ${W})`,
          );
        for (const el of document.querySelectorAll("header button"))
          if (visible(el) && (box(el).right > W + 1 || box(el).left < -1))
            out.push("header button is clipped");
        const chrome = document.querySelector(".chrome");
        if (chrome && Math.abs(box(chrome).width - W) > 1)
          out.push("header is not full width");
        for (const el of document.querySelectorAll(
          ".page-nav .sub-nav[aria-current=page], .sub-row [aria-checked=true]",
        )) {
          if (!visible(el)) continue;
          const r = box(el);
          if (r.left < -1 || r.right > W + 1 || r.bottom > innerHeight + 1)
            out.push("current page is off screen in the nav");
        }
        for (const el of document.querySelectorAll(
          ".stack > .cs-toast, .stack > .cs-banner",
        ))
          if (visible(el) && box(el).height > 110) out.push("notice is stretched");
        // Pagination stays on one line.
        const pagination = document.querySelector(".cs-pagination");
        if (pagination && visible(pagination)) {
          const tops = new Set(
            [...pagination.children].map((el) => Math.round(box(el).top)),
          );
          if (tops.size > 1) out.push("pagination wraps to a second line");
        }
        // Token previews render something for every type.
        for (const el of document.querySelectorAll(".token-preview"))
          if (visible(el) && !el.firstElementChild) out.push("token preview is empty");
        return out;
      });
      for (const f of found) fails.add(`${scheme} ${width}px #/${route}: ${f}`);
      if (SHOTS && (width === 360 || width === 1440))
        await page.screenshot({
          path: `${SHOTS}/${scheme}-${width}-${route}.png`,
        });
    }
    await page.close();
  }
}

/*
 * Narrow-tree and large-text spot checks: the tree at 320px must not
 * scroll sideways or push its badge off screen, and Settings at 200%
 * text must keep every control reachable inside its scrolling dialog.
 */
{
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  await page.goto(`${BASE}#/tree`);
  await page.waitForTimeout(450);
  const treeFails = await page.evaluate(() => {
    const out = [];
    const W = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > W + 1)
      out.push("tree page scrolls sideways at 320px");
    for (const el of document.querySelectorAll(".cs-tree-badge"))
      if (el.getBoundingClientRect().right > W + 1)
        out.push("tree badge is off screen at 320px");
    return out;
  });
  for (const f of treeFails) fails.add(f);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/light-320-tree.png` });

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(`${BASE}#/start`);
  await page.waitForTimeout(300);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  await page.getByRole("button", { name: "Open settings" }).click();
  await page.waitForTimeout(300);
  const dialogFails = await page.evaluate(() => {
    const dialog = document.querySelector(".cs-dialog");
    if (!dialog) return ["settings dialog did not open at 200% text"];
    const out = [];
    const r = dialog.getBoundingClientRect();
    if (r.right > document.documentElement.clientWidth + 1)
      out.push("settings dialog overflows sideways at 200% text");
    if (r.height > innerHeight + 1)
      out.push("settings dialog is taller than the viewport at 200% text");
    dialog.scrollTop = dialog.scrollHeight;
    const reset = [...dialog.querySelectorAll("button")].find((b) =>
      b.textContent.includes("Reset all"),
    );
    if (reset) {
      const rr = reset.getBoundingClientRect();
      if (rr.bottom > innerHeight + 1 || rr.top < 0)
        out.push("last settings control unreachable at 200% text");
    }
    return out;
  });
  for (const f of dialogFails) fails.add(f);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/light-360-settings-200.png` });
  await page.close();
}

await browser.close();
console.log([...fails].join("\n") || "Visual checks passed");
process.exit(fails.size ? 1 : 0);
