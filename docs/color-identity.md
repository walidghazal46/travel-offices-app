# Application Color Identity

The source of truth is `src/theme.js`. Use `getAppTheme(dark)` in React
and `--app-*` custom properties in CSS. Do not introduce new per-screen palettes.

| Role | Light | Use |
| --- | --- | --- |
| Background | #effbfc | Soft aqua page canvas |
| Surface | #ffffff | Forms and repeated items |
| Main text | #1c2f50 | Headings and body |
| Secondary text | #4b637c | Supporting labels |
| Primary action | #006b8c | Main actions and active navigation |
| Primary soft | #dff4f8 | Selection backgrounds |
| Accent | #313e80 | Small premium and offer markers |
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
- Use the shared static aqua-to-blue-to-indigo gradients for backgrounds and primary actions.
- Keep content surfaces near-white with subtle tinting; avoid decorative glow or animated color washes.
- The sign-in screen is an intentional exception, retaining its original navy-and-gold palette.
- Retain existing business behavior, prices, and stored user data during styling.

## Verification

`node --test tests/theme.test.mjs` checks text contrast (at least 4.5:1)
for the shared palette and verifies CSS variable mappings in both modes.
This checks token pairs, not every legacy inline style or third-party asset.
Review the actual screens at mobile and desktop sizes after visual changes.
