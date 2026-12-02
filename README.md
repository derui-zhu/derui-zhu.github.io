# Derui Zhu - Academic Homepage

This GitHub Pages site is published at **https://rit-trustse.github.io/**.

Source: migrated from the existing `deruizhu` static-site repository. It is a plain static site: no build step, no external requests.

## Design

The layout, typography and colours follow [Dingfan Chen's homepage](https://dingfanchen.github.io/homepage/), which is built on Yaoyao Liu's [Minimal Light](https://github.com/yaoyao-liu/minimal-light) theme: a fixed profile column on the left, a single content column on the right, Crimson Pro for text, and a dark variant that follows the visitor's system setting.

All colours are CSS variables at the top of `assets/styles.css` (section "2. Palette"), once for light and once for dark mode.

## Deployment

GitHub Pages: **Settings -> Pages -> Build and deployment -> Deploy from a branch -> `main` -> `/(root)`**.

## Files

- `index.html`: page and metadata
- `assets/styles.css`: layout and style
- `assets/main.js`: Selected / All toggle, BibTeX dialog, back-to-top button
- `assets/derui-zhu.jpg`: profile image
- `assets/publications.bib`: publication BibTeX entries
- `assets/fonts/`: self-hosted fonts (Crimson Pro, SIL Open Font License; Ubuntu Mono, Ubuntu Font Licence) with their licence files
- `robots.txt`, `sitemap.xml`: search indexing
- `.nojekyll`: static hosting marker

The profile icons are from [Lucide](https://lucide.dev) (ISC License).

## Editing

- **Add a publication:** in `index.html`, copy one `<li class="pub">` block and give it a unique `id`. `data-selected="true"` lists the paper under "Selected" as well as "All"; the counts on the two buttons update themselves. Add the BibTeX entry to the `#citation-data` JSON at the end of `index.html` (same key as the button's `data-citation`) and to `assets/publications.bib`.
- **Add a news item:** add an `<li>` at the top of the list in the `#news` section.
- **Add a student:** add an `<li>` to the matching list in the `#students` section.
- **After any update:** change the month in the footer ("Updated ...") and `lastmod` in `sitemap.xml`.
- **After changing `styles.css` or `main.js`:** bump the `?v=` number on the two tags in the `<head>` of `index.html` so returning visitors do not get a cached copy.
