# Hypha

A multi-framework Astro workspace that demonstrates **cross-framework component interoperability**, **islands architecture**, and **standalone Vue SPAs** — all coexisting in a single project.

> Named after the thread-like networks that connect fungi — Hypha is a portfolio project exploring how far Astro's islands architecture can go. Alpine.js, Vue, and Preact components live side by side on the same page, sharing state through a custom bridge. Named slot content flows from Astro into framework components. Standalone Vue apps develop independently and embed back into Astro.

## Vision

The project explores a few ideas:

- **Micro Web Apps** — Each page runs small, independent apps using whatever framework fits the job, not one monolithic SPA
- **Cross-Framework Interop** — Alpine, Vue, and Preact share reactive state and emit events through a common bridge — no framework imports another directly
- **Framework Slot System** — Named slots in Astro pages deliver content to Vue/Preact components via HTML strings or dynamic runtime swaps through the bridge
- **Standalone + Integrated** — Vue apps (`pizza-maker`) develop in isolation with fast HMR and embed back into Astro pages when ready
- **HTMX** — Hypermedia-driven interactions supplement the JS islands where simpler patterns suffice

## Architecture Highlights

### Mother Bridge (`src/frameworks/bridge/`)

A lightweight event bus + reactive store singleton (`window.__motherBridge`) connects Alpine.js, Vue, and Preact:

```
Alpine (Mother App) ←→ bridge.ts ←→ Vue Islands
                               ←→ Preact Islands
```

Each framework gets idiomatic bindings — Alpine `$store.mother`, Vue composables (`useMotherState`, `useSlot`), Preact hooks (`useMotherState`, `useSlot`). State changes propagate reactively across all frameworks.

### Slot System (Tier 1 + Tier 2)

Astro components receive named slots natively. Framework components don't — so the bridge closes the gap:

- **Static delivery** — An Astro wrapper renders named slots to HTML strings via `Astro.slots.render()` and passes them as props to Vue/Preact components
- **Dynamic swapping** — `bridge.slot.set('name', html)` updates slot content at runtime from any framework, with reactive `useSlot` hooks in Vue and Preact

### Dual Vue Dev Mode

Vue apps (`pizza-maker`) run standalone with Vite for fast HMR or embedded in Astro for integrated testing — same codebase, two entry points.

## What's Been Built

| Area | What |
|------|------|
| Pages | Dashboard, analytics, profile, settings, auth, calendar, tables, charts, forms, UI elements |
| Frameworks | Alpine (layout state, directives), Vue 3 (islands + SPA), Preact (islands), htmx (SSE streaming) |
| Bridge | Cross-framework state/events/slots — Alpine, Vue, Preact connectors |
| Slot System | Astro wrapper pattern + bridge slot API + `useSlot` hooks/composables |
| Vue Apps | `pizza-maker` (Pinia, Vue Router) + shared component library (`SplitScreen`, `Counter`) |
| HTMX | SSE streaming demo, partial responses |
| Integrations | ApexCharts, TailAdmin UI, Tailwind CSS |

## Built With

| Technology | Purpose |
|-----------|---------|
| [Astro](https://astro.build) | Static site generator + islands architecture (SSR via Node adapter) |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first CSS framework |
| [Alpine.js](https://alpinejs.dev) | Lightweight reactive UI (layout state, directives) |
| [Vue 3](https://vuejs.org) | Interactive component islands + standalone SPA apps (Pinia, Vue Router) |
| [Preact](https://preactjs.com) | Lightweight React-compatible component islands |
| [htmx](https://htmx.org) | Hypermedia-driven AJAX, SSE streaming |
| [ApexCharts](https://apexcharts.com) | Data visualization |

## Project Structure

```
/
├── public/                      # Static assets (fonts, images)
├── src/
│   ├── components/
│   │   ├── astro/               # Pure Astro components (.astro)
│   │   ├── preact/              # Preact islands (.tsx)
│   │   └── mother-islands/      # Cross-framework demo islands (Vue + Preact)
│   ├── frameworks/              # Framework integration layer
│   │   ├── alpine/directives/   # Custom Alpine.js directives
│   │   ├── vue/                 # Vue plugin registrations
│   │   └── bridge/              # Cross-framework communication + slot system
│   ├── layouts/                 # Page layouts
│   ├── lib/                     # Shared utilities (types, utils, fakeDB)
│   ├── pages/                   # Routes (file-based routing)
│   │   ├── api/                 # API endpoints (SSE, logger, products)
│   │   └── htmx-partials/       # HTMX partial HTML responses
│   ├── styles/                  # Global CSS
│   ├── vendor/                  # Third-party assets (TailAdmin JS/CSS)
│   └── vue-apps/                # Standalone Vue SPA apps
│       ├── shared/              # Shared Vue components, composables, utils
│       └── pizza-maker/         # Pizza configurator app (Pinia, Vue Router)
├── scripts/                     # Helper scripts (vue-dev)
├── plan-docs/                   # Planning documents
├── astro.config.mjs
├── tailwind.config.mjs
└── tsconfig.json
```

All imports use `@` path aliases — no fragile relative paths.

## Getting Started

```sh
npm install
npm run dev        # Start dev server at localhost:5555
npm run build      # Build for production
npm run preview    # Preview production build
```

## Two Dev Modes for Vue Apps

| Mode | Command | What |
|------|---------|------|
| Standalone | `npm run vue:dev pizza-maker` | Vite serves app independently — fast, isolated HMR |
| Integrated | `npm run dev` | Astro dev server — all islands work together |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard (ecommerce) with sidebar, charts, tables |
| `/dashboard` | Analytics dashboard |
| `/profile` | User profile page |
| `/settings` | Application settings |
| `/signin` / `/signup` | Authentication pages |
| `/alerts` / `/buttons` | UI elements |
| `/chart` | Charts (ApexCharts) |
| `/calendar` | Calendar view |
| `/form-elements` / `/form-layout` | Form examples |
| `/tables` | Data tables |
| `/mother-test` | Cross-framework communication demo (Preact + Vue + Alpine + SplitScreen) |
| `/pizza-maker` | Standalone Vue app (pizza configurator) |
| `/test` | HTMX SSE streaming test |
| `/workspace/[screen]` | Dynamic workspace screens |

## License

MIT — see [LICENSE](LICENSE).

This project incorporates MIT-licensed code from TailAdmin (2023, 2024) and Astro.
