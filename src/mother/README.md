# Mother App — Cross-Framework Communication Bridge

The mother app enables reactive communication between Alpine.js, Vue, and Preact components **across framework boundaries**.

## Architecture

```
Alpine (Mother) ←→ bridge.ts ←→ Vue Islands
                           ←→ Preact Islands
```

All frameworks talk to the same `window.__motherBridge` singleton — no framework imports another.

## The Bridge (`bridge.ts`)

A vanilla JS reactive store + event bus:

| Method | Purpose | Analogy |
|--------|---------|---------|
| `getState(key)` | Read shared state | Vue prop |
| `setState(key, val)` | Write shared state | Vue prop update |
| `subscribe(key, fn)` | React to state changes | Vue `watch` |
| `emit(event, data)` | Fire an event | Vue `$emit` |
| `on(event, fn)` | Listen for events | Vue `@event` |

## Framework Bindings

### Alpine — `alpine.ts`
Connected in `Layout.astro` via `alpine:init`:
- `$store.mother.count` — reads/writes bridge state
- `motherEmit(event, data)` — emits events

### Vue — `vue.ts`
```ts
import { useMotherState, useMotherEmit } from '../../mother/vue'
const count = useMotherState('count')       // reactive Ref
const emit = useMotherEmit()                  // emit function
```
Also: `useMotherOn(event, fn)` — listen to events from other frameworks.

### Preact — `preact.ts`
```ts
import { useMotherState, useMotherEmit } from '../../mother/preact'
const [count, setCount] = useMotherState('count')  // [value, setter]
const emit = useMotherEmit()
```
Also: `useMotherOn(event, fn)` — listen to events.

## Files

| File | Purpose |
|------|---------|
| `bridge.ts` | Core singleton: event bus + reactive store |
| `types.ts` | Shared TypeScript types |
| `alpine.ts` | Alpine.store connector, initialized in Layout.astro |
| `vue.ts` | Vue composables (`useMotherState`, `useMotherEmit`, `useMotherOn`) |
| `preact.ts` | Preact hooks (same API as Vue composables) |
| `README.md` | This file |
