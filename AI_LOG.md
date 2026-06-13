# AI Session Log

## 2026-06-13 — Cross-framework slot system + project rename to Hypha

**What was asked:** Rethink how to make named slots work in Astro for non-Astro components (Vue, Preact, etc.), expanding the bridge system.

**What was done:**
- Extended `bridge/types.ts` + `bridge/bridge.ts` with a `slot` namespace (`set/get/onChange`) using `__slot:` state keys — enables dynamic runtime slot content swapping from any framework
- Added `useSlot(name)` composable to `vue.ts` and `useSlot(name)` hook to `preact.ts`
- Added placeholder comments in all bridge files for future component-reference slot support
- Refactored `SplitScreen.vue` to accept `leftHTML`/`rightHTML` string props with `v-html` instead of native Vue `<slot name="w1/w2">` — also fixed broken `style="{{...}}"` syntax
- Deleted `preact/SplitScreen.tsx` (fragile `[[SLOT]]` string-parsing approach, unused)
- Created `SplitScreenWrapper.astro` — Astro wrapper that receives native named slots, renders via `Astro.slots.render()`, passes HTML strings as props
- Updated `mother-test.astro` with a SplitScreen demo showing Preact + Vue counters in named slots
- Documented both tiers (static Astro wrapper + dynamic bridge slot API) in `bridge/README.md`
- Renamed project to **Hypha** across README.md, package.json, AGENTS.md, Layout.astro, THIS_IS_A_ASTRO_WEB_APP.txt
