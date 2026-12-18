# @tala-tools/oxfmt

## 0.1.1

### Patch Changes

- 7e43fb1: Refresh the shared toolchain: TypeScript 7.1.2 for the root and
  `@tala-tools/tsdown`, tsdown 0.23.10, Oxfmt 0.83.0, and Oxlint 1.98.0.
  `@tala-tools/oxfmt` now requires Oxfmt `^0.83.0`. `@tala-tools/eslint`
  refreshes typescript-eslint 8.76.0, `@next/eslint-plugin-next` 16.5.2,
  `eslint-plugin-storybook` 11.0.7, and `eslint-plugin-turbo` 2.11.16, and
  drops an unused `@ts-expect-error` in the Storybook config. Its isolated
  TypeScript 6 toolchain remains: typescript-eslint still declares TypeScript
  `<6.1.0` as its peer range.

## 0.1.0

### Minor Changes

- 733f153: Raise the supported runtime to Node.js `^24.11.0 || >=26.0.0`.

    This drops Node.js 20 and 22 support. `@tala-tools/tsdown` now targets tsdown
    `0.23.8`, `unplugin-unused` `0.6.0`, and TypeScript 7, and loads its config with
    `unrun`.

## 0.0.3

### Patch Changes

- deps: update all dependencies to latest compatible versions

## 0.0.2

### Patch Changes

- 795c734: Refresh dependencies across the shared toolchain: ESLint 10.13.0, typescript-eslint 8.72.0, the Next.js ESLint plugin 16.4.2, publint 0.3.25, Zod 4.6.7, Vitest 5.0.5, Oxlint 1.89.0, and Oxfmt 0.74.0.

    The Oxfmt peer range is aligned with the validated Oxfmt release, and the Oxlint preset README is reordered to match Oxfmt's import sorting.

## 0.0.1

### Patch Changes

- 2b26975: Add shared Oxfmt and native-first Oxlint configurations for Tala projects.
