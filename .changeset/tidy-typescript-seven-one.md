---
'@tala-tools/eslint': patch
'@tala-tools/oxfmt': patch
'@tala-tools/tsdown': patch
---

Refresh the shared toolchain: TypeScript 7.1.2 for the root and
`@tala-tools/tsdown`, tsdown 0.23.10, Oxfmt 0.83.0, and Oxlint 1.98.0.
`@tala-tools/oxfmt` now requires Oxfmt `^0.83.0`. `@tala-tools/eslint`
refreshes typescript-eslint 8.76.0, `@next/eslint-plugin-next` 16.5.2,
`eslint-plugin-storybook` 11.0.7, and `eslint-plugin-turbo` 2.11.16, and
drops an unused `@ts-expect-error` in the Storybook config. Its isolated
TypeScript 6 toolchain remains: typescript-eslint still declares TypeScript
`<6.1.0` as its peer range.
