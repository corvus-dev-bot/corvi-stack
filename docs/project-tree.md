# Finished project tree

What a finished repo built from this stack looks like. The interactive,
annotated version lives on the Project tree page in the demo.

```text
my-repo/
  README.md            what it is, how to run, live link
  CHANGELOG.md         human release notes
  .gitignore           before first commit
  .env.example         placeholder names only
  src/
    app/               shell, pages, settings, local saves
    components/        primitives, exported from index.ts
    data/              JSON data, fictional in public repos
    styles/            tokens (incl. motion), base, components
    main.tsx           thin entry point
  tests/               role-based tests
  docs/                catalogue, guides, glossary
  scripts/             bundle budget, privacy sweep
  .github/
    workflows/         checks + pages deploy
    dependabot.yml     grouped updates
    pull_request_template.md
  index.html           entry document
  vite.config.ts       build config, Pages base path
  tsconfig.json        TypeScript config
  eslint.config.js     lint rules
  .prettierrc.json     formatter config
  .editorconfig        editor basics
  .nvmrc               Node version pin
  package.json         scripts contract
  package-lock.json    one lockfile, committed
  node_modules/        generated, never committed
  dist/                generated, never committed
  .env                 secrets, never committed
```

Commit source, tests, lockfile, docs, and config. Generate
`node_modules/` and `dist/` in CI. Secrets, real `.env` files, and
personal data never belong — in any repo.
