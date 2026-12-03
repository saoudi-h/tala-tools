# @tala-tools/eslint

Shared ESLint configurations for Tala projects, using the Flat Config format.

## Installation

```bash
pnpm add -D @tala-tools/eslint
```

## Usage

In your `eslint.config.js`:

```javascript
import { base } from '@tala-tools/eslint'

export default [
    ...base,
    // your custom overrides
]
```

The presets compose intentionally:

- `react` already includes `base`.
- `next` already includes `react` and `tailwind`.
- `tailwind` and `storybook` are additive; combine them with the base preset you
  use.

For example, a Next.js project only needs:

```javascript
import { next } from '@tala-tools/eslint'

export default [...next]
```

A React library with Storybook and Tailwind can use:

```javascript
import { react, storybook, tailwind } from '@tala-tools/eslint'

export default [...react, ...tailwind, ...storybook]
```

The `tailwind` preset reads `./app/global.css` by default. Override the
`entryPoint` setting in your own config when the stylesheet lives elsewhere.

## Available configs

| Config      | Includes                                                                            |
| ----------- | ----------------------------------------------------------------------------------- |
| `base`      | JavaScript and TypeScript recommendations, regexp rules, and Prettier compatibility |
| `react`     | `base`, React Hooks rules, and JSX accessibility rules                              |
| `next`      | `react`, `tailwind`, and Next.js recommended and Core Web Vitals rules              |
| `tailwind`  | Tailwind class validation through `eslint-plugin-better-tailwindcss`                |
| `storybook` | Storybook's recommended flat config                                                 |

React rules come from `eslint-plugin-react-hooks` and
`eslint-plugin-jsx-a11y`. The legacy `eslint-plugin-react` preset is
intentionally not included.

## Requirements

- ESLint `^10.2.0`
- Tailwind CSS `^4.2.2` when using the `tailwind` or `next` presets

## License

MIT
