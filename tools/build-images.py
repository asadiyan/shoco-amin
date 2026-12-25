#!/usr/bin/env python3
"""Normalise every product photo to one aspect ratio and two widths.

The client's photos arrive in four shapes:

    86 x 600x800 (3:4)      8 x 533x800 (2:3)
    15 x 800x450 (16:9)     1 x 800x600 (4:3)

Cards and the detail dialog use fixed frames, so mixed shapes meant the browser
cropped every photo by a different amount: a 3:4 pack shot lost 40% of its
height in a landscape frame, and the grid looked uneven. Measured against the
edge-energy of each photo, no landscape frame can hold a 3:4 photo (median 64%
of the detail survives a 4:3 crop); 3:4 keeps 100% of it. So 3:4 wins.

    taller than 3:4  -> saliency crop to 3:4 (the crop follows the subject,
                        not the centre)
    wider than 3:4   -> never cropped; the photo is placed whole on a blurred
                        fill of itself, so nothing is lost
    already 3:4      -> untouched

Output, what the site serves:

    images/web/<line>/<code>_<n>.webp        540 x 720, cards and dialog
    images/web/<line>/<code>_<n>-270.webp    270 x 360, low-DPI cards
    images/web/hero/spotlight.webp           800 x 600, hero (4:3 frame)
    images/social/og-cover.jpg              1200 x 630, link preview

Input is images/src/ (.webp, .jpg, .jpeg or .png), output is always .webp.
Re-run after dropping in new photos:

    python3 tools/build-images.py             # rebuild everything
    python3 tools/build-images.py --only 824  # rebuild one product code
    python3 tools/build-images.py --dry-run   # report crops, write nothing

Add --crop-wide if you would rather crop the 16 photos that are wider than 3:4
than see them on a blurred fill.

Requires Pillow (pip install pillow).
"""

import argparse
import pathlib
import sys

from PIL import Image, ImageEnhance, ImageFilter

SRC = pathlib.Path("images/src")
OUT = pathlib.Path("images/web")

TARGET_W, TARGET_H = 540, 720          # 3:4, the shape of every card and dialog frame
SMALL_W = 270
ASPECT = TARGET_W / TARGET_H
QUALITY = 82
SMALL_QUALITY = 80
SCORE_MAX = 128                        # long edge used for the saliency pass

SOURCE_SUFFIXES = {".webp", ".jpg", ".jpeg", ".png"}

HERO_CODE = "824_1"                    # the photo in the hero spotlight
HERO_W, HERO_H = 800, 600
OG_W, OG_H = 1200, 630


def energy_map(im):
    """Cheap saliency: edge magnitude, blurred so a window sum is meaningful."""
    w, h = im.size
    scale = SCORE_MAX / max(w, h)
    small = im.convert("L").resize((max(1, round(w * scale)), max(1, round(h * scale))),
                                   Image.LANCZOS)
    return small.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(1.2))


def integral(im):
    w, h = im.size
    px = list(im.getdata())
    rows = [[0] * (w + 1) for _ in range(h + 1)]
    for y in range(h):
        run = 0
        prev, cur = rows[y], rows[y + 1]
        base = y * w
        for x in range(w):
            run += px[base + x]
            cur[x + 1] = prev[x + 1] + run
    return rows


def window_sum(rows, x0, y0, x1, y1):
    return rows[y1][x1] - rows[y0][x1] - rows[y1][x0] + rows[y0][x0]


def crop_box(im, aspect):
    """Largest window of `aspect` holding the most edge energy. None if it already fits."""
    w, h = im.size
    if abs(w / h - aspect) < 0.005:
        return None, 100.0
    score = energy_map(im)
    sw, sh = score.size
    rows = integral(score)
    total = window_sum(rows, 0, 0, sw, sh)

    if w / h > aspect:          # too wide: trim the sides
        win_h, win_w = sh, max(1, round(sh * aspect))
    else:                       # too tall: trim the top and bottom
        win_w, win_h = sw, max(1, round(sw / aspect))

    best, best_box = -1, (0, 0, win_w, win_h)
    cx, cy = (sw - win_w) / 2, (sh - win_h) / 2
    for y in range(0, sh - win_h + 1):
        for x in range(0, sw - win_w + 1):
            s = window_sum(rows, x, y, x + win_w, y + win_h)
            # nudge toward the centre when the energy is a wash
            s -= ((x - cx) ** 2 + (y - cy) ** 2) ** 0.5 * 0.5
            if s > best:
                best, best_box = s, (x, y, x + win_w, y + win_h)

    fx, fy = w / sw, h / sh
    box = tuple(round(v) for v in (best_box[0] * fx, best_box[1] * fy,
                                   best_box[2] * fx, best_box[3] * fy))
    kept = 100.0 * max(0.0, best) / total if total else 100.0
    return box, kept


def cover(im, w, h):
    """Scale to fill w x h, centre-cropping the overflow."""
    scale = max(w / im.width, h / im.height)
    resized = im.resize((max(w, round(im.width * scale)), max(h, round(im.height * scale))),
                        Image.LANCZOS)
    left = (resized.width - w) // 2
    top = (resized.height - h) // 2
    return resized.crop((left, top, left + w, top + h))


