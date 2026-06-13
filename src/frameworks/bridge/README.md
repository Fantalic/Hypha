# Bridge — Cross-Framework Communication

The bridge enables reactive communication between Alpine.js, Vue, and Preact components **across framework boundaries**.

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
import { useMotherState, useMotherEmit, useSlot } from '@frameworks/bridge/vue'
const count = useMotherState('count')       // reactive Ref
const emit = useMotherEmit()                  // emit function
const leftSlot = useSlot('panel-left')        // reactive HTML string Ref
```
Also: `useMotherOn(event, fn)` — listen to events from other frameworks.

### Preact — `preact.ts`
```ts
import { useMotherState, useMotherEmit, useSlot } from '@frameworks/bridge/preact'
const [count, setCount] = useMotherState('count')  // [value, setter]
const emit = useMotherEmit()
const [leftSlot, setLeftSlot] = useSlot('panel-left')  // HTML string + setter
```
Also: `useMotherOn(event, fn)` — listen to events.

## Slot System — Cross-Framework Content Projection

The bridge supports two tiers of slot/content projection:

### Tier 1 — Static slot delivery (Astro → Framework at build time)

Use Astro's native named slots and an Astro wrapper component to render slot
content to HTML strings at build time, then pass them as props to a framework
component:

```astro
---
// SplitScreenWrapper.astro — receives Astro named slots
import VueSplitScreen from '@shared/components/SplitScreen.vue'
const leftHTML = await Astro.slots.render('left')
const rightHTML = await Astro.slots.render('right')
---
<VueSplitScreen leftHTML={leftHTML} rightHTML={rightHTML} client:load />
```

Consumed in any `.astro` page:
```astro
<SplitScreenWrapper xl={30}>
  <div slot="left">
    <h2>Left content</h2>
    <PreactCounter client:load />
  </div>
  <div slot="right">
    <h2>Right content</h2>
    <VueCounter client:load />
  </div>
</SplitScreenWrapper>
```

The framework component receives the rendered HTML via string props and places
it with `v-html` (Vue) or `dangerouslySetInnerHTML` (Preact).

### Tier 2 — Dynamic runtime slot swapping (via Bridge)

For live content changes across frameworks, use the bridge's `slot` API:

```ts
bridge.slot.set('panel-left', '<div>New content</div>')
bridge.slot.get('panel-left')
bridge.slot.onChange('panel-left', (html) => { ... })
```

The `useSlot` hook/composable in Vue and Preact subscribes to these changes
reactively:
```ts
// Vue
const panelLeft = useSlot('panel-left')
panelLeft.value = '<div>Updated from Vue</div>'

// Preact
const [panelLeft, setPanelLeft] = useSlot('panel-left')
setPanelLeft('<div>Updated from Preact</div>')
```

### Limitations

- **HTML strings only** — slot content is raw HTML, not live framework components.
  Framework islands referenced inside slot content hydrate independently (Astro's
  partial hydration handles this), but the slot content itself cannot contain
  reactive framework state after initial render.
- **`FUTURE: Component references`** — The bridge has reserved method stubs
  (`slot.setComponent(name, factory)`) in its types and implementations.
  These will enable registering actual framework component factories for
  dynamic mounting, overcoming the HTML-string limitation.

## Files

## Files

| File | Purpose |
|------|---------|
| `bridge.ts` | Core singleton: event bus + reactive store + slot registry |
| `types.ts` | Shared TypeScript types (MotherBridge, SlotRegistry) |
| `alpine.ts` | Alpine.store connector, initialized in Layout.astro |
| `vue.ts` | Vue composables (`useMotherState`, `useMotherEmit`, `useMotherOn`, `useSlot`) |
| `preact.ts` | Preact hooks (same API as Vue composables + `useSlot`) |
| `README.md` | This file |
