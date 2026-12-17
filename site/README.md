# OpenWiki marketing site

A static page for GitHub Pages: `index.html`, screenshots in `assets/screens/` (WebP), self-hosted fonts in
`assets/fonts/` (SIL Open Font License, see the `OFL-*.txt` files). No build step and no external requests.

## Before publishing

Download links point to `tonyorg/openwiki` (GitHub Releases and `ghcr.io/tonyorg/openwiki`). Replace the support
address placeholder everywhere in `index.html`:

```bash
sed -i 's#support@example.com#you@your-domain.example#g' site/index.html
```

## Publishing

Settings → Pages → Build and deployment → Source: *GitHub Actions*. `.github/workflows/pages.yml` publishes `site/`
on every push to `main` that changes it (or run it by hand from the Actions tab). The site is then at
`https://tonyorg.github.io/openwiki/`.

## Updating the screenshots

The screens come from a clean showcase workspace (fictional company "Northwind"). Retake them at 1440 × 900, 2×
scale, and save them as 1600 px wide WebP files with the same names.
