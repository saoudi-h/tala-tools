---
'@tala-tools/eslint': minor
'@tala-tools/oxfmt': minor
'@tala-tools/oxlint': minor
'@tala-tools/prettier': minor
'@tala-tools/tsconfig': minor
'@tala-tools/tsdown': minor
'@tala-tools/wt': minor
---

Raise the supported runtime to Node.js `^24.11.0 || >=26.0.0`.

This drops Node.js 20 and 22 support. `@tala-tools/tsdown` now targets tsdown
`0.23.8`, `unplugin-unused` `0.6.0`, and TypeScript 7, and loads its config with
`unrun`.
