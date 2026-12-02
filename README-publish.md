# How to republish the LimaVibe picks page

This folder (`/workspace/pet-affiliate/site/`) is the local staging copy of the public repo [EllinVon/limavibe-site](https://github.com/EllinVon/limavibe-site). The live site is [limavibe.com](https://limavibe.com/) on GitHub Pages (custom domain already set). Do not change DNS, and do not touch other GitHub repos.

The daily routine should keep the homepage and the picks page in sync with every product in `/workspace/pet-affiliate/products.json` whose status is `posted` or `approved`. After new pins go up, backfill the same day: if a posted product is missing from `site/picks/index.html`, add it before finishing the run. The homepage 'latest picks' row is generated from the same list, so rebuild the homepage whenever picks change.

## 1. Add copy and images for any new picks

For each new product:

1. Confirm it is in `products.json` with status `posted` or `approved`, a `pet_type`, and a tagged `amazon.com` URL (`?tag=skyandmocha-20`). Use `canonical_asin` when one is set (for example Chuckit is `B000F4AVPA`).
2. Add an entry to `/workspace/pet-affiliate/linkpage/copy.json`, keyed by ASIN, with:
   - `name` — short display name (brand + product + key size)
   - `benefit` — one honest line taken from that product's saved pin copy in `/workspace/pet-affiliate/batch-YYYY-MM-DD.json` (or the older `batch-2026-11-25.md`). Do not invent features, and do not include prices, star ratings, or review counts.
   - `alt` — the pin's alt text, or a faithful short version of it
   - `kind` — one of `beds`, `toys`, or `care` (used by the picks page filters)
3. Leave the original pin image in `/workspace/pet-affiliate/pins/` with the ASIN in the filename (for example `pin-13-B07NHL31CC-paw-wipes.jpg`). `build.py` will find it, compress a local `.webp`, and write an SVG wrapper for the repo.

If `copy.json` has no entry, `build.py` will fall back to a shortened title and a stripped `why_chosen` line, and it will print a warning. Prefer a real pin-copy entry.

## 2. Rebuild from the product log

```bash
python3 /workspace/pet-affiliate/linkpage/build.py
```

`build.py` reads `products.json` and `copy.json`, then writes:

- `/workspace/pet-affiliate/site/index.html` (homepage, including the latest three picks)
- `/workspace/pet-affiliate/site/img/hero.svg` and `og.svg` (only if the hero source changed)
- `/workspace/pet-affiliate/site/picks/index.html`
- `/workspace/pet-affiliate/site/picks/img/<ASIN>.svg` (text wrappers of our original pin images, which the GitHub connector can commit)
- `/workspace/pet-affiliate/site/picks/img/<ASIN>.webp` and local `.webp` hero/og files (preview only; do not commit)
- `/workspace/pet-affiliate/site/sitemap.xml` (updates lastmod on the homepage and `/picks/`)
- preview copies at `/workspace/pet-affiliate/linkpage/index.html` and `picks.html`

It does **not** overwrite `404.html`, `CNAME`, `robots.txt`, `README.md`, or this file.

After the build, check that every posted/approved ASIN appears on `site/picks/index.html` with `https://www.amazon.com/dp/<ASIN>?tag=skyandmocha-20` and `rel="sponsored nofollow noopener"`.

## 3. Commit only the changed site files and sitemap

Use the already-connected **user-GitHub-xai** tools, as the signed-in user `EllinVon`:

1. Rebuild as above.
2. Diff the staging folder against the repo (`get_repository_tree` / `get_file_contents` on `EllinVon/limavibe-site`, branch `main`).
3. Commit **only** these paths, and only when they changed:
   - `index.html` (homepage; changes whenever the latest three picks change)
   - `img/hero.svg` and `img/og.svg` (only if the hero art changed)
   - `picks/index.html`
   - `picks/img/<ASIN>.svg` (new or replaced product images, plus `og.svg` if it changed)
   - `sitemap.xml`
4. Use `push_files` (or `create_or_update_file` for a single text file):
   - owner: `EllinVon`
   - repo: `limavibe-site`
   - branch: `main`
5. Use a short commit message such as `Update Sky & Mocha Picks for YYYY-MM-DD`.
6. **Do not** overwrite or push `CNAME`, `404.html`, `robots.txt`, or the README files. Do not push `.webp` images. Do not push to any other repository.

`push_files` can include at most four `$file:/absolute/path` arguments in one call. Batch new SVG images (and `picks/index.html` / `sitemap.xml`) into groups of four, and wait for each commit to finish before starting the next so updates stay fast-forward on `main`.

The GitHub-xai connector uploads **text** file contents. Product images are therefore committed as SVG files that embed the original WebP photo (`picks/img/B0….svg`). Local `.webp` files in staging are for preview only.

## 4. Verify the live page

GitHub Pages usually refreshes in a minute or two. Check, in this order:

1. Local staging: `site/index.html` shows the latest three picks, and `site/picks/index.html` lists every posted product.
2. The project URL, if still needed: `https://ellinvon.github.io/limavibe-site/picks/`
3. The custom domain, with GitHub's Pages IP if the box DNS is unreliable:

```bash
curl -sI --max-time 20 --resolve limavibe.com:443:185.199.108.153 https://limavibe.com/picks/
curl -sL --max-time 20 --resolve limavibe.com:443:185.199.108.153 https://limavibe.com/picks/ | rg 'amazon.com/dp/'
```

If the HTTPS certificate is not ready yet, try HTTP on port 80 (`--resolve limavibe.com:80:185.199.108.153 http://limavibe.com/picks/`). Once the certificate is issued, Enforce HTTPS should be turned on in the repo's Pages settings if it is not already.

Confirm that every product link is a tagged `amazon.com` URL and that the new items rendered.

## 5. Stay silent unless blocked

The daily routine should rebuild and publish on its own. Wake Ellin only if GitHub auth fails, Pages is disabled, the custom domain or HTTPS certificate is broken, or a product is missing approved pin copy.
