# Naija Scholar Finder

A responsive React/Vite website for Nigerian students to explore scholarship starting points and build a clean, editable CV. The scholarship directory is a curated starter list, not a live feed; users should confirm eligibility, deadlines, funding and application procedures on each provider's official page.

## Requirements

- Node.js 22 or newer
- pnpm 10 (or Corepack: `corepack enable`)

## Run locally

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev:static
```

Open the local URL printed by Vite (normally `http://localhost:3000`). Run `pnpm check` for TypeScript diagnostics and `pnpm build:static` for a production static build.

## Deploy on Vercel or Netlify

This version is a static React/Vite site. Deploy from the project root with:

- **Install command:** `pnpm install --frozen-lockfile`
- **Build command:** `pnpm build:static`
- **Publish/output directory:** `dist/public`

The included `vercel.json` and `netlify.toml` set these values for their respective platforms. Import the project from a Git repository or upload the extracted project to your Git provider, then select the repository in Vercel or Netlify. No environment variables, database, login provider, or secret keys are required for the static MVP.

## Streamlit note

This is a TypeScript/React/Vite project, not a Python Streamlit app. Streamlit cannot host this source folder as-is; using Streamlit would mean rebuilding the interface separately in Python. Vercel or Netlify is the direct deployment route for this project.

## Project structure

- `client/src/pages/Home.tsx` — scholarship discovery interface and CV builder.
- `client/src/data/scholarships.ts` — starter opportunity records, labels and provider links.
- `client/src/index.css` — responsive site styling and CV print styles.
- `client/public/manus-routes.json` — site route manifest.
- `server/`, `drizzle/`, and `shared/` — retained starter scaffold; the external static deployment does not use the server or database.

To maintain the directory, edit `client/src/data/scholarships.ts`. Review provider links and all scholarship terms before adding or promoting an entry; this app intentionally does not invent application deadlines or claim that a programme is currently open.
