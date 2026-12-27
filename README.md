# shoco-amin — static site

Everything the web root needs: `index.html`, `data.js`, `fonts/`, `images/`,
`.htaccess`, `robots.txt`. No PHP, no Node, no database on the server, nothing
fetched from a CDN.

## What is in here

```
index.html              markup, styles and behaviour in one file
fonts/                  Vazirmatn (variable woff2) + its OFL licence — no CDN
data.js                 the 55 products — the one file you edit
images/src/             the client's photos, as received (110 files)
images/web/             fitted to the site's frames, two widths per photo + hero
tools/build-images.py   images/src -> images/web  (Python + Pillow)
tools/check-data.mjs    validates data.js against the photo tree
.htaccess               gzip, caching, no directory listing (Apache/cPanel)
```

## Viewing it locally

```bash
python3 -m http.server 8000     # or just open index.html from disk
```

The page works from `file://` too; nothing is fetched from the network.

## Design

- **Type** — Vazirmatn, self-hosted as one variable woff2 (111 KB, weights
  100-900) with `font-display: swap`. Persian needs a Persian face: the old
  stack fell through to Tahoma on most machines. No letter-spacing on Persian
  text — it breaks the joins.
- **Colour** — espresso `#1a110a`, warm paper `#fbf6ec`, cream `#f3e8d5` for the
  hero band, saffron `#b8862f` as the single accent. Each line also owns a
  colour — saffron / rose `#9c4b58` / pistachio `#5c7038` — used on its number,
  rule and dialog tag, so the three lines are distinguishable at a glance.
  Small coloured labels use a darker `--accent-ink` so they still clear 4.5:1.
- **Search** — one field filters all 55 products at once (name, category, code,
  specs), Persian-aware: `ي/ك` are unified, ZWNJ and tatweel are dropped and
  Latin digits match Persian ones, so `824` finds code ۸۲۴. A query with no
  match shows suggestions rather than a blank page.
- **Shape** — every photo, including the hero, is in the same 3:4 frame.
- **Motion** — reveal on scroll, hover swaps the second photo in. All of it is
  disabled under `prefers-reduced-motion`.

## Photos

The client's photos arrive in four shapes (86 at 3:4, 8 at 2:3, 15 at 16:9, 1 at
4:3). Cards and the dialog use fixed 3:4 frames, so `tools/build-images.py`
normalises everything to that shape:

- already 3:4 — untouched
- taller than 3:4 — cropped to 3:4, with the window placed on the busiest part
  of the frame instead of the exact centre
- wider than 3:4 — never cropped; the whole photo sits on a blurred fill of
  itself, so nothing is lost

Each product gets `540x720` (cards, dialog) and `270x360` (low-DPI cards, via
product 824.

Adding photos for a new product:

```bash
cp new-photos.webp images/src/supermarket/827_{1,2}.webp
python3 tools/build-images.py --only 827
node tools/check-data.mjs
```

`--only 827` rebuilds one product; no flag rebuilds the lot. `--dry-run` reports
what each crop would keep and writes nothing.

## Editing products

One object per product in `data.js`:

```js
{
  "code": 810,
  "name": "معجون مسقطی چهار مغز پرتغالی",
  "main": "سوپرمارکتی",
  "cat": "مسقطی",
  "spec": { "perBox": "۳۰ تایی", "perCarton": "۸ باکس" },
  "exp": "۶ ماه پس از تولید",
  "img": ["images/web/supermarket/810_1.webp", "images/web/supermarket/810_2.webp"]
}
```

| Line | `spec` keys a card renders |
|---|---|
| سوپرمارکتی | `perBox`, `perCarton` |
| کادویی | `perBox`, `weight`, `perCarton` |
| فله ای | `weight`, `pack`, `perCarton` |

`cat` becomes one of the filter chips in that section (chips are built from the
data, so a new category needs no markup). `main` must match a section name in
`index.html` exactly. There are no prices anywhere: the site is a showcase.

`node tools/check-data.mjs` catches the mistakes that would break the page — a
duplicated code, a `main` that matches no section, a spec key the card layout
does not render, a photo path with no file behind it.

## Deploying

Copy the files to the web root (`public_html`). The `.htaccess` needs
`mod_deflate` / `mod_expires` / `mod_headers`; if the host has them off the site
still works, it just re-downloads photos on repeat visits.

There is deliberately **no** canonical, `og:url`, `og:image` or `sitemap.xml` yet:
each of them needs an absolute URL, and naming a domain the site does not own is
worse than omitting it. Nothing on the page points at a personal or temporary
address.

When the real domain is live, add all of them in one go — four lines in
`index.html` (they are in a comment at the top), a `Sitemap:` line in
`robots.txt`, and a `sitemap.xml` whose `<loc>` is the same URL. Then confirm the

Photos are 6.5 MB in the 540 px set and 2.1 MB in the 270 px set; `srcset` picks
one, so a visitor pays 6.5 MB only by scrolling the whole catalogue on a retina
screen, 2.1 MB on a 1x screen, and nothing for photos below the fold. Code is
55 KB. Before the 3:4 pass the whole catalogue was 6.7 MB of photos at every
screen density.

## Notes

- Folder names are ASCII on purpose. Persian directory names and spaces get
  percent-encoded into URLs and are mangled by some FTP clients.
- The photos are the client's property. This repository is not licensed for
  reuse of the branding or imagery.