def contain(im, w, h):
    scale = min(w / im.width, h / im.height)
    return im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))),
                     Image.LANCZOS)


def to_frame(im, w, h, aspect, allow_pad=True):
    """Fit `im` into a w x h frame of `aspect`. Returns (image, note).

    Taller than the frame  -> saliency crop.
    Wider than the frame   -> padded on a blurred fill, unless allow_pad is off.
    """
    src_aspect = im.width / im.height
    if abs(src_aspect - aspect) < 0.005:
        return im.resize((w, h), Image.LANCZOS), "exact"

    if src_aspect > aspect and allow_pad:
        # blurred fill behind the whole photo: nothing lost
        frame = cover(im, w, h).filter(ImageFilter.GaussianBlur(max(6, w // 22)))
        frame = ImageEnhance.Brightness(frame).enhance(0.82)
        sharp = contain(im, w, h)
        frame.paste(sharp, ((w - sharp.width) // 2, (h - sharp.height) // 2))
        return frame, "padded"

    box, kept = crop_box(im, aspect)
    note = f"cropped, keeps {kept:5.1f}%"
    return (im.crop(box) if box else im).resize((w, h), Image.LANCZOS), note


def write(im, path, quality):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "WEBP", quality=quality, method=6)


def process(path, dry_run, crop_wide=False):
    rel = path.relative_to(SRC)
    im = Image.open(path).convert("RGB")

    big, note = to_frame(im, TARGET_W, TARGET_H, ASPECT, allow_pad=not crop_wide)
    small = big.resize((SMALL_W, round(SMALL_W / ASPECT)), Image.LANCZOS)
    dst = (OUT / rel).with_suffix(".webp")
    dst_small = dst.with_name(dst.stem + f"-{SMALL_W}" + dst.suffix)
    if not dry_run:
        write(big, dst, QUALITY)
        write(small, dst_small, SMALL_QUALITY)
    return rel, im.size, note, dst, dst_small


def build_extras(dry_run):
    """Hero spotlight (4:3 frame) and the social preview, both from HERO_CODE."""
    src = next(iter(sorted(f for f in SRC.glob(f"*/{HERO_CODE}.*")
                           if f.suffix.lower() in SOURCE_SUFFIXES)), None)
    if not src:
        print(f"no {HERO_CODE} in {SRC}, skipping hero and og")
        return
    im = Image.open(src).convert("RGB")
    hero, _ = to_frame(im, HERO_W, HERO_H, HERO_W / HERO_H, allow_pad=False)
    og, _ = to_frame(im, OG_W, OG_H, OG_W / OG_H, allow_pad=False)
    if not dry_run:
        dst = OUT / "hero" / "spotlight.webp"
        dst.parent.mkdir(parents=True, exist_ok=True)
        hero.save(dst, "WEBP", quality=86, method=6)
        og_path = pathlib.Path("images/social/og-cover.jpg")
        og_path.parent.mkdir(parents=True, exist_ok=True)
        og.save(og_path, "JPEG", quality=84, optimize=True, progressive=True)
    print(f"\nsocial/hero from {src}: spotlight {HERO_W}x{HERO_H}, "
          f"og {OG_W}x{OG_H} {'(dry run)' if dry_run else 'written'}")


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--only", type=str, help="comma separated product codes")
    ap.add_argument("--dry-run", action="store_true", help="report, write nothing")
    ap.add_argument("--crop-wide", action="store_true",
                    help="crop photos wider than 3:4 instead of padding them")
    args = ap.parse_args()

    if not SRC.is_dir():
        sys.exit(f"no such directory: {SRC}")
    only = {c.strip() for c in args.only.split(",")} if args.only else None

    files = sorted(f for f in SRC.glob("*/*.*")
                   if f.suffix.lower() in SOURCE_SUFFIXES)
    if only:
        files = [f for f in files if f.stem.split("_")[0] in only]
    if not files:
        sys.exit("nothing to do")

    tally = {"exact": 0, "padded": 0, "cropped": 0}
    sizes = []
    for f in files:
        rel, src_size, note, dst, dst_small = process(f, args.dry_run, args.crop_wide)
        tally["padded" if note == "padded" else
              "exact" if note == "exact" else "cropped"] += 1
        if dst.exists():
            sizes.append((dst.stat().st_size, dst_small.stat().st_size))
        print(f"{str(rel):38} {src_size[0]:>4}x{src_size[1]:<4} {note}")

    print(f"\n{tally['exact']} already 3:4 · {tally['cropped']} cropped · "
          f"{tally['padded']} padded (whole photo kept)")
    if sizes:
        big = sum(s[0] for s in sizes) / len(sizes) / 1024
        small = sum(s[1] for s in sizes) / len(sizes) / 1024
        print(f"{len(sizes)} products, avg {big:.0f} KB + {small:.0f} KB per product")
    build_extras(args.dry_run)


if __name__ == "__main__":
    main()
