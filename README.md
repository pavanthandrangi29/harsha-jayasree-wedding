# Harsha & Jayasree · Wedding Invitation

### 💌 Open the invitation: **[pavanthandrangi29.github.io/harsha-jayasree-wedding](https://pavanthandrangi29.github.io/harsha-jayasree-wedding/)**

Best viewed on a phone, with sound on.

---

**Shubh Muhurtham:** Saturday, 19 December 2026 · 4:28 AM (Night)
**Venue:** Minakshi Conventions, Vepagunta, Visakhapatnam · [Open in Google Maps](https://www.google.com/maps/search/?api=1&query=Minakshi+Conventions+Vepagunta+Visakhapatnam)

| Event | When | Where |
|---|---|---|
| Haldi | Wed, 16 Dec 2026 · 2:00 PM | Akshaya Function Hall, Virat Nagar |
| Sangeeth | Wed, 16 Dec 2026 · 5:00 PM onwards | Akshaya Function Hall, Virat Nagar |
| Pellirata | Thu, 17 Dec 2026 · 9:05 AM | |
| Pellikoduku & Pellikuthuru | Thu, 17 Dec 2026 · 9:45 AM | |
| Pradhanam | Fri, 18 Dec 2026 · 6:45 PM | |
| Bayaluderuta (groom sets out) | Sat, 19 Dec 2026 · 9:15 AM | Thandrangi's Nilayam |
| Uregimpu (procession) | Sat, 19 Dec 2026 · from 10:00 AM | Opp. Alwardas College, Venkatapuram |
| Pelli (Shubh Muhurtham) | Sat, 19 Dec 2026 · 4:28 AM (Night) | Minakshi Conventions |

With love and blessings, the **Thandrangi & Karri** families.

---

### For developers

Built like the engagement invite: **Vite + React 19 + TypeScript**, plain CSS, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev        # local preview at http://localhost:5173  (add ?skip to jump past the intro)
npm run build      # production build in dist/
```

- Text, dates, venue, photos and the car sprite: `src/config.ts`
- Road shape and milestone positions: `src/lib/road.ts`
- Watercolor illustrations are pre-rendered WebP files in `public/art/` (`npm run art` regenerates them from `art/art-source.html` + `art/story-art.js`; needs Chrome and `puppeteer-core`).
- Photos: `python scripts/make-photos.py` (cover in B&W, montage in colour, watercolor home/venue). Car story sprites (couple / groom only / empty, plus walking cut-outs): `python scripts/make-car-variants.py <original sprite>`. Both read from the private `sources/` folder, which is not in the repo.
- Music: `public/music/padi-padi-leche.mp3`, looped gaplessly with the Web Audio API (`src/lib/music.ts`).
