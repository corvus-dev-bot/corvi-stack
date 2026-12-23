# GitHub workflow

How a site built from this template travels from branch to live.
Structure lessons are generic: a kit folder separate from the docs/studio
folder, pages per topic instead of one long scroll, appearance settings in
one place, and sibling sites that stay separate but link to each other with
a shared export shape instead of a merged shell.

## Repo structure

- `src/app` shell, pages, settings. `src/components` primitives.
  `src/data` JSON. `src/styles` tokens first, then base, then components.
- `docs/` topic pages, `tests/`, `scripts/` checks, `.github/` workflows.
- One package manager, one committed lockfile, Node version pinned.

## Branches and pull requests

- Short branch per change: `feat/…`, `fix/…`, `docs/…`, `chore/…`.
- Draft PR early: what, why, how tested, screenshots for UI changes.
- One logical change per PR; refactors separate from features.
- Main stays deployable; delete merged branches; no force-push to main.
- If everyone pushes through one account, required approvals lock merges
  (authors cannot approve their own PRs) — require a PR plus passing
  checks instead, and record the real review in the PR body.

## Commits

- Atomic: one logical change, revertable alone.
- Subject: `Name - Imperative summary`. Body explains what and why.
- Stage deliberately; review the staged diff; never commit secrets,
  generated output, or personal data. Commit locally at checkpoints so
  work is saved; clean history before any push.

## CI pipeline, cheap failures first

1. Frozen install from the lockfile (`npm ci`), cache keyed on lockfile.
2. Format check, lint, typecheck (the bundler does not type-check).
3. Unit/component tests, querying by role, network mocked at the boundary.
4. Production build, then bundle/CSS budget (warn at 85%).
5. End-to-end smoke + accessibility scan against the production build
   (manual gate until automated; do not claim CI does this yet).
6. UI evidence (manual gate until automated): 360px screenshots, light and dark, attached to the PR;
   fail on console errors or horizontal overflow. No pixel-diff gates.

## PR evidence checklist

- [ ] Summary first, so a reviewer can judge without the whole diff
- [ ] 360px light + dark screenshots for UI changes
- [ ] Accessibility and bundle-size results visible
- [ ] New dependency justified (bundle + maintenance + supply chain)
- [ ] Privacy sweep passed; fictional demo data only

## Pages deploy

- Deploy only from main, gated on the same checks; PRs get previews,
  never production secrets. Concurrency cancels stale CI, never a deploy.
- Project sites live under `/<repo>/`: set the bundler base path to match
  or assets 404. Deep links need a fallback. Verify the live page changed.

## Releases, updates, settings

- SemVer tags, immutable once published; human release notes, changelog
  updated as changes merge.
- Dependabot grouped (patch/minor together, majors alone), including
  GitHub Actions; framework majors are their own PR with a visual pass.
- Secret scanning + push protection on; least-privilege workflow
  permissions; pin third-party actions; rotate first if a secret leaks.
- Template repos: one-click start, clean history, but settings are not
  inherited — run the setup checklist. Weekly CI and a quarterly
  generate-a-throwaway-site smoke test stop template rot.
