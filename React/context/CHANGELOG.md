# Changelog

## 2026-06-03

- Created the `React/context` handoff folder for durable project resumes.
- Added `README.md`, `PROJECT_CONTEXT.md`, `TODO.md`, and `CHANGELOG.md` to capture project state and update rules.
- Scaffolded `React/my-app` as a Vite React TypeScript app.
- Customized `src/App.tsx` from the default starter:
  - added a `name` value rendered in the heading
  - kept the original counter button
  - added a second interactive button that changes classes and text based on click count
- Updated `src/App.css` to support the experimental moving button with `.normal` and `.moved`.
- Added and fixed CSS scaling with `--scale-mod`:
  - declared the variable in `src/index.css`
  - converted invalid inline multiplication syntax to valid `calc(...)` usage
  - applied scaling to both app-level and global CSS values
- Replaced the placeholder learning layout with a barebones functional GIS-style React app:
  - added real Anne Arundel County watershed and reach data in `src/data/aacounty.ts`
  - rebuilt `src/App.tsx` into a searchable, sortable watershed explorer
  - added selected-watershed details and a reach watchlist tied to real `CodexGIS` outputs
  - rebuilt `src/App.css` and `src/index.css` for the new GIS workstation layout and theme
- Verified the updated app with `npx tsc --noEmit`.
- Verified the production bundle with `npm run build` after rerunning outside the sandbox because Vite hit an in-sandbox Windows `spawn EPERM` restriction.

## Update Rule

Whenever a meaningful project file changes, append a dated note here before ending the session.
