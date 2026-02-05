
# DemoTime Theme Builder

A small visual theme builder for DemoTime slides — built with React, TypeScript
and Vite. It provides a live preview and a set of controls that let you create,
tweak, and export presentation themes (colors, spacing, typography, assets and
custom CSS).

Key goals:
- Make theme token editing fast with a live preview
- Provide reusable presets and exportable theme packages
- Offer panels for assets, layout, and custom CSS to speed iteration

Built with: React, TypeScript, Vite, Zustand (state), Radix UI primitives.

Features
- Live preview frame with light/dark variants
- Theme token controls (colors, spacing, fonts)
- Asset manager for images and background media
- Custom CSS editor and export to ZIP/CSS
- Presets and theme import/export

Quick start

1. Install dependencies

```bash
npm install
```

2. Start the dev server

```bash
npm run dev
```

3. Open http://localhost:5173 and interact with the builder UI.

Available scripts
- `npm run dev` — run Vite dev server
- `npm run build` — build the app (`tsc -b && vite build`)
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

How to use the app (overview)
- Theme Manager: create, edit, and switch theme presets.
- Layout Builder: compose slide layouts and adjust spacing.
- Asset Manager: upload and organize images used by slides.
- Custom CSS: add arbitrary CSS and preview it live.
- Export: generate a ZIP or standalone CSS for distribution.

Code pointers
- Main entry: `src/main.tsx`
- Theme state: `src/store/themeStore.ts`
- CSS generator: `src/generators/cssGenerator.ts`
- Export helper: `src/utils/exportTheme.ts`

Contributing
- Open an issue or PR. Run the dev server and make changes in `src/`.
- Follow existing code style and run `npm run lint` before creating a PR.

License
- MIT

