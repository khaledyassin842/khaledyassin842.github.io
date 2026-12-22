# Khaled Ashraf Yassin — portfolio site

Static site, no build step. Upload the whole folder to any static host
(Netlify drop, Cloudflare Pages, Vercel, GitHub Pages).

## Files

- `index.html` — the page. Both languages live in it; only one is rendered.
- `styles.css` — all styling, both themes, both directions.
- `app.js` — language and theme switches only (persisted in localStorage).
- `assets/fonts/` — Inter (Latin) and IBM Plex Sans Arabic, self-hosted.
- `assets/covers/` — the five project covers (SVG).

## Swapping in a real project cover

Drop the image in `assets/covers/`, then in `index.html` replace the `<img src>`
inside that project's `.cover` div. Keep the aspect ratio:

- Fayed, DentalCare, Taskaty, ShoesX: 4:3 (e.g. 1600×1200)
- Reaya: 16:9 (e.g. 1920×1080)

The `width`/`height` attributes should match the new file, and set `alt` to the
project name once it is a real screenshot.

## Case study links

Each card links to `https://www.behance.net/khaledYassin842` as a placeholder.
Replace the `href` on that card's `<a class="card">` with the project's Behance
case-study URL.

## Language and theme

- `ky-lang` = `en` | `ar`, `ky-theme` = `dark` | `light` in localStorage.
- No saved theme: the site follows the visitor's system setting.
- No saved language: English.
