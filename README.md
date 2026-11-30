# News CMS

Content managed with [Sveltia CMS](https://sveltiacms.app), stored as JSON for API consumption.

## Edit content

1. Serve the repo: `npx serve .` (or `python3 -m http.server 8080`)
2. Open `http://localhost:<port>/admin/` in a Chromium browser (Chrome, Edge, Brave)
3. Click **Work with Local Repository**, select this folder
4. Changes are written straight to disk; commit with git (or enable
   *Settings → Developer → Commit Changes to Git*)

## Data

One file per item: `content/news/<uuid_shorter>.json` (random, fixed at creation)

```json
{
  "id": "26-char base32 uuid",
  "slug": "kebab-case",
  "title": "string",
  "body": "<p>html</p>",
  "categories": ["announcements"],
  "date": "ISO 8601",
  "url": "https://..."
}
```

Categories are defined in `admin/config.yml`.
Uploaded images go to `media/`.

## Index

`content/news-index.json` lists every news item (newest first, each with its `file` name).
It's rebuilt by the GitHub Action `.github/workflows/news-index.yml` on every push to `main`
that touches `content/news/`. Run it locally with `node scripts/build-news-index.mjs`.
