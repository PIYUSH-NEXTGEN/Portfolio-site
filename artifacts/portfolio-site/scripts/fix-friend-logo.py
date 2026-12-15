"""Rebuild the 0xna badge as a symmetric circle.

The raw upload is hand drawn: the white ring sits off centre and the glyph is
placed slightly low and right of it, so no crop ever looks symmetric. This
script takes only the glyph, draws a clean ring around it, and puts both on the
exact centre of a square canvas. The site masks the result with
border-radius: 50%.
"""
from PIL import Image, ImageDraw

SRC = "friedn1.png"
OUT = "artifacts/portfolio-site/public/friend-0xna.png"
SIZE = 400                 # output canvas
BG = (14, 14, 15)          # near-black backdrop
RING_RADIUS = 0.455 * SIZE # ring sits just inside the circular mask
RING_WIDTH = 9
GLYPH_HEIGHT = 0.62 * SIZE # glyph fits well inside the ring

src = Image.open(SRC).convert("RGB")
w, h = src.size
px = src.load()

# 1. Where is the hand-drawn ring? Use the bright pixels.
left, top, right, bottom = w, h, -1, -1
for y in range(h):
    for x in range(w):
        if sum(px[x, y]) > 600:
            left, right = min(left, x), max(right, x)
            top, bottom = min(top, y), max(bottom, y)
cx, cy = (left + right) / 2, (top + bottom) / 2
outer = max(right - left, bottom - top) / 2
print("source ring bbox", (left, top, right, bottom), "centre", (cx, cy))

# 2. Take the glyph only: bright pixels well inside the ring.
inner = outer - 22
glyph = Image.new("RGBA", (w, h), (0, 0, 0, 0))
gp = glyph.load()
gleft, gtop, gright, gbottom = w, h, -1, -1
for y in range(h):
    for x in range(w):
        if (x - cx) ** 2 + (y - cy) ** 2 > inner ** 2:
            continue
        r, g, b = px[x, y]
        if r + g + b > 240:  # keep faint anti-aliased edges as low alpha
            alpha = min(255, max(0, round((r + g + b - 240) / (765 - 240) * 255)))
            gp[x, y] = (255, 255, 255, alpha)
            gleft, gright = min(gleft, x), max(gright, x)
            gtop, gbottom = min(gtop, y), max(gbottom, y)

print("glyph bbox", (gleft, gtop, gright, gbottom))
glyph = glyph.crop((gleft, gtop, gright + 1, gbottom + 1))

# 3. Scale the glyph to a fixed height and centre it on the canvas.
scale = GLYPH_HEIGHT / glyph.height
glyph = glyph.resize((max(1, round(glyph.width * scale)), round(GLYPH_HEIGHT)), Image.LANCZOS)

canvas = Image.new("RGB", (SIZE, SIZE), BG)
draw = ImageDraw.Draw(canvas)
half = RING_WIDTH / 2
draw.ellipse(
    (SIZE / 2 - RING_RADIUS - half, SIZE / 2 - RING_RADIUS - half,
     SIZE / 2 + RING_RADIUS + half, SIZE / 2 + RING_RADIUS + half),
    outline=(246, 245, 242),
    width=RING_WIDTH,
)
canvas.paste(glyph, (round((SIZE - glyph.width) / 2), round((SIZE - glyph.height) / 2)), glyph)
canvas.save(OUT)
print("wrote", OUT, canvas.size, "glyph", glyph.size)
