"""
Cuts the horse carriage and the dancing troupe out of sources/procession.png
(removing the parchment background, the road and its lane markings).

  python scripts/make-procession.py
"""
import cv2
import numpy as np

src = cv2.imread('sources/procession.png', cv2.IMREAD_COLOR)
H, W = src.shape[:2]
K = W / 1000.0                     # preview → full-resolution scale

def crop(box):
    x0, y0, x1, y1 = [int(v * K) for v in box]
    return src[y0:y1, x0:x1].copy()

def cutout(img, road_seeds=(), erase_polys=()):
    h, w = img.shape[:2]
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    s, v = hsv[..., 1].astype(int), hsv[..., 2].astype(int)
    # 1) parchment background connected to the crop border
    paper = ((v > 196) & (s < 52)).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(paper, 8)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])))
    bg = np.isin(lab, [i for i in border if i != 0 and paper[lab == i].any()])
    # 2) the grey road (big connected grey region through the seeds)
    road = np.zeros((h, w), bool)
    grey = ((s < 40) & (v > 35) & (v < 150)).astype(np.uint8)
    grey = cv2.morphologyEx(grey, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(grey, 8)
    if road_seeds:  # every large grey piece is road (the dancers split it into several pieces)
        for i in range(1, n):
            if stats[i, cv2.CC_STAT_AREA] > 2500:
                road |= lab == i
    # 3) white lane markings / road edge lines that sit inside the road
    if road.any():
        near_road = cv2.dilate(road.astype(np.uint8), np.ones((25, 25), np.uint8)).astype(bool)
        whiteish = (v > 175) & (s < 60)
        n, lab, stats, _ = cv2.connectedComponentsWithStats(whiteish.astype(np.uint8), 8)
        for i in range(1, n):
            comp = lab == i
            if stats[i, cv2.CC_STAT_AREA] < 9000 and near_road[comp].mean() > .95:
                road |= comp
        road = cv2.dilate(road.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
    keep = ~(bg | road)
    for poly in erase_polys:
        m = np.zeros((h, w), np.uint8)
        cv2.fillPoly(m, [np.array([[int(px * K), int(py * K)] for px, py in poly]) - np.array([0, 0])], 1)
        keep &= ~m.astype(bool)
    keep = cv2.morphologyEx(keep.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    # drop tiny floating specks (but keep confetti-sized marigold petals near the group)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(keep, 8)
    big = np.zeros_like(keep)
    for i in range(1, n):
        a, bw, bh = stats[i, cv2.CC_STAT_AREA], stats[i, cv2.CC_STAT_WIDTH], stats[i, cv2.CC_STAT_HEIGHT]
        if a > 220 and not (bw < 10 and bh > 60):          # skip specks and thin paper-edge lines
            big[lab == i] = 1
    alpha = cv2.GaussianBlur(big.astype(np.float32), (0, 0), 1.1)
    alpha = (np.clip(alpha, 0, 1) * 255).astype(np.uint8)
    out = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA)
    out[..., 3] = alpha
    ys, xs = np.where(alpha > 10)
    return out[ys.min():ys.max() + 1, xs.min():xs.max() + 1]

def save(img, name, width):
    h, w = img.shape[:2]
    img = cv2.resize(img, (width, round(h * width / w)), interpolation=cv2.INTER_AREA)
    cv2.imwrite('public/art/' + name, img, [cv2.IMWRITE_WEBP_QUALITY, 88])
    print(name, img.shape[1], 'x', img.shape[0])

# horse + carriage + handler (top-left of the illustration)
carriage = crop((62, 12, 532, 398))
save(cutout(carriage), 'procession-carriage.webp', 640)

# dancers and dhol players (bottom-right); the road runs behind them
box = (428, 384, 1000, 738)
troupe = crop(box)
road_seeds = [(p[0] - box[0], p[1] - box[1]) for p in [(712, 392), (706, 420), (690, 470), (640, 640), (600, 700), (560, 730), (548, 735)]]
erase = [[(0, 650 - box[1]), (474 - box[0], 650 - box[1]), (474 - box[0], 718 - box[1]), (0, 718 - box[1])]]  # date text at bottom-left
save(cutout(troupe, road_seeds, erase), 'procession-troupe.webp', 700)
