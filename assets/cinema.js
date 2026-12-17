/* بستان — السينما: حلقات بتتفرج وتتلعب، مش فيديو */
(function (global) {
  const { ar, esc, el, say } = Store;
  const A = global.ART;


  /* ---------- أفلام الحكايات (٧٢٠p، تحميل عند الطلب) ---------- */
  const FILMS = [
    { id: 'h-cave', title: 'أصحاب الغار', about: 'تلاتة حبسهم الغار', dur: '٢:٣٤', src: 'صحيح البخاري (٢٢٧٢) وصحيح مسلم (٢٧٤٣)' },
    { id: 'h-dog', title: 'الرجل الذي سقى كلبًا', about: 'حكاية من الحديث', dur: '٢:٠٠', src: 'صحيح البخاري (٦٠٠٩) وصحيح مسلم (٢٢٤٤)' },
    { id: 'h-yv', title: 'قصة سيدنا يونس', about: 'سيدنا يونس والحوت', dur: '٢:٠٥', src: 'القرآن الكريم، الصافات ١٣٩–١٤٨ والأنبياء ٨٧–٨٨' },
    { id: 'h-abu', title: 'أبو بكر الصدّيق رضي الله عنه', about: 'في الغار مع النبي ﷺ', dur: '٢:٠٠', src: 'صحيح البخاري (٤٦٦٣) وصحيح مسلم (٢٣٨١)' },
    { id: 'h-ay', title: 'قصة سيدنا أيوب', about: 'سيدنا أيوب والصبر', dur: '٢:٠٣', src: 'القرآن الكريم، الأنبياء ٨٣–٨٤ وص ٤١–٤٤' },
    { id: 'h-ib', title: 'قصة سيدنا إبراهيم', about: 'سيدنا إبراهيم والنار', dur: '٢:٠١', src: 'القرآن الكريم، الأنبياء ٥١–٥٢ و٥٧–٥٨ و٦٢–٦٣ و٦٨–٦٩، والصافات ٩٩–١٠٠ و١٠٣' },
    { id: 'h-no', title: 'نصر وعمر والصدق', about: 'حكاية أخلاقية عن الصدق', dur: '٢:٠٠', src: 'حكاية أخلاقية من تأليفنا للأطفال، مش واقعة دينية' }
  ];
  const FILM_CSS = `
    .films-wrap{margin:2px 0 16px}
    .films-head{display:flex;flex-direction:column;gap:3px;padding:0 16px 9px}
    .films-head b{font-size:19px;color:#3A2E22}
    .films-head small{font-size:12.5px;color:#8A7A66}
    .films-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 16px 12px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
    .films-rail::-webkit-scrollbar{display:none}
    .film-card{flex:0 0 172px;scroll-snap-align:start;background:#FFFDF7;border:1px solid #EFE3CE;border-radius:18px;overflow:hidden;padding:0;text-align:right;font:inherit;box-shadow:0 2px 10px rgba(120,95,60,.08);display:flex;flex-direction:column;cursor:pointer}
    .film-card:active{transform:scale(.985)}
    .film-poster{position:relative;display:block;aspect-ratio:9/16;background:#EFE3CE}
    .film-poster img{width:100%;height:100%;object-fit:cover;display:block}
    .film-dur{position:absolute;inset-inline-start:8px;bottom:8px;background:rgba(20,15,10,.62);color:#fff;font-style:normal;font-size:11px;padding:2px 7px;border-radius:999px}
    .film-play{position:absolute;inset:0;margin:auto;width:44px;height:44px;border-radius:50%;background:rgba(255,253,247,.92);color:#7A5A2E;display:grid;place-items:center;font-size:15px;font-style:normal;box-shadow:0 2px 8px rgba(0,0,0,.18)}
    .film-txt{display:flex;flex-direction:column;gap:3px;padding:9px 10px 11px}
    .film-txt b{font-size:14px;color:#3A2E22;line-height:1.25}
    .film-txt small{font-size:11.5px;color:#8A7A66}
    .film-src{font-size:10.5px;color:#A08C72;font-style:normal;line-height:1.3;margin-top:2px}
    .film-player{position:fixed;inset:0;z-index:9999;background:#0E0B08;display:flex;flex-direction:column;color:#fff}
    .film-player video{flex:1;width:100%;min-height:0;object-fit:contain;background:#000}
    .fp-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#0E0B08}
    .fp-top b{font-size:15px;font-weight:600}
    .fp-x{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:999px;width:34px;height:34px;font-size:15px;cursor:pointer}
    .fp-src{font-size:11px;color:#C9B9A2;padding:8px 14px 0;text-align:center;line-height:1.45}
    .fp-bar{display:flex;gap:10px;padding:10px 14px calc(14px + env(safe-area-inset-bottom))}
    .fp-btn{flex:1;text-align:center;text-decoration:none;background:#F3E7D2;color:#4A3A26;border:0;border-radius:14px;padding:12px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}
    body.fp-open{overflow:hidden}
  `;
  function ensureFilmCss() {
    if (document.getElementById('film-css')) return;
    const st = document.createElement('style');
    st.id = 'film-css'; st.textContent = FILM_CSS;
    document.head.appendChild(st);
  }
  function filmSection() {
    ensureFilmCss();
    return `<div class="films-wrap">
      <div class="films-head"><b>أفلام الحكايات</b><small>الحكايات السبعة كاملة، بصوت الراوي، من غير إعلانات</small></div>
      <div class="films-rail">${FILMS.map((f) => `<button class="film-card" data-film="${f.id}">
        <span class="film-poster"><img src="assets/films/poster-${f.id}.jpg" alt="" loading="lazy" decoding="async"><i class="film-dur">${f.dur}</i><i class="film-play">▶</i></span>
        <span class="film-txt"><b>${esc(f.title)}</b><small>${esc(f.about)}</small><i class="film-src">${esc(f.src)}</i></span>
      </button>`).join('')}</div>
    </div>`;
  }
  function openFilm(id) {
    const f = FILMS.find((x) => x.id === id);
    if (!f) return;
    ensureFilmCss();
    document.querySelectorAll('.film-player').forEach((n) => n.remove());
    const file = `assets/films/film-${f.id}-720.mp4`;
    const node = el(`<div class="film-player">
      <div class="fp-top"><b>${esc(f.title)}</b><button class="fp-x" data-act="close" aria-label="اقفل">✕</button></div>
      <video src="${file}" poster="assets/films/poster-${f.id}.jpg" playsinline controls autoplay preload="metadata"></video>
      <div class="fp-src">${esc(f.src)}</div>
      <div class="fp-bar">
        <a class="fp-btn" href="${file}" download="بستان - ${esc(f.title)}.mp4">نزّل للموبايل</a>
        <button class="fp-btn" data-act="share">شارك</button>
      </div>
    </div>`);
    document.body.appendChild(node);
    document.body.classList.add('fp-open');
    const v = node.querySelector('video');
    const close = () => { try { v.pause(); } catch (e) {} node.remove(); document.body.classList.remove('fp-open'); };
    node.querySelector('[data-act="close"]').onclick = close;
    node.querySelector('[data-act="share"]').onclick = async () => {
      const url = location.origin + location.pathname + '#/cinema';
      const data = { title: 'بستان — ' + f.title, text: f.title + ' — حكاية من بستان', url };
      try {
        if (navigator.share) await navigator.share(data);
        else { await navigator.clipboard.writeText(url); say('اتنسخ اللينك'); }
      } catch (e) {}
    };
    return node;
  }

  /* ---------- مشاهد الحلقة (SVG من عندنا، مفيش صور خارجية) ---------- */
  const W = 380, H = 460;
  const ART_DIR = 'assets/art/';
  const P = (n) => ART_DIR + 'plate-' + n + '.webp';
  const IMG_SKY = P('sky'), IMG_EXP = P('experiment'), IMG_SUNSET = P('sunset'), IMG_GARDEN = P('garden');
  const wrap = (inner, bg) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</svg>`;
  const hills = (a, b) => `<path d="M0 340 q70 -52 150 -14 q86 40 230 -10 v144 H0z" fill="${a}"/><path d="M0 382 q110 -34 210 -6 q90 26 170 -4 v88 H0z" fill="${b}"/>`;
  const birdAt = (x, y, size) => `<g transform="translate(${x},${y})">${A.bird().replace('<svg ', `<svg width="${size}" height="${size}" `)}</g>`;
  const grain = `<filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"/><feColorMatrix type="saturate" values="0"/></filter><rect width="${W}" height="${H}" filter="url(#g)" opacity="0.05"/>`;

  /* ---------- حلقة ٢: الغريب ---------- */
  const starPath = (x, y, r, c) => { let d = ''; for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r, a = -Math.PI / 2 + k * Math.PI / 5; d += (k ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return `<path d="${d}Z" fill="${c}"/>`; };
  const SH = {
    circle: (x, y, c, r) => `<circle cx="${x}" cy="${y}" r="${r || 30}" fill="${c}"/>`,
    square: (x, y, c, z) => `<rect x="${x - (z || 52) / 2}" y="${y - (z || 52) / 2}" width="${z || 52}" height="${z || 52}" rx="10" fill="${c}"/>`,
    triangle: (x, y, c, z) => `<path d="M${x} ${y - (z || 58) / 2} L${x + (z || 58) / 2} ${y + (z || 58) / 2} L${x - (z || 58) / 2} ${y + (z || 58) / 2} Z" fill="${c}"/>`,
    drop: (x, y, c) => `<path d="M${x} ${y - 34} C ${x + 30} ${y - 4}, ${x + 24} ${y + 30}, ${x} ${y + 30} C ${x - 24} ${y + 30}, ${x - 30} ${y - 4}, ${x} ${y - 34} Z" fill="${c}"/>`,
    star: (x, y, c, z) => starPath(x, y, z || 28, c),
  };
  const POS = [[112, 142], [268, 142], [112, 300], [268, 300]];
  function shapeScene(cfg, cls) {
    return wrap(`
      <defs><linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EC"/><stop offset="1" stop-color="#F4E4C8"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#room)"/>
      <path d="M0 366 q95 -32 190 -10 q95 22 190 -8 v112 H0z" fill="#CFE3BE"/>
      ${cfg.map(([sh, c, z], k) => { const [x, y] = POS[k]; return `<g class="pick-item ${cls || ''}" data-item="${k}"><rect x="${x - 58}" y="${y - 58}" width="116" height="116" rx="32" fill="#FFFFFF" opacity=".8"/><rect x="${x - 58}" y="${y - 58}" width="116" height="116" rx="32" fill="none" stroke="#EBD9BB" stroke-width="2"/>${SH[sh](x, y, c, z)}</g>`; }).join('')}
      ${grain}`);
  }
  const BASKET = (x, c) => `<g><path d="M${x - 54} 318 h108 l-14 74 q-40 12 -80 0 z" fill="${c}"/><path d="M${x - 60} 310 h120 q6 0 6 8 q0 8 -6 8 h-120 q-6 0 -6 -8 q0 -8 6 -8z" fill="${c}" opacity=".85"/></g>`;
  const BLOCK = (x, y, c, cls) => `<rect class="${cls || ''}" x="${x - 17}" y="${y - 17}" width="34" height="34" rx="8" fill="${c}"/>`;

  const SCENES = {
    skyDay() {
      return wrap(`
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC7EC"/><stop offset="0.62" stop-color="#CDE7F6"/><stop offset="1" stop-color="#FBE7C4"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#sky)"/>
        <g class="sun-wrap"><circle cx="286" cy="96" r="42" fill="#FFD87A"/><circle cx="286" cy="96" r="58" fill="#FFD87A" opacity=".28"/>
        <g class="rays" stroke="#FFE6A8" stroke-width="6" stroke-linecap="round"><path d="M286 22 v-16M286 170 v16M212 96 h-16M360 96 h16M234 44 l-11 -11M338 148 l11 11M338 44 l11 -11M234 148 l-11 11"/></g></g>
        <g opacity=".9"><ellipse cx="86" cy="120" rx="46" ry="26" fill="#FFFFFF" opacity=".82"/><ellipse cx="120" cy="132" rx="34" ry="20" fill="#FFFFFF" opacity=".7"/></g>
        ${hills('#9FCB86', '#7FB06A')}
        ${birdAt(26,300,104)}
        ${grain}`);
    },
    rays() {
      return wrap(`
        <rect width="${W}" height="${H}" fill="#DCEBF7"/>
        <g class="sun-wrap"><circle cx="60" cy="70" r="34" fill="#FFD87A"/></g>
        <g stroke="#FFF3C9" stroke-width="10" stroke-linecap="round" class="beam"><path d="M84 84 L330 250"/><path d="M78 96 L300 300"/><path d="M96 74 L346 190"/></g>
        <g class="molecules" fill="#FFFFFF" opacity=".9"><circle cx="150" cy="150" r="9"/><circle cx="196" cy="186" r="11"/><circle cx="240" cy="150" r="8"/><circle cx="262" cy="214" r="10"/><circle cx="206" cy="248" r="9"/><circle cx="160" cy="230" r="8"/><circle cx="300" cy="250" r="9"/><circle cx="126" cy="196" r="7"/></g>
        <g class="scatter" fill="#4E9BDB"><circle cx="150" cy="150" r="7"/><circle cx="196" cy="186" r="8"/><circle cx="240" cy="150" r="6"/><circle cx="262" cy="214" r="7"/><circle cx="206" cy="248" r="6"/></g>
        <g class="scatter2" fill="#4E9BDB" opacity=".55"><circle cx="112" cy="120" r="5"/><circle cx="300" cy="300" r="6"/><circle cx="330" cy="140" r="5"/><circle cx="90" cy="280" r="5"/></g>
        <g opacity=".95">${hills('#BFDCA6', '#A6C98D')}</g>${grain}`);
    },
    skyBlue() {
      return wrap(`
        <defs><linearGradient id="s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E86C9"/><stop offset="0.7" stop-color="#7FB8E4"/><stop offset="1" stop-color="#CFE7F7"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#s2)"/>
        <g stroke="#EAF6FF" stroke-width="7" stroke-linecap="round" opacity=".85" class="down"><path d="M110 90 v90"/><path d="M190 70 v120"/><path d="M270 96 v84"/></g>
        <g fill="#EAF6FF" opacity=".9"><path d="M104 186 l6 14 6 -14z"/><path d="M184 196 l6 14 6 -14z"/><path d="M264 186 l6 14 6 -14z"/></g>
        ${birdAt(140,300,116)}${grain}`);
    },
    sunset() {
      return wrap(`
        <defs><linearGradient id="s3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B4E7A"/><stop offset="0.45" stop-color="#E4835B"/><stop offset="0.75" stop-color="#F7B96B"/><stop offset="1" stop-color="#FBE0AE"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#s3)"/>
        <g class="sun-low"><circle cx="190" cy="300" r="46" fill="#FFCF6B"/><circle cx="190" cy="300" r="70" fill="#FFCF6B" opacity=".25"/></g>
        <g stroke="#FFD79A" stroke-width="9" stroke-linecap="round" opacity=".9"><path d="M60 322 H320"/><path d="M80 344 H300"/></g>
        <g fill="#5B6E9E" opacity=".5" class="scatter2"><circle cx="120" cy="180" r="6"/><circle cx="250" cy="150" r="5"/><circle cx="300" cy="210" r="6"/></g>
        ${hills('#3F5A46', '#2E4536')}${grain}`);
    },
    kitchen() {
      return wrap(`
        <defs><radialGradient id="lamp" cx="50%" cy="16%" r="76%"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".45"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></radialGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter><linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF1C9" stop-opacity=".40"/><stop offset=".72" stop-color="#FFF1C9" stop-opacity=".12"/><stop offset="1" stop-color="#FFF1C9" stop-opacity="0"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="#2E2B33"/>
        <rect width="${W}" height="${H}" fill="url(#lamp)"/>
        <rect y="356" width="${W}" height="104" fill="#6B4A32"/><rect y="356" width="${W}" height="9" fill="#93694A"/>
        <ellipse cx="200" cy="358" rx="56" ry="8" fill="#000" opacity=".22"/>
        <g><path d="M150 184 h100 l-9 142 q-41 15 -82 0 z" fill="#FFFFFF" opacity=".10"/>
        <path d="M154 234 h92 l-8 88 q-38 13 -76 0 z" fill="#6FA9D6" opacity=".92"/>
        <g filter="url(#soft)" opacity=".85"><circle cx="192" cy="252" r="12" fill="#FFFFFF"/><circle cx="214" cy="276" r="8" fill="#FFFFFF"/><circle cx="180" cy="296" r="6" fill="#FFFFFF"/></g>
        <path d="M150 184 h100 l-9 142 q-41 15 -82 0 z" fill="none" stroke="#FFFFFF" stroke-opacity=".78" stroke-width="4"/>
        <path d="M170 218 l-6 90" stroke="#FFFFFF" stroke-opacity=".32" stroke-width="5" stroke-linecap="round"/></g>
        <g class="torch"><ellipse cx="110" cy="352" rx="46" ry="7" fill="#000" opacity=".18"/><circle cx="154" cy="318" r="25" fill="none" stroke="#FFE3A6" stroke-width="2.5" opacity=".5"/><circle class="tapring" cx="154" cy="318" r="25" fill="none" stroke="#FFE3A6" stroke-width="3"/><rect x="68" y="308" width="58" height="22" rx="7" fill="#3C3842"/><rect x="68" y="308" width="58" height="7" rx="3.5" fill="#55505C" opacity=".95"/><rect x="84" y="313" width="3" height="12" fill="#2B2830" opacity=".7"/><rect x="92" y="313" width="3" height="12" fill="#2B2830" opacity=".7"/><path d="M126 302 L152 296 L152 340 L126 334 Z" fill="#4A4550"/><circle cx="154" cy="318" r="13" fill="#FFE3A6"/><circle cx="154" cy="318" r="6.5" fill="#FFF6DE"/><circle cx="154" cy="318" r="24" fill="#FFD98A" opacity=".16" filter="url(#soft)"/></g>
        <g class="beamlight"><ellipse cx="216" cy="296" rx="32" ry="42" fill="#FFF2D0" opacity=".26" filter="url(#soft)"/><path d="M158 318 L392 168 L392 486 Z" fill="url(#bm)"/><path d="M158 318 L344 238 L344 404 Z" fill="url(#bm)" opacity=".75"/></g>
        <g opacity=".55"><circle cx="300" cy="120" r="5" fill="#FFE9B8"/><circle cx="326" cy="168" r="4" fill="#FFE9B8"/><circle cx="58" cy="150" r="4" fill="#FFE9B8"/></g>${grain}`);
    },

    oddIntro() {
      return wrap(`
        <defs><linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EC"/><stop offset="1" stop-color="#F4E4C8"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#room)"/>
        <path d="M0 366 q95 -32 190 -10 q95 22 190 -8 v112 H0z" fill="#CFE3BE"/>
        <g opacity=".5"><circle cx="112" cy="150" r="30" fill="#3E9B4F"/><path d="M268 122 l30 56 h-60z" fill="#3E9B4F"/><circle cx="112" cy="306" r="24" fill="#3E9B4F"/><path d="M268 280 l26 50 h-52z" fill="#3E9B4F"/></g>
        <text x="190" y="250" text-anchor="middle" font-size="96" font-family="inherit" fill="#1B6047" opacity=".85">؟</text>
        ${grain}`);
    },
    odd1() { return shapeScene([['circle', '#3E9B4F'], ['circle', '#3E9B4F'], ['circle', '#3E9B4F'], ['triangle', '#3E9B4F']]); },
    odd2() { return shapeScene([['drop', '#4E9BDB'], ['drop', '#4E9BDB'], ['drop', '#E4713C'], ['drop', '#4E9BDB']]); },
    odd3() { return shapeScene([['star', '#F5B93B', 26], ['star', '#F5B93B', 26], ['star', '#F5B93B', 26], ['star', '#F5B93B', 44]]); },
    sortedRoom() {
      return wrap(`
        <defs><linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EC"/><stop offset="1" stop-color="#F4E4C8"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#room)"/>
        <rect y="330" width="${W}" height="130" fill="#C9A47A"/><rect y="330" width="${W}" height="10" fill="#B08A5F"/>
        ${BASKET(112, '#3E9B4F')}${BASKET(268, '#4E9BDB')}
        ${BLOCK(96, 290, '#3E9B4F')}${BLOCK(128, 292, '#3E9B4F')}${BLOCK(112, 268, '#3E9B4F')}
        ${BLOCK(252, 290, '#4E9BDB')}${BLOCK(284, 292, '#4E9BDB')}${BLOCK(268, 268, '#4E9BDB')}
        ${grain}`);
    },
    sortRoom() {
      return wrap(`
        <defs><linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EC"/><stop offset="1" stop-color="#F4E4C8"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#room)"/>
        <rect y="330" width="${W}" height="130" fill="#C9A47A"/><rect y="330" width="${W}" height="10" fill="#B08A5F"/>
        ${BASKET(112, '#3E9B4F')}${BASKET(268, '#4E9BDB')}
        ${BLOCK(96, 290, '#3E9B4F')}${BLOCK(128, 292, '#3E9B4F')}
        ${BLOCK(252, 290, '#4E9BDB')}${BLOCK(284, 292, '#4E9BDB')}
        <g class="sort-item" data-item="0">${BLOCK(190, 262, '#4E9BDB')}<rect x="176" y="248" width="28" height="28" rx="14" fill="none" stroke="#4E9BDB" stroke-width="2.5" opacity=".55"/></g>
        ${grain}`);
    },
    badge() {
      return wrap(`
        <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE7A8"/><stop offset="1" stop-color="#F5B93B"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="#FFF3DC"/>
        <circle cx="190" cy="210" r="150" fill="#FFF3DC" opacity=".8"/><circle cx="190" cy="210" r="126" fill="#FFEBC4" opacity=".55"/>
        <g class="badge-in"><circle cx="190" cy="210" r="104" fill="url(#g2)"/><circle cx="190" cy="210" r="84" fill="#FFF7EC"/>
        <g transform="translate(130,150) scale(1)"><path d="M60 10 l15 31 34 5 -25 24 6 34 -30 -16 -30 16 6 -34 -25 -24 34 -5 z" fill="#F5B93B"/></g></g>
        <g opacity=".9" fill="#3E9B4F"><circle cx="86" cy="330" r="8"/><circle cx="300" cy="320" r="7"/></g>
        <g fill="#F5B93B" opacity=".55"><circle cx="60" cy="120" r="5"/><circle cx="330" cy="150" r="4"/><circle cx="120" cy="60" r="4"/><circle cx="300" cy="70" r="5"/></g>${grain}`);
    },
  };

  /* ---------- الحلقات ---------- */
  const EPISODES = [
    {
      id: 'sky',
      title: 'ليه السما زرقا؟',
      tag: 'حلقة ١ · علوم',
      about: 'سؤال النهاردة، وتجربة تعملها في البيت بكوباية ماية وكشاف.',
      badge: { id: 'sky', name: 'شارة عالم السما' },
      cover: 'scene-sky-1.webp',
      film: 'media/ep1-film.mp4',
      story: [
        { id: 'sky-1', dur: 7.1, clip: 'media/clips/scene-1.mp4', fallback: 'scene-sky-1.webp', audio: 'ep-sky-1.mp3',
          line: 'بصّ لفوق شوية. شايف السما؟ زرقا، صح؟ طب ليه زرقا؟' },
        { id: 'sky-2', dur: 13.4, clip: 'media/clips/scene-2.mp4', fallback: 'scene-sky-1.webp', audio: 'ep-sky-2.mp3',
          line: 'نور الشمس أبيض. بس جواه كل الألوان: أحمر، وبرتقالي، وأصفر، وأخضر، وأزرق.' },
        { id: 'sky-3', dur: 14.8, clip: 'media/clips/scene-3.mp4', fallback: 'scene-sky-1.webp', audio: 'ep-sky-3.mp3',
          line: 'لما النور يخبط في الهوا، الأزرق بيتنطر في كل حتة أسرع من باقي الألوان. عشان كده لما تبص لفوق، الأزرق هو اللي بيوصلك.' },
        { id: 'sky-4', dur: 14.2, clip: 'media/clips/scene-4.mp4', fallback: 'scene-sky-1.webp', audio: 'ep-sky-4.mp3',
          line: 'ووقت الغروب، النور بيقطع مسافة أطول. الأزرق بيخلص في السكة، ويفضل الأحمر والبرتقالي. عشان كده الغروب أحمر.' },
        { id: 'sky-5', dur: 10.4, clip: 'media/clips/scene-5.mp4', fallback: 'scene-sky-1.webp', audio: 'ep-sky-5.mp3',
          line: 'تعالى نجربها في البيت. كوباية مية، ونقطة لبن، وكشاف. شوف الأزرق وهو بيتنطر في المية.' },
        { id: 'sky-6', dur: 14.2, clip: 'media/clips/scene-6.mp4', fallback: 'scene-sky-1.webp', audio: 'ep-sky-6.mp3',
          line: 'شفت؟ الأزرق بيتنطر في المية، والباقي بيعدّي. نفس اللي بيحصل في السما. خد شارتك يا بطل، وروح زّرعها في جنّتك.' },
      ],
      beats: [
        { kind: 'ask', scene: 'skyDay', ms: 13000, sceneImg: IMG_SKY, imgPos: '5% 50%', line: 'بصّ لفوق. السما زرقا. ليه بقى؟',
          title: 'ليه السما زرقا؟', sub: 'دوس لما تكون جاهز' },
        { kind: 'guess', scene: 'skyDay', sceneImg: IMG_SKY, imgPos: '5% 50%', line: 'نور الشمس أبيض، لكن جواه كل الألوان. إيه رأيك إيه اللي بيحصل؟',
          q: 'إيه رأيك؟', options: ['عشان فيها مية', 'عشان النور بيتفرقع في الهوا', 'عشان البحر بيروح للسما'], right: 1 },
        { kind: 'explain', scene: 'rays', sceneImg: IMG_EXP, imgPos: '35% 50%', line: 'لما النور يخبط في الهوا، الأزرق بيتنطر أسرع من باقي الألوان. وعشان كده لما تبص لفوق، الأزرق هو اللي بيوصلك من كل حتة.',
          title: 'الأزرق بيتنطر', sub: 'باقي الألوان بتعدّي' },
        { kind: 'explain', scene: 'sunset', sceneImg: IMG_SUNSET, imgPos: '75% 50%', line: 'وقت الغروب النور بيقطع مسافة أطول، فالأزرق بيخلص في السكة، ويفضل الأحمر والبرتقالي.',
          title: 'والغروب بقى أحمر', sub: 'الأزرق خلص في السكة' },
        { kind: 'experiment', scene: 'kitchen', sceneImg: IMG_EXP, imgPos: '35% 50%', line: 'تعالى نجربها في البيت: كوباية مية، نقطة لبن، وكشاف. دوس على الكشاف.',
          title: 'تجربة في البيت', sub: 'دوس على الكشاف', tap: 'torch' },
        { kind: 'explain', scene: 'kitchen', sceneImg: IMG_EXP, imgPos: '35% 50%', line: 'شفت؟ الأزرق بيتنطر في المية، والباقي بيعدّي. نفس اللي بيحصل في السما.',
          title: 'شوفت الأزرق', sub: 'نفس اللي في السما', beam: true },
        { kind: 'recap', scene: 'skyDay', sceneImg: IMG_SKY, imgPos: '5% 50%', line: 'فاكر؟ الأزرق بيتنطر أكتر، عشان كده السما زرقا، والغروب أحمر. بكرة سؤال جديد.',
          title: 'خلاص فهمتها', sub: 'سؤال بكرة جديد' },
        { kind: 'end', scene: 'badge', sceneImg: IMG_GARDEN, imgPos: '46% 50%', line: 'خد شارتك يا بطل، وروح زّرعها في جنّتك.',
          title: 'شارة عالم السما', sub: 'روح زّرعها في جنّتك' },
      ],
    },
      {
        id: 'odd', draft: true, title: 'الغريب فين؟', tag: 'حلقة ٢ · تفكير',
        about: 'تلات جولات: شكل، ولون، وحجم. وتلاقي الغريب بإيدك.',
        badge: { id: 'odd', name: 'شارة صيّاد الغريب' },
        cover: 'odd1',
        beats: [
          { kind: 'ask', scene: 'oddIntro', line: 'بص على الأربعة. واحد فيهم مش شبه الباقي. تعرف تلاقيه؟',
            title: 'مين الغريب؟', sub: 'دوس لما تكون جاهز' },
          { kind: 'pick', scene: 'odd1', right: 3, line: 'أربع دواير… وفيهم واحد شكله مختلف. دوس عليه.',
            title: 'الشكل', sub: 'دوس على اللي مش دايره', ok: 'أيوه! ده مثلث، والباقي دواير.', no: 'ده شكله زي الباقي. بص على الشكل تاني.' },
          { kind: 'pick', scene: 'odd2', right: 2, line: 'دلوقتي اللون: تلاتة أزرق، وواحد لونه مختلف.',
            title: 'اللون', sub: 'دوس على اللي لونه مختلف', ok: 'أيوه! ده برتقالي، والباقي أزرق.', no: 'لونه أزرق زي الباقي. جرّب تاني.' },
          { kind: 'pick', scene: 'odd3', right: 3, line: 'وآخر واحدة: كله نجوم، بس فيه نجمة أكبر من الباقي.',
            title: 'الحجم', sub: 'دوس على النجمة الكبيرة', ok: 'أيوه! دي أكبر من الباقي.', no: 'دي نفس حجم الباقي. دور على الكبيرة.' },
          { kind: 'explain', scene: 'sortedRoom', line: 'الغريب مش وحش. هو اللي عنده حاجة مختلفة: شكل، أو لون، أو حجم. ولما تلاقيه، بتعرف ترتّب الحاجات.',
            title: 'الفرق هو المفتاح', sub: 'شكل، لون، حجم' },
          { kind: 'experiment', scene: 'sortRoom', line: 'تعالى نرتّب: البلوك الأزرق اللي في النص، مكانه فين؟ دوس عليه.', tap: 'sort',
            title: 'رتّب اللعب', sub: 'دوس على البلوك الأزرق' },
          { kind: 'recap', scene: 'odd1', line: 'فاكر؟ الشكل، واللون، والحجم. تلات طرق تعرف بيهم الغريب. بكرة سؤال جديد.',
            title: 'خلاص فهمتها', sub: 'سؤال بكرة جديد' },
          { kind: 'end', scene: 'badge', line: 'خد شارتك يا بطل، وروح زّرعها في جنّتك.',
            title: 'شارة صيّاد الغريب', sub: 'روح زّرعها في جنّتك' },
        ],
      },
  ];

  /* ---------- قائمة الحلقات ---------- */
  const view = () => document.getElementById('view');
  function list() {
    const got = Store.badges().map((x) => x.id);
    const AR = ['١','٢','٣','٤','٥','٦','٧','٨','٩'];
    const live = EPISODES.filter((e) => !e.draft);
    const card = (e, i) => {
      const done = got.includes(e.badge.id);
      return `<button class="shelf-card" data-ep="${e.id}">
        <span class="poster"><img src="${ART_DIR}${e.cover || ('ep-' + e.id + '.jpg')}" alt="" loading="lazy" decoding="async"><i class="num">${AR[i] || (i + 1)}</i></span>
        <span class="txt"><small>${esc(e.tag)}</small><b>${esc(e.title)}</b>
          <span class="row"><i class="pill ${done ? 'done' : 'new'}">${done ? 'اتفرجت' : 'جديد'}</i><i class="dur">دقيقة تقريبًا</i></span>
        </span></button>
        <div class="shelf-line"></div>`;
    };
    const soon = (i) => `<div class="shelf-card locked">
        <span class="poster"><img src="${ART_DIR}soon.jpg" alt="" loading="lazy" decoding="async"><i class="num">${AR[i] || (i + 1)}</i></span>
        <span class="txt"><small>حلقة جديدة</small><b>قريبًا</b>
          <span class="row"><i class="pill soon">لسه بتتحضّر</i></span></span></div>
        <div class="shelf-line"></div>`;
    view().innerHTML = `
      <div class="topbar cinema-top"><div class="hello">مسلسل بستان<small>حلقة قصيرة كل يوم: سؤال، وتخمين، وتجربة في البيت</small></div>
        <div class="avatar-bird">${A.birdImg('wave')}</div></div>
      ${filmSection()}
      <div class="shelf">
        ${live.map((e, i) => card(e, i)).join('')}
        ${soon(live.length)}${soon(live.length + 1)}
      </div>
      <div class="note" style="margin-top:12px">كل حلقة بتوقف تسأل الطفل، وتخليه يدوس بنفسه، وبتخلص بحاجة يعملها في البيت.</div>`;
    view().querySelectorAll('[data-film]').forEach((b) => b.onclick = () => openFilm(b.dataset.film));
    view().querySelectorAll('[data-ep]').forEach((b) => b.onclick = () => open(b.dataset.ep));
    view().querySelectorAll('.shelf-card img').forEach((img) => {
      img.onerror = () => {
        const c = img.closest('.shelf-card');
        const num = c.querySelector('.num');
        const ep = EPISODES.find((e) => e.id === c.dataset.ep);
        const art = ep ? SCENES[ep.cover || ep.beats[0].scene]() : '';
        c.querySelector('.poster').innerHTML = art + (num ? num.outerHTML : '');
      };
    });
  }

  /* ---------- تشغيل حلقة ---------- */
  function open(id) {
    const ep = EPISODES.find((e) => e.id === id);
    if (!ep) return list();
    if (ep.story && global.Story) return global.Story.play(ep);
    document.querySelectorAll('.ep').forEach((n) => n.remove());
    const I = global.Games.icon;
    const node = el(`<div class="ep">
      <div class="ep-head">
        <button class="round-btn" data-act="close" aria-label="قفل">${I('back')}</button>
        <span class="ep-name">${esc(ep.title)}</span>
        <button class="round-btn" data-act="read" aria-label="اسمع تاني">${I('sound')}</button>
      </div>
      <div class="ep-scene" data-scene></div>
      <div class="ep-body">
        <h2 data-title></h2><p data-sub></p>
        <div class="ep-opts" data-opts></div>
        <div class="ep-dots" data-dots>${ep.beats.map((_, i) => `<i data-dot="${i}"></i>`).join('')}</div>
      </div>
      <div class="ep-foot"><button class="btn green wide" data-act="next">يلا</button></div>
    </div>`);
    document.body.appendChild(node);
    document.querySelectorAll('.nav').forEach((n) => n.style.display = 'none');

    const sceneEl = node.querySelector('[data-scene]');
    const capEl = el('<div class="ep-cap"></div>');
    const titleEl = node.querySelector('[data-title]');
    const subEl = node.querySelector('[data-sub]');
    const optsEl = node.querySelector('[data-opts]');
    const nextBtn = node.querySelector('[data-act="next"]');
    const dots = node.querySelectorAll('[data-dot]');
    const started = Date.now();
    let i = 0, timer = null, answered = false;

    function stopSay() { Store.stopSay(); }
    function close() {
      clearTimeout(timer); stopSay();
      node.remove();
      document.querySelectorAll('.nav').forEach((n) => n.style.display = '');
    }
    function paint() {
      clearTimeout(timer);
      const b = ep.beats[i];
      answered = false;
      sceneEl.innerHTML = b.sceneImg ? `<img class="ep-photo" src="${b.sceneImg}" alt="" style="object-position:${b.imgPos || '50% 50%'}">` : SCENES[b.scene]();
      sceneEl.appendChild(capEl);
      if (b.kind === 'ask' && b.title) sceneEl.insertAdjacentHTML('beforeend', `<div class="ep-q">${esc(b.title)}</div>`);
      sceneEl.classList.remove('pop', 'lit', 'dim'); void sceneEl.offsetWidth; sceneEl.classList.add('pop');
      if (b.tap === 'torch') { sceneEl.classList.add('dim'); sceneEl.insertAdjacentHTML('beforeend', '<span class="tap-hint"></span>'); }
      capEl.textContent = b.line;
      capEl.classList.add('on');
      titleEl.textContent = b.title || '';
      subEl.textContent = b.sub || '';
      optsEl.innerHTML = '';
      nextBtn.classList.remove('hide');
      nextBtn.textContent = i === ep.beats.length - 1 ? 'خد الشارة' : (b.kind === 'guess' ? 'اختار إجابة' : 'يلا');
      if (b.kind === 'guess') nextBtn.classList.add('hide');
      dots.forEach((d, k) => { d.classList.toggle('on', k <= i); });
      say(b.line);
      if (b.kind === 'guess') {
        optsEl.innerHTML = b.options.map((o, k) => `<button class="ep-opt" data-opt="${k}">${esc(o)}</button>`).join('');
        optsEl.querySelectorAll('[data-opt]').forEach((btn) => btn.onclick = () => pick(+btn.dataset.opt, btn));
      }
      if (b.kind === 'pick') {
        nextBtn.classList.add('hide');
        sceneEl.querySelectorAll('[data-item]').forEach((it) => {
          it.onclick = (ev) => { ev.stopPropagation(); pickItem(+it.dataset.item, it); };
        });
      }
      if (b.tap === 'sort') {
        nextBtn.textContent = 'شوف النتيجة';
        const it = sceneEl.querySelector('.sort-item');
        if (it) it.onclick = (ev) => {
          ev.stopPropagation();
          if (sceneEl.classList.contains('sorted')) return;
          sceneEl.classList.add('sorted');
          Store.sparkle(window.innerWidth / 2, window.innerHeight * .45);
          say('أيوه! الأزرق مع الأزرق.');
          setTimeout(go, 1700);
        };
      }
      if (b.tap === 'torch') {
        const light = () => {
          if (sceneEl.classList.contains('lit')) return;
          sceneEl.classList.remove('dim'); sceneEl.classList.add('lit');
          say('نور! شوف الأزرق في المية');
          setTimeout(() => go(), 1700);
        };
        sceneEl.style.cursor = 'pointer';
        sceneEl.addEventListener('click', light);
        const t = sceneEl.querySelector('.torch');
        if (t) t.addEventListener('click', light);
        nextBtn.textContent = 'شوف النتيجة';
      } else { sceneEl.style.cursor = ''; }
      if (b.beam) sceneEl.classList.add('lit');
      if (b.kind === 'end') award();
      if (b.ms) timer = setTimeout(() => { if (i < ep.beats.length - 1) go(); }, b.ms);
    }
    function pickItem(k, node) {
      const b = ep.beats[i];
      if (node.classList.contains('good')) return;
      if (k === b.right) {
        node.classList.add('good');
        Store.sparkle(window.innerWidth / 2, window.innerHeight * .45);
        say(b.ok || 'أيوه!');
        setTimeout(go, 1600);
      } else {
        node.classList.add('try');
        say(b.no || 'بص تاني.');
        setTimeout(() => node.classList.remove('try'), 620);
      }
    }
    function pick(k, btn) {
      if (answered) return;
      answered = true;
      const b = ep.beats[i];
      const ok = k === b.right;
      btn.classList.add(ok ? 'good' : 'try');
      if (ok) Store.sparkle(window.innerWidth / 2, window.innerHeight * .45);
      else { const right = optsEl.querySelector(`[data-opt="${b.right}"]`); if (right) right.classList.add('good'); }
      say(ok ? 'أيوه! كده بالظبط.' : 'قربت. خلي بالك من الإجابة اللي نورت.');
      optsEl.querySelectorAll('[data-opt]').forEach((x) => { x.disabled = true; });
      setTimeout(() => go(), 1500);
    }
    function award() {
      const isNew = Store.awardBadge(ep.badge.id, ep.badge.name);
      Store.recordRound('cinema', 1, 1, 1, Math.round((Date.now() - started) / 1000));
      const cap = sceneEl.querySelector('.ep-cap');
      if (isNew && cap) cap.textContent = 'شارة جديدة وصلت! ' + ep.badge.name;
    }
    function go() {
      if (i >= ep.beats.length - 1) {
        close();
        location.hash = '#/garden';
        return;
      }
      i += 1;
      paint();
    }
    node.querySelector('[data-act="close"]').onclick = close;
    node.querySelector('[data-act="read"]').onclick = () => { stopSay(); say(ep.beats[i].line); };
    nextBtn.onclick = go;
    paint();
  }

  global.Cinema = { EPISODES, FILMS, open, openFilm, list };
})(window);
