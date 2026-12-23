# Glossary

Keywords to know while making this stack — and beyond, since this
template is a starter. Plain English, short entries.

## Git and GitHub

- **Repo** — a project folder with its full history tracked.
- **Branch** — a separate line of work; merge it back when ready.
- **Commit** — one saved, named change. Atomic: one logical change.
- **Main** — the default branch; keep it deployable.
- **Pull request (PR)** — a proposal to merge a branch, with review.
- **Merge** — bringing a branch's changes into another branch.
- **Template repo** — a repo others copy to start new projects.
- **GitHub Pages** — free hosting for a static site from a repo.
- **Lockfile** — exact dependency versions; commit it, install frozen.

## CI and PRs

- **CI** — automated checks on every push/PR: lint, types, tests, build.
- **Pipeline** — those checks in order, cheap failures first.
- **Frozen install** — install exactly from the lockfile (`npm ci`).
- **Bundle budget** — a size limit for shipped JS/CSS, checked in CI.
- **Dependabot** — automated dependency update PRs, grouped.
- **Secret scanning** — GitHub watching for leaked keys/tokens.
- **Privacy sweep** — checking a diff for personal/secret content.

## React

- **Component** — a reusable piece of UI with its own logic.
- **Props** — inputs passed into a component.
- **State** — data a component remembers between renders.
- **Hook** — a function that taps into React features (`useState`).
- **Vite** — the build tool/dev server; it does not type-check.
- **TypeScript** — JavaScript with types; `tsc` checks them.
- **Typecheck** — running the type checker as its own step.

## Design

- **Token** — a named design value (colour, radius, spacing).
- **Primitive** — a basic building block: Button, Toggle, Dialog.
- **Tab bar** — bottom navigation on mobile; ideal 3–5 tabs.
- **Segmented control** — a row of options, one selected.
- **360px-first** — design for a narrow phone, then widen.
- **Accent** — the one colour that carries actions and highlights.

## Privacy

- **Public-safe** — built from scratch with nothing personal in it.
- **Secret** — a key/token/password; never commit one.
- **Env var** — a config value; `VITE_` ones are public in the browser.

## More stack words

- **Diff** — the exact lines a change adds and removes.
- **Fork / clone** — your copy of a repo / downloading it locally.
- **Remote** — the hosted copy your local repo pushes to and pulls from.
- **Tag / release** — a named version point / its published notes.
- **SemVer** — version numbers: major.minor.patch.
- **Changelog** — human-readable list of what changed per version.
- **Issue** — a tracked bug or task on GitHub.
- **Branch protection** — rules guarding main (PRs, checks, no force-push).
- **Revert / squash merge** — undo a change / merge as one tidy commit.
- **Workflow / job / runner** — CI recipe / one task in it / the machine.
- **Status check** — a CI result that can block merging.
- **E2E test** — end-to-end: drives the real app like a user.
- **A11y scan** — automated accessibility check.
- **Screenshot artifact** — CI-saved images proving the UI at 360px.
- **Preview build** — a temporary deploy of a PR, never production.
- **Cache** — stored downloads that speed CI; key it on the lockfile.
- **JSX / render** — HTML-like syntax in JS / React drawing the UI.
- **Bundle / code splitting** — shipped JS file / loading parts lazily.
- **SPA / router / base path** — single-page app / page switcher / subpath prefix.
- **Design system** — shared tokens + components + rules.
- **Contrast ratio** — text vs background readability; aim WCAG AA.
- **Dialog / sheet** — popup / bottom-anchored popup on phones.
- **Frosted chrome** — translucent blurred header/tab bar.
- **Easing / reduced motion** — animation curve / calmer-motion setting.
- **Allowlist / denylist** — only-these / never-these lists.
- **Telemetry** — usage tracking sent home; this stack has none.
- **Source map** — maps built code back to source; can leak paths.
- **Conditional pass** — works, with named evidence still missing.
