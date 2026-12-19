# شوکو امین — Shoco Amin

Static product showcase for **Shoco Amin**, a traditional Iranian confectionery: گز، باسلوق،
معجون مسقطی، راحت الحلقوم و لوکوم.

55 products across three lines — **سوپرمارکتی** (retail), **کادویی** (gift boxes) and
**فله ای** (bulk weight). It is a catalogue, not a shop: no cart, no checkout, no accounts,
no backend, no build step.

Persian, right-to-left, offline-capable. Three files' worth of technology.

## Contents

```
index.html          the site — markup, styles and behaviour in one file
data.js             all 55 products, generated from the client's price lists
images/web/         110 product photos (2 per product), WebP, 800 px
  supermarket/      798–826
  gift/             500–513
  bulk/             600–611
```

No dependencies, no CDN, no fonts fetched from the network — open `index.html` directly from
disk and it works.

## Features

- **Three sections**, one per product line, each with its own sub-category filter chips
  (گز / باسلوق / مسقطی / لوکوم / راحت الحلقوم / ساده / دوسرپرس).
- **Two photos per product** — the second swaps in on hover, both are shown in the detail view.
- **Per-line specifications.** The three lines genuinely differ, so cards and details show
  different fields: retail has count-per-box, gift adds weight, bulk shows وزن / نوع بسته‌بندی
  (باکس or نایلکس).
- **No prices.** Deliberate — the site is a showcase; pricing is handled by the company.
- Detail `<dialog>` per product, keyboard accessible, closes on backdrop click or `Esc`.
- Products and images lazy-load; `prefers-reduced-motion` is respected throughout.
- Responsive down to small phones, RTL throughout, semantic markup, descriptive alt text on every
  product photo.

## Viewing it locally

```bash
git clone <this-repo>
cd <this-repo>
xdg-open index.html      # or just double-click it
```

No server, no `npm install`.

## Editing products

`data.js` is plain JavaScript — one object per product:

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

Field meanings per line:

| Line | `spec` keys |
|---|---|
| سوپرمارکتی | `perBox`, `perCarton` |
| کادویی | `perBox`, `weight`, `perCarton` |
| فله ای | `weight`, `pack`, `perCarton` |

Add a product by adding an object; add photos as `{code}_1.webp` and `{code}_2.webp` in the
matching images folder. `main` must match a section name in `index.html` exactly.

## Deployment

Static files — upload `index.html`, `data.js` and `images/` to any web root (`public_html`
on a cPanel host). No PHP, no Python, no database, no Node on the server.

Add an `.htaccess` for gzip + a one-year cache on images if the host allows it; without it the
site still works, it just re-downloads photos on repeat visits.

Total payload: **~7 MB**.

## Notes

- Folder names are ASCII on purpose. Persian directory names and spaces get percent-encoded
  into URLs and are mangled by some FTP clients and file managers.
- The photos are the client's property. This repository is not licensed for reuse of the
  branding or imagery.