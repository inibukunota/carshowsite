# PROJECT CLA

A minimal Astro project-car showcase for a fictional Mercedes-Benz CLA AMG Line.

## Run locally

```sh
npm install
npm run dev
```

Build the static site:

```sh
npm run build
```

## Content

The site uses Astro content collections.

- `src/content/modifications.json` contains modification entries.
- `src/content/journal/*.md` contains journal posts.
- `src/content.config.ts` defines the fields accepted by both collections.

To add a modification, append an entry to `modifications.json` with a unique `id` and `slug`. Add a new journal post by creating a Markdown file with the frontmatter fields shown in existing entries.

Images are stored in `public/images/`. The 360 viewer reads frame URLs from `src/components/CarViewer.astro`. Replace the placeholder frame files in `public/images/360/` with real optimized image frames while keeping the same file names, or update the frame list.

The 360 placeholder sequence can be regenerated with:

```sh
node scripts/generate-360-frames.mjs
```

## Structure

- `src/pages/` contains routes and dynamic templates.
- `src/components/` contains reusable Astro components.
- `src/styles/global.css` contains the responsive visual system.
- `src/lib/` contains shared category and site data.
