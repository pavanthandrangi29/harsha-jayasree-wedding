"""
Prepares the photos used by the site.
  hero.jpg         cover photo, black & white
  m1..m5.jpg       montage photos, in colour
  home-thandrangi.webp, venue-minakshi.webp   photos given a soft watercolor finish with feathered edges

  python scripts/make-photos.py
"""
import random
from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageChops, ImageDraw

SRC = 'sources/'
OUT = 'public/assets/'

def load(name):
    return ImageOps.exif_transpose(Image.open(SRC + name)).convert('RGB')

# ---- cover: black & white
hero = load('157A7200.JPG.jpeg')
hero.thumbnail((1200, 1800), Image.LANCZOS)
g = ImageOps.grayscale(hero)
g = ImageEnhance.Contrast(ImageOps.autocontrast(g, cutoff=(0.4, 0.2))).enhance(1.08)
g.save(OUT + 'hero.jpg', quality=80, optimize=True, progressive=True)
print('hero.jpg', g.size)

# ---- montage: colour, gently warmed
for src, dst in [('IMG_4004.JPG', 'm1.jpg'), ('0A3A5736.JPG', 'm2.jpg'), ('0A3A5836.JPG', 'm3.jpg'),
                 ('157A7039.JPG', 'm4.jpg'), ('157A6911.JPG', 'm5.jpg')]:
    im = load(src)
    im.thumbnail((1700, 1800), Image.LANCZOS)
    im = ImageOps.autocontrast(im, cutoff=(0.2, 0.1))
    im = ImageEnhance.Color(im).enhance(1.04)
    warm = Image.new('RGB', im.size, (255, 244, 228))
    im = ImageChops.multiply(im, warm)
    im = ImageEnhance.Brightness(im).enhance(1.04)
    im.save(OUT + dst, quality=80, optimize=True, progressive=True)
    print(dst, im.size)

# ---- watercolor treatment for real photos
paper = Image.open('src/assets/paper.png').convert('RGBA')

def ragged_mask(size, inset, seed):
    """Soft, slightly irregular watercolor edge."""
    w, h = size
    rnd = random.Random(seed)
    m = Image.new('L', size, 0)
    d = ImageDraw.Draw(m)
    pts = []
    steps = 60
    for i in range(steps):                         # top → right → bottom → left
        t = i / steps
        pts.append((inset + t * (w - 2 * inset), inset + rnd.uniform(-1, 1) * inset * .45))
    for i in range(steps):
        t = i / steps
        pts.append((w - inset + rnd.uniform(-1, 1) * inset * .45, inset + t * (h - 2 * inset)))
    for i in range(steps):
        t = i / steps
        pts.append((w - inset - t * (w - 2 * inset), h - inset + rnd.uniform(-1, 1) * inset * .45))
    for i in range(steps):
        t = i / steps
        pts.append((inset + rnd.uniform(-1, 1) * inset * .45, h - inset - t * (h - 2 * inset)))
    d.polygon(pts, fill=255)
    return m.filter(ImageFilter.GaussianBlur(inset * .45))

def watercolor(im, width, seed):
    im = im.copy()
    im.thumbnail((width, width * 3), Image.LANCZOS)
    if im.width < width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    soft = im.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MedianFilter(5))
    soft = ImageEnhance.Color(soft).enhance(.78)
    soft = ImageEnhance.Contrast(soft).enhance(.92)
    soft = Image.blend(soft, Image.new('RGB', soft.size, (251, 245, 234)), .16)   # lift into the parchment palette
    # faint ink lines from edges
    edges = ImageOps.grayscale(im).filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(.6))
    edges = ImageOps.autocontrast(edges).point(lambda v: 255 - int(min(255, v) * .28))
    soft = ImageChops.multiply(soft, Image.merge('RGB', [edges] * 3))
    # paper grain
    tiled = Image.new('RGBA', soft.size)
    for y in range(0, soft.height, paper.height):
        for x in range(0, soft.width, paper.width):
            tiled.paste(paper, (x, y))
    out = soft.convert('RGBA')
    out.alpha_composite(tiled)
    out.putalpha(ragged_mask(out.size, max(10, out.width // 22), seed))
    return out

# groom's home: the enhanced photo kept as original as possible (trim some sky and road only)
home = load('home_thandrangi_v2.png')
w, h = home.size
home = home.crop((0, int(h * .16), w, int(h * .93)))
home.thumbnail((900, 900), Image.LANCZOS)
home.save(OUT + 'home-thandrangi.webp', 'WEBP', quality=88, method=6)
print('home-thandrangi.webp', home.size)

# venue: realistic photo (no watercolor) — careful upscale, gentle sharpening and warmth
venue = load('minakshi_conventions.png')
v = venue.resize((venue.width * 2, venue.height * 2), Image.LANCZOS)
v = v.filter(ImageFilter.UnsharpMask(radius=2.2, percent=90, threshold=2))
v = ImageEnhance.Contrast(v).enhance(1.06)
v = ImageEnhance.Color(v).enhance(1.05)
v = ImageChops.multiply(v, Image.new('RGB', v.size, (255, 249, 240)))
v.save(OUT + 'venue-minakshi.webp', 'WEBP', quality=90, method=6)
print('venue-minakshi.webp', v.size)
