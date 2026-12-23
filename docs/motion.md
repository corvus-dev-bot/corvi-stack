# Motion

Premium feel, honest physics. Animate transform and opacity only so
motion stays smooth; every animation is interruptible and never blocks
input. Reduce-motion (system or settings) stills everything.

Tokens: `--cs-ease-settle` cubic-bezier(0.22, 1, 0.36, 1) for arrival,
`--cs-ease-spring` cubic-bezier(0.34, 1.56, 0.64, 1) for touch,
`--cs-motion-fast` 180ms, `--cs-motion-settle` 300ms.

Recipes: page enter fade + 8px rise; list stagger 40ms; sheet spring up
with drag-to-dismiss and spring-back; toggle thumb 260ms settle;
segments indicator slide; press scale 0.98; settings gear quarter-turn;
skeleton shimmer cross-fading to same-shape content. Verify feel on a
real phone; never claim frame rates that were not measured.
