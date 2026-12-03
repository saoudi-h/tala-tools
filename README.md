# Tala Tools

[![CI](https://github.com/saoudi-h/tala-tools/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/saoudi-h/tala-tools/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

Shared tooling for my TypeScript projects. Tala Tools keeps linting, formatting,
TypeScript, bundling, and Git worktree setup consistent across repositories
instead of copying configuration between projects.

The JavaScript packages are ESM-only and published under `@tala-tools`; the
TypeScript presets ship as JSON. The packages are currently in `0.x`, so minor
releases may include breaking changes while the APIs settle.

## Packages

| Package                                       | What it provides                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------ |
| [`@tala-tools/eslint`](./packages/eslint)     | ESLint flat configs for TypeScript, React, Next.js, Storybook, and Tailwind.   |
| [`@tala-tools/oxlint`](./packages/oxlint)     | Native-first Oxlint presets for TypeScript, React, Next.js, and Tailwind.      |
| [`@tala-tools/prettier`](./packages/prettier) | Prettier defaults with import organization.                                    |
| [`@tala-tools/oxfmt`](./packages/oxfmt)       | Oxfmt defaults with native import sorting.                                     |
| [`@tala-tools/tsconfig`](./packages/tsconfig) | TypeScript configs for Node, Next.js, React libraries, Remotion, and Bun.      |
| [`@tala-tools/tsdown`](./packages/tsdown)     | tsdown build presets with declarations, publint, and unused-dependency checks. |
| [`@tala-tools/wt`](./packages/wt)             | CLI for syncing local resources into Git worktrees.                            |

Each package README documents installation, configuration, and usage.

## Requirements

- Node.js `^24.11.0 || >=26.0.0`
- pnpm `12` (the exact version is pinned in `packageManager`)
- Bun is optional; it is only needed for the Bun-specific `@tala-tools/tsconfig`
  presets and Bun-targeted projects

## Development

```bash
pnpm install
pnpm build
```

Common commands:

| Command             | Purpose                                                 |
| ------------------- | ------------------------------------------------------- |
| `pnpm build`        | Build every package with tsdown.                        |
| `pnpm lint`         | Run each package's lint command through Turbo.          |
| `pnpm typecheck`    | Type-check every package.                               |
| `pnpm test`         | Run the Vitest suite.                                   |
| `pnpm format:check` | Check Markdown and TypeScript formatting with Prettier. |
| `pnpm format`       | Apply Prettier formatting.                              |
| `pnpm oxfmt`        | Check the Oxfmt preset and configuration.               |
| `pnpm oxlint`       | Check the Oxlint presets and configuration.             |
| `pnpm changeset`    | Record a release note for a published package change.   |

### Repository layout

- `packages/` — published packages and shared presets.
- `.github/` — CI, release automation, and contribution templates.
- `.autonomos/` — task and decision records used by the project's agent workflow.

## Publishing

Versioning and publishing use [Changesets](https://github.com/changesets/changesets).
Add a changeset for every change that affects a published package, merge the
generated version pull request, and let the `Release` workflow publish through
[npm trusted publishing](https://docs.npmjs.com/trusted-publishers) (OIDC). No
long-lived npm token is stored in the repository.

The version pull request is opened with the workflow's `GITHUB_TOKEN`, so GitHub
does not start its CI automatically: approve the pending run from the pull
request's Checks tab before merging.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the complete workflow.

## Contributing

- [Contributing guide](./CONTRIBUTING.md)
- [Code of conduct](./CODE_OF_CONDUCT.md)
- [Security policy](./SECURITY.md)

## Other projects

Related open-source projects by [Hakim Saoudi](https://github.com/saoudi-h):

- [Postdot](https://postdot.app/?utm_source=github&utm_medium=readme&utm_campaign=tala-tools): self-hosted social publishing for you and your agents
- [Solar Icons](https://solar-icons.dev/?utm_source=github&utm_medium=readme&utm_campaign=tala-tools): an icon catalogue in six styles, with packages for major frameworks
- [RateLock](https://ratelock-docs.vercel.app/?utm_source=github&utm_medium=readme&utm_campaign=tala-tools): rate limiting for Node.js, Bun and other runtimes
- [tw-screens](https://github.com/saoudi-h/tw-screens): responsive breakpoint hooks inspired by Tailwind CSS
- [Autonomos](https://github.com/saoudi-h/autonomos): a protocol that gives AI coding agents structured project context

## License

[MIT](./LICENSE)
