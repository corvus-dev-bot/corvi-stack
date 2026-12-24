# Corvi Stack

A public-safe starter for small React sites: Vite + React + TypeScript, a
calm zinc design language written from scratch, light/dark/system themes,
and guardrails (typecheck, lint, tests, bundle budget, privacy sweep). The
shell is phone-first without being phone-only: a floating tab bar on phones,
a centred masthead pill on tablets, and a grouped documentation index with a
wide content column on Mac/desktop.

The demo proves the live catalogue: buttons, forms, controls, feedback,
motion, states, command palette, glossary, and guide pages. The catalogue
maps 105 live entries; see docs/catalogue.md.
Settings, page, playground, bookmarks, favourites, and checklist progress
save on-device (versioned, resettable).

## Quick start

Requires Node 22 or newer (see `.nvmrc`).

```sh
npm install
npm run dev
```

Scripts contract (same names in every site made from this template):
`dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `format:check`,
plus `budget`, `sweep`, and `test:visual` (layout geometry in real
Chromium against `npm run preview`; unit tests in jsdom cannot see a
clipped header or stretched card). First visual run needs
`npx playwright install chromium`.

## Starting a new site (10-minute checklist)

1. Use this template (or copy the tree) into a new repository.
2. Rename the package in `package.json`; update the title in `index.html`.
3. Set Vite `base` in `vite.config.ts` to `"/<repo>/"` for a GitHub Pages
   project site, or `"/"` for a root site. Wrong base = blank page.
4. Replace `src/data/demo.json` with your data. Keep demo data fictional.
5. Enable GitHub Pages with source "GitHub Actions".
6. Protect `main`: require a pull request and passing Checks; block
   force-pushes and branch deletion. Template settings are not inherited.
7. Turn on Dependabot alerts and secret scanning where available.
8. Run `npm run sweep` before the first push; keep any private-terms
   denylist outside the repository.
9. Verify the live page at 360px, a tablet width, and a wide Mac/desktop
   width, in light and dark (`npm run test:visual` covers 360–1920px).
   A stretched phone column is not a desktop design.

## Notes

- Typography uses Forma's default pairing from upstream Fontsource packages:
  Instrument Sans Variable for body text and Bricolage Grotesque Variable for
  headings. Icons use lucide-react. See
  [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- `VITE_`-prefixed environment variables are public in the browser.
  Never put a secret in one. See `.env.example` for placeholder names.
- License: MIT — see [LICENSE](LICENSE).
