# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`ChimengSoso.github.io` — a GitHub Pages user site (deploys from the repo root, no `base` path needed), built entirely with Astro. It has two page groups sharing one site-wide navigation experience via Astro's `<ClientRouter />` (View Transitions):
- The home page (`src/pages/index.astro`) — a personal profile/link-hub with an interactive canvas starfield background (`src/components/StarfieldBackground.astro`).
- A Thai-language "knowledge" article section under `/knowledge` (`src/layouts/Layout.astro` + `src/pages/knowledge/*.astro`).

`public/` still holds static assets copied verbatim into the build output (`img.jpg`, `favicon.svg`, `promptpay-qr.png`, `robots.txt`, `knowledge/*` images) — but no longer any HTML/CSS of its own; there is no legacy static page bypassing the Astro build.

The planned feature backlog lives in **`docs/ROADMAP.md`** — when asked to "do the next feature" (or similar), pick from there, follow its per-item steps and verify/dependency rules, and tick its checkbox (+ note the commit hash) when done.

## Commands

- `npm run dev` — start Astro dev server (default port 4321)
- `npm run build` — build static site to `dist/`
- `npm run preview` — preview the production build locally
- `npm run check` — run `astro check` (full TypeScript type-check across `.astro`/`.ts`, incl. `<script>` blocks) — this is what catches the type errors the editor shows but `astro build` doesn't
- `npm run lint` — run ESLint (flat config in `eslint.config.js`: `typescript-eslint` + `eslint-plugin-astro`; `eslint . --fix` autofixes)

There is no test suite. **`astro build` does NOT type-check** — it compiles and can ship type-broken code. `npm run check` is the type gate and `npm run lint` the style/`any` gate, but **neither is wired into the build or the deploy workflow** (`.github/workflows/deploy.yml` only runs `astro build`), so they won't fail a deploy — run both manually before merging to `master`. After a non-trivial TS change, run `npm run check`: it surfaces the same errors the editor (WebStorm) shows, all at once, instead of finding them one screenshot at a time. `tsconfig.json` extends `astro/tsconfigs/strict` and excludes `eslint.config.js` (no point type-checking the lint config against the app config).

## Branching & deployment

- `master` is the default/production branch (**not** `main`) — only `master` triggers deployment. Do routine work on `develop` and merge into `master` when ready to publish; this is intentional, so pushes to `develop` don't go live.
- Pushing to `master` triggers `.github/workflows/deploy.yml`, which runs `withastro/action@v6` (installs deps, runs `astro build`) and deploys `dist/` to GitHub Pages via `actions/deploy-pages@v5`. There is no separate staging environment — every push to `master` goes live immediately.
- The repo's GitHub Pages source is set to **"GitHub Actions"** (not the legacy branch-based Pages source), so deployment only happens through this workflow. If the workflow's `on.push.branches` trigger is ever changed, remember `master` is the branch that matters here, not `main`.

## Commit messages

This repo's history is strictly single-line, imperative-mood, no body (e.g. `Add interactive starfield background and handle scramble effect`, `Fix profile page bugs and accessibility issues`). Don't add a bullet-point body or a `Why:` explanation paragraph — match the existing terse style. Only commit when the user explicitly asks (`commit ได้เลย` or similar); don't commit proactively after finishing a task.

## Hard rules (restated; the full text and the reasons live in the files named)

These apply to every change. Each is a one-line restatement, not a substitute for the full rule.

- **Never use `any`** (`.ts`, `.astro` frontmatter, `<script>`). If you think one is needed, stop and ask the user. Full text: `docs/agents/conventions.md`.
- **Zero em-dashes (`—`) in published prose** (`/knowledge`, `/divine-lore`, `/cp`, `/reads`, and the `title`/`desc` strings in the data files), plus the other "don't write like an AI" tells. Full text: "Don't write like an AI" in `docs/agents/articles.md`.
- **`src/pages/privacy.astro` must reflect any new `localStorage`/`sessionStorage` key or third-party request**, in both language blocks, and bump its "last updated" date. Full text: Architecture notes in `docs/agents/architecture.md`.
- **Don't add npm dependencies without asking first**, even for tooling (`docs/agents/conventions.md`).
- **Only commit when the user explicitly asks**, single-line imperative messages (Commit messages, above).
- **UI changes get verified in a live browser**, not only `npm run build` (`docs/agents/conventions.md`). `astro build` does not type-check: run `npm run check` and `npm run lint` too (Commands, above).
- **Any new CSS/JS animation needs a `@media (prefers-reduced-motion: reduce)` fallback** (`docs/agents/conventions.md`).
- **Scripts under `<ClientRouter />` wire on `astro:page-load` and tear down on `astro:before-swap`**; never pass `null` to `history.replaceState`/`pushState` (`docs/agents/gotchas.md`, `docs/agents/architecture.md`).
- **Thai prose follows the owner's writing style.** Read it before writing any Thai prose (see `CLAUDE.local.md` for where it lives).

## Read before working on

Sessions no longer see the details by default. Read the files named here BEFORE editing the thing in the left column.

| Task | Read first |
|---|---|
| Write or edit any `/knowledge` article, or `articles.ts` | `docs/agents/articles.md` + the writing style note (via `CLAUDE.local.md`) |
| Write or edit any `/divine-lore` page or `divineLore.ts` | `docs/agents/articles.md` ("Don't write like an AI") + `docs/agents/conventions.md` + the writing style note |
| Add or edit a `/cp/` problem or lesson page, `cp.ts`, `CpProblemLayout` | `docs/agents/cp.md` + `docs/agents/gotchas.md` + `docs/agents/conventions.md` + the writing style note |
| Add or edit a `/reads/` episode, `reads.ts`, `ReadsLayout` | `docs/agents/reads.md` + `docs/reads-handoff.md` (+ `docs/reads-plan.md` for rules/pipeline) + the writing style note |
| Any layout, component, `<script>` or CSS change | `docs/agents/architecture.md` + `docs/agents/gotchas.md` + `docs/agents/conventions.md` |
| Home page, starfield, SecretConsole, `/` mini-game | `docs/agents/architecture.md` + `docs/agents/gotchas.md` |
| Open Graph cards, RSS, privacy page, fonts, social links | `docs/agents/architecture.md` |
| Verifying a page in the browser preview | `docs/agents/gotchas.md` + the verify sections of `docs/agents/cp.md` (for `/cp/`) |
| "Do the next feature" | `docs/ROADMAP.md` |
| Anything touching `/games/` or `/divine-lore/` layout | `docs/agents/architecture.md` + `docs/agents/conventions.md` |

Files in `docs/agents/`: `articles.md`, `cp.md`, `reads.md`, `architecture.md`, `conventions.md`, `gotchas.md` (each was split out of this file on 2026-11-29, content unchanged).
