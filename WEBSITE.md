# design-md.online - website

A static showcase for the **awesome-design-md** collection: 334 real-world
design systems captured as plain-text `DESIGN.md` files.

The site is generated with Node and ships as plain HTML, CSS and JavaScript.
There are no runtime dependencies, no framework and no database.

## Local development

Requires **Node 20.11 or newer**.

```bash
npm run build     # generate dist/
npm run check     # verify links, canonicals, metadata, JSON-LD and sitemap
npm run dev       # serve dist/ at http://localhost:4173
npm run preview   # build, then serve
```

Open <http://localhost:4173>. The dev server is a small Node static server in
`scripts/serve.mjs`; it also serves raw `DESIGN.md` files as `text/markdown`.

## What gets generated

| Route | Contents |
| --- | --- |
| `/` | Searchable, filterable catalog of all 334 systems |
| `/categories/` | Index of every category |
| `/category/<slug>/` | All systems in one category, with collection structured data |
| `/design/<slug>/` | Full specimen: live preview, palette, type ramp, radii, spacing, rendered document, agent prompt |
| `/design/<slug>/DESIGN.md` | The original raw Markdown file |
| `/about/` | Project explanation and usage notes |
| `/data/systems.json` | Machine-readable tokens, categories and links |
| `/llms.txt` | Collection index written for AI agents |
| `/sitemap.xml`, `/robots.txt` | Crawler metadata |
| `/404.html` | Custom not-found page |
| `/_headers` | Cloudflare Pages security and caching headers |

## Project structure

```
design-md/               334 source folders, each with a DESIGN.md
README.md                source catalog (categories, names, descriptions)
site/assets/             source CSS, JS, favicon and Open Graph image
scripts/build.mjs        build entry point
scripts/check.mjs        static QA: links, canonicals, metadata, sitemap
scripts/expand-catalog.mjs  generates DESIGN.md files from one-line specs
scripts/data/            catalog specs (catalog-batch-*.txt)
scripts/lib/data.mjs     README + DESIGN.md parser and theme extraction
scripts/lib/pages.mjs    page templates
scripts/lib/*.mjs        rendering, Markdown and YAML helpers
scripts/serve.mjs        local static server
dist/                    generated site (ignored by git)
```

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard, open **Workers & Pages → Create → Pages →
   Connect to Git** and select the repository.
3. Use these build settings:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. If the build image defaults to an older Node release, set the environment
   variable `NODE_VERSION` to `22`.
5. Deploy. Cloudflare runs the build on Linux; the local PowerShell execution
   policy has no effect there.
6. Under **Custom domains**, add `design-md.online` (and optionally
   `www.design-md.online`) and follow Cloudflare's DNS instructions.

The site has no secrets and needs no environment variables. The build defaults
to `https://design-md.online` for canonical, Open Graph, sitemap and `llms.txt`
URLs. If you use a different domain or a preview host, set `SITE_URL` to that
origin and rebuild so absolute URLs point at the public domain.

You can also deploy a local build directly with Wrangler:

```bash
npm run build
npx wrangler pages deploy dist --project-name designmdweb
```

## Updating the collection

1. Add a folder under `design-md/<slug>/` containing `DESIGN.md`.
2. Add an entry to the **Collection** section of `README.md`, under the correct
   category heading, linking to `design-md/<slug>/DESIGN.md`.
3. Run `npm run build`.

The catalog is parsed from `README.md`; the site does not scan folders on its
own. Systems that need to exist without a README entry (currently Slack) are
listed in `CATEGORY_OVERRIDES` in `scripts/lib/data.mjs`.

### Bulk additions

`scripts/expand-catalog.mjs` turns one-line specs in
`scripts/data/catalog-batch-*.txt` into complete `DESIGN.md` documents and
inserts their catalog lines into `README.md`. Each line carries the brand
palette, font stack, radius, layout notes, component list and signature
observations:

```bash
node scripts/expand-catalog.mjs
npm run build
```

The script is idempotent: it never overwrites an existing
`design-md/<slug>/` folder and never duplicates a README entry.

## Notes

- Canonical URL: `https://design-md.online` (override with `SITE_URL`).
- The `dist/` folder is intentionally ignored; Cloudflare builds it from source.
- Google Fonts are loaded over the network. Systems with proprietary brand
  typefaces intentionally fall back to a system stack.
- Brand names and design languages belong to their respective owners. The
  `DESIGN.md` files are independent studies, not official brand kits.
