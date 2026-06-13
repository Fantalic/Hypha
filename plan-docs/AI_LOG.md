# AI Task Log

## 2026-06-13

### Full Project Restructure
- **Task:** Clean up project structure for use as a multi-framework template, add READMEs to every folder, switch all imports to path aliases
- **Done:**
  - `src/components/` → organized by framework: `astro/`, `preact/`, `mother-islands/`
  - `src/mother/` → `src/frameworks/bridge/` (clearer: cross-framework communication bridge)
  - `src/components/js/` split → `src/vendor/tailadmin/` (JS/CSS) + `public/fonts/` (fonts)
  - `src/integrations/` + `src/plugins/` → `src/frameworks/` (alpine/directives/, vue/, client-app.ts)
  - `src/pages/partials/` → `src/pages/htmx-partials/` (clarifies HTMX purpose)
  - `src/types.ts`, `src/utils.ts`, `src/fakeDB.ts` → `src/lib/`
  - Root plan docs → `plan-docs/`
  - Added path aliases (`@components`, `@frameworks`, `@lib`, `@vendor`, `@layouts`, `@pages`) to tsconfig.json + astro.config.mjs
  - Updated all imports across 20+ files to use aliases
  - Wrote README.md for every directory (22 READMEs total)
  - Updated root README.md to reflect new structure
  - Updated AGENTS.md for bridge architecture
  - **Build verified:** `npm run build` succeeds (server + client bundles)
