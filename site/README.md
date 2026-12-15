# Portfolio site

Static, bilingual (English and Spanish) page deployed to GitHub Pages.

```bash
npm ci
npm run dev
```

## Adding content

| Content | Where |
|---|---|
| Screenshots | `docs/assets/`, for example `01-executive-overview.png` |
| Videos | `docs/assets/`, MP4 under 10 MB |
| SQL or DAX snippets | `docs/highlights/`, `.sql` or `.dax` |
| Live report | `PBI_EMBED_URL` repository variable (locally, `.env.local`) |

File names set the titles and the order. Sections without content stay hidden.
