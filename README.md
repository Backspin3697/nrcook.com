# nrcook.com

Source for [nrcook.com](https://nrcook.com): a static [Hugo](https://gohugo.io) site with no Hugo theme, no third-party requests and one small script (the light/dark/auto switch).

## Layout

- `content/_index.md` — the home page
- `layouts/` — templates (Hugo ≥ 0.146 template layout: `baseof.html`, `home.html`, `page.html`, `404.html`)
- `assets/css/site.css` — styles (minified and fingerprinted at build time; system font stack)
- `assets/js/theme.js` — the light/dark/auto switch; without JavaScript the site follows the system setting
- `hugo.toml` — site config; `params.email` turns on the contact link
- `docs/hosting.md` — diagram of how the site is built, published and served (not published to the site)

## Editing

```bash
hugo server        # local preview at http://localhost:1313
```

Push to `main`. The `publish` workflow builds with the Hugo version pinned in `.github/workflows/publish.yml` and force-pushes the generated site to the `publish` branch. The web server pulls `publish` every 15 minutes, so changes go live within about 15 minutes of a successful build.

## Constraints

The server sends a strict Content-Security-Policy (`default-src 'self'`). Inline `<style>`/`<script>` and resources from other origins are blocked; keep CSS in `assets/css/`, scripts in `assets/js/`, and serve any fonts or images from this site.
