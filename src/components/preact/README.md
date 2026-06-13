# `preact/` — Preact Component Islands

Preact is a lightweight React-compatible framework (3kB). Components here are **islands** — they hydrate independently on the client.

## Usage

Import in any `.astro` page and use with a `client:*` directive:

```astro
---
import Counter from '@components/preact/Counter.tsx'
---
<Counter client:load />
```

## Available Components

| Component | Description |
|-----------|-------------|
| `Counter.tsx` | Simple counter demo |
| `StatsCards.tsx` | Dashboard stats cards (4 cards with dynamic arrows) |
| `RootNode.tsx` | Tree node component for hierarchical data |
| `SplitScreen.tsx` | Split-screen layout component |
