#!/usr/bin/env python3
"""gor_ikon.py – ikoner och og-bild för Fyndlådan.
Motivet är en runsten ur spelet – ingen bokstav."""
import os
from PIL import Image, ImageDraw, ImageFont

JORD = (107, 74, 47, 255)
MORK = (74, 48, 24, 255)
CREME = (253, 248, 236, 255)
GULD = (232, 181, 58, 255)
HÄR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HÄR, "public")


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=JORD)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=JORD)
    k = S * safe
    m = (S - k) / 2

    # stenen: rundad topp, rak fot
    x0, x1 = m + k * 0.30, m + k * 0.70
    y0, y1 = m + k * 0.14, m + k * 0.86
    d.rounded_rectangle([x0, y0, x1, y1], radius=int(k * 0.20), fill=CREME)
    d.rectangle([x0, y1 - k * 0.18, x1, y1], fill=CREME)
    # fot/gräsrand
    d.rounded_rectangle([m + k * 0.18, m + k * 0.84, m + k * 0.82, m + k * 0.90],
                        radius=int(k * 0.02), fill=GULD)

    # kors
    cx, cy = m + k * 0.50, m + k * 0.31
    d.line([(cx, cy - k * 0.10), (cx, cy + k * 0.10)], fill=MORK, width=int(k * 0.05))
    d.line([(cx - k * 0.07, cy - k * 0.03), (cx + k * 0.07, cy - k * 0.03)],
           fill=MORK, width=int(k * 0.05))

    # två runrader
    for i, yy in enumerate((0.52, 0.66)):
        d.line([(m + k * 0.40, m + k * yy), (m + k * 0.60, m + k * yy)],
               fill=MORK, width=int(k * 0.045))
        d.line([(m + k * 0.44, m + k * (yy - 0.06)), (m + k * 0.52, m + k * (yy + 0.02))],
               fill=MORK, width=int(k * 0.035))
        d.line([(m + k * 0.52, m + k * (yy - 0.06)), (m + k * 0.60, m + k * (yy + 0.02))],
               fill=MORK, width=int(k * 0.035))
    return im.resize((size, size), Image.LANCZOS)


def og():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), (239, 230, 210))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 14], fill=JORD)
    big = icon(260)
    im.paste(big, (110, 185), big)
    try:
        fb = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 84)
        fs = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 40)
    except OSError:
        fb = fs = ImageFont.load_default()
    d.text((440, 235), "Fyndlådan", font=fb, fill=MORK)
    d.text((444, 345), "Vad berättar fyndet om livet förr?", font=fs, fill=(74, 68, 60))
    d.text((444, 400), "Historia åk 4–6 · 15 fynd", font=fs, fill=(107, 100, 85))
    im.save(os.path.join(UT, "og.png"))


def main():
    icon(512).save(os.path.join(UT, "icon-512.png"))
    icon(192).save(os.path.join(UT, "icon-192.png"))
    icon(512, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-512.png"))
    icon(192, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-192.png"))
    icon(180, full_bleed=True, safe=0.88).save(os.path.join(UT, "apple-touch-icon.png"))
    icon(48).save(os.path.join(UT, "favicon-48.png"))
    og()
    print("ikoner och og.png skrivna")


if __name__ == "__main__":
    main()
