# Micro Web Apps — Astro Workspace

A modern web application platform built with **Astro**, combining **islands architecture** with multiple JavaScript frameworks (Alpine.js, Vue, Preact, htmx) and **TailAdmin** admin dashboard templates.

> This project explores a new web app concept: **micro web apps** in Astro islands using various JS frameworks — small independent apps per page instead of one large monolithic SPA.

## Vision

- **Micro Web Apps** — Leverage Astro's islands architecture to run small, independent apps on each page, each potentially using a different framework
- **Cloud-UI Communication** — A declarative syntax for connecting cloud microservices to UI components, reducing boilerplate API code
- **Multi-App Hosting** — Connect with local/cloud infrastructure to host multiple applications (including non-web apps like C++ games)
- **Workspace Interface** — A browser-based workspace (inspired by Overleaf) for managing these micro apps

## Built With

| Technology | Purpose |
|------------|---------|
| [Astro](https://astro.build) | Static site generator + islands architecture (SSR via Node adapter) |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first CSS framework |
| [Alpine.js](https://alpinejs.dev) | Lightweight reactive UI (TailAdmin UI interactions) |
| [Vue 3](https://vuejs.org) | Interactive component islands |
| [Preact](https://preactjs.com) | Lightweight React-compatible component islands |
| [htmx](https://htmx.org) | Hypermedia-driven AJAX, SSE streaming |
| [ApexCharts](https://apexcharts.com) | Data visualization |

### Admin Dashboard Templates

This project incorporates two open-source admin dashboard templates by **TailAdmin**:

- **[TailAdmin Free Tailwind Dashboard](https://github.com/TailAdmin/tailadmin-free-tailwind-dashboard-template)** — MIT License, Copyright (c) 2023 TailAdmin
- **[TailAdmin Vue Dashboard](https://github.com/TailAdmin/vue-tailwind-admin-dashboard)** — MIT License, Copyright (c) 2024 TailAdmin

## Project Structure

```
/
├── public/              # Static assets (images, fonts)
├── src/
│   ├── client-side/     # Client-side API layer & KeyControl system
│   ├── components/      # UI components (Astro, Vue, Preact)
│   │   ├── preact/      # Preact islands (Counter, RootNode, SplitScreen)
│   │   └── vue/         # Vue islands (Counter, Slot, SplitScreen)
│   ├── integrations/    # Astro integrations & custom directives
│   │   └── directives/  # Alpine.js directives (stream, get, split)
│   ├── layouts/         # Page layouts
│   ├── pages/           # Routes
│   │   ├── api/         # API endpoints (SSE, logger, products)
│   │   └── partials/    # HTMX partials (charts, tables, sidebar, etc.)
│   ├── plugins/         # Framework-specific plugins
│   └── styles/          # Global CSS & Tailwind entry points
├── astro.config.mjs     # Astro configuration
├── tailwind.config.mjs  # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## Getting Started

```sh
npm install
npm run dev        # Start dev server at localhost:5555
npm run build      # Build for production
npm run preview    # Preview production build
```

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
| `/test` | HTMX SSE streaming test |
| `/workspace/[screen]` | Dynamic workspace screens |

## License

MIT — see [LICENSE](LICENSE).

This project incorporates MIT-licensed code from TailAdmin (2023, 2024) and Astro.
