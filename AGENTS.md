# Agent Instructions

## Commit Rules
- All commits must use the prefix `[AI]` (e.g., `[AI] Clean up template directories`)
- Commit messages should be concise and descriptive

## AI_LOG.md Maintenance
- `AI_LOG.md` is completely rewritten on every commit to contain only the latest session's entry
- Each entry summarizes: what the user asked, and what was done
- Timestamped by date

## Project Context
This is **Hypha** — an Astro-based micro web apps workspace. See `THIS_IS_A_ASTRO_WEB_APP.txt` for the long-term vision.

## Code Conventions
- Avoid adding comments to code unless necessary
- Follow existing patterns and coding style
- Use the existing frameworks (Alpine.js, Vue, Preact, htmx) appropriately
- Delete dead/unused code rather than commenting it out

## Refactoring
- Major refactoring progress is tracked in `REFACTOR_LOG.md`
- Only refactor what is understood — verify imports and usage before deleting
- Keep the user in the loop on decisions

## Bridge Architecture
- **Alpine.js** runs as the global app on every page (initialized in `Layout.astro`)
- **`src/frameworks/bridge/`** contains the cross-framework communication bridge:
  - `bridge.ts` — vanilla JS event bus + reactive store (singleton on `window.__motherBridge`)
  - `alpine.ts` — connects `Alpine.store('mother', ...)` to the bridge
  - `vue.ts` — Vue composables: `useMotherState(key)`, `useMotherEmit()`, `useMotherOn(event, fn)`
  - `preact.ts` — Preact hooks: `useMotherState(key)`, `useMotherEmit()`, `useMotherOn(event, fn)`
- **Props pattern:** `bridge.setState('key', val)` → all subscribers update reactively
- **Emits pattern:** `bridge.emit('event', data)` → listeners fire across frameworks
- Island components in `src/components/mother-islands/` demonstrate cross-framework communication
- Test page at `/mother-test` shows Preact + Vue counters sharing state through Alpine

## Documentation Workflow
- Place README.md files in key directories documenting their purpose and architecture
- `AI_LOG.md` is updated as tasks are completed
- Before deleting any code, check imports/exports across the whole project
- When picking up a task, first read the relevant README and config files to understand conventions
