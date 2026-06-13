# `frameworks/` — Framework Integration Layer

This directory contains all framework-specific wiring — Alpine.js directives, Vue plugins, and the cross-framework **Mother Bridge**.

| Subdirectory | Purpose |
|-------------|---------|
| `alpine/directives/` | Custom Alpine.js directives (`stream`, `get`, `split`) |
| `vue/` | Vue plugin registrations (`vue-directives.ts`) |
| `bridge/` | Cross-framework communication bridge (Alpine ↔ Vue ↔ Preact) |
| `client-app.ts` | Astro integration helper (optional) |

## Why This Structure?

Separating framework integration from components makes it clear:
- Where to add a new Alpine directive → `alpine/directives/`
- Where to add a Vue plugin → `vue/`
- How to add cross-framework state → `bridge/`
