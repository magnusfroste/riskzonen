#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Riskzonen: terrakotta-ruta med två lager i marken och en spricka.
Motivet är appens kärna: plattgränser och sprickor i jordskorpan. Inga bokstäver, inga tunna streck."""
from PIL import Image, ImageDraw

TERRA = (160, 82, 45, 255)
CREAM = (253, 248, 236, 255)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=TERRA)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=TERRA)
    k = S * safe
    m = (S - k) / 2

    def X(f):
        return m + k * f

    def Y(f):
        return m + k * f

    # två lager i marken
    d.rectangle([X(0.14), Y(0.44), X(0.86), Y(0.60)], fill=CREAM)
    d.rectangle([X(0.14), Y(0.68), X(0.86), Y(0.84)], fill=CREAM)
    # spricka som bryter rakt igenom båda lagren
    d.polygon([(X(0.44), Y(0.30)), (X(0.56), Y(0.30)), (X(0.50), Y(0.50)),
               (X(0.60), Y(0.50)), (X(0.46), Y(0.94)), (X(0.52), Y(0.62)),
               (X(0.42), Y(0.62))], fill=TERRA)
    return im.resize((size, size), Image.LANCZOS)


icon(512).save("public/icon-512.png")
icon(192).save("public/icon-192.png")
icon(180, full_bleed=True).save("public/apple-touch-icon.png")
icon(48).save("public/favicon-48.png")
icon(512, full_bleed=True, safe=0.8).save("public/icon-maskable-512.png")
icon(192, full_bleed=True, safe=0.8).save("public/icon-maskable-192.png")

svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Riskzonen">
<rect width="100" height="100" rx="22" fill="#a0522d"/>
<rect x="14" y="44" width="72" height="16" fill="#fdf8ec"/>
<rect x="14" y="68" width="72" height="16" fill="#fdf8ec"/>
<path d="M44 30 L56 30 L50 50 L60 50 L46 94 L52 62 L42 62 Z" fill="#a0522d"/>
</svg>
"""
open("public/favicon.svg", "w", encoding="utf-8").write(svg)
print("ikoner skrivna")
