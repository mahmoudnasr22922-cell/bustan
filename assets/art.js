/* بستان — رسومات SVG بسيطة، مفيش صور خارجية ولا إيموجي */
(function (global) {
  const svg = (inner, extra = '') =>
    `<svg viewBox="0 0 120 120" ${extra} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

  const ART = {
    /* الطائر زقزوق — مرشد البستان */
    bird(size = 1) {
      return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M38 78 l-22 6 12 -16 z" fill="#DE9420"/>
        <path d="M38 86 l-22 10 16 -18 z" fill="#F0B14A"/>
        <ellipse cx="62" cy="76" rx="30" ry="26" fill="#F2A93B"/>
        <ellipse cx="64" cy="82" rx="19" ry="16" fill="#FFE9BE"/>
        <circle cx="64" cy="46" r="25" fill="#F7C24E"/>
        <path d="M44 72 q-12 10 6 20 q11 -8 8 -19 z" fill="#E39A2A"/>
        <path d="M82 48 l16 6 -16 7 z" fill="#E4713C"/>
        <circle cx="56" cy="43" r="5.2" fill="#2B2B2B"/>
        <circle cx="54.5" cy="41.4" r="1.7" fill="#fff"/>
        <circle cx="49" cy="55" r="4.6" fill="#F08C6B" opacity=".5"/>
        <path d="M70 24 q9 -13 19 -10 q-3 13 -19 10 z" fill="#3E9B4F"/>
        <path d="M56 100 v10 M68 100 v10" stroke="#E4713C" stroke-width="4" stroke-linecap="round"/>
        <path d="M50 110 h10 M62 110 h10" stroke="#E4713C" stroke-width="4" stroke-linecap="round"/>
      </svg>`;
    },

    sun(color = '#F5B93B') {
      return svg(`<circle cx="60" cy="60" r="26" fill="${color}"/>
        <g stroke="${color}" stroke-width="7" stroke-linecap="round">
          <path d="M60 12 v12M60 96 v12M12 60 h12M96 60 h12M26 26 l9 9M85 85 l9 9M94 26 l-9 9M35 85 l-9 9"/>
        </g>`);
    },

    moon() {
      return svg(`<path d="M74 20 a42 42 0 1 0 0 80 a34 34 0 1 1 0 -80 z" fill="#F5D98B"/>
        <circle cx="52" cy="48" r="5" fill="#E8C468"/><circle cx="44" cy="68" r="3.5" fill="#E8C468"/>`);
    },

    star(color = '#F5B93B') {
      return svg(`<path d="M60 10 l15 31 34 5 -25 24 6 34 -30 -16 -30 16 6 -34 -25 -24 34 -5 z" fill="${color}"/>`);
    },

    heart(color = '#E36B9B') {
      return svg(`<path d="M60 104 C20 78 14 54 28 40 c11 -11 26 -6 32 6 c6 -12 21 -17 32 -6 c14 14 8 38 -32 64 z" fill="${color}"/>`);
    },

    leaf(color = '#3E9B4F') {
      return svg(`<path d="M22 96 C22 44 60 18 100 20 C102 62 74 98 30 98 z" fill="${color}"/>
        <path d="M28 92 C48 70 68 54 92 34" stroke="#2C7A3B" stroke-width="5" fill="none" stroke-linecap="round"/>`);
    },

    flower(petal = '#E4713C', center = '#F5B93B') {
      return svg(`<g>
        <path d="M60 118 V66" stroke="#3E9B4F" stroke-width="7" stroke-linecap="round"/>
        <path d="M60 96 q-22 -2 -24 -22 q22 0 24 22z" fill="#3E9B4F"/>
        <g fill="${petal}">
          <circle cx="60" cy="34" r="15"/><circle cx="60" cy="66" r="15"/>
          <circle cx="33" cy="50" r="15"/><circle cx="87" cy="50" r="15"/>
          <circle cx="41" cy="31" r="13"/><circle cx="79" cy="31" r="13"/>
          <circle cx="41" cy="69" r="13"/><circle cx="79" cy="69" r="13"/>
        </g>
        <circle cx="60" cy="50" r="15" fill="${center}"/>
      </g>`);
    },

    butterfly() {
      return svg(`<g>
        <path d="M60 60 C34 24 10 34 16 54 c4 14 24 18 44 12 z" fill="#8B5FB0"/>
        <path d="M60 60 C86 24 110 34 104 54 c-4 14 -24 18 -44 12 z" fill="#B18AD1"/>
        <path d="M60 62 C38 92 16 88 22 74 c4 -10 22 -14 38 -8 z" fill="#B18AD1"/>
        <path d="M60 62 C82 92 104 88 98 74 c-4 -10 -22 -14 -38 -8 z" fill="#8B5FB0"/>
        <rect x="56" y="44" width="8" height="34" rx="4" fill="#3B3B3B"/>
        <path d="M58 44 q-8 -12 -16 -14M62 44 q8 -12 16 -14" stroke="#3B3B3B" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>`);
    },

    seed() {
      return svg(`<ellipse cx="60" cy="62" rx="20" ry="28" fill="#8A5A34"/>
        <path d="M60 34 q8 -12 18 -14 q-2 14 -18 14z" fill="#3E9B4F"/>`);
    },

    cloud() {
      return svg(`<g fill="#CFE3F5"><circle cx="44" cy="60" r="22"/><circle cx="74" cy="56" r="26"/><circle cx="96" cy="68" r="18"/><rect x="30" y="64" width="76" height="24" rx="12"/></g>`);
    },

    drop() {
      return svg(`<path d="M60 14 C78 44 90 58 90 74 a30 30 0 0 1 -60 0 c0 -16 12 -30 30 -60z" fill="#5AA9E6"/>`);
    },

    lock() {
      return svg(`<rect x="28" y="52" width="64" height="52" rx="14" fill="#1F6B4F"/>
        <path d="M42 52 V40 a18 18 0 0 1 36 0 v12" stroke="#1F6B4F" stroke-width="9" fill="none" stroke-linecap="round"/>
        <circle cx="60" cy="74" r="7" fill="#F5B93B"/><rect x="56" y="76" width="8" height="14" rx="4" fill="#F5B93B"/>`);
    },

    house() {
      return svg(`<path d="M16 58 L60 22 L104 58" stroke="#1F6B4F" stroke-width="10" fill="none" stroke-linecap="round"/>
        <rect x="30" y="56" width="60" height="46" rx="10" fill="#F5B93B"/>
        <rect x="52" y="74" width="16" height="28" rx="6" fill="#E4713C"/>`);
    },

    /* أشكال اللعبة */
    shape(kind, fill) {
      const map = {
        circle: `<circle cx="60" cy="60" r="40" fill="${fill}"/>`,
        square: `<rect x="22" y="22" width="76" height="76" rx="8" fill="${fill}"/>`,
        triangle: `<path d="M60 18 L102 96 H18 Z" fill="${fill}"/>`,
        rect: `<rect x="14" y="32" width="92" height="56" rx="8" fill="${fill}"/>`,
        star: `<path d="M60 12 l14 30 32 4 -24 22 6 32 -28 -16 -28 16 6 -32 -24 -22 32 -4 z" fill="${fill}"/>`,
        heart: `<path d="M60 100 C26 78 20 56 32 44 c9 -9 22 -5 28 5 c6 -10 19 -14 28 -5 c12 12 6 34 -28 56 z" fill="${fill}"/>`,
      };
      return svg(map[kind] || map.circle);
    },
  };

  global.ART = ART;
})(window);

