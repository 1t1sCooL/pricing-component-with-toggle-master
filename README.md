# Frontend Mentor - Pricing component with toggle solution

This is a solution to the [Pricing component with toggle challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/pricing-component-with-toggle-8vPwRMIC). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Development](#development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- Control the toggle with both their mouse/trackpad and their keyboard

### Screenshot

| Desktop — monthly                                    | Desktop — annually                                     |
| ---------------------------------------------------- | ------------------------------------------------------ |
| ![Desktop monthly](./screenshot-desktop-monthly.webp) | ![Desktop annually](./screenshot-desktop-annually.webp) |

| Mobile — monthly                                   | Mobile — annually                                    |
| -------------------------------------------------- | ---------------------------------------------------- |
| ![Mobile monthly](./screenshot-mobile-monthly.webp) | ![Mobile annually](./screenshot-mobile-annually.webp) |

### Links

- Solution URL: [Vercel](https://pricing-component-with-toggle-maste-nu.vercel.app/)
- Live Site URL: [mmalabugin.ru/PricingComponentWithToggle](https://mmalabugin.ru/PricingComponentWithToggle/)

## My process

### Built with

- **[Inferno 10](https://www.infernojs.org/)** — this challenge's new framework: a React-like virtual DOM library tuned for speed. The runtime is ~9 kB gzip, and the JSX is compiled by [`babel-plugin-inferno`](https://github.com/infernojs/babel-plugin-inferno) into `newVNode(flags, tag, className, children, childFlags)` calls: the element type and the shape of its children are decided at build time, so the diff never has to guess or normalise children at runtime.
- **A 30-line Vite plugin instead of a framework preset.** Vite 8 compiles TSX with Oxc, which only knows React's JSX transform. `config/vite-plugin-inferno.ts` runs first (`enforce: 'pre'`), strips types with `@babel/preset-typescript` and applies the Inferno plugin with automatic imports; Oxc is told to skip `.tsx`. The same plugin is shared by `vite.config.ts` and `vitest.config.ts`.
- **Prerender + hydration.** `vite build --ssr` bundles `entry-server.tsx`, `scripts/prerender.mjs` calls `renderToString` from `inferno-server` and injects the markup into `dist/index.html`. On the client `hydrate()` from `inferno-hydrate` adopts those DOM nodes instead of re-creating them, so the page is complete before JavaScript runs.
- **One stateful node.** Inferno has no hooks, so state lives in a single class component — the `PricingTable` widget holds the billing period. Everything else is a functional component (`const X = () => …`) and every decision is a pure function in a model file: `toggleBillingPeriod`, `priceOf`, `formatPrice`.
- **FSD.**
  - `shared` — price formatting, the `Switch` UI primitive, test helpers
  - `entities/plan` — plan types and data, `priceOf`, `PlanCard`
  - `features/billing-period` — the period model and `BillingToggle` (labels + switch)
  - `widgets` — `pricing-table` (state owner), `site-footer`
  - `pages/pricing`, `app` (hydration entry, prerender entry, global styles)
- **Accessibility.** The toggle is a `button role="switch"` labelled by the “Monthly” text, with `aria-checked`, so it works with mouse, Tab + Space/Enter and screen readers. Each plan is an `article` named by its `h2`, prices have visually hidden “per month / per year” text, and the “Learn More” buttons are described by the plan name. Landmarks: `main` + `footer` outside of it.
- **Pixel matching by measurement.** Text rows, dividers, card edges, the toggle and the background SVG offsets were measured in the JPG designs and Playwright screenshots with Pillow. Font sizes were derived from Montserrat's glyph metrics (e.g. the price is 72 px with −2.2 px tracking). Desktop matches within 1 px for both periods, mobile within 1 px down to the last card; the mobile background offset was found by correlating the line art of the desktop and mobile designs. Hover colours come from the active-states design.
- **Performance.** ~16 kB gzip for HTML + CSS + JS plus a 14 kB font. Montserrat is instanced at weight 700 and subset to Latin‑1 (one woff2, `preload` + `font-display: optional`). Both background SVGs are inlined into the CSS by Vite. Hashed assets are cached as immutable in nginx and on Vercel.
- **Motion that stays cheap.** Cards lift on hover (only on devices with real hover) and their stronger shadow is a pre-rendered `::after` layer whose `opacity` fades in — no `box-shadow` repaint per frame. The “Learn More” gradient can't be transitioned, so it lives on a `::before` layer that fades out to the outlined hover state; buttons press in on `:active`. The switch knob moves with a springy easing and stretches while pressed. After the first toggle the new prices slide in: the amount `<span>` is keyed by the period, so Inferno re-creates it and the CSS animation replays; the prerendered page never animates on load.
- Desktop-first CSS with `em` media queries, logical properties, `rem` sizes, and transitions only inside `@media (prefers-reduced-motion: no-preference)` — a unit test parses every stylesheet and fails if a `transition`/`animation` appears outside that query.
- **Tests:** Vitest 5 in three projects — `unit` (node: models, data, price formatting, the Vite plugin itself, `index.html` font/placeholder checks), `components` (happy-dom + Testing Library: every component, an integration test of the whole toggle flow by mouse and keyboard, and SSR → hydrate → click) and `prerender` (node: the real `renderToString` output injected into `index.html`). 84 tests, plus ESLint and `tsc --noEmit`.

### What I learned

- **Inferno 10 renamed its vnode factories.** Compiled code now calls `newVNode` / `newComponentVNode` (formerly `createVNode`), and `babel-plugin-inferno` 10 requires Babel 8.
- **Flags instead of runtime checks.** In `newVNode(1, "p", "a", text)` the `1` is `VNodeFlags.HtmlElement`; static className and child shape are passed positionally, which is why Inferno can patch so quickly.
- **Event delegation.** `onClick` is attached once at the document level and dispatched by Inferno, so a list of cards costs no extra listeners; `linkEvent` exists for passing data without closures.
- **Inferno picks dev/prod builds by `NODE_ENV`.** Vite replaces it in the client bundle, but a plain Node prerender script has to set `NODE_ENV=production` itself to avoid the development build.
- **Rolldown vs Babel source map types.** Babel types its map as deeply readonly; returning the map as a JSON string satisfies Rolldown's `SourceMapInput` without casts.

### Continued development

- Animate the price change (inside `prefers-reduced-motion: no-preference`).
- Remember the chosen period in the URL (`?billing=annually`) and prerender both variants.

### Useful resources

- [Inferno docs](https://www.infernojs.org/docs/guides/getting-started) and [`babel-plugin-inferno`](https://github.com/infernojs/babel-plugin-inferno).
- [Vite: plugin API](https://vite.dev/guide/api-plugin) and [SSR](https://vite.dev/guide/ssr).
- [WAI-ARIA APG: Switch pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/).
- [Feature-Sliced Design](https://feature-sliced.design/).

## Development

```bash
npm install
npm run dev          # Vite dev server
npm test             # vitest: unit + components + prerender
npm run lint         # eslint
npm run typecheck    # tsc --noEmit
npm run build        # client + SSR build, prerender → dist
```

Deploy convention: `main` targets **Vercel** (`base` commented out in `vite.config.ts`). The `deploy` branch sets `base: '/PricingComponentWithToggle/'`; Jenkins builds that branch into an nginx image (Docker Hub `1t1scool/pricing-component-with-toggle-master`) and Kubernetes serves it at `mmalabugin.ru/PricingComponentWithToggle/`.

## Author

- Website - [mmalabugin.ru](https://mmalabugin.ru/)
- Frontend Mentor - [@1t1sCooL](https://www.frontendmentor.io/profile/1t1sCooL)
- Twitter - [@vi_el_mar](https://www.twitter.com/vi_el_mar)
- Telegram - [@ItIsCooL](https://t.me/ItIsCooL)
