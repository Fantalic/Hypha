# AI Task Log

## 2024-06-13

### 1. Project Setup & Legal Foundation
- **Task:** Rewrite README, organize project for GitHub, add LICENSE
- **Done:** Created LICENSE (MIT, owner Fantalic), rewrote README with project vision and template credits

### 2. Cleanup Phase 1 — Remove Template Directories
- **Task:** Investigate if template repos can be deleted, clean up the prototype
- **Done:** Copied missing assets (images, fonts), deleted both template directories, cleaned .gitignore

### 3. Workflow Rules
- **Task:** Set up commit prefix [AI], create AGENTS.md with rules, log tasks in AI_LOG.md
- **Done:** AGENTS.md created, commit convention established, this log created

### 4. Cleanup Phase 2 — Remove Dead client-side Code
- **Task:** Check the project organization and remove unused code
- **Done:** Analyzed `src/client-side/` — confirmed entirely dead (no external imports, broken internal imports). Deleted the whole directory.
- **Build verified:** Project builds and runs successfully after cleanup.

### 5. Profile Page — Made Our Own
- **Task:** Take profile page design, remove creator content, keep design, integrate legally
- **Done:** Replaced "Danish Heilium" / "Ui/Ux Designer" with "Fantalic" / "Developer", replaced lorem ipsum with project-relevant description, removed social media follow section (unused placeholder). Design and layout preserved.

## 2026-06-13

### 6. Vue App Integration System
- **Task:** Design and implement a Vue app integration system where Vue components/SPAs can be hosted by Astro as islands, with independent dev capability
- **Done:**
  - Created `VUE_APP_PLAN.md` with full architecture documentation
  - Created `src/vue-apps/` system: `shared/components/`, `shared/composables/`, `shared/utils/`
  - Created `scripts/vue-dev.mjs` — standalone dev launcher for any vue-app
  - Added `vue:dev` script to `package.json`
  - Configured path aliases (`@pizza`, `@shared`) in `astro.config.mjs` and `tsconfig.json`
  - Migrated existing Vue components (`Counter`, `Slot`, `SplitScreen`) → `src/vue-apps/shared/components/`
  - Integrated pizza-maker as first vue-app: copied source, converted `@/` → `@pizza/`, created `AstroWrapper.vue` with Pinia+Router+Bootstrap setup
  - Created `src/pages/pizza-maker.astro` island page with `client:only="vue"`
  - Router auto-detects hash/history mode based on `PUBLIC_ASTRO` env
  - Both dev modes verified: `npm run vue:dev pizza-maker` and `npm run dev`
  - Standalone dev script fixed for cross-platform (Windows/Unix)
  - Added menu entry in sidebar → "Pizza Maker" under OTHERS section, links to `/pizza-maker`
  - Pizza maker page uses full TailAdmin layout (sidebar + header + content area)
  - Installed dependencies: `pinia`, `vue-router@4`, `bootstrap@5`, `sass-embedded`

### 7. Performance Phase 1 — Remove per-page JS/CSS Bloat + Alpine Flash Prevention
- **Task:** Optimize page load performance by removing unnecessary JS/CSS, preventing Alpine flash, adding timing instrumentation
- **Done:**
  - Removed inline preloader from `src/pages/index.astro`
  - Added global `[x-cloak]` CSS in Layout.astro + `x-cloak` on all 19 `x-show` elements
  - Moved TailAdmin CSS + `@alpinejs/persist` from per-page `index.js` to Layout.astro
  - Removed `import * as comp` from 5 non-dashboard pages
  - Gutted `index.js` — removed Alpine, persist, CSS imports
  - Added perf instrumentation: server meta tag, Alpine init timing, `/api/hello` endpoint
  - **Build OOM diagnosis:** `astro check` before `astro build` was cause, not our changes
  - Prod timing: ~9.5s round-trip (vs 22s dev)

### 8. Performance Phase 2/3 — Remove dead Alpine code + Prune fonts + Fix build script
- **Task:** Consolidate Alpine registrations, remove unused font weights, fix build OOM
- **Done:**
  - Removed dead Alpine import + unused `init()` function from `src/components/TableTreeNode.astro`
  - Fixed build script: split `astro check` out of `build` into separate `check` script — prevents OOM during builds
  - Pruned Satoshi fonts from 10 weights (30 font files, ~2.1MB) to 3 weights (6 files, ~175KB): Regular 400, Medium 500, Bold 700
  - Removed unused Light (300), Light Italic, Italic (400), Medium Italic, Bold Italic, Black (900), Black Italic
  - Removed .ttf references (woff2 + woff covers all modern browsers)
  - Build verified: `npm run build` completes in 6.33s with 4GB heap
