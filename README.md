# Corvi Stack

A public-safe, phone-first starter for small React sites: Vite + React +
TypeScript, a calm zinc design language written from scratch, light/dark/system
themes, and guardrails (typecheck, lint, tests, bundle budget, privacy sweep).

The demo proves the live catalogue: buttons, forms, controls, feedback,
motion, states, command palette, glossary, and guide pages. The catalogue
maps 100+ entries honestly as live or planned; see docs/catalogue.md.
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
plus `budget` and `sweep`.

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
9. Verify the live page on a real phone at 360px, light and dark.

## Notes

- Fonts and icons come from upstream packages (Fontsource Inter,
  lucide-react); keep their license notices with the dependencies.
- `VITE_`-prefixed environment variables are public in the browser.
  Never put a secret in one. See `.env.example` for placeholder names.
- License: not chosen yet. Until a license file is added, all rights are
  reserved by default and reuse is not granted.
