# Performance Optimization Plan

## Current Bottlenecks

### 1. Bloat on every page (Phase 1 — immediate fix)
All 5 pages that use `<Layout>` import `index.js` which bundles:
- ApexCharts ~150KB gzipped
- jsvectormap ~50KB
- flatpickr ~20KB
- All charts/map init code

Only `index.astro` (main dashboard) actually uses charts + map. Profile, pizza-maker, signin, signup, settings import them for nothing.

### 2. CSS loaded via JS (Phase 1 fix)
`index.js` imports TailAdmin CSS via JS side-effect imports. Moving CSS to `<link>` in `<head>` means CSS starts loading immediately (no JS dependency).

### 3. Alpine duplication (Phase 2)
Alpine imported in 5+ separate `<script>` blocks (Layout, index.js, Table, Table2, TableTreeNode). Each creates a separate bundle entry.

### 4. Font overload (Phase 3)
`satoshi.css` declares all 10 font weights (40+ files, 2.1MB). Only 2-3 weights actually used.

## Execution Phases

### Phase 1 — Stop loading what isn't used
- Move TailAdmin CSS (satoshi.css, style.css) into Layout.astro's `<script>` block as imports
- Register `@alpinejs/persist` plugin in Layout.astro's `<script>` block
- Remove `import * as comp` from profile, pizza-maker, signin, signup, settings
- Keep `import * as comp` on index.astro (it uses charts + map)

### Phase 2 — Consolidate Alpine registrations ✅
- Removed dead Alpine import + unused `init()` from `TableTreeNode.astro`
- Still pending: consolidate `Alpine.data()` calls into Layout or shared module (marginal benefit, low priority)

### Phase 3 — Prune fonts ✅
- Reduced from 10 weights (30 files, ~2.1MB) to 3 weights (6 files, ~175KB): Regular 400, Medium 500, Bold 700
- Removed .ttf references (woff2 + woff only)
