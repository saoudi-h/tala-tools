# Contributing

Thanks for taking the time to improve Tala Tools. This repository is a pnpm and
Turbo monorepo for shared TypeScript tooling.

## Requirements

- Node.js `^24.11.0 || >=26.0.0`
- pnpm 12 (the exact version is pinned in `packageManager`)
- Bun is optional; it is only needed for the Bun-specific `@tala-tools/tsconfig`
  presets and Bun-targeted projects

## Setup

```bash
git clone git@github.com:saoudi-h/tala-tools.git
cd tala-tools
pnpm install
pnpm build
```

## Checks

Run the checks relevant to your change before opening a pull request:

| Command             | Purpose                                                |
| ------------------- | ------------------------------------------------------ |
| `pnpm build`        | Build every package with tsdown                        |
| `pnpm lint`         | Run each package's lint command through Turbo          |
| `pnpm typecheck`    | Type-check every package                               |
| `pnpm test`         | Run the Vitest suite                                   |
| `pnpm format:check` | Check Markdown and TypeScript formatting with Prettier |
| `pnpm oxfmt`        | Check the Oxfmt preset and configuration               |
| `pnpm oxlint`       | Check the Oxlint presets and configuration             |
| `pnpm changeset`    | Record a release note for a published package change   |

CI runs build, lint, typecheck, tests, Prettier, Oxfmt, and Oxlint on Node
24.11 and 26.14.

## Pull requests

`main` is protected. Create a branch from `main` and open a pull request; direct
pushes, force pushes, and branch deletion are disabled. A pull request must pass
the required CI checks and resolve all review conversations before merging.

Keep pull requests focused. Use [Conventional Commits](https://www.conventionalcommits.org/)
for commit messages, for example `feat(oxlint): add a rule` or
`fix(wt): handle missing worktree metadata`.

## Changesets

Published packages use [Changesets](https://github.com/changesets/changesets).
If your change affects a package's behavior, public API, peer range, or
published metadata, add a changeset:

```bash
pnpm changeset
```

Select the affected packages and describe the change in user-facing terms.
Documentation, CI, and repository-only changes do not need a changeset.

The `Release` workflow then opens a `ci(changesets): version packages` pull
request. GitHub does not start CI for pull requests opened with the workflow's
`GITHUB_TOKEN`, so approve the pending `Validate` run before merging it. Merging
publishes the released packages through npm trusted publishing (OIDC).

## Adding a package

A new published package should include:

- a scoped name under `@tala-tools`
- `description`, `license`, `repository`, `engines`, and `publishConfig`
- a README with installation and usage
- an entry in the root README package table
- a changeset for the initial release

## Reporting bugs and security issues

Use the GitHub issue templates for reproducible bugs and feature requests.
Report vulnerabilities privately according to [SECURITY.md](./SECURITY.md), not
in a public issue.

By participating, you agree to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).
