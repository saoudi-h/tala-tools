---
project: Tala Tools
language: English
---

# Tala Tools — Agent Context

## Context

Tala Tools is a pnpm/Turbo monorepo of publishable shared development tooling.
It provides ESLint, Prettier, TypeScript, and tsdown configuration packages,
plus `@tala-tools/wt`, a CLI for synchronizing untracked resources into Git
worktrees.

## Workflow

- Use `.autonomos/TASKS.md` as the task-state source of truth.
- Read this file and any local `AGENT.md` files before changing a package.
- Keep code in English.
- Read `PERSONA.md` before drafting or revising prose for people: docs, README
  files, issues, replies, PR descriptions, and explanatory code comments.
- Use Conventional Commits; use a package name as scope, or no scope for
  monorepo-wide changes.
- Propose radical architectural changes and wait for approval before executing.

## Stack

- TypeScript, ESM-only, pnpm 12, Turborepo, and tsdown.
- ESLint flat configs and Prettier 3, plus Oxlint and Oxfmt for the Oxc migration.
- Vitest tests in `packages/wt`.
- Runtime support: Bun and Node.js `^24.11.0 || >=26.0.0`.

## Key Directories

- `packages/eslint/`: shared ESLint flat configurations.
- `packages/prettier/`: shared Prettier configuration.
- `packages/oxfmt/`: shared Oxfmt configuration.
- `packages/oxlint/`: shared Oxlint configurations.
- `packages/tsconfig/`: shared TypeScript JSON configurations.
- `packages/tsdown/`: shared tsdown configuration helpers.
- `packages/wt/`: Git worktree synchronization library and CLI.
- `.autonomos/`: protocol metadata, task list, and session worklogs.

## Constraints

- Keep the maintainer as the sole author of commits and tags. Add no agent
  attribution, sign-off or tool-generated footer.
- Worklogs stay technical and user-facing. Leave out agent, model, and vendor
  names, internal session or checkpoint references, and narration of how the
  change was produced.
- Keep every package ESM-only.
- The repository toolchain requires Node `^24.11.0 || >=26.0.0` and pnpm 12,
  matching the root `engines` field and the tsdown `0.23` build. Bun is not
  required for development; Bun compatibility applies to the Bun-specific
  tsconfig presets and Bun-targeted consumer projects. `@tala-tools/tsdown`
  uses tsdown `0.23.10`, `unplugin-unused` `0.6.0`, and the `unrun` config
  loader.
- `eslint-plugin-react` is not part of `@tala-tools/eslint`: it still declares
  ESLint 9 as its maximum peer and crashes on ESLint 10 when a rule loads
  (`context.getSourceCode` was removed). Consumers needing React rules use
  `@eslint-react/eslint-plugin` or the native Oxlint `react` plugin.
- `eslint-plugin-jsx-a11y` declares ESLint 9 as its maximum peer but uses no
  API removed in ESLint 10. `pnpm-workspace.yaml` allows that version
  explicitly; do not remove the rule without re-running the compatibility
  check.
- In `@tala-tools/tsdown`, pin `tsdown`, `publint`, and `unplugin-unused` to
  exact versions.
- Preserve Bun and Node.js `^24.11.0 || >=26.0.0` compatibility across packages.
- Defer the Bun built-ins offering until `bun lint` ships in a stable Bun
  release. `bun fmt` and `bun check` are stable, but do not add a
  `@tala-tools/bun` package or CLI before all three commands are generally
  available.
- For Oxc adoption, prefer native Oxlint rules and Oxfmt features; use ESLint
  compatibility plugins only for material coverage gaps.
- `@tala-tools/oxlint` and `@tala-tools/oxfmt` coexist with the existing ESLint
  and Prettier packages during consumer migration; do not replace the legacy
  packages without explicit approval.
- Keep the `oxfmt` peer range in `@tala-tools/oxfmt` aligned with the Oxfmt
  version validated at the root. A caret range on a `0.x` version pins a single
  minor, so a stale bound breaks the workspace peer resolution.
