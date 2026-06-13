# `src/` — Application Source

This directory contains all source code for the multi-framework Astro workspace.

## Directory Overview

| Directory | Purpose |
|-----------|---------|
| `components/` | UI components organized by framework (Astro, Preact, cross-framework demos) |
| `frameworks/` | Framework integration layer — Alpine directives, Vue plugins, cross-framework bridge |
| `layouts/` | Page layouts (e.g., `Layout.astro`) |
| `lib/` | Shared utilities, types, and mock data |
| `pages/` | Astro file-based routing — pages, API endpoints, and HTMX partials |
| `styles/` | Global CSS entry points |
| `vendor/` | Third-party assets (TailAdmin JS/CSS/fonts) |
| `vue-apps/` | Standalone Vue SPA apps with independent dev mode |

## Path Aliases

All imports use `@` aliases defined in `tsconfig.json` and `astro.config.mjs`:

| Alias | Resolves to |
|-------|-------------|
| `@components/*` | `src/components/*` |
| `@frameworks/*` | `src/frameworks/*` |
| `@layouts/*` | `src/layouts/*` |
| `@lib/*` | `src/lib/*` |
| `@pages/*` | `src/pages/*` |
| `@vendor/*` | `src/vendor/*` |
| `@pizza/*` | `src/vue-apps/pizza-maker/*` |
| `@shared/*` | `src/vue-apps/shared/*` |
