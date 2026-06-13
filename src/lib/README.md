# `lib/` — Shared Utilities

Shared TypeScript modules used across the project.

| File | Purpose |
|------|---------|
| `types.ts` | Common TypeScript types and interfaces |
| `utils.ts` | Utility functions (e.g., `generateRandomProducts`) |
| `fakeDB.ts` | In-memory mock database and tree data for demos |

Import via the `@lib/` alias: `import { getNode } from '@lib/fakeDB'`
