/* Extra watercolor illustrations for the wedding-day story. Loaded by scripts/render-art.mjs
   into art/art-source.html (uses its helpers: mg, u, ground, garland, f1 and sprite symbols). */
/* eslint-disable no-undef */
window.STORY_ART = {
  /** Haldi: turmeric urli on a low table, kalash, lamps and marigolds. viewBox 0 0 120 104 */
  haldi() {
    let dots = '';
    for (let i = 0; i < 14; i++) dots += `<circle cx="${f1(40 + Math.random() * 40)}" cy="${f1(58 + Math.random() * 6)}" r="${f1(1 + Math.random())}" fill="#f6c21c"/>`;
    return `<svg viewBox="0 0 120 104">
      ${u('lamp', 0, 50, 16, 36)}${u('lamp', 104, 50, 16, 36)}
      ${ground(60, 97, 54)}
      <path d="M18 82 H102 L96 93 H24Z" fill="#8d5524" stroke="#5d3a17" stroke-width=".8"/>
      <rect x="15" y="75" width="90" height="8" rx="2" fill="#f4c430" stroke="#c99a10" stroke-width=".8"/>
      <path d="M15 79 H105" stroke="#e8711a" stroke-width="1.4"/>
      <path d="M32 74 Q60 50 88 74Z" fill="url(#gGold)" stroke="#a8740c" stroke-width="1"/>
      <ellipse cx="60" cy="63" rx="26" ry="5" fill="#f2b705" stroke="#c98d06" stroke-width=".8"/>
      <ellipse cx="60" cy="62" rx="20" ry="3.4" fill="#ffd23f"/>${dots}
      ${u('kalash', 49, 28, 22, 26)}
      <ellipse cx="24" cy="73" rx="8" ry="2.4" fill="url(#gGold)" stroke="#a8740c" stroke-width=".6"/><ellipse cx="24" cy="71.6" rx="6" ry="1.6" fill="#ffd23f"/>
      <ellipse cx="96" cy="73" rx="8" ry="2.4" fill="url(#gGold)" stroke="#a8740c" stroke-width=".6"/><ellipse cx="96" cy="71.6" rx="6" ry="1.6" fill="#e53950"/>
      ${mg(36, 70, 3.2, true)}${mg(84, 70, 3.2)}${mg(42, 88, 2.6)}${mg(78, 88, 2.6, true)}
      ${garland([22, 30], [60, 12], [98, 30], 11, 3)}
      <path d="M58 22 C54 16 50 13 44 12 C50 10 56 14 58 22Z M62 22 C66 16 70 13 76 12 C70 10 64 14 62 22Z" fill="#43a047"/>
    </svg>`;
  },

  /** Karri's Nilayam: a two-floor grey house dressed for the wedding. viewBox 0 0 200 176 */
  karriHouse() {
    const win = (x, y, w, h) => `
      <rect x="${x - 3}" y="${y - 5}" width="${w + 6}" height="4" rx="1" fill="#8b8e94"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5b6f7c" stroke="#6d7076" stroke-width="2"/>
      <rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" fill="#9cc3d4" opacity=".75"/>
      <path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="#6d7076" stroke-width="1.4"/>`;
    let rail = ''; for (let x = 44; x <= 156; x += 6) rail += `<path d="M${x} 66 V80" stroke="#e9eaec" stroke-width="1.6"/>`;
    let grill = ''; for (let x = 86; x <= 114; x += 4) grill += `<path d="M${x} 146 V168" stroke="#2f3236" stroke-width="1.2"/>`;
    let toran = ''; for (let i = 0; i < 7; i++) toran += `<use href="#leafT" x="${88 + i * 4}" y="94" width="4" height="8"/>`;
    let lights = ''; for (let i = 0; i < 12; i++) lights += `<circle cx="${f1(36 + i * 11.6)}" cy="${f1(27 + Math.sin(i * 1.3) * 1.2)}" r="1.4" fill="${['#ffd54f', '#ff8a65', '#fff59d'][i % 3]}"/>`;
    return `<svg viewBox="0 0 200 176">
      <defs><linearGradient id="gWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".18"/><stop offset=".6" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".08"/></linearGradient></defs>
      ${ground(100, 172, 96)}
      <rect x="30" y="20" width="140" height="122" fill="#b9bcc1"/>
      <rect x="30" y="20" width="140" height="122" fill="url(#gWall)"/>
      <rect x="26" y="14" width="148" height="8" rx="1" fill="#9a9da3"/>
      <path d="M26 14 H174" stroke="#7d8086" stroke-width="1"/>${lights}
      <rect x="22" y="80" width="156" height="5" fill="#9a9da3"/>
      <path d="M40 66 H160" stroke="#e9eaec" stroke-width="2"/>${rail}
      ${win(44, 36, 26, 24)}${win(130, 36, 26, 24)}
      <rect x="86" y="34" width="28" height="32" fill="#7b5236" stroke="#6d7076" stroke-width="2"/><path d="M100 34 V66" stroke="#5a3a24" stroke-width="1.2"/>
      ${win(44, 98, 26, 24)}${win(130, 98, 26, 24)}
      <rect x="88" y="100" width="24" height="42" fill="#8a5a36" stroke="#5a3a24" stroke-width="1.6"/>
      <path d="M100 100 V142" stroke="#5a3a24" stroke-width="1.2"/><circle cx="97" cy="122" r="1" fill="#f4c430"/><circle cx="103" cy="122" r="1" fill="#f4c430"/>
      <path d="M84 96 H116" stroke="#7a4a1e" stroke-width="1.2"/>${toran}
      ${garland([84, 97], [100, 106], [116, 97], 6, 2.2)}
      <rect x="10" y="140" width="76" height="28" fill="#cfd1d5" stroke="#a3a6ab" stroke-width="1"/><rect x="114" y="140" width="76" height="28" fill="#cfd1d5" stroke="#a3a6ab" stroke-width="1"/>
      <rect x="8" y="137" width="80" height="5" fill="#a3a6ab"/><rect x="112" y="137" width="80" height="5" fill="#a3a6ab"/>
      <rect x="84" y="134" width="6" height="36" fill="#9a9da3"/><rect x="110" y="134" width="6" height="36" fill="#9a9da3"/>
      <rect x="86" y="146" width="28" height="22" fill="none" stroke="#2f3236" stroke-width="1.4"/>${grill}
      ${mg(87, 133, 3.4)}${mg(113, 133, 3.4, true)}
      ${u('bush', 14, 126, 30, 15)}${u('bush', 156, 126, 30, 15)}
      <rect x="40" y="148" width="30" height="9" rx="1.5" fill="#FFFDF7" stroke="#C69B4B" stroke-width=".8"/>
      <text x="55" y="154.6" text-anchor="middle" font-family="Playfair Display, serif" font-size="5.2" fill="#5A1422">Karri's Nilayam</text>
    </svg>`;
  },

  /** Low flowering hedge — hides the walkers' legs. viewBox 0 0 200 30 */
  hedge() {
    let s = '';
    for (let x = 4; x < 200; x += 9) s += `<circle cx="${x}" cy="${16 + Math.sin(x) * 2}" r="${9 + (x % 3)}" fill="${['#5aa936', '#66b53f', '#4f9a2f'][x % 3]}"/>`;
    for (let x = 8; x < 196; x += 11) s += x % 2 ? mg(x, 10 + (x % 5), 2.6, x % 3 === 0) : `<circle cx="${x}" cy="${12 + (x % 4)}" r="1.8" fill="#f06292"/><circle cx="${x}" cy="${12 + (x % 4)}" r=".7" fill="#fff59d"/>`;
    return `<svg viewBox="0 0 200 30"><rect x="0" y="18" width="200" height="12" fill="#4f9a2f"/>${s}</svg>`;
  },

  /** Folk dancers (chibi). viewBox 0 0 40 70 */
  dancer(kind) {
    const skin = '#e8b07e', out = '#5a3a24';
    const head = (hair, extra = '') => `
      <circle cx="20" cy="14" r="9" fill="${skin}" stroke="${out}" stroke-width=".8"/>${hair}
      <path d="M16.5 14.5 q1.2 -1 2.4 0 M21.2 14.5 q1.2 -1 2.4 0" stroke="${out}" stroke-width=".8" fill="none"/>
      <path d="M18 18 q2 1.6 4 0" stroke="#a0412d" stroke-width=".8" fill="none"/>
      <circle cx="15.8" cy="17" r="1.3" fill="#f28b82" opacity=".55"/><circle cx="24.2" cy="17" r="1.3" fill="#f28b82" opacity=".55"/>${extra}`;
    if (kind === 1) { // man with kolatam sticks, white dhoti, turban
      return `<svg viewBox="0 0 40 70">
        <path d="M6 10 L12 26 M34 10 L28 26" stroke="#c0392b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M13 26 L8 14 M27 26 L32 14" stroke="${skin}" stroke-width="3" stroke-linecap="round"/>
        <path d="M12 24 Q20 22 28 24 L27 40 H13Z" fill="#f4c430" stroke="${out}" stroke-width=".8"/>
        <path d="M13 40 H27 L29 60 H22 L20 48 L18 60 H11Z" fill="#fffaf0" stroke="#d8ccb4" stroke-width=".8"/>
        <path d="M11 58 H18 M22 58 H29" stroke="#d4a017" stroke-width="1.4"/>
        <ellipse cx="14" cy="62" rx="4" ry="1.6" fill="${out}"/><ellipse cx="26" cy="62" rx="4" ry="1.6" fill="${out}"/>
        ${head('<path d="M10.5 12 Q20 1 29.5 12 Q20 8 10.5 12Z" fill="#c0392b"/><circle cx="20" cy="6" r="1.6" fill="#f4c430"/>')}
      </svg>`;
    }
    if (kind === 2) { // woman in langa-voni with kolatam sticks
      return `<svg viewBox="0 0 40 70">
        <path d="M5 12 L12 25 M35 12 L28 25" stroke="#2e7d32" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M13 25 L8 15 M27 25 L32 15" stroke="${skin}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M13 23 Q20 21 27 23 L26 34 H14Z" fill="#2e7d32" stroke="${out}" stroke-width=".8"/>
        <path d="M14 34 H26 L33 60 H7Z" fill="#c62f3b" stroke="#8e1c27" stroke-width=".8"/>
        <path d="M8 57 H32" stroke="#f4c430" stroke-width="2"/><path d="M26 23 L14 34" stroke="#f06292" stroke-width="3"/>
        <ellipse cx="16" cy="62" rx="3" ry="1.3" fill="${out}"/><ellipse cx="24" cy="62" rx="3" ry="1.3" fill="${out}"/>
        ${head('<path d="M11 14 Q11 4 20 4 Q29 4 29 14 Q27 9 20 9 Q13 9 11 14Z" fill="#2b1a12"/><path d="M28 12 Q33 20 30 30" stroke="#2b1a12" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="29" cy="11" r="1.4" fill="#fff"/><circle cx="30" cy="14" r="1.4" fill="#fff"/>', '<circle cx="20" cy="10.5" r=".9" fill="#d81b60"/>')}
      </svg>`;
    }
    // drummer with a dappu (frame drum)
    return `<svg viewBox="0 0 40 70">
      <path d="M12 24 Q20 22 28 24 L27 40 H13Z" fill="#1e88e5" stroke="${out}" stroke-width=".8"/>
      <path d="M13 40 H27 L29 60 H22 L20 48 L18 60 H11Z" fill="#fffaf0" stroke="#d8ccb4" stroke-width=".8"/>
      <ellipse cx="14" cy="62" rx="4" ry="1.6" fill="${out}"/><ellipse cx="26" cy="62" rx="4" ry="1.6" fill="${out}"/>
      <circle cx="11" cy="33" r="9" fill="#f5e6c8" stroke="#8d5524" stroke-width="2"/>
      <path d="M27 26 L33 18" stroke="${skin}" stroke-width="3" stroke-linecap="round"/><path d="M33 18 L28 31" stroke="#8d5524" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M13 26 L9 30" stroke="${skin}" stroke-width="3" stroke-linecap="round"/>
      ${head('<path d="M11 13 Q11 4 20 4 Q29 4 29 13 Q26 8 20 8 Q14 8 11 13Z" fill="#241510"/><path d="M11.4 9.5 Q20 6 28.6 9.5" stroke="#e53935" stroke-width="2" fill="none"/>')}
    </svg>`;
  },

  /** Decorated horse cart (jatka). viewBox 0 0 170 100 */
  horseCart() {
    let spokes = ''; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; spokes += `<path d="M48 76 L${f1(48 + Math.cos(a) * 17)} ${f1(76 + Math.sin(a) * 17)}"/>`; }
    let scal = ''; for (let i = 0; i < 9; i++) scal += `<circle cx="${18 + i * 7}" cy="30" r="3.6" fill="#f4c430"/>`;
    return `<svg viewBox="0 0 170 100">
      ${ground(88, 96, 80)}
      <!-- cart -->
      <path d="M78 66 L128 62" stroke="#8d5524" stroke-width="3" stroke-linecap="round"/>
      <rect x="18" y="50" width="62" height="16" rx="3" fill="#c0392b" stroke="#7a2a1d" stroke-width="1"/>
      <path d="M18 56 H80" stroke="#f4c430" stroke-width="1.6"/>
      ${scal}<path d="M14 30 Q50 6 86 30Z" fill="#e85d3a" stroke="#9e2a1e" stroke-width="1"/>
      <path d="M50 12 L30 30 M50 12 L50 30 M50 12 L70 30" stroke="#f4c430" stroke-width="1.4"/>
      <path d="M20 30 V50 M80 30 V50" stroke="url(#gGold)" stroke-width="2.4"/>
      ${garland([22, 32], [50, 44], [78, 32], 7, 2.6)}
      <circle cx="48" cy="76" r="20" fill="none" stroke="#5d3a17" stroke-width="3.4"/><g stroke="#8d5524" stroke-width="1.4">${spokes}</g><circle cx="48" cy="76" r="3.4" fill="url(#gGold)"/>
      <!-- horse -->
      <path d="M118 52 C108 54 106 64 109 72" stroke="#6d4c41" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M125 64 L123 86 M131 64 L132 86 M143 64 L141 86 M150 62 L152 86" stroke="#8a7b6a" stroke-width="5.6" stroke-linecap="round"/>
      <path d="M125 64 L123 86 M131 64 L132 86 M143 64 L141 86 M150 62 L152 86" stroke="#f7f3ec" stroke-width="4" stroke-linecap="round"/>
      <path d="M121 87 h5 M129 87 h5 M138 87 h5 M149 87 h5" stroke="#5d4037" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="136" cy="55" rx="21" ry="11.5" fill="#f7f3ec" stroke="#8a7b6a" stroke-width="1.2"/>
      <path d="M146 50 C148 40 152 32 158 27 L164 31 C160 38 158 46 157 56Z" fill="#f7f3ec" stroke="#8a7b6a" stroke-width="1.2"/>
      <path d="M155 28 C157 22 163 20 167 24 L172 33 C173 36 170 39 167 37 L160 34Z" fill="#f7f3ec" stroke="#8a7b6a" stroke-width="1.2"/>
      <path d="M157 24 L157 17 L161 22Z" fill="#f7f3ec" stroke="#8a7b6a" stroke-width="1"/>
      <path d="M154 27 C150 32 148 40 147 48 C145 40 147 31 152 25Z" fill="#6d4c41"/>
      <circle cx="164" cy="27" r="1.1" fill="#2b1a12"/><circle cx="170.5" cy="34" r=".7" fill="#8a7b6a"/>
      <path d="M158 18 C156 10 160 6 164 8" stroke="#e53935" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <rect x="128" y="43" width="20" height="14" rx="3" fill="#c0392b" stroke="#7a2a1d" stroke-width=".8"/><path d="M128 53 H148" stroke="#f4c430" stroke-width="1.4"/>
      ${garland([149, 40], [154, 50], [160, 38], 5, 2.4)}
      <path d="M167 31 L136 46" stroke="#7a4a1e" stroke-width="1"/>
    </svg>`;
  },
};
