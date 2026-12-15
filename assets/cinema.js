/* بستان — السينما: حلقات بتتفرج وتتلعب، مش فيديو */
(function (global) {
  const { ar, esc, el, say } = Store;
  const A = global.ART;

  /* ---------- مشاهد الحلقة (SVG من عندنا، مفيش صور خارجية) ---------- */
  const W = 380, H = 460;
  const wrap = (inner, bg) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</svg>`;
  const hills = (a, b) => `<path d="M0 340 q70 -52 150 -14 q86 40 230 -10 v144 H0z" fill="${a}"/><path d="M0 382 q110 -34 210 -6 q90 26 170 -4 v88 H0z" fill="${b}"/>`;
  const birdAt = (x, y, size) => `<g transform="translate(${x},${y})">${A.bird().replace('<svg ', `<svg width="${size}" height="${size}" `)}</g>`;
  const grain = `<filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"/><feColorMatrix type="saturate" values="0"/></filter><rect width="${W}" height="${H}" filter="url(#g)" opacity="0.05"/>`;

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
      beats: [
        { kind: 'ask', scene: 'skyDay', ms: 13000, line: 'بصّ لفوق. السما زرقا. ليه بقى؟',
          title: 'ليه السما زرقا؟', sub: 'دوس لما تكون جاهز' },
        { kind: 'guess', scene: 'skyDay', line: 'نور الشمس أبيض، لكن جواه كل الألوان. إيه رأيك إيه اللي بيحصل؟',
          q: 'إيه رأيك؟', options: ['عشان فيها مية', 'عشان النور بيتفرقع في الهوا', 'عشان البحر بيروح للسما'], right: 1 },
        { kind: 'explain', scene: 'rays', line: 'لما النور يخبط في الهوا، الأزرق بيتنطر أسرع من باقي الألوان. وعشان كده لما تبص لفوق، الأزرق هو اللي بيوصلك من كل حتة.',
          title: 'الأزرق بيتنطر', sub: 'باقي الألوان بتعدّي' },
        { kind: 'explain', scene: 'sunset', line: 'وقت الغروب النور بيقطع مسافة أطول، فالأزرق بيخلص في السكة، ويفضل الأحمر والبرتقالي.',
          title: 'والغروب بقى أحمر', sub: 'الأزرق خلص في السكة' },
        { kind: 'experiment', scene: 'kitchen', line: 'تعالى نجربها في البيت: كوباية مية، نقطة لبن، وكشاف. دوس على الكشاف.',
          title: 'تجربة في البيت', sub: 'دوس على الكشاف', tap: 'torch' },
        { kind: 'explain', scene: 'kitchen', line: 'شفت؟ الأزرق بيتنطر في المية، والباقي بيعدّي. نفس اللي بيحصل في السما.',
          title: 'شوفت الأزرق', sub: 'نفس اللي في السما', beam: true },
        { kind: 'recap', scene: 'skyDay', line: 'فاكر؟ الأزرق بيتنطر أكتر، عشان كده السما زرقا، والغروب أحمر. بكرة سؤال جديد.',
          title: 'خلاص فهمتها', sub: 'سؤال بكرة جديد' },
        { kind: 'end', scene: 'badge', line: 'خد شارتك يا بطل، وروح زّرعها في جنّتك.',
          title: 'شارة عالم السما', sub: 'روح زّرعها في جنّتك' },
      ],
    },
  ];

  /* ---------- قائمة الحلقات ---------- */
  const view = () => document.getElementById('view');
  function list() {
    const got = Store.badges().map((b) => b.id);
    view().innerHTML = `
      <div class="topbar"><div class="hello">سينما البستان<small>حلقة قصيرة، وتسأل، وتجرّب في البيت</small></div>
        <div class="avatar-bird">${A.sun()}</div></div>
      ${EPISODES.map((e, i) => `<button class="ep-card" data-ep="${e.id}">
        <span class="poster">${SCENES[e.beats[0].scene]()}</span>
        <span class="txt"><small>${esc(e.tag)}</small><b>${esc(e.title)}</b>
        <span class="row">${got.includes(e.badge.id) ? 'خدت الشارة' : 'لسه متفرجتش'}</span></span>
      </button>`).join('')}
      <div class="note" style="margin-top:10px">الحلقة دقيقتين تقريبًا، وبتوقف تسأل الطفل، وبتخلص بتجربة تعملوها مع بعض.</div>`;
    view().querySelectorAll('[data-ep]').forEach((b) => b.onclick = () => open(b.dataset.ep));
  }

  /* ---------- تشغيل حلقة ---------- */
  function open(id) {
    const ep = EPISODES.find((e) => e.id === id);
    if (!ep) return list();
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

    function stopSay() { try { speechSynthesis.cancel(); } catch (e) {} }
    function close() {
      clearTimeout(timer); stopSay();
      node.remove();
      document.querySelectorAll('.nav').forEach((n) => n.style.display = '');
    }
    function paint() {
      clearTimeout(timer);
      const b = ep.beats[i];
      answered = false;
      sceneEl.innerHTML = SCENES[b.scene]();
      sceneEl.appendChild(capEl);
      if (b.kind === 'ask' && b.title) sceneEl.insertAdjacentHTML('beforeend', `<div class="ep-q">${esc(b.title)}</div>`);
      sceneEl.classList.remove('pop'); void sceneEl.offsetWidth; sceneEl.classList.add('pop');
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
      if (b.tap === 'torch') {
        const light = () => {
          if (sceneEl.classList.contains('lit')) return;
          sceneEl.classList.add('lit');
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

  global.Cinema = { EPISODES, open, list };
})(window);
