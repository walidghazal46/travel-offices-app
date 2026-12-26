# TrustedOffices Color Identity

The source of truth is `src/theme.js`. Use `getAppTheme(dark)` in React
and `--app-*` custom properties in CSS. Do not introduce new per-screen palettes.

| Role | Light | Use |
| --- | --- | --- |
| Background | #f4f8f6 | Neutral green-tinted page canvas |
| Surface | #ffffff | Forms and repeated items |
| Main text | #102f46 | Navy headings and body |
| Secondary text | #50665f | Supporting labels |
| Primary action | #08783e | Main actions and active navigation |
| Primary soft | #e5f3e9 | Selection backgrounds |
| Accent | #173f60 | Navy secondary emphasis |
| Success | #187047 | Completed and allowed states |
| Danger | #b42336 | Errors and destructive actions |
| Warning | #855600 | Caution and pending states |
| Information | #245b91 | Informational states and links |

## Rules

- Pair filled primary actions with `onPrimary`, not `text`.
- Pair status text with its matching `*Soft` surface.
- Keep most surfaces neutral; primary and accent colors identify purpose.
- Keep third-party logos, country flags, and advertisement imagery unchanged.
- Do not use red, green, or gold as arbitrary page themes.
- Use labels and icons as well as color to communicate status.
- Use `primarySolid` for buttons and `primary` for text in either mode.
- Dark mode has its own surfaces and readable text; do not invert images.
- Use the shared green-to-navy gradients for primary actions; keep page gradients subtle.
- Keep content surfaces near-white with subtle tinting; avoid decorative glow or animated color washes.
- Sign-in uses a white surface, navy text and green actions from `loginTheme`.
- Retain existing business behavior, prices, and stored user data during styling.

## Verification

`node --test tests/theme.test.mjs` checks text contrast (at least 4.5:1)
for the shared palette and verifies CSS variable mappings in both modes.
This checks token pairs, not every legacy inline style or third-party asset.
Review the actual screens at mobile and desktop sizes after visual changes.
