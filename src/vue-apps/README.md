# `vue-apps/` — Standalone Vue SPA Apps

Each subdirectory is a self-contained Vue 3 application that can be:
1. **Developed standalone** — `npm run vue:dev <app>` runs Vite independently
2. **Embedded in Astro** — imported as an island component

## Architecture

```
vue-apps/
├── shared/            ← Reusable Vue components, composables, utils
│   ├── components/
│   ├── composables/
│   └── utils/
└── <app-name>/        ← Each app has its own vite.config, router, stores
    ├── App.vue
    ├── main.ts
    ├── index.html
    ├── vite.config.ts
    ├── router/
    ├── stores/
    ├── components/
    └── views/
```

## Available Apps

| App | Route | Description |
|-----|-------|-------------|
| `pizza-maker` | `/pizza-maker` | Pizza configurator with Pinia stores, Vue Router |

## Two Dev Modes

| Mode | Command | What |
|------|---------|------|
| Standalone | `npm run vue:dev pizza-maker` | Vite serves app independently — fast, isolated HMR |
| Integrated | `npm run dev` | Astro dev server — all islands work together |
