# Harsha & Jayasree · Wedding Invitation

### 💌 Open the invitation: **[pavanthandrangi29.github.io/harsha-jayasree-wedding](https://pavanthandrangi29.github.io/harsha-jayasree-wedding/)**

Best viewed on a phone, with sound on.

---

**Shubh Muhurtham:** Saturday, 19 December 2026 · 4:28 AM (Night)
**Venue:** Minakshi Conventions, Vepagunta, Visakhapatnam · [Open in Google Maps](https://www.google.com/maps/search/?api=1&query=Minakshi+Conventions+Vepagunta+Visakhapatnam)

| Event | When |
|---|---|
| Pellirata | Thu, 17 Dec 2026 · 9:05 AM |
| Pellikoduku & Pellikuthuru | Thu, 17 Dec 2026 · 9:45 AM |
| Pradhanam | Fri, 18 Dec 2026 · 6:45 PM |
| Bayaluderuta | Sat, 19 Dec 2026 · 9:15 AM |
| Pelli (Shubh Muhurtham) | Sat, 19 Dec 2026 · 4:28 AM (Night) |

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
- Watercolor illustrations are pre-rendered WebP files in `public/art/` (`npm run art` regenerates them from `art/art-source.html`; needs Chrome and `puppeteer-core`).
