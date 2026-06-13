# Agent Instructions

## Commit Rules
- All commits must use the prefix `[AI]` (e.g., `[AI] Clean up template directories`)
- Commit messages should be concise and descriptive

## AI_LOG.md Maintenance
- `AI_LOG.md` is updated as tasks are completed — each entry summarizes: what the user asked, and what was done
- Entries are timestamped by date
- Keeps a running history of all sessions for continuity

## Project Context
This is an Astro-based micro web apps workspace. See `THIS_IS_A_ASTRO_WEB_APP.txt` for the long-term vision.

## Code Conventions
- Avoid adding comments to code unless necessary
- Follow existing patterns and coding style
- Use the existing frameworks (Alpine.js, Vue, Preact, htmx) appropriately
- Delete dead/unused code rather than commenting it out

## Refactoring
- Major refactoring progress is tracked in `REFACTOR_LOG.md`
- Only refactor what is understood — verify imports and usage before deleting
- Keep the user in the loop on decisions
