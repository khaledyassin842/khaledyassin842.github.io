# Khaled Yassin — portfolio site

Static site, no build step. Upload the whole folder to any static host
(Netlify drop, Cloudflare Pages, Vercel, GitHub Pages).

## Files

- `index.html` — the page. Both languages live in it; only one is rendered.
- `styles.css` — all styling, both themes, both directions.
- `app.js` — language switch, theme switch, work filter, reveal-on-scroll.
- `404.html` — not-found page in the same design (GitHub Pages serves it for
  unknown paths automatically).
- `assets/fonts/` — Inter (Latin) and IBM Plex Sans Arabic, self-hosted.
- `assets/covers/` — the five project covers (WebP).
- `assets/previews/` — the extra screens shown on card hover (desktop, fine
  pointer only).
- `assets/Khaled-Yassin-CV.pdf` — the file behind the hero's "Download CV".
- `assets/og.jpg` — the 1200×630 link-preview card.
- `assets/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`.

## Sections

Hero (with the animated blueprint figure beside the name), About, How I work, Selected work
(with the All / Mobile / Web filter), Education, Courses, Services, Contact.

The blueprint figure is inline SVG and sits in the hero, right of the name block
on desktop and below the link row on phones (it mirrors to the left in Arabic).
It is two compositions of the same drawing: a tall 300x380 plate beside the name
from 56rem up, and a wide 420x230 band that spans the full content width on
phones, so there is no one-sided gap under the text. The accent curve draws
itself, the three labels (think / design / build) land in sequence, then a slow
pulse travels the curve. It is `aria-hidden` decoration and holds its finished
state under `prefers-reduced-motion`.

## Swapping in a real project cover

Drop the image in `assets/covers/`, then in `index.html` replace the `<img src>`
inside that project's `.cover` div. Keep the aspect ratio:

- Fayed, DentalCare, Taskaty, ShoesX: 4:3 (e.g. 1600×1200)
- Reaya: 16:9 (e.g. 1920×1080)

The `width`/`height` attributes should match the new file, and set `alt` to the
project name once it is a real screenshot.

## Case study links

Each card links to its own Behance case study. To change one, edit the `href` on
that card's `<a class="card">`.

## Work filter

Each card carries `data-kind="mobile"` or `data-kind="web"`. The buttons in
`.work-filter` carry `data-filter="all|mobile|web"`. Adding a card means adding
the matching `data-kind`; the filter picks it up with no other change.

## Language and theme

- `ky-lang` = `en` | `ar`, `ky-theme` = `dark` | `light` in localStorage.
- No saved theme: the site follows the visitor's system setting.
- No saved language: English.

## Updating the CV

Replace `assets/Khaled-Yassin-CV.pdf`, keeping the same filename so the hero
button keeps working.

## Cache versioning

GitHub Pages serves every file with `Cache-Control: max-age=600`, so a phone
that loaded the site before a deploy can keep the old CSS and JS for ten
minutes. `index.html` and `404.html` therefore request `styles.css?v=N` and
`app.js?v=N`. Bump `N` in both files on any deploy that changes CSS or JS, so a
fresh HTML fetch can never pair with a stale stylesheet.
