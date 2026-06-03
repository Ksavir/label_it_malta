# Label it

Personalised name labels for every little adventure — marketing site built with Next.js 15 (App Router).

## Stack

- **Next.js 15** (App Router) — static-first, server components by default
- **React 19**
- **Plain JavaScript** (with JSDoc) — no build step for code, no TypeScript runtime overhead
- **CSS Modules + global tokens** — `@layer` cascade, no Tailwind, no CSS-in-JS

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the build
npm run lint
```

## Project structure

```
label_it/
├── app/                        # Next.js App Router
│   ├── layout.js               # Root layout, fonts, masthead, footer
│   ├── page.js                 # Home page composing all sections
│   ├── globals.css             # Design tokens, base, grain layers
│   └── not-found.js            # 404 page
├── components/
│   ├── layout/                 # Masthead, MobileNav, Footer, Grain
│   ├── sections/               # CoverHero, Exhibits, HowPath, Shop,
│   │                           # Configurator, PerfectFor, Letters, FAQ, Outro
│   ├── ui/                     # Reusable primitives (Button, Field, etc.)
│   ├── illustrations/          # Inline SVG stickers
│   └── motion/                 # Reveal client component
├── hooks/                      # Client-side hooks (useReveal, useConfigurator, etc.)
├── lib/                        # Static data + constants (products, reviews, faqs, icons)
├── public/                     # Static assets
├── next.config.mjs
├── jsconfig.json
├── .eslintrc.json
└── package.json
```

## Architecture decisions

- **Server Components by default**. Only client components where state is needed
  (`Masthead`, `Configurator`, `FAQ`, `Reveal`, `CollageParallax`).
- **No barrel files** (`bundle-barrel-imports` from vercel-react-best-practices).
  Imports are explicit and statically analyzable.
- **Static data in `lib/`** (`server-hoist-static-io`): products, reviews, faqs,
  icons. Hoisted to module level so they don't get re-created per request.
- **No inline components inside components** (`rerender-no-inline-components`):
  subcomponents are extracted.
- **Static-first**: no DB calls, no API routes. The site is pre-rendered at build
  time. CMS integration (Sanity, Contentful) is a future iteration.

## Adding a new section

1. Create a component in `components/sections/YourSection.jsx`.
2. If it needs state, add `'use client'` and a hook in `hooks/`.
3. Import and render it in `app/page.js`.
4. Add styles in `app/globals.css` under a `@layer sections` block.

## Deploying

### Vercel (recommended)

1. Push to GitHub.
2. Import the repo in [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js. No config needed.

### Netlify (alternative)

For a static export, add this to `next.config.mjs`:

```js
output: 'export',
```

Then in `package.json`, change `build` to `next build && next export` and deploy the `out/` directory.

## Performance practices

We follow the 70 rules from `vercel-react-best-practices`. Highlights:

- **No waterfalls**: data is hoisted or fetched in parallel (`server-parallel-fetching`).
- **No barrel files**: every import is direct (`bundle-barrel-imports`).
- **Server Components by default** for less JS shipped (`server-serialization`).
- **Functional `setState`** in all hooks (`rerender-functional-setstate`).
- **Passive scroll listeners** for sticky/header behavior (`client-passive-event-listeners`).
- **`content-visibility`** ready for long lists (`rendering-content-visibility`).
- **No inline component definitions** inside render functions (`rerender-no-inline-components`).
- **Static SVG coordinates** kept tight (`rendering-svg-precision`).

## License

Private. © Label it · Malta.
