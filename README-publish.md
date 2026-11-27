# How to republish the LimaVibe picks page

This folder (`/workspace/pet-affiliate/site/`) is the local staging copy of the public repo [EllinVon/limavibe-site](https://github.com/EllinVon/limavibe-site). Do not change DNS, and do not touch other GitHub repos.

## 1. Rebuild from the product log

From the box:

```bash
python3 /workspace/pet-affiliate/linkpage/build.py
```

`build.py` reads `/workspace/pet-affiliate/products.json` and `/workspace/pet-affiliate/linkpage/copy.json`, then writes:

- `/workspace/pet-affiliate/site/picks/index.html`
- `/workspace/pet-affiliate/site/picks/img/` (SVG wrappers of our original pin images, which the GitHub connector can commit as text, plus local `.webp` copies)
- `/workspace/pet-affiliate/site/sitemap.xml` (updates the picks lastmod)
- preview copies at `/workspace/pet-affiliate/linkpage/index.html` and `picks.html`

It does **not** overwrite `index.html` (the homepage), `404.html`, `CNAME`, `robots.txt`, `README.md`, or this file.

When a new product is added, put an approved display name, one-line benefit, and alt text in `copy.json` (keyed by ASIN). Benefits must come from approved pin copy: no invented features, prices, or star/review claims.

## 2. Commit only the changed site files via the GitHub-xai connector

Use the already-connected **user-GitHub-xai** tools, as the signed-in user `EllinVon`:

1. Rebuild as above.
2. Diff the staging folder against the repo (`get_file_contents` / `get_repository_tree` on `EllinVon/limavibe-site`, branch `main`).
3. Commit the changed files with `push_files` (or `create_or_update_file` for a single text file):
   - owner: `EllinVon`
   - repo: `limavibe-site`
   - branch: `main`
   - typical paths: `picks/index.html`, `picks/img/<ASIN>.svg`, `sitemap.xml`
4. Use a short commit message such as `Update Sky & Mocha Picks for YYYY-MM-DD`.
5. Do not overwrite `CNAME`. Do not change `index.html` unless the homepage copy was intentionally updated. Do not push to any other repository.

The GitHub-xai connector uploads **text** file contents. Product images are therefore committed as SVG files that embed the original WebP photo (`picks/img/B0….svg`). Local `.webp` files in staging are for preview and are not required in the repo. If a new binary format is ever needed, convert it to a text SVG wrapper in `build.py` before publishing.

There is no Pages API in this connector. Pages should already be enabled from the `main` branch root. After a commit, GitHub Pages usually refreshes in a minute or two. Check `https://ellinvon.github.io/limavibe-site/picks/` and, once DNS is switched, `https://limavibe.com/picks/`.

## 3. Stay silent unless blocked

The daily routine should rebuild and publish on its own. Wake Ellin only if GitHub auth fails, Pages is disabled, or a product is missing approved copy.
