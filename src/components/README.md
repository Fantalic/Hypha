# `components/` — UI Components

Components are organized by framework to make the multi-framework architecture clear.

| Subdirectory | Framework | File Type | Purpose |
|-------------|-----------|-----------|---------|
| `astro/` | Astro | `.astro` | Pure Astro components rendered at build time or server-side |
| `preact/` | Preact | `.tsx` | Preact interactive islands (hydrated client-side) |
| `mother-islands/` | Vue + Preact | `.vue` / `.tsx` | Demo islands for cross-framework communication via the bridge |

## Conventions

- `.astro` files go in `astro/` — they can contain Alpine.js `x-` directives
- `.tsx` files go in `preact/` — Preact islands with `client:load` / `client:visible`
- `.vue` files go in `vue-apps/shared/components/` for shared Vue components
- Cross-framework demo components that demonstrate the bridge go in `mother-islands/`
