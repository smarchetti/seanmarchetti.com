# nextjs-template

A starting point for new Next.js projects. It's an empty App Router app with ui-sdk, Tailwind, oxlint and oxfmt already set up.

## What's in it

- **Next.js 16** with the App Router, a `src/` directory, Turbopack, `cacheComponents` and `partialPrefetching`
- **React 19**
- **[ui-sdk](https://www.npmjs.com/package/@ui-sdk/react)** (`@ui-sdk/core`, `@ui-sdk/react`). Its cascade layer is imported in `src/app/globals.css`.
- **Tailwind CSS 4**, loaded through `@tailwindcss/turbopack`
- **TypeScript 7** (the Go port) in strict mode, with `@/*` mapped to `src/*`
- **oxlint** for linting and **oxfmt** for formatting, in place of ESLint and Prettier
- **pnpm** as the package manager, with the version pinned in `packageManager`

## Start a project

Click **Use this template** on GitHub, or run:

```sh
gh repo create <owner>/<name> --template smarchetti/nextjs-template --private --clone
cd <name>
pnpm install
pnpm dev
```

Then:

- Change `name` in `package.json`.
- Change `title` in `src/app/layout.tsx`.

## Scripts

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `pnpm dev`          | Starts the dev server at http://localhost:3000 |
| `pnpm build`        | Builds the app for production                  |
| `pnpm start`        | Serves the production build                    |
| `pnpm lint`         | Lints with oxlint                              |
| `pnpm format`       | Formats every file with oxfmt                  |
| `pnpm format:check` | Checks formatting without changing files       |
| `pnpm typecheck`    | Generates Next's route types, then runs `tsc`  |

## Config files

- `.oxlintrc.json` turns on the typescript, unicorn, oxc, react, nextjs, jsx-a11y and import plugins. Correctness rules are errors and suspicious rules are warnings.
- `.oxfmtrc.json` uses oxfmt's defaults, which match Prettier's.
- `pnpm-workspace.yaml` stops the `sharp` and `unrs-resolver` install scripts from running. On its default settings, pnpm also skips any package version less than a day old.
- `AGENTS.md` holds instructions for coding agents. `next dev` writes it, so leave the blocks it manages alone.

## Keeping it current

```sh
pnpm outdated
pnpm up --latest
pnpm lint && pnpm typecheck && pnpm build
```

If you add ESLint or another tool that runs on the TypeScript API (typescript-eslint, for example), you'll need TypeScript 6. Those tools don't support 7 yet.
