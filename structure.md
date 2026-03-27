# Project Structure

## Overview

**IconMotion** is an animated icon library built with React, showcasing 300+ Material Symbols icons with 15 GSAP-powered animations. Users can browse, search, filter, customize (speed & weight), preview animations on hover, and copy ready-to-use React component code.

## Tech Stack

| Tool | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 7** | Build tooling & dev server |
| **Tailwind CSS 4** | Utility-first styling (via `@tailwindcss/vite` plugin) |
| **GSAP 3** | Animation engine for all icon animations |
| **TypeScript 5** | Type safety |
| **clsx + tailwind-merge** | Conditional class name merging (`cn` utility) |
| **vite-plugin-singlefile** | Bundles the entire build into a single HTML file |

## File Tree

```
├── index.html                  # HTML entry point (loads Material Symbols & Inter font)
├── package.json                # Dependencies & scripts (dev, build, preview)
├── tsconfig.json               # TypeScript config (strict, path alias @/ → src/)
├── vite.config.ts              # Vite config (React, Tailwind, singlefile plugins, @ alias)
└── src/
    ├── main.tsx                # React root — mounts <App /> into #root
    ├── App.tsx                 # Main page: hero, search, category filter, icon grid
    ├── index.css               # Global styles, Tailwind import, scrollbar & range input theming
    ├── components/
    │   └── IconCard.tsx        # Individual icon card with animation preview, controls & code export
    ├── data/
    │   └── icons.ts            # Icon dataset (300+ entries) & category list
    └── utils/
        └── cn.ts               # clsx + tailwind-merge helper
```

## Architecture

### Data Flow

```
icons.ts (static data)
    ↓
App.tsx (search + category filter → filteredIcons)
    ↓
IconCard.tsx (per-icon animation, controls, code generation)
```

### `src/data/icons.ts`

Defines the `IconData` interface and exports:

- **`icons`** — array of 300+ icon entries, each with `name`, `icon` (Material Symbol identifier), `animation` (default animation name), and `category`.
- **`categories`** — derived unique category list (Navigation, Actions, Communication, Content, Social, Media, Device, Weather, Business, Settings, Places, Education, Health, Misc).

### `src/App.tsx`

The single-page application layout:

1. **Hero section** — Logo with GSAP entrance animation (elastic scale-in), title, subtitle, stats bar.
2. **Search bar** — Filters icons by name, icon identifier, or animation name.
3. **Category pills** — Toggleable filter buttons with counts, derived from the icon dataset.
4. **Icon grid** — Responsive CSS grid rendering `<IconCard>` for each filtered icon.
5. **Footer** — Branding and tech credits.

State: `searchQuery`, `selectedCategory`. Filtering is memoized via `useMemo`.

### `src/components/IconCard.tsx`

Each card is self-contained with its own state and animation logic:

- **Animation engine** — A `Record<string, (el, speed) => Timeline | Tween>` map defines 15 animations: `rotate`, `bounce`, `shake`, `pulse`, `flip`, `swing`, `rubberBand`, `tada`, `wobble`, `jello`, `heartBeat`, `flash`, `fadeInOut`, `zoomIn`, `slideUp`.
- **Animation selector** — Each card offers 5 animation choices (its default + 4 others) via a grid of small buttons.
- **Controls** — Speed slider (0.5×–3×) and weight/thickness slider (100–700) adjust the animation and icon rendering in real time.
- **Code export** — "Copy Code" generates a self-contained React component snippet with the selected animation, speed, and weight baked in, then copies it to the clipboard.
- **Preview** — Hovering on the icon triggers the selected animation at the configured speed.

### `src/utils/cn.ts`

Thin wrapper combining `clsx` (conditional classes) and `tailwind-merge` (deduplication of Tailwind utilities). Currently not used by any component but available for future use.

## Scripts

```bash
npm run dev      # Start Vite dev server
npm run build    # Production build (outputs single HTML file)
npm run preview  # Preview the production build locally
```

## Key Design Decisions

- **Single-file output** — `vite-plugin-singlefile` inlines all JS/CSS into one HTML file for easy sharing and deployment.
- **No routing** — The app is a single page; no router is needed.
- **GSAP over CSS animations** — GSAP provides fine-grained timeline control, dynamic speed adjustment, and programmatic chaining that CSS `@keyframes` can't easily replicate.
- **Static icon data** — All icons are defined in a plain TypeScript array rather than fetched from an API, keeping the app fully self-contained.
- **Path alias** — `@/` maps to `src/` for cleaner imports (configured in both `tsconfig.json` and `vite.config.ts`).
