/* INK LEGACY — procedural artwork library (inline SVG, no external images) */
(function () {
  const W = '#F5F5F5', G = '#D4AF37', R = '#B00020', K = '#080808';
  const L = (n, f) => Array.from({ length: n }, (_, i) => f(i, n)).join('');
  let uid = 0;

  /* ---------- tattoo motifs, viewBox 0 0 200 260 ---------- */
  const M = {
    realism: () => {
      const lash = L(17, (i, n) => {
        const t = i / (n - 1), u = 1 - t;
        const x = u * u * 20 + 2 * u * t * 100 + t * t * 180;
        const y = u * u * 130 + 2 * u * t * 60 + t * t * 130;
        return `<line x1="${x}" y1="${y}" x2="${x + (x - 100) * 0.13}" y2="${y - 12 - Math.sin(t * Math.PI) * 6}"/>`;
      });
      const iris = L(48, (i) => {
        const a = (i / 48) * Math.PI * 2;
        return `<line x1="${100 + Math.cos(a) * 15}" y1="${130 + Math.sin(a) * 15}" x2="${100 + Math.cos(a) * 37}" y2="${130 + Math.sin(a) * 37}" stroke="${G}" stroke-width=".7" opacity=".75"/>`;
      });
      const hatch = L(14, (i) => `<path d="M${30 + i * 10} ${178 + (i % 3) * 3} q4 ${14 + (i % 4) * 3} 2 ${26 + (i % 5) * 4}" opacity=".5"/>`);
      return `<g fill="none" stroke="${W}" stroke-width="1.3" stroke-linecap="round">
        <path d="M20 130 Q100 60 180 130 Q100 200 20 130Z"/>${lash}
        <circle cx="100" cy="130" r="38" stroke="${G}" stroke-width="1.6"/>${iris}
        <circle cx="100" cy="130" r="15" fill="${K}" stroke="${R}" stroke-width="2"/>
        <circle cx="112" cy="117" r="5" fill="${W}" stroke="none"/>
        <path d="M40 122 Q100 82 160 122" stroke="${R}" stroke-width=".8" opacity=".7"/>
        <path d="M96 190 q-6 24 2 38 q10 -14 -2 -38z" fill="${R}" stroke="none" opacity=".9"/>${hatch}
        <path d="M30 96 Q100 38 170 96" stroke-width="1"/></g>`;
    },
    japanese: () => {
      const waves = L(6, (r) => L(5, (c) => {
        const cx = c * 44 + (r % 2 ? 22 : 0), cy = 152 + r * 17;
        return [24, 17, 10].map((rr, k) => `<path d="M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}" stroke="${k === 1 ? G : W}" stroke-width="1.2" fill="none"/>`).join('');
      }));
      return `<g stroke-linecap="round">
        <circle cx="100" cy="82" r="48" fill="${R}"/>
        <path d="M30 80 q20 -10 40 0 M130 60 q20 -10 40 0 M20 110 q25 -12 50 0" stroke="${W}" stroke-width="1.2" fill="none" opacity=".7"/>
        <path d="M60 158 C84 112 138 116 158 146 C140 142 128 150 124 162 C112 154 90 156 78 170 C70 166 64 164 60 158Z" fill="${K}" stroke="${G}" stroke-width="1.6"/>
        <path d="M158 146 L186 128 L180 156 L186 178 L156 160Z" fill="${R}" stroke="${G}" stroke-width="1.2"/>
        <circle cx="82" cy="148" r="3.4" fill="${W}"/>
        <path d="M96 138 q8 12 2 26 M110 136 q8 12 2 26 M124 140 q6 10 0 22" stroke="${G}" stroke-width=".9" fill="none"/>
        ${waves}</g>`;
    },
    skull: () => {
      const teeth = L(7, (i) => `<rect x="${72 + i * 8.6}" y="180" width="7" height="17" rx="2"/>`);
      const hatch = L(16, (i) => `<path d="M${52 + i * 6} ${86 + Math.abs(8 - i) * 2.2} l-5 ${12 + (i % 4) * 4}" opacity=".35"/>`);
      return `<g fill="none" stroke="${W}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M100 38 C52 38 34 80 44 118 C49 138 62 148 66 160 L66 182 H134 V160 C138 148 151 138 156 118 C166 80 148 38 100 38Z"/>
        <ellipse cx="76" cy="112" rx="15" ry="18" fill="${K}"/><ellipse cx="124" cy="112" rx="15" ry="18" fill="${K}"/>
        <circle cx="76" cy="114" r="3" fill="${R}" stroke="none"/><circle cx="124" cy="114" r="3" fill="${R}" stroke="none"/>
        <path d="M100 126 L91 150 H109Z" fill="${K}"/>${teeth}${hatch}
        <path d="M66 182 H134" stroke="${G}"/>
        <path d="M30 200 q70 40 140 0 M24 214 q76 46 152 0" stroke="${G}" stroke-width="1" opacity=".8"/>
        <circle cx="40" cy="54" r="3" fill="${G}" stroke="none"/><circle cx="160" cy="54" r="3" fill="${G}" stroke="none"/>
        <path d="M100 20 V34 M88 24 L100 34 L112 24" stroke="${G}"/></g>`;
    },
    traditional: () => {
      const petals = [34, 26, 18, 10].map((r, k) => L(5 + k, (i, n) => {
        const a = (i / n) * Math.PI * 2 + k * 0.5;
        return `<circle cx="${100 + Math.cos(a) * r * 0.55}" cy="${186 + Math.sin(a) * r * 0.55}" r="${r * 0.55}" fill="${k % 2 ? R : K}" stroke="${W}" stroke-width="1.1"/>`;
      })).join('');
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M100 14 L113 100 L100 112 L87 100Z" fill="${W}" stroke="${K}" stroke-width="1"/>
        <path d="M100 14 V112" stroke="${G}" stroke-width="1"/>
        <rect x="76" y="108" width="48" height="8" rx="4" fill="${G}"/><rect x="95" y="116" width="10" height="34" fill="${R}" stroke="${G}"/>
        <circle cx="100" cy="156" r="7" fill="${G}"/>${petals}
        <path d="M30 222 C60 204 80 230 100 222 C120 230 140 204 170 222 L162 242 C140 232 120 248 100 242 C80 248 60 232 38 242Z" fill="${R}" stroke="${W}" stroke-width="1.2"/>
        <path d="M60 168 q-22 -10 -30 8 q14 14 32 2 M140 168 q22 -10 30 8 q-14 14 -32 2" fill="${K}" stroke="${G}" stroke-width="1.2"/></g>`;
    },
    neotraditional: () => `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M100 232 C14 170 22 82 100 118 C178 82 186 170 100 232Z" fill="${R}" stroke="${G}" stroke-width="2.4"/>
        <path d="M100 210 C42 164 50 104 100 130 C150 104 158 164 100 210Z" fill="none" stroke="${W}" stroke-width="1"/>
        <circle cx="100" cy="162" r="11" fill="${K}" stroke="${G}" stroke-width="1.6"/><path d="M100 168 V186" stroke="${G}" stroke-width="3"/>
        <path d="M70 118 L76 80 L88 104 L100 66 L112 104 L124 80 L130 118" fill="${G}" stroke="${K}" stroke-width="1.2"/>
        <circle cx="100" cy="66" r="4" fill="${W}"/>
        <path d="M18 150 q-6 -34 20 -46 M182 150 q6 -34 -20 -46 M30 190 q-14 -4 -14 -22 M170 190 q14 -4 14 -22" fill="none" stroke="${G}" stroke-width="1.6"/>
        ${L(6, (i) => `<circle cx="${50 + i * 20}" cy="${244 - Math.abs(2.5 - i) * 4}" r="2.4" fill="${G}"/>`)}</g>`,
    geometric: () => {
      const polys = L(12, (i) => `<g transform="rotate(${i * 15} 100 130)"><rect x="52" y="82" width="96" height="96" fill="none" stroke="${i % 2 ? G : W}" stroke-width="${i % 3 ? 0.7 : 1.3}"/></g>`);
      return `<g fill="none">${polys}
        <circle cx="100" cy="130" r="86" stroke="${G}" stroke-width="1.6"/><circle cx="100" cy="130" r="70" stroke="${W}" stroke-width=".7" stroke-dasharray="2 4"/>
        <path d="M100 52 L168 170 H32Z" stroke="${R}" stroke-width="1.6"/><path d="M100 208 L32 90 H168Z" stroke="${R}" stroke-width="1.6"/>
        <circle cx="100" cy="130" r="22" fill="${K}" stroke="${G}" stroke-width="1.6"/><circle cx="100" cy="130" r="6" fill="${R}"/>
        ${L(24, (i) => { const a = i / 24 * Math.PI * 2; return `<circle cx="${100 + Math.cos(a) * 95}" cy="${130 + Math.sin(a) * 95}" r="1.6" fill="${G}"/>`; })}</g>`;
    },
    tribal: () => {
      const half = `<path d="M100 18 C86 52 94 82 74 108 C62 126 42 134 24 178 C56 162 82 156 100 126Z"/>
        <path d="M100 134 C84 152 80 176 56 196 C46 206 34 212 24 238 C58 230 84 214 100 182Z"/>
        <path d="M66 70 C54 76 44 88 40 104 C54 96 64 90 72 86Z"/>
        <path d="M82 40 C66 38 52 46 44 60 C60 56 72 56 86 62Z"/>`;
      return `<g fill="${W}" stroke="${G}" stroke-width="1.4" stroke-linejoin="round">${half}<g transform="translate(200 0) scale(-1 1)">${half}</g>
        <circle cx="100" cy="142" r="9" fill="${R}" stroke="${G}"/><path d="M100 226 L92 244 L108 244Z"/></g>`;
    },
    fineline: () => {
      const leaves = L(9, (i) => {
        const y = 222 - i * 18, s = i % 2 ? 1 : -1, x = 100 + Math.sin(i * 0.9) * 12;
        return `<path d="M${x} ${y} q${s * 30} -14 ${s * 44} -2 q${-s * 14} 18 ${-s * 44} 2z"/><path d="M${x} ${y} l${s * 38} -6" stroke-width=".5"/>`;
      });
      return `<g fill="none" stroke="${W}" stroke-width=".9" stroke-linecap="round">
        <path d="M100 250 C86 210 120 170 96 130 C78 100 108 70 100 36"/>${leaves}
        <path d="M148 30 a26 26 0 1 0 22 40 a20 20 0 1 1 -22 -40z" stroke="${G}" stroke-width="1.1"/>
        ${L(10, (i) => `<circle cx="${30 + (i * 37) % 150}" cy="${24 + (i * 53) % 90}" r="${0.8 + (i % 3) * 0.5}" fill="${G}" stroke="none"/>`)}
        <circle cx="100" cy="30" r="5" stroke="${R}" stroke-width="1.2"/></g>`;
    },
  };
  M.rose = M.traditional;

  const BGS = { skin: ['#4a2a22', '#120a09'], dark: ['#1d1d1d', '#050505'], red: ['#5e0016', '#0a0204'], gold: ['#43360d', '#080704'] };
  const tile = (name, o = {}) => {
    const id = 'ag' + ++uid, [a, b] = BGS[o.bg || 'skin'];
    return `<svg viewBox="${o.vb || '0 0 200 260'}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs><radialGradient id="${id}" cx="50%" cy="42%" r="78%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>
      <radialGradient id="${id}v" cx="50%" cy="50%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
      <rect x="-300" y="-300" width="800" height="900" fill="url(#${id})"/>
      <g ${o.tf ? `transform="${o.tf}"` : ''}>${M[name]()}</g>
      <rect x="-300" y="-300" width="800" height="900" fill="url(#${id}v)"/></svg>`;
  };

  /* ---------- artist portraits, viewBox 0 0 300 400 ---------- */
  const portrait = (p) => {
    const id = 'pt' + ++uid;
    const hair = {
      short: `<path d="M98 186 C92 118 208 118 202 186 C192 152 108 152 98 186Z" fill="${p.hair}"/>`,
      long: `<path d="M96 190 C86 110 214 110 204 190 L214 300 L192 300 L196 200 C190 150 110 150 104 200 L108 300 L86 300Z" fill="${p.hair}"/>`,
      mohawk: `<path d="M138 140 C140 70 160 70 162 140 L158 168 H142Z" fill="${p.hair}"/><path d="M100 176 C104 150 196 150 200 176 C190 160 110 160 100 176Z" fill="${p.hair}" opacity=".45"/>`,
      bun: `<circle cx="150" cy="106" r="22" fill="${p.hair}"/><path d="M98 186 C92 124 208 124 202 186 C192 150 108 150 98 186Z" fill="${p.hair}"/>`,
      buzz: `<path d="M99 184 C94 128 206 128 201 184 C192 156 108 156 99 184Z" fill="${p.hair}" opacity=".55"/>`,
    }[p.hs];
    const beard = p.beard ? `<path d="M102 196 C106 270 194 270 198 196 C190 238 110 238 102 196Z" fill="${p.hair}"/>` : '';
    const neck = [
      `<path d="M128 262 q22 14 44 0 M126 276 q24 16 48 0 M124 290 q26 18 52 0" fill="none" stroke="${G}" stroke-width="1.6"/>`,
      `<path d="M150 252 v56 M138 262 q12 -10 24 0 M138 280 q12 -10 24 0" fill="none" stroke="${W}" stroke-width="1.6"/><circle cx="130" cy="300" r="3" fill="${R}"/>`,
      `<path d="M124 258 l26 22 l26 -22 M124 282 l26 22 l26 -22" fill="none" stroke="${W}" stroke-width="1.5"/>`,
      `<path d="M128 256 c20 -10 24 22 46 8 M126 280 c20 -10 26 22 48 8" fill="none" stroke="${R}" stroke-width="2"/>`,
      `<path d="M150 254 l-10 18 h20z M150 280 l-10 18 h20z" fill="none" stroke="${G}" stroke-width="1.6"/>`,
    ][p.tat % 5];
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs><radialGradient id="${id}" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="${p.acc}" stop-opacity=".55"/><stop offset=".6" stop-color="#150808"/><stop offset="1" stop-color="#050505"/></radialGradient>
      <linearGradient id="${id}f" x1="0" x2="0" y1=".5" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>
      <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
      <rect width="300" height="400" fill="url(#${id})"/>
      <path d="M10 400 C20 330 86 304 150 298 C214 304 280 330 290 400Z" fill="#0f0f0f" stroke="${p.acc}" stroke-opacity=".5"/>
      <path d="M118 244 H182 V306 Q150 332 118 306Z" fill="${p.skin}"/><path d="M118 244 H182 V306 Q150 332 118 306Z" fill="url(#${id}s)"/>
      ${neck}
      <ellipse cx="98" cy="196" rx="8" ry="14" fill="${p.skin}"/><ellipse cx="202" cy="196" rx="8" ry="14" fill="${p.skin}"/>
      <ellipse cx="150" cy="190" rx="52" ry="64" fill="${p.skin}"/><ellipse cx="150" cy="190" rx="52" ry="64" fill="url(#${id}s)"/>
      ${beard}${hair}
      <path d="M118 184 h20 M162 184 h20" stroke="#0a0a0a" stroke-width="4" stroke-linecap="round"/>
      <path d="M118 174 q10 -6 22 -2 M160 172 q12 -4 22 2" stroke="${p.hair}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M150 188 v16 q-6 4 -10 0" stroke="#000" stroke-opacity=".35" fill="none" stroke-width="2"/>
      <path d="M134 224 q16 8 32 0" stroke="#000" stroke-opacity=".5" fill="none" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="150" cy="190" rx="52" ry="64" fill="none" stroke="${p.acc}" stroke-opacity=".5"/>
      <rect width="300" height="400" fill="url(#${id}f)"/></svg>`;
  };

  /* ---------- full-screen "photography" panel: sleeve in red/gold light ---------- */
  const photo = () => {
    const id = 'ph' + ++uid;
    const arm = 'M-80 640 C260 500 640 430 1020 380 L1700 320 L1700 640 C1200 650 820 730 420 880 L-80 940Z';
    const motif = (n, x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-100 -130)">${M[n]()}</g>`;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="${id}b" cx="68%" cy="30%" r="80%"><stop offset="0" stop-color="#5e0f1c"/><stop offset=".5" stop-color="#1a0709"/><stop offset="1" stop-color="#050505"/></radialGradient>
        <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a5c"/><stop offset=".45" stop-color="#6e4332"/><stop offset="1" stop-color="#2a1511"/></linearGradient>
        <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${G}" stop-opacity="0"/><stop offset=".6" stop-color="${G}" stop-opacity=".9"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></linearGradient>
        <radialGradient id="${id}v" cx="50%" cy="50%" r="75%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
        <clipPath id="${id}c"><path d="${arm}"/></clipPath></defs>
      <rect width="1600" height="900" fill="url(#${id}b)"/>
      ${L(26, (i) => `<circle cx="${(i * 211) % 1600}" cy="${(i * 137) % 900}" r="${1 + (i % 4)}" fill="${G}" opacity="${0.15 + (i % 5) * 0.07}"/>`)}
      <path d="${arm}" fill="url(#${id}a)"/>
      <g clip-path="url(#${id}c)">
        <rect x="-100" y="300" width="1800" height="640" fill="#050505" opacity=".35"/>
        ${motif('japanese', 360, 650, 2.1, -18)}${motif('skull', 760, 540, 1.9, -8)}${motif('neotraditional', 1130, 500, 1.9, -4)}${motif('geometric', 1500, 480, 1.7, 8)}${motif('traditional', 120, 780, 1.6, -22)}
        <path d="M-80 640 C260 500 640 430 1020 380 L1700 320" fill="none" stroke="url(#${id}r)" stroke-width="10"/>
        <rect x="-100" y="300" width="1800" height="660" fill="url(#${id}b)" opacity=".28"/>
      </g>
      <rect width="1600" height="900" fill="url(#${id}v)"/></svg>`;
  };

  /* ---------- CTA background: dark studio ---------- */
  const studio = () => {
    const id = 'st' + ++uid;
    const frames = L(7, (i) => {
      const n = ['skull', 'realism', 'japanese', 'geometric', 'traditional', 'tribal', 'fineline'][i];
      const x = 80 + i * 215, y = 70 + (i % 3) * 36;
      return `<g transform="translate(${x} ${y})"><rect width="150" height="196" fill="#0b0707" stroke="${G}" stroke-opacity=".5"/><svg x="8" y="8" width="134" height="180" viewBox="0 0 200 260" opacity=".75">${M[n]()}</svg></g>`;
    });
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140809"/><stop offset="1" stop-color="#050505"/></linearGradient>
      <radialGradient id="${id}l" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="${G}" stop-opacity=".55"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}n" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${R}" stop-opacity=".7"/><stop offset="1" stop-color="${R}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}v" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient></defs>
      <rect width="1600" height="900" fill="url(#${id}w)"/>
      ${frames}
      <ellipse cx="800" cy="170" rx="260" ry="90" fill="url(#${id}n)"/>
      <text x="800" y="196" text-anchor="middle" font-family="Syne, sans-serif" font-weight="800" font-size="86" fill="none" stroke="${R}" stroke-width="2.2" opacity=".85" letter-spacing="14">INK</text>
      <g stroke="${G}" stroke-opacity=".5"><line x1="400" y1="0" x2="400" y2="150"/><line x1="1200" y1="0" x2="1200" y2="150"/></g>
      <path d="M340 150 L460 150 L420 232 L380 232Z M1140 150 L1260 150 L1220 232 L1180 232Z" fill="#0d0d0d" stroke="${G}" stroke-opacity=".6"/>
      <path d="M380 232 L300 900 H500Z M1220 232 L1140 900 H1340Z" fill="url(#${id}l)" opacity=".5"/>
      <g fill="#070707" stroke="${G}" stroke-opacity=".35">
        <path d="M560 900 L600 640 C620 560 700 540 760 570 L1040 620 C1100 630 1120 690 1100 740 L1060 900Z"/>
        <path d="M640 600 C600 520 640 470 700 480 L730 560Z"/><rect x="1130" y="560" width="30" height="340"/></g>
      <rect width="1600" height="900" fill="url(#${id}v)"/></svg>`;
  };

  window.ART = { tile, portrait, photo, studio, motifs: Object.keys(M) };
})();
