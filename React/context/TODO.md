# TODO

## Current next steps

- Decide whether to keep the app as a data-stage explorer or add a real map next
- Consider splitting `src/App.tsx` into small components once the user is comfortable with the current structure
- Decide which sizes should truly scale with `--scale-mod` and which should stay fixed
- Decide whether the GIS data should remain curated in `src/data/aacounty.ts` or be loaded from `CodexGIS` exports at build time

## Good beginner exercises

- Extract the watershed list into a `WatershedList` component with props
- Extract the reach watchlist into a `ReachPanel` component with props
- Add a risk threshold filter to hide lower-priority watersheds
- Add a reset control for search, sort, and selected watershed
- Add a small real map or SVG geography stage using county shapes later

## Notes for future sessions

- The user is learning React fundamentals and benefits from concrete, file-based explanations
- Keep explanations tied to the actual code in `my-app` whenever possible
- The current app now intentionally uses real Anne Arundel GIS-derived data from the `CodexGIS` project
- Before wrapping up, update this file and the other context docs if relevant files changed
