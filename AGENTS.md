# react-earth-viewer

## Commands

```sh
npm start          # dev server (Vite, port 5173 by default)
npm run build      # tsc -b && vite build → output in /dist
npm run preview    # preview production build locally
npm test           # vitest (watch mode)
npm run lint       # eslint src/
npm run format     # prettier --write src/
```

## Architecture

- **Vite + React 19 + TypeScript**. No router, no state library — just `useState`/`useEffect` + custom hooks.
- Entry: `src/main.tsx` → `App.tsx` → `Header` + `ImageViewer`.
- `ImageViewer` uses two custom hooks:
  - `useEpicDates` — fetches available dates from `epic.gsfc.nasa.gov/api/natural/all`
  - `useEpicImage` — fetches image data per date from `/api/natural/date/{date}`
- No API key is needed for the NASA EPIC natural endpoint.
- Components: `src/components/`. Hooks: `src/hooks/`. Types: `src/types.ts`.

## SCSS

- Source SCSS is in `src/css/` with partials (`_config.scss`, `_inputs.scss`, `_buttons.scss`).
- `style.min.css` is the checked-in compiled output. **Vite auto-compiles SCSS** — edit the partials and rebuild with `npm run build`.

## Style conventions

- BEM-like naming: `.app__header`, `.components__generate-button`, `.imageviewer__loading`.

## Notable

- Tests live alongside components (`*.test.tsx`). Run `npm test` to execute in watch mode.
- Lint uses ESLint flat config (`eslint.config.js`). Prettier is configured in `.prettierrc`.
- `npm run build` runs `tsc -b` before Vite, so type errors block the build.
- TypeScript is strict (`noUnusedLocals`, `noUnusedParameters`).
