# Micro Web Apps — Astro Workspace

A modern web application **template** built with **Astro**, combining **islands architecture** with multiple JavaScript frameworks (Alpine.js, Vue, Preact, htmx).

> This project demonstrates **micro web apps** in Astro islands using various JS frameworks — small independent apps per page instead of one large monolithic SPA. The **Mother Bridge** enables cross-framework state sharing and event communication.

## Vision

- **Micro Web Apps** — Leverage Astro's islands architecture to run small, independent apps on each page, each potentially using a different framework
- **Multi-Framework Interop** — Alpine.js, Vue, and Preact components share state and emit events through a common bridge
- **Standalone Vue Apps** — Each Vue SPA can be developed independently (`npm run vue:dev <app>`) or embedded in Astro
- **HTMX Integration** — Hypermedia-driven interactions with SSE streaming

## Built With

| Technology | Purpose |
|------------|---------|
| [Astro](https://astro.build) | Static site generator + islands architecture (SSR via Node adapter) |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first CSS framework |
| [Alpine.js](https://alpinejs.dev) | Lightweight reactive UI (layout state, directives) |
| [Vue 3](https://vuejs.org) | Interactive component islands + standalone SPA apps |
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
│   │   └── bridge/              # Cross-framework communication (Alpine ↔ Vue ↔ Preact)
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

## Path Aliases

All imports use `@` aliases — no fragile relative paths:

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
| `/mother-test` | Cross-framework communication demo (Preact + Vue + Alpine) |
| `/pizza-maker` | Standalone Vue app (pizza configurator) |
| `/test` | HTMX SSE streaming test |
| `/workspace/[screen]` | Dynamic workspace screens |

## License

MIT — see [LICENSE](LICENSE).

This project incorporates MIT-licensed code from TailAdmin (2023, 2024) and Astro.
