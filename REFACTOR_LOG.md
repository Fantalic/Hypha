# Refactor Log — Cleanup & Organization

## Goal
Clean up the chaotic prototype and prepare the project for the planned micro web apps architecture.

## Plan

### Phase 1: Remove Dead Template Directories
- [ ] Determine if `tailadmin-free-tailwind-dashboard-template-main/` can be deleted
- [ ] Determine if `vue-tailwind-admin-dashboard-main/` can be deleted
- [ ] Verify no imports/references point into these directories

### Phase 2: Audit src/ — Remove Dead Code
- [ ] Identify duplicate/overlapping files
- [ ] Remove unused pages, components, and utilities
- [ ] Clean up `src/client-side/` structure (nested duplication)

### Phase 3: Standardize & Organize
- [ ] Organize components by framework consistently
- [ ] Clean up page routing
- [ ] Standardize naming conventions

### Phase 4: Verify Everything Still Works
- [ ] `npm install` clean
- [ ] `npm run build` passes
- [ ] Dev server starts

---

## Progress Log

### 2024-06-13 — Phase 1: Template Directory Analysis

**Both template directories can be deleted**, but there's a catch:

#### Findings

**`tailadmin-free-tailwind-dashboard-template-main/`**
- No code imports reference this directory anywhere in the project
- Its files (CSS, JS, HTML partials) have already been copied into `src/`:
  - `src/components/js/` ← JS files + `satoshi.css`, `style.css`
  - `src/pages/partials/` ← HTML partials (header, sidebar, charts, tables)
  - `src/pages/us-aea-en.js` ← copied
- **BUT:** The images (`src/images/` in template) and fonts (`src/fonts/`) were **NOT** copied to our `public/`
  - Pages reference `./images/...` extensively (logos, user photos, brands, products, etc.) — these will be broken 404s
  - Font CSS references Satoshi font files — also missing

**`vue-tailwind-admin-dashboard-main/`**
- No code imports reference this directory
- None of its Vue components were directly reused in our `src/` (our Vue components are minimal test/demo ones)
- Same image/font situation: assets exist in template but not in our project

### Phase 1: Completed ✅
- Copied images → `public/images/`
- Copied Satoshi fonts → `src/components/js/fonts/`
- Copied icon SVGs → `src/components/js/images/icon/`
- Deleted both template directories
- Cleaned up `.gitignore` (removed `public` and template entries)

### Phase 2: Completed ✅
- `src/client-side/` — analyzed, confirmed completely unused (no imports, broken `~` alias), deleted
- Build verified: `npx astro build` succeeds after cleanup

### Phase 3: Vue App Integration System ✅
- Created `src/vue-apps/` architecture: each app gets its own directory with standalone dev capability
- Created `scripts/vue-dev.mjs` — `npm run vue:dev <app>` runs Vite for an app independently
- Configured path aliases (`@pizza`, `@shared`) for clean imports
- Migrated existing Vue components from `src/components/vue/` → `src/vue-apps/shared/components/`
- Integrated pizza-maker as first vue-app:
  - Source copied and flattened into `src/vue-apps/pizza-maker/`
  - `@/` imports converted to `@pizza/` (standalone Vite config has both aliases)
  - Router auto-detects hash mode for Astro, history mode for standalone
  - `AstroWrapper.vue` handles Pinia + Router + Bootstrap setup for island mode
  - Accessible at `/pizza-maker` in Astro
- Build verified: `npx astro build` succeeds

### Current State
Project now has a clean foundation with Vue app integration:
- Templates deleted, assets migrated to `public/` and `src/components/js/`
- Dead `client-side/` code removed
- Vue app system established — apps live in `src/vue-apps/`, independently developable
- pizza-maker integrated as first vue-app at `/pizza-maker`
- Build compiles successfully

### Phase 4: Mother App Layout State — Step 1 ✅
- **Goal:** Move page layout state (`sidebarToggle`, `darkMode`) from per-page `x-data` into `$store.mother.*`
- **Done:**
  - `sidebarToggle` and `darkMode` added to mother store in `src/mother/alpine.ts` with localStorage persistence
  - `Sidebar.astro` and `Header.astro` components read from `$store.mother.*`
  - All 6 pages (index, pizza-maker, profile, settings, signin, signup) updated — old `x-data`/`x-init` patterns removed
  - Build verified: `npm run build` succeeds
