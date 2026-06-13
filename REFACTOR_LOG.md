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

### Phase 2: Duplicate Code Detected
- `src/client-side/` has **duplicated directory structure**:
  - `src/client-side/apiFunctions.ts` + `src/client-side/core/api/apiFunctions.ts`
  - `src/client-side/apiRequestParams.ts` + `src/client-side/core/api/apiRequestParams.ts`
  - Same for `apiRequestValidation.ts`, `APIControl.ts`, `index.ts`, `requestQuery.ts`, `types/`
  - Need to analyze imports to determine which is actually used
