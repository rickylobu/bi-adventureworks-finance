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

## Live report

Save only the `https://app.powerbi.com/view?r=...` link in the `PBI_EMBED_URL`
**repository variable** (Settings > Secrets and variables > Actions > Variables),
without the `<iframe>` tag. Then run the **Deploy site** workflow again, because
the value is read at build time. A secret or an environment variable does not
reach the build, and the deploy log warns when the value is empty.
