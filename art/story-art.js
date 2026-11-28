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

  /** Karri's Nilayam — realistic two-floor grey house with a covered parking bay on the left. viewBox 0 0 240 190 */
  karriHouse() {
    const glass = (x, y, w, h) => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#kGlass)" stroke="#3d4247" stroke-width="1.6"/>
      <path d="M${x + w / 2} ${y} V${y + h}" stroke="#3d4247" stroke-width="1.2"/>
      <path d="M${x + 3} ${y + h - 3} L${x + w * .45} ${y + 3}" stroke="#fff" stroke-width="2.4" opacity=".28"/>
      <path d="M${x + w * .55} ${y + h - 3} L${x + w - 3} ${y + h * .35}" stroke="#fff" stroke-width="1.4" opacity=".2"/>`;
    const sunshade = (x, y, w) => `<rect x="${x - 4}" y="${y}" width="${w + 8}" height="4" fill="#8e949b"/><rect x="${x - 4}" y="${y + 4}" width="${w + 8}" height="3" fill="#000" opacity=".12"/>`;
    let rail = ''; for (let x = 104; x <= 214; x += 5) rail += `<path d="M${x} 86 V100" stroke="#cfd3d7" stroke-width="1.2"/>`;
    let tiles = ''; for (let x = 12; x < 84; x += 9) tiles += `<path d="M${x} 158 L${x - 6} 174" stroke="#b9b4aa" stroke-width=".7"/>`;
    for (let y = 162; y < 174; y += 5) tiles += `<path d="M4 ${y} H90" stroke="#b9b4aa" stroke-width=".6"/>`;
    let gate = ''; for (let x = 12; x <= 84; x += 4) gate += `<path d="M${x} 146 V172" stroke="#2b2e33" stroke-width="1.1"/>`;
    let pg = ''; for (let x = 153; x <= 170; x += 3.4) pg += `<path d="M${x.toFixed(1)} 152 V172" stroke="#2b2e33" stroke-width="1"/>`;
    let lights = ''; for (let i = 0; i < 18; i++) lights += `<circle cx="${(96 + i * 7.6).toFixed(1)}" cy="${(30.5 + Math.sin(i * 1.7) * .8).toFixed(1)}" r="1.1" fill="${['#ffe082', '#ffab91', '#fff59d'][i % 3]}"/>`;
    let toran = ''; for (let i = 0; i < 8; i++) toran += `<use href="#leafT" x="${(143 + i * 3.6).toFixed(1)}" y="113" width="3.6" height="7"/>`;
    return `<svg viewBox="0 0 240 190">
      <defs>
        <linearGradient id="kWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cdd2"/><stop offset="1" stop-color="#a9aeb4"/></linearGradient>
        <linearGradient id="kWall2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3b8be"/><stop offset="1" stop-color="#959ba2"/></linearGradient>
        <linearGradient id="kGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5c7486"/><stop offset=".55" stop-color="#3e5466"/><stop offset="1" stop-color="#2c3d4b"/></linearGradient>
        <linearGradient id="kWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4226"/><stop offset=".5" stop-color="#8a5a36"/><stop offset="1" stop-color="#5e391f"/></linearGradient>
        <linearGradient id="kFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d4ca"/><stop offset="1" stop-color="#c7c1b5"/></linearGradient>
        <radialGradient id="kShadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="122" cy="178" rx="120" ry="9" fill="url(#kShadow)"/>
      <rect x="194" y="6" width="22" height="18" rx="4" fill="#2b2e33"/><path d="M196 10 H214 M196 15 H214" stroke="#3f444a" stroke-width="1"/><rect x="190" y="22" width="30" height="4" fill="#8e949b"/>
      <rect x="96" y="12" width="40" height="20" fill="url(#kWall2)"/><rect x="94" y="9" width="44" height="4" fill="#80868d"/><rect x="104" y="16" width="10" height="16" fill="#6b4a30"/>
      <rect x="88" y="30" width="146" height="128" fill="url(#kWall)"/>
      <rect x="86" y="26" width="150" height="6" fill="#8e949b"/><path d="M86 32 H236" stroke="#000" stroke-opacity=".15" stroke-width="2"/>${lights}
      <rect x="98" y="40" width="122" height="46" fill="url(#kWall2)"/>
      ${sunshade(110, 42, 40)}${glass(112, 50, 36, 30)}
      ${sunshade(166, 42, 40)}${glass(168, 50, 36, 30)}
      <rect x="96" y="86" width="130" height="5" fill="#7d838a"/><rect x="96" y="91" width="130" height="3" fill="#000" opacity=".15"/>
      <path d="M100 86 H222" stroke="#d6dade" stroke-width="1.6"/>${rail}<path d="M100 100 H222" stroke="#d6dade" stroke-width="2"/>
      <rect x="100" y="100" width="122" height="2" fill="#7d838a"/>
      <circle cx="108" cy="82" r="3.4" fill="#4caf50"/><rect x="105.5" y="83" width="5" height="4" fill="#a1683a"/>
      <circle cx="216" cy="82" r="3.4" fill="#66bb6a"/><rect x="213.5" y="83" width="5" height="4" fill="#a1683a"/>
      ${sunshade(100, 108, 34)}${glass(102, 116, 30, 28)}
      ${sunshade(186, 108, 34)}${glass(188, 116, 30, 28)}
      <rect x="138" y="112" width="40" height="46" fill="#7d838a"/>
      <rect x="142" y="118" width="32" height="40" fill="url(#kWood)" stroke="#3d2716" stroke-width="1.2"/>
      <path d="M158 118 V158 M146 124 H154 M162 124 H170 M146 140 H154 M162 140 H170" stroke="#3d2716" stroke-width=".9"/>
      <circle cx="155" cy="139" r="1" fill="#f4c430"/><circle cx="161" cy="139" r="1" fill="#f4c430"/>
      <path d="M140 113 H176" stroke="#7a4a1e" stroke-width="1"/>${toran}
      ${garland([138, 114], [158, 122], [178, 114], 7, 2.3)}
      <circle cx="140" cy="128" r="2" fill="#fff8dc"/><circle cx="176" cy="128" r="2" fill="#fff8dc"/>
      <rect x="138" y="156" width="40" height="3" fill="#6e747b"/>
      <rect x="6" y="66" width="84" height="6" fill="#8e949b"/><rect x="6" y="72" width="84" height="4" fill="#000" opacity=".2"/>
      <rect x="10" y="76" width="4" height="82" fill="#b3b8be"/><rect x="10" y="76" width="1.4" height="82" fill="#fff" opacity=".4"/>
      <rect x="84" y="76" width="4" height="82" fill="#9aa0a7"/>
      <rect x="14" y="76" width="70" height="82" fill="#aeb3b9"/><rect x="14" y="76" width="70" height="20" fill="#000" opacity=".12"/><rect x="40" y="96" width="22" height="30" fill="#8e949b"/><rect x="42" y="98" width="18" height="26" fill="url(#kGlass)" opacity=".8"/>
      <path d="M4 158 H90 L92 176 H2Z" fill="url(#kFloor)"/>${tiles}
      <g transform="translate(14 136)">
        <!-- compact SUV (Creta-style) parked in the porch -->
        <ellipse cx="34" cy="30.5" rx="34" ry="2.4" fill="#000" opacity=".22"/>
        <path d="M2 26 L2 17 Q2 12.6 7 11.8 L18 10.6 L26.5 3.2 Q28.6 1.4 32 1.4 L51 1.4 Q55 1.4 57.6 4.6 L62.6 10.8 Q67 11.8 67.4 16 L67.6 26 Z" fill="#eceff1" stroke="#5b6168" stroke-width=".9"/>
        <path d="M2 21 H67.6 V26 H2Z" fill="#3a3f44"/>
        <path d="M19.6 10.4 L27.4 4.2 Q28.6 3.2 30.4 3.2 L40 3.2 V10.4Z" fill="#2f3b45"/>
        <path d="M41.6 3.2 H50.6 Q53.4 3.2 55.2 5.4 L59.6 10.4 H41.6Z" fill="#2f3b45"/>
        <path d="M22 8 L27 4.4" stroke="#fff" stroke-width=".9" opacity=".35"/>
        <path d="M29 0.6 H53" stroke="#2b2e33" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M40.8 10.4 V21 M24 11 V21" stroke="#9aa0a6" stroke-width=".6"/>
        <path d="M33 14 h3 M50 14 h3" stroke="#6c7278" stroke-width="1" stroke-linecap="round"/>
        <path d="M61.6 13.2 L67 14.2 L67 16.4 L61 15.6Z" fill="#dff3ff" stroke="#7a8a96" stroke-width=".5"/>
        <path d="M2.2 13.6 L5.4 13.2 L5.4 16.6 L2.2 17Z" fill="#c62828"/>
        <path d="M5 26 A9 9 0 0 1 23 26Z M46 26 A9 9 0 0 1 64 26Z" fill="#1e2226"/>
        <circle cx="14" cy="26.6" r="6.2" fill="#1f2326"/><circle cx="14" cy="26.6" r="3.4" fill="#b8bec4"/><circle cx="14" cy="26.6" r="1.1" fill="#4a4f55"/>
        <circle cx="55" cy="26.6" r="6.2" fill="#1f2326"/><circle cx="55" cy="26.6" r="3.4" fill="#b8bec4"/><circle cx="55" cy="26.6" r="1.1" fill="#4a4f55"/>
      </g>
      <rect x="92" y="146" width="56" height="26" fill="#d3d6da"/><rect x="176" y="146" width="62" height="26" fill="#d3d6da"/>
      <rect x="90" y="143" width="60" height="4" fill="#9aa0a7"/><rect x="174" y="143" width="66" height="4" fill="#9aa0a7"/>
      <rect x="147" y="140" width="5" height="34" fill="#b3b8be"/><rect x="172" y="140" width="5" height="34" fill="#b3b8be"/>
      <rect x="152" y="152" width="20" height="20" fill="none" stroke="#2b2e33" stroke-width="1.2"/>${pg}
      <rect x="8" y="146" width="80" height="26" fill="none" stroke="#2b2e33" stroke-width="1.4"/>${gate}
      <path d="M8 158 H88" stroke="#2b2e33" stroke-width="1"/>
      <rect x="4" y="140" width="5" height="34" fill="#b3b8be"/><rect x="88" y="140" width="5" height="34" fill="#b3b8be"/>
      ${mg(149.5, 139, 3)}${mg(174.5, 139, 3, true)}
      <rect x="194" y="153" width="34" height="11" rx="1.5" fill="#FFFDF7" stroke="#C69B4B" stroke-width=".9"/>
      <text x="211" y="160.6" text-anchor="middle" font-family="Playfair Display, serif" font-size="5.6" fill="#5A1422">Karri's Nilayam</text>
      ${u('bush', 100, 136, 22, 11)}${u('bush', 212, 136, 22, 11)}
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