/* ===== صور فنية (WebP) — تُبدَّل بالاسم، مش بالكود ===== */
(function (global) {
  const A = global.ART;
  const IMG = (file, cls) => `<img class="art-img ${cls || ''}" src="assets/art/${file}" alt="" loading="lazy" decoding="async">`;
  A.img = IMG;
  const BLINK = { wave: 1, think: 1, point: 1 };
  A.birdImg = (pose, cls) => {
    const d = { wave: 0.4, think: 3.1, point: 5.2 }[pose] || 0;
    const blink = BLINK[pose]
      ? `<img class="bird-blink" src="assets/art/bird-${pose}-blink.webp" alt="" aria-hidden="true">` : '';
    return `<span class="bird-live ${cls || ''}" style="--bd:${d}s"><img class="art-img bird-img" src="assets/art/bird-${pose}.webp" alt="" decoding="async">${blink}</span>`;
  };
  A.plateImg = (name, cls) => IMG(`plate-${name}.webp`, `plate-img ${cls || ''}`);
  A.PLATE = (name) => `assets/art/plate-${name}.webp`;
})(window);

/* فتحة أيقونة: بتحمّل الملف، ولو لسه مش موجود بترجع للرسم القديم */
(function (global) {
  const A = global.ART;
  A.ico = (name, fallback) => `<span class="ico-slot"><img class="ico-img" src="assets/art/icon-${name}.webp" alt="" loading="lazy" decoding="async" onerror="ART.icoFail(this)">${fallback || ''}</span>`;
  A.icoFail = (img) => { const s = img.closest ? img.closest('.ico-slot') : null; if (s) s.classList.add('fallback'); img.remove(); };
})(window);
