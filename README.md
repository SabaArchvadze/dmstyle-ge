# DMS Beauty Center

Static website for [dmstyle.ge](https://dmstyle.ge), built with Astro.

## Run locally

```sh
npm install
npm run dev
```

```sh
npm run build
npm run preview
```

## Content

- `src/data/site.ts` — branches, staff, services, contact
- `src/pages/` — pages
- `src/layouts/Layout.astro` — layout and navigation
- `src/styles/global.css` — styles
- `public/images/` — images

Georgian (`ka`) is default; English (`en`) via the language switch.

## Deploy

**Staging (GitHub Actions):** push to `main`. Requires repo secrets: `FTP_HOST`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_REMOTE_DIR` (`/domains/dmstyle.ge/public_html/staging/`).

**Production (manual):** `npm run build`, then upload `dist/` to `public_html`.
