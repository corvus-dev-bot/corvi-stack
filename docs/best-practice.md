# Best practice

- Phone first: 360px, light/dark, 44px targets, no horizontal scroll,
  tab bar 3–5 destinations, short pages grouped not hidden.
- Readable code: JSON data, const by default, Prettier, documenting
  comments, small files, scripts contract in package.json.
- React: detect the repo's tools first, one lockfile, TypeScript checked
  by tsc, stable keys, effects cleaned up, no second formatter/test runner.
- Local saves: versioned envelope, migration path, reset in settings,
  blocked storage never breaks the app, nothing leaves the device.
- Motion: transform/opacity only, spring for touch, settle for arrival,
  interruptible, reduce-motion stills everything. See docs/motion.md.
- Privacy: fictional demo data, no telemetry, no external calls, secrets
  never committed, public-safe from scratch.
- Accessibility: labels, roles, visible focus, dialog focus trap,
  never colour-only meaning, keyboard paths for every action.
- Performance: bundle budget with an 85% warning, lazy heavy parts,
  images sized and lazy below the fold.
