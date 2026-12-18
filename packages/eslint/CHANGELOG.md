# @tala-tools/eslint

## 0.3.2

### Patch Changes

- 48f1857: Refresh `@next/eslint-plugin-next` to 16.5.3 and `eslint-plugin-turbo` to
  2.11.17.

## 0.3.1

### Patch Changes

- 7e43fb1: Refresh the shared toolchain: TypeScript 7.1.2 for the root and
  `@tala-tools/tsdown`, tsdown 0.23.10, Oxfmt 0.83.0, and Oxlint 1.98.0.
  `@tala-tools/oxfmt` now requires Oxfmt `^0.83.0`. `@tala-tools/eslint`
  refreshes typescript-eslint 8.76.0, `@next/eslint-plugin-next` 16.5.2,
  `eslint-plugin-storybook` 11.0.7, and `eslint-plugin-turbo` 2.11.16, and
  drops an unused `@ts-expect-error` in the Storybook config. Its isolated
  TypeScript 6 toolchain remains: typescript-eslint still declares TypeScript
  `<6.1.0` as its peer range.

## 0.3.0

### Minor Changes

- 733f153: Raise the supported runtime to Node.js `^24.11.0 || >=26.0.0`.

    This drops Node.js 20 and 22 support. `@tala-tools/tsdown` now targets tsdown
    `0.23.8`, `unplugin-unused` `0.6.0`, and TypeScript 7, and loads its config with
    `unrun`.

## 0.2.1

### Patch Changes

- deps: update all dependencies to latest compatible versions

## 0.2.0

### Minor Changes

- 2cda67d: Stop shipping `eslint-plugin-react` in the shared ESLint preset, and keep `@tala-tools/tsdown` on a Node 20 compatible toolchain.

    - ESLint: `eslint-plugin-react` still declares ESLint 9 as its maximum peer and crashes on ESLint 10, because `context.getSourceCode` was removed. The preset never enabled any of its rules, so the default lint output is unchanged. Use `@eslint-react/eslint-plugin` or the native Oxlint `react` plugin for React rules.
    - tsdown: pin `unplugin-unused` to `0.5.7`, the last release supporting Node `>=20.19.0`. It also satisfies the `tsdown@0.21.7` peer range, so the package resolves without a peer conflict.

## 0.1.9

### Patch Changes

- efff265: Align the shared packages with the validated toolchain.

    - ESLint: update `eslint-plugin-storybook` to 10.6.3.
    - Oxlint: require `oxlint-tsgolint` `^7.0.2003`, the floor required by Oxlint 1.89.0.
    - Prettier: declare `prettier-plugin-organize-imports` as an optional peer dependency, since the shared config enables it, and document the install step.
    - tsconfig: drop the `./next.json` export, which pointed to a file that does not exist. The Next.js preset is exposed as `./nextjs.json`.

## 0.1.8

### Patch Changes

- 795c734: Refresh dependencies across the shared toolchain: ESLint 10.13.0, typescript-eslint 8.72.0, the Next.js ESLint plugin 16.4.2, publint 0.3.25, Zod 4.6.7, Vitest 5.0.5, Oxlint 1.89.0, and Oxfmt 0.74.0.

    The Oxfmt peer range is aligned with the validated Oxfmt release, and the Oxlint preset README is reordered to match Oxfmt's import sorting.

## 0.1.7

### Patch Changes

- 7fdf625: Refresh dependencies, isolate the TypeScript 6 toolchain for legacy ESLint support, and keep wt compatible with Zod 4.

## 0.1.6

### Patch Changes

- ac4b34b: up deps

## 0.1.5

### Patch Changes

- 1b07a94: up deps

## 0.1.4

### Patch Changes

- 16bdb82: up deps

## 0.1.3

### Patch Changes

- c6fd11e: up deps

## 0.1.2

### Patch Changes

- ced5b06: fix ESM/CJS interop for @eslint/js and eslint-plugin-regexp imports

## 0.1.1

### Patch Changes

- d5034e0: Enable IDE "Go to Definition" support by:
    - Adding declaration maps (`.d.mts.map`) to link type definitions back to source files
    - Including `src/` directory in published packages for source navigation
    - Using tsdown's `customExports` feature to auto-generate `exports` field with `types` conditions
    - Creating `index.d.ts` for prettier config package

    This allows IDEs to navigate directly to source code when clicking on imported symbols.
