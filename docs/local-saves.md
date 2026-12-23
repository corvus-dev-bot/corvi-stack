# Local saves

On-device only. Every save is wrapped as `{ version, value }` under a
`corvi-stack:` key so future shapes migrate instead of breaking.
Saved: theme, accent, density, reduce motion, last page, playground
state, glossary bookmarks/learned, catalogue favourites/search/filter,
review checklist. Settings offers one reset for all of it. Blocked or
full storage degrades to in-session state; the app never breaks.
