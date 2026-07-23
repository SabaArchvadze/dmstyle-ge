# DMS Beauty Center

Static website for [dmstyle.ge](https://dmstyle.ge), built with Astro.

## Run locally

```sh
npm install
npm run dev
```

Create a production build:

```sh
npm run build
npm run preview
```

## Edit site content

- Branches, staff, services and contact details: `src/data/site.ts`
- Main pages: `src/pages/`
- Shared layout and navigation: `src/layouts/Layout.astro`
- Colours, typography and global styles: `src/styles/global.css`
- Brand images: `public/images/`

Georgian text is stored in `ka` fields and English text in `en` fields. Georgian is shown by default.

## Deploy to DirectAdmin

1. Run `npm run build`.
2. Back up the existing `public_html` directory.
3. Remove the old WordPress files from `public_html`.
4. Upload the contents of `dist/` into `public_html`.
5. Open `https://dmstyle.ge` and check the main pages, language switch and contact links.

The server does not need Node.js. Only the generated files in `dist/` are deployed.
