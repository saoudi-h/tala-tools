# @tala-tools/oxfmt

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
