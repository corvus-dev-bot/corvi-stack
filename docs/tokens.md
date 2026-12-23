# Tokens

Defined in `src/styles/tokens.css` as `--cs-*` custom properties.
Calm zinc surfaces, black/white text, one accent: **saffron amber**.

| Token            | Light     | Dark      | Use                        |
| ---------------- | --------- | --------- | -------------------------- |
| `--cs-bg`        | `#fafafa` | `#09090b` | Page background            |
| `--cs-surface`   | `#ffffff` | `#18181b` | Cards, inputs              |
| `--cs-surface-2` | `#f4f4f5` | `#27272a` | Segment track, skeleton    |
| `--cs-text`      | `#18181b` | `#fafafa` | Primary text               |
| `--cs-muted`     | `#52525b` | `#a1a1aa` | Secondary text             |
| `--cs-border`    | `#e4e4e7` | `#3f3f46` | Hairlines                  |
| `--cs-accent`    | `#b45309` | `#f59e0b` | The one accent (not final) |
| `--cs-radius`    | `20px`    | `20px`    | Card/dialog corners        |

Saffron amber contrast: light accent with white text 4.9:1, dark accent
with zinc-900 text 9.5:1. Accent is a single token per theme: swap
`--cs-accent` (and its soft/on companions) to rebrand. Touch targets are at least 44px tall.
Theme choice (`system` / `light` / `dark`) is remembered on-device and
applied before first paint.