- Oxfmt's native import sorting is not a drop-in replacement for
  `prettier-plugin-organize-imports`, but a one-time formatting diff is
  acceptable when the resulting order is stable and maintained by Oxfmt.
- A future shared Oxlint configuration must remain native-only: do not make
  arbitrary ESLint plugins transitive compatibility dependencies. Prefer Oxc
  native rules, but retain high-value Oxlint-compatible plugins when they add
  context-aware validation or formatting that Oxfmt cannot provide.
- `eslint-plugin-better-tailwindcss` is a required candidate for the Oxlint
  preset: its class validation catches invalid Tailwind classes and must be
  evaluated as a first-class integration rather than discarded as a legacy
  compatibility plugin.
- Consumers that enable the Tailwind Oxlint preset must install both
  `tailwindcss` and `eslint-plugin-better-tailwindcss` directly; pnpm does not
  expose transitive dependencies to the Oxlint JS plugin resolver.
- The commerce pilot confirms that `better-tailwindcss` correctness rules work
  under Oxlint after carrying project ignore patterns. Its stylistic ordering
  and wrapping rules conflict with Oxfmt sorting. `better-tailwindcss` is the
  Tailwind style authority; Oxfmt Tailwind sorting stays disabled by default.
- During Oxc migration, native Oxlint correctness rules and unused-variable
  findings start as warnings. Raise selected rules to errors only after
  comparison against the existing ESLint baseline.
- The root toolchain, Oxc packages, and `@tala-tools/tsdown` use TypeScript 7.
  `@tala-tools/eslint` keeps an exact TypeScript 6 devDependency for its legacy
  `typescript-eslint` toolchain, whose peer range still excludes TypeScript 7.
  This intentional dual-version setup must remain isolated to that package;
  consumers migrating to `@tala-tools/oxlint` do not depend on the legacy
  TypeScript 6 path.
- The commerce storefront already carries `oxlint` and `oxlint-tsgolint`, but
  had no shared Tala Oxc configuration. Its clean ESLint run is the baseline
  for promoting new Oxlint diagnostics beyond warnings.
- Root Oxc scripts validate only the new presets and their configs until the
  repository itself has completed its one-time Oxfmt migration; existing files
  currently have formatting differences and must not be rewritten incidentally.
- Unpublished packages use `0.0.0` in their manifests; their initial public
  `0.0.1` release is produced by a patch changeset.
- Releases publish through npm trusted publishing (OIDC). The `Release` job
  needs `id-token: write`, and every package in the `@tala-tools` scope needs a
  GitHub Actions trusted publisher for `saoudi-h/tala-tools` with the
  `release.yml` workflow and the `npm publish` action allowed. Do not reintroduce
  long-lived npm tokens.
- The changesets version pull request is opened with `GITHUB_TOKEN`, so GitHub
  starts its `Validate` run in `action_required`. A maintainer approves that run
  before the required checks can pass; merging afterwards publishes.
- Keep `changesets/action` on the major that matches `@changesets/cli`: the v2
  action targets CLI v3 and reads its NDJSON output events. The v1 action only
  recognizes the CLI v2 `New tag:` output, so it silently skips the git tags and
  the GitHub releases.

## Browser automation (Camoufox)

Default agent browser is the T3 Code integrated browser. When a site
blocks it (typical: Google properties such as YouTube Studio or Gmail
rejecting the Electron signature), use Camoufox instead: MCP server
`camoufox` registered in T3 Code and Muse, driven by
`~/projects/one-for-all/scripts/camoufox_mcp.py`. Persistent named
sessions live outside repos in
`~/.local/share/one-for-all/browser-profiles/<name>/` (known session:
`google`, already logged in). Full rule: one-for-all `ENVIRONMENT.md`,
section "Navigateur pour les agents (Camoufox)". Never send passwords
through MCP tools: the user types secrets in the Camoufox window.
