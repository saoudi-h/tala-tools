# `@tala-tools/tsdown`

Shared [tsdown](https://tsdown.dev/) presets for Tala packages. The base config
builds ESM libraries with declarations, sourcemaps, `publint`, unused-dependency
checks, and generated `exports` metadata.

## Installation

```bash
pnpm add -D @tala-tools/tsdown tsdown@0.23.10
```

`tsdown` is an exact peer dependency. Keep it aligned with the version declared
by `@tala-tools/tsdown`; other versions are not tested.

## Usage

Create `tsdown.config.ts`:

```ts
import { defineConfig } from '@tala-tools/tsdown'

export default defineConfig({
    entry: ['src/index.ts'],
})
```

`defineConfig` merges your overrides into the base config. Nested objects are
merged recursively; arrays are replaced by your values.

To reuse the preset directly:

```ts
import { base } from '@tala-tools/tsdown'

export default base
```

## Base config

- ESM output on the Node platform
- declarations with sourcemaps
- `publint` validation and package export generation
- unused dependency detection as an error, with `typescript` ignored
- minified output with fixed extensions
- cleanup of `dist` before each build

The default entry is `./src/**/*.ts`. Override `entry`, `format`, `platform`,
or any other tsdown option in your own config.

## Requirements

- Node.js `^24.11.0 || >=26.0.0`
- tsdown `0.23.10`

## License

MIT
