"""
Cuts the walking bride and groom out of sources/bride_walking.png and sources/groom_walking.png.
The groom is split into body + two legs (same canvas) so the legs can swing while he walks.

  python scripts/make-walkers.py
"""
import cv2
import numpy as np

OUT = 'public/assets/'
TARGET_H = 460          # px height of the saved figures

def clean_alpha(mask):
    """Keep the biggest blob (the figure), fill holes, feather the edge."""
    m = (mask > 0).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m, 8)
    if n > 1:
        big = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
        m = (lab == big).astype(np.uint8)
    # fill enclosed holes (e.g. between arm and body that are really background stay open — only tiny holes)
    inv = 1 - m
    n, lab, stats, _ = cv2.connectedComponentsWithStats(inv, 4)
    limit = m.sum() * .05                      # eyes, teeth, collar: enclosed and small next to the figure
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] < limit:
            m[lab == i] = 1
    a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2)
    return (np.clip(a, 0, 1) * 255).astype(np.uint8)

def save(rgba, name, bbox=None):
    if bbox is None:
        ys, xs = np.where(rgba[..., 3] > 10)
        bbox = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    x0, y0, x1, y1 = bbox
    c = rgba[y0:y1, x0:x1]
    k = TARGET_H / c.shape[0]
    c = cv2.resize(c, (round(c.shape[1] * k), TARGET_H), interpolation=cv2.INTER_AREA)
    cv2.imwrite(OUT + name, c, [cv2.IMWRITE_WEBP_QUALITY, 90])
    print(name, c.shape[1], 'x', c.shape[0])
    return bbox

# ---------------- bride: plain light background → flood fill from the edges
img = cv2.imread('sources/bride_walking.png', cv2.IMREAD_COLOR)
h, w = img.shape[:2]
hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
light = ((hsv[..., 2] > 222) & (hsv[..., 1] < 30)).astype(np.uint8)
n, lab, stats, _ = cv2.connectedComponentsWithStats(light, 8)
edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(edge))
bride = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA)
bride[..., 3] = clean_alpha((~bg).astype(np.uint8))
save(bride, 'bride-walk.webp')

# ---------------- groom: photo background → GrabCut
img = cv2.imread('sources/groom_walking.png', cv2.IMREAD_COLOR)
h, w = img.shape[:2]
s = 0.5
small = cv2.resize(img, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA)
mask = np.zeros(small.shape[:2], np.uint8)
rect = (int(330 * s), int(180 * s), int(1340 * s), int(2160 * s))      # around the figure
bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
cv2.grabCut(small, mask, rect, bgd, fgd, 6, cv2.GC_INIT_WITH_RECT)
# second pass: the wall patch beside his waist is background
f0 = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 1, 0).astype(np.uint8)
ys0, xs0 = np.where(f0 > 0); bx0, by0, bx1, by1 = xs0.min(), ys0.min(), xs0.max(), ys0.max(); bw, bh = bx1 - bx0, by1 - by0
R = lambda fx0, fy0, fx1, fy1: (slice(int(by0 + fy0 * bh), int(by0 + fy1 * bh)), slice(int(bx0 + fx0 * bw), int(bx0 + fx1 * bw)))
mask[R(.75, .47, 1.0, .68)] = cv2.GC_BGD        # wall patch beside his waist
mask[R(.585, .37, .63, .405)] = cv2.GC_BGD      # wall peeking beside the neck
mask[R(.485, .77, .515, .93)] = cv2.GC_BGD      # gap between the legs
for box in [(.22, .08, .57, .36), (.32, .42, .62, .74), (.30, .70, .70, .745), (.37, .76, .47, .95), (.53, .76, .63, .95)]:
    mask[R(*box)] = cv2.GC_FGD                   # face, chest + necklace, kurta hem border, legs
cv2.grabCut(small, mask, None, bgd, fgd, 4, cv2.GC_INIT_WITH_MASK)
fg = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 1, 0).astype(np.uint8)
fg = cv2.resize(fg, (w, h), interpolation=cv2.INTER_NEAREST)
fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
groom = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA)
groom[..., 3] = clean_alpha(fg)
ys, xs = np.where(groom[..., 3] > 10)
bbox = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
save(groom, 'groom-walk.webp', bbox)

# legs: below the kurta hem, split left/right at the gap between the legs
a = groom[..., 3]
x0, y0, x1, y1 = bbox
hem = y0 + int((y1 - y0) * 0.735)                 # kurta hem (legs start just below)
cols = np.where(a[hem + 40] > 128)[0]
gap = int(np.median(cols)) if len(cols) else (x0 + x1) // 2
body, leg_l, leg_r = groom.copy(), groom.copy(), groom.copy()
body[hem + 12:, :, 3] = 0                          # body keeps everything above the hem (+ a little overlap)
for leg, keep_left in ((leg_l, True), (leg_r, False)):
    leg[:hem - 8, :, 3] = 0
    if keep_left:
        leg[:, gap:, 3] = 0
    else:
        leg[:, :gap, 3] = 0
save(body, 'groom-walk-body.webp', bbox)
save(leg_l, 'groom-walk-leg-l.webp', bbox)
save(leg_r, 'groom-walk-leg-r.webp', bbox)
print('hem at', round((hem - y0) / (y1 - y0), 3), 'gap at', round((gap - x0) / (x1 - x0), 3))
