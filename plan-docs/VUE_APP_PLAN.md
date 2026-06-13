# Vue App Integration Plan

## Goal

Vue components and full SPA-style apps are hosted by Astro as islands, while being independently developable via a dedicated dev command.

## Architecture

```
src/vue-apps/
  shared/
    components/     ← reusable Vue components
    composables/    ← shared composables (useApi, useStorage, etc.)
    utils/          ← shared utilities
  <app-name>/
    App.vue         ← main component (exported for Astro)
    main.ts         ← standalone mount point (ignored by Astro)
    index.html      ← standalone entry (served by `npx vite`)
    vite.config.ts  ← standalone Vite config
    router/         ← if SPA with routing
    stores/         ← if SPA with Pinia
    components/     ← app-specific components
    views/          ← SPA views/pages
```

## Two Dev Modes

| Mode | Command | What |
|------|---------|------|
| Standalone | `npm run vue:dev <app>` | Vite serves app dir independently — fast, isolated |
| Integrated | `npm run dev` | Astro dev server — all islands work together |

## Path Aliases

| Alias | Resolution | Where used |
|-------|-----------|------------|
| `@pizza` → `<app-root>` | Standalone Vite config (`vite.config.ts`) | Each app's own code |
| `@` → `<app-root>` | Standalone Vite config | Backward compat |
| `@pizza` → `src/vue-apps/pizza-maker/` | `astro.config.mjs` | Astro build |
| `@shared` → `src/vue-apps/shared/` | Both configs | Cross-app shared imports |

## Router Strategy (for SPA apps)

Single router file with auto-detect:

```ts
const history = import.meta.env.PUBLIC_ASTRO
  ? createWebHashHistory()
  : createWebHistory()
```

Standalone mode: no `PUBLIC_ASTRO` env var → `createWebHistory()`
Astro mode: `vite.define` sets `PUBLIC_ASTRO = true` → `createWebHashHistory()`

## Client Rendering

Apps with DOM-heavy deps (Bootstrap JS, etc.) use `client:only="vue"`.
SSR-friendly apps can use `client:load` or `client:visible`.

## Implementation Phases

### Phase 1: Infrastructure
- [x] Create `src/vue-apps/` + subdirs (`shared/components`, `shared/composables`, `shared/utils`)
- [x] Create `scripts/vue-dev.mjs` — runs Vite for a given app
- [x] Add `vue:dev` script to `package.json`
- [x] Add `@pizza`, `@shared` aliases to `astro.config.mjs`
- [x] Add `@pizza`, `@shared` aliases to `tsconfig.json`

### Phase 2: Migrate existing components
- [ ] Move `Counter.vue`, `Slot.vue`, `SplitScreen.vue` → `src/vue-apps/shared/components/`
- [ ] Update `Table2.astro` import path
- [ ] Delete old `src/components/vue/` dir
- [ ] Verify build

### Phase 3: Integrate pizza-maker
- [ ] Copy pizza-maker source → `src/vue-apps/pizza-maker/` (flattened, no inner `src/`)
- [ ] Convert `@/` imports to `@pizza/`
- [ ] Create standalone `vite.config.ts` (aliases: `@` + `@pizza` → app root)
- [ ] Create router with auto-detect history mode
- [ ] Create `AstroWrapper.vue` (imports `App.vue`, initializes Pinia + Router + Bootstrap)
- [ ] Update `main.ts` for standalone mode
- [ ] Create `src/pages/pizza-maker.astro`
- [ ] Verify: `npm run vue:dev pizza-maker` works
- [ ] Verify: `npm run dev` works, island hydrates

### Phase 4+: Shared library + future apps
- [ ] Extract composables from pizza-maker (when patterns emerge)
- [ ] Vue 2 → 3 migration (when started)
