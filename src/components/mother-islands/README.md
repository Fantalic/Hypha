# `mother-islands/` — Cross-Framework Demo Islands

These components demonstrate the **Mother Bridge** — a cross-framework communication system that lets Alpine.js, Vue, and Preact components share state and emit events across framework boundaries.

| Component | Framework | Purpose |
|-----------|-----------|---------|
| `PreactCounter.tsx` | Preact | Counter that reads/writes shared bridge state |
| `VueCounter.vue` | Vue 3 | Same counter from Vue, sharing state with Preact |
| `EventLog.vue` | Vue 3 | Listens to bridge events and displays them as a log |

See the test page at `/mother-test` and the bridge implementation at `@frameworks/bridge/`.
