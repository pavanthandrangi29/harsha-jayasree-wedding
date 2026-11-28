"""
Builds the wedding-car story sprites from the original couple-in-Mustang artwork:
  car.webp        couple in the car (unchanged look)
  car-groom.webp  groom only (bride removed)
  car-empty.webp  empty car
  groom.webp / bride.webp  waist-up cut-outs that walk behind a hedge
All car variants share the exact same framing so they can be swapped in place.

  python scripts/make-car-variants.py "sources/Gemini_Generated_Image_5cbsj15cbsj15cbs (1).png"
"""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps

SRC = sys.argv[1]
OUT = 'public/assets/'
BB = (37, 356, 2023, 1860)       # crop box used for the original car sprite
W = 520                          # car sprite width before padding
PAD = 18

rgb = Image.open(SRC).convert('RGB')
Wd, Ht = rgb.size

# ---- background cut-out (white → transparent), same as the first car sprite
key = (255, 0, 255)
work = rgb.copy()
for pt in [(0, 0), (Wd - 1, 0), (0, Ht - 1), (Wd - 1, Ht - 1), (Wd // 2, 0), (Wd // 2, Ht - 1), (0, Ht // 2), (Wd - 1, Ht // 2)]:
    if work.getpixel(pt) != key:
        ImageDraw.floodfill(work, pt, key, thresh=38)
px = work.load()
mask = Image.new('L', (Wd, Ht), 255)
mp = mask.load()
for y in range(Ht):
    for x in range(Wd):
        if px[x, y] == key:
            mp[x, y] = 0
mask = mask.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
# white background pocket enclosed between the two heads (the edge flood-fill can't reach it)
pocket = rgb.copy()
for seed in [(1195, 420), (1195, 600), (1195, 800), (1190, 900), (1165, 400)]:
    r, g_, b_ = pocket.getpixel(seed)
    if min(r, g_, b_) > 225:
        ImageDraw.floodfill(pocket, seed, key, thresh=38)
pp = pocket.load()
fm = mask.load()
for y in range(360, 960):
    for x in range(1080, 1260):
        if pp[x, y] == key:
            fm[x, y] = 0
rp = rgb.load()
for y in range(880, 1000):
    for x in range(1240, 1310):
        if min(rp[x, y]) > 245:
            fm[x, y] = 0
base = rgb.convert('RGBA')
base.putalpha(mask)

def poly_mask(points):
    m = Image.new('L', (Wd, Ht), 0)
    ImageDraw.Draw(m).polygon(points, fill=255)
    return m

def clear(img, points):
    a = img.getchannel('A')
    a.paste(0, mask=poly_mask(points))
    img.putalpha(a)

# keep-safe: the side mirror sits inside the groom's area
mirror_mask = Image.new('L', (Wd, Ht), 0)
md = ImageDraw.Draw(mirror_mask)
md.ellipse((1336, 1143, 1464, 1252), fill=255)
md.polygon([(1290, 1270), (1310, 1280), (1360, 1215), (1345, 1205)], fill=255)

GLASS_ALL = [(708, 970), (800, 964), (900, 962), (1000, 966), (1100, 970), (1200, 980), (1284, 986), (1284, 1172), (1180, 1172), (1000, 1174), (900, 1172), (800, 1160), (700, 1140), (640, 1130), (604, 1124), (640, 1058), (684, 996)]
GLASS_BRIDE = [(708, 970), (800, 964), (900, 962), (1000, 966), (1100, 970), (1183, 978), (1183, 1172), (1000, 1174), (900, 1172), (800, 1160), (700, 1140), (640, 1130), (604, 1124), (640, 1058), (684, 996)]
ABOVE_BRIDE = [(560, 0), (1180, 0), (1180, 940), (1000, 951), (700, 943), (560, 943)]
ABOVE_ALL = [(560, 0), (2048, 0), (2048, 1072), (1548, 1072), (1548, 0), (1330, 0), (1330, 985), (1262, 976), (1000, 955), (700, 944), (560, 944)]
GROOM_CABIN = [(1330, 0), (1548, 0), (1548, 1206), (1500, 1208), (1380, 1215), (1330, 1218)]

def paint_glass(img, points):
    """Opaque light glass, a steering wheel, soft highlights, then the frame's inner outline redrawn."""
    m = poly_mask(points)
    xs = [p[0] for p in points]; ys = [p[1] for p in points]
    glass = Image.new('RGBA', (Wd, Ht), (0, 0, 0, 0)); d = ImageDraw.Draw(glass)
    for y in range(min(ys), max(ys) + 1):
        t = (y - min(ys)) / max(1, max(ys) - min(ys))
        d.line([(min(xs), y), (max(xs), y)], fill=(int(224 - 32 * t), int(241 - 24 * t), int(245 - 18 * t), 255))
    d.arc((1060, 1070, 1270, 1250), 195, 335, fill=(47, 79, 86, 255), width=16)
    hl = Image.new('RGBA', (Wd, Ht), (0, 0, 0, 0)); h = ImageDraw.Draw(hl)
    for k, (x0, x1) in enumerate([(780, 860), (880, 915)]):
        h.polygon([(x0, 965), (x1, 966), (x1 - 130, 1150), (x0 - 130, 1148)], fill=(255, 255, 255, 80 - k * 30))
    glass.alpha_composite(hl)
    glass.putalpha(Image.composite(glass.getchannel('A'), Image.new('L', (Wd, Ht), 0), m))
    # the glass replaces whatever was there (fully opaque inside the polygon)
    a = img.getchannel('A'); a.paste(255, mask=m); img.putalpha(a)
    img.paste(glass, (0, 0), m)
    o = ImageDraw.Draw(img)
    top = [p for p in points if p[1] < 1000 or p[0] >= 1180][:7]
    o.line(top, fill=(22, 22, 26, 255), width=7, joint='curve')

def paint_front_seat(img):
    """Front seat back where the groom sat (matches the grey rear seat)."""
    layer = Image.new('RGBA', (Wd, Ht), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    seat = [(1342, 1216), (1346, 1112), (1362, 1080), (1400, 1066), (1500, 1068), (1540, 1082), (1546, 1206)]
    d.polygon(seat, fill=(88, 102, 110, 255))
    d.polygon([(1362, 1210), (1366, 1118), (1380, 1094), (1500, 1092), (1526, 1104), (1528, 1204)], fill=(110, 126, 134, 255))
    d.line(seat + [seat[0]], fill=(25, 25, 28, 255), width=7, joint='curve')
    d.line([(1440, 1100), (1442, 1200)], fill=(70, 82, 90, 255), width=5)
    img.alpha_composite(layer)

def keep_mirror(dst, src):
    # keep only the mirror's own (grey / outline) pixels — not the kurta behind it
    keep = Image.new('L', (Wd, Ht), 0); kp = keep.load(); mm = mirror_mask.load(); sp = src.load()
    for y in range(1140, 1285):
        for x in range(1285, 1470):
            if mm[x, y]:
                r, g_, b_, a_ = sp[x, y]
                if max(r, g_, b_) - min(r, g_, b_) < 38:
                    kp[x, y] = 255
    dst.paste(src, (0, 0), keep)

VENT = [(1286, 988), (1334, 990), (1334, 1216), (1298, 1218)]

def finish_car(img, name):
    c = img.crop(BB)
    c = ImageOps.mirror(c)
    c = c.resize((W, round(c.height * W / c.width)), Image.LANCZOS)
    out = Image.new('RGBA', (c.width + PAD * 2, c.height + PAD * 2), (0, 0, 0, 0))
    a = c.getchannel('A')
    sh = Image.new('RGBA', c.size, (70, 35, 15, 0)); sh.putalpha(a.point(lambda v: int(v * .28)))
    shl = Image.new('RGBA', out.size, (0, 0, 0, 0)); shl.alpha_composite(sh, (PAD, PAD + 7)); shl = shl.filter(ImageFilter.GaussianBlur(6))
    out.alpha_composite(shl); out.alpha_composite(c, (PAD, PAD))
    out.save(OUT + name, 'WEBP', quality=86, method=6)
    print(name, out.size)

def finish_bust(points, name):
    m = poly_mask(points)
    a = ImageOps.invert(Image.new('L', (Wd, Ht), 255))
    a.paste(base.getchannel('A'), mask=m)
    b = base.copy(); b.putalpha(a)
    bb = a.point(lambda v: 255 if v > 8 else 0).getbbox()
    b = ImageOps.mirror(b.crop(bb))
    k = W / (BB[2] - BB[0])                       # same scale as the car
    b = b.resize((max(1, round(b.width * k)), max(1, round(b.height * k))), Image.LANCZOS)
    b.save(OUT + name, 'WEBP', quality=88, method=6)
    print(name, b.size, 'source box', bb)

# couple (unchanged)
finish_car(base.copy(), 'car.webp')

# groom only: remove the bride above the windshield and behind the glass
g = base.copy()
clear(g, ABOVE_BRIDE)
paint_glass(g, GLASS_BRIDE)
finish_car(g, 'car-groom.webp')

# empty car: remove both, repaint glass, add the front seat, keep the mirror
e = base.copy()
mirror_src = base.copy()
clear(e, ABOVE_ALL)
clear(e, GROOM_CABIN)
paint_glass(e, GLASS_ALL)
paint_front_seat(e)
paint_glass(e, VENT)
keep_mirror(e, mirror_src)
finish_car(e, 'car-empty.webp')

# waist-up cut-outs for the walking scenes
finish_bust([(1180, 360), (1900, 360), (1900, 1000), (1560, 1010), (1540, 1045), (1330, 1045), (1330, 990), (1270, 980), (1180, 975)], 'groom.webp')
finish_bust([(640, 380), (1180, 380), (1180, 938), (1000, 948), (700, 940), (640, 940)], 'bride.webp')
