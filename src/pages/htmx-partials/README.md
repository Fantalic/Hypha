# `htmx-partials/` — HTMX Partial HTML Responses

These are HTML fragments served by the server in response to HTMX requests. They are not full pages — just chunks that HTMX swaps into the DOM.

## Contents

- `chart-*.html` — Chart partials (ApexCharts)
- `table-*.html` — Table partials
- `header.html` / `sidebar.html` — Layout partials
- `map-01.html` — Map visualization
- `preloader.html` — Loading spinner
- `node/[option].astro` — Dynamic tree node partial
- `tree/[option].astro` — Dynamic tree partial

HTMX partials use the `hx-get`, `hx-trigger`, and `hx-target` pattern to achieve AJAX navigation without JavaScript.
