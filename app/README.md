# Race to Care With Jenn app

Vite, React 18, and TypeScript app for the pet-sitter site. It lives in `app/` and does not replace the static site at the repository root. Merging this folder does not change what the live site serves.

Commands below are run from `app/`.

## Run

```bash
npm ci
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

`build` runs `tsc -b && vite build` and writes the static files to `dist/`.

Typecheck without bundling:

```bash
npm run typecheck
```

## Preview

Vite's preview serves the production build:

```bash
npm run build
npm run preview
```

To preview the same build the way the Worker will serve it, including the single-page-application fallback:

```bash
npm run build
npx wrangler dev
```

## Deploy

Deploys are manual and need Troy's OK. Do not run `wrangler deploy` until Troy has approved it.
