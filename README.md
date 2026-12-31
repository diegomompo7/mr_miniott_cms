# MR MiniOTT CMS

Admin panel for MR MiniOTT. It talks to the backend
[mr_miniott_backend](https://github.com/diegomompo7/mr_miniott_backend).

## Stack

- Vue 3 + TypeScript + Vite (created with `create-vue`)
- Vue Router
- Vitest + Vue Test Utils (jsdom)
- Prettier (format), oxlint + ESLint (lint)

## Requirements

- Node 26.15.1 (see `.nvmrc`). With nvm-windows: `nvm install 26.15.1` and `nvm use 26.15.1`.
- VS Code extensions: see `.vscode/extensions.json` (Vue - Official, ESLint, Prettier, oxc, Vitest).

## Getting started

```sh
npm ci
npm run dev
```

Open http://localhost:5173/. The root redirects to `/admin`.

## Scripts

| Script                 | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Starts the development server                        |
| `npm run build`        | Type-checks (`vue-tsc`) and builds `dist/`           |
| `npm run preview`      | Serves the built `dist/` locally                     |
| `npm test`             | Runs the tests once                                  |
| `npm run test:unit`    | Runs the tests in watch mode                         |
| `npm run lint`         | Runs oxlint and ESLint and fixes what they can       |
| `npm run check:lint`   | Runs oxlint and ESLint without fixing; warnings fail |
| `npm run format`       | Formats `src/` with Prettier                         |
| `npm run check:format` | Checks the format of `src/` without changing files   |

The VS Code build task (Ctrl+Shift+B) fixes: format, lint, test and build.
The CI only checks: `check:format`, `check:lint`, test and build.

## Routes

| Path      | Page                     |
| --------- | ------------------------ |
| `/`       | Redirects to `/admin`    |
| `/login`  | Login                    |
| `/admin`  | Video list               |
| any other | Not found, link to admin |