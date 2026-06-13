# `alpine/` — Alpine.js Integration

Alpine.js is the lightweight reactive layer powering:
- Global layout state (sidebar toggle, dark mode)
- Dashboard interactivity (tables, charts)
- The Mother Bridge store connector

## Directives

| Directive | File | Purpose |
|-----------|------|---------|
| `stream` | `directives/stream.ts` | SSE streaming for HTMX-based live updates |
| `get` | `directives/get.ts` | Data fetching directive |
| `split` | `directives/split.ts` | Split layout directive |

Directives are registered in `src/layouts/Layout.astro` via `alpine:init`.
