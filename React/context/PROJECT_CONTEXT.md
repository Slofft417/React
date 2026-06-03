# Project Context

Project name: `React/my-app`

Project type:

- Vite app
- React with TypeScript
- Beginner learning project

Current goal:

- Learn how React components, JSX, state, events, and CSS work together
- Use real Anne Arundel County GIS-derived data from `CodexGIS` inside the React app
- Keep examples concrete, inspectable, and tied to actual project files

Current app shape:

- Entry point: `src/main.tsx`
- Main component: `src/App.tsx`
- App-level styles: `src/App.css`
- Global styles and variables: `src/index.css`
- GIS sample data module: `src/data/aacounty.ts`

Current UI behavior:

- The app is now a barebones but functional GIS-style explorer driven by county analysis output
- Users can search watersheds by name, code, basin, or letter
- Users can sort watershed records by flood risk, acreage, or stream count
- Clicking a watershed updates the detail panel and the reach watchlist
- CSS still uses a `--scale-mod` custom property for scalable sizing

Important implementation notes:

- `src/main.tsx` mounts `<App />` into the `#root` element
- `src/App.tsx` now acts as a single-file county watershed explorer with search, sorting, selection, and detail rendering
- `src/App.css` uses valid `calc(... * var(--scale-mod))` syntax for CSS variable scaling
- `src/index.css` defines `--scale-mod: 1` in `:root` and applies the current GIS visual theme
- `src/data/aacounty.ts` contains a curated subset of records derived from:
  - `CodexGIS/aacounty_analysis_output/analysis_summary.json`
  - `CodexGIS/aacounty_analysis_output/flood_risk_enriched.csv`
  - `CodexGIS/aacounty_analysis_output/reaches_enriched.csv`
  - `CodexGIS/aacounty_analysis_output/watersheds_enriched.csv`
- The app is still a learning environment, but it is no longer just a toy starter layout

Current learning topics already covered:

- JSX structure
- `useState`
- `onClick`
- conditional rendering
- state-driven filtering and sorting
- state-driven selection and detail views
- CSS classes vs parent layout
- CSS custom properties
- `calc(...)` with `var(...)`
- importing structured local data into a React app

Known rough edges:

- `src/App.tsx` is intentionally still monolithic for teaching purposes and could later be split into components
- The "watershed matrix" is a data-stage grid, not a true geographic map
- The data module is curated and static; it is not yet reading live files at runtime
- There is no real map library wired in yet

Relevant files to check before making changes:

- `React/my-app/src/App.tsx`
- `React/my-app/src/App.css`
- `React/my-app/src/index.css`
- `React/my-app/src/data/aacounty.ts`
- `React/my-app/src/main.tsx`
- `React/my-app/package.json`

How to resume:

1. Read this file.
2. Read `TODO.md`.
3. Inspect the current contents of `src/App.tsx`, `src/App.css`, `src/index.css`, and `src/data/aacounty.ts`.
4. Preserve the project as a learning environment unless the user asks to turn it into a more structured GIS application.
