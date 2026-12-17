/* بستان — مسار التعلّم: درس صغير الأول (اتعلّم)، وبعده محطات اللعب (اتقن) */
(function (global) {
  const { ar, esc, el, pick, shuffle } = Store;
  const C = global.CONTENT, A = global.ART, I = global.Games.icon;
  const view = () => document.getElementById('view');
  const SK = (id) => C.SKILLS.find((s) => s.id === id);
  const PATH = ['letters', 'numbers', 'colors', 'shapes'];
  const lessonsOf = (id) => (C.LESSONS && C.LESSONS[id]) || [];
  const KIND = { letters: 'حروف', numbers: 'أرقام', colors: 'ألوان', shapes: 'أشكال' };
  const NUM_WORD = ['واحد', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'تمانية', 'تسعة', 'عشرة'];

  /* كل كلام الدروس لازم يطلع من مقطع مسجّل (assets/audio/say). لو مفيش مقطع، بنسكت
     بدل ما صوت المتصفح ينطق غلط. */
  const hasClip = (t) => !!(t && global.VOICE && global.VOICE.has && global.VOICE.has(t));
  const speakClip = (t) => { if (hasClip(t) && Store.state.settings.sound) Store.say(t); };

  /* اسم الدرس بيتعرض بالحرف نفسه («حرف أ») مش باسمه («حرف ألف»)، والهمزة بتترسم لازقة */
  const glyph = Store.glyph;
  const titleHtml = (t) => [...String(t || '')].map((ch) => glyph(ch)).join('');

  /* ---------- رسم الدرس ---------- */
  function bigArt(skillId, l) {
    if (skillId === 'letters') {
      return `<div class="lesson-big"><span class="ch">${glyph(l.big)}</span><span class="wd">${esc(l.word)}${l.w2 ? ' · ' + (hasClip(l.w2) ? `<button class="wd-btn" data-w2="${esc(l.w2)}">${esc(l.w2)}</button>` : esc(l.w2)) : ''}</span></div>`;
    }
    if (skillId === 'numbers') {
      const dots = Array.from({ length: l.n }, (_, i) => `<span class="dot-flower">${A.flower(['#E4713C', '#8B5FB0', '#C2456B', '#2F6FBF', '#3E9B4F'][i % 5])}</span>`).join('');
      return `<div class="lesson-big"><span class="ch">${glyph(l.big)}</span><div class="lesson-row">${dots}</div></div>`;
    }
    if (skillId === 'colors') {
      return `<div class="lesson-big"><span class="swatch" style="background:${l.hex}"></span><span class="wd">${esc(l.name)}</span></div>`;
    }
    return `<div class="lesson-big"><span class="shape-lg">${A.shape(l.shape, '#1F6B4F')}</span><span class="wd">${esc(l.name)}</span></div>`;
  }

  /* ---------- أسئلة الدرس (3 أسئلة قصيرة) ---------- */
  function checkQ(skillId, l) {
    if (skillId === 'letters') {
      const others = shuffle(C.LETTERS.filter((x) => x.l !== l.big)).slice(0, 2);
      const opts = shuffle([{ l: l.big }, ...others.map((o) => ({ l: o.l }))]);
      return {
        prompt: `أي حرف تبدأ بيه كلمة «${l.word}»؟`,
        speak: l.word,
        options: opts.map((o) => ({ html: `<span class="ch-sm">${glyph(o.l)}</span>`, correct: o.l === l.big })),
      };
    }
    if (skillId === 'numbers') {
      const n = l.n;
      const set = new Set([n]);
      while (set.size < 3) { const d = n + (Math.random() < .5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2)); if (d >= 1 && d <= 10) set.add(d); }
      return {
        prompt: 'كام واحدة في الصورة؟',
        speak: 'عدّهم بصوت عالي',
        countRow: Array.from({ length: n }, (_, i) => A.flower(['#E4713C', '#8B5FB0', '#C2456B'][i % 3])).join(''),
        options: shuffle([...set]).map((v) => ({ html: `<span class="ch-sm">${ar(v)}</span>`, correct: v === n })),
      };
    }
    if (skillId === 'colors') {
      const others = shuffle(C.COLORS.filter((x) => x.id !== l.id)).slice(0, 2);
      return {
        prompt: `فين اللون ${esc(l.name)}؟`,
        speak: `فين اللون ${l.name}`,
        options: shuffle([l, ...others]).map((c) => ({ html: `<span class="swatch-sm" style="background:${c.hex}"></span>`, correct: c.id === l.id })),
      };
    }
    const others = shuffle(C.SHAPES.filter((x) => x.id !== l.shape)).slice(0, 2);
    return {
      prompt: `فين ال${esc(l.name)}؟`,
      speak: `فين ال${l.name}`,
      options: shuffle([l, ...others]).map((s) => ({ html: A.shape(s.shape || s.id, '#1F6B4F'), correct: (s.shape || s.id) === l.shape })),
    };
  }

  /* ---------- الشاشة الأولى: كل المسارات ---------- */
  function list() {
    const c = Store.child();
    if (!c) return global.Views.welcome();
    const band = Store.band();
    const rows = PATH.map((id) => {
      const s = SK(id), all = lessonsOf(id), done = Store.lessonsDone(c.id, id);
      const pct = all.length ? Math.round((done / all.length) * 100) : 0;
      const finished = done >= all.length && all.length > 0;
      return `<button class="skill-row" data-path="${id}">
        <div class="ico" style="background:${s.tint}">${global.Views.PLANT_ART(s, 34)}</div>
        <div style="flex:1;min-width:0">
          <b>${esc(KIND[id])}</b>
          <small>${finished ? 'خلصت المسار كله' : `${ar(done)} من ${ar(all.length)} درس`}</small>
          <div class="bar"><i style="width:${pct}%;background:${s.color}"></i></div>
        </div>
        <span class="chev">${I('chev')}</span>
      </button>`;
    }).join('');
    view().innerHTML = `
      <div class="topbar"><div class="hello">مسار التعلّم<small>درس صغير الأول، وبعدها اللعب بيرسّخ اللي اتعلمه</small></div></div>
      ${band ? `<div class="note" style="margin-bottom:14px"><b>${esc(c.name)} في ${esc(band.name)} (${esc(band.age)})</b><br>${esc(band.line)}</div>` : ''}
      ${rows}
      <div class="note" style="margin-top:6px">كل درس ٤ خطوات: تشوف الحرف أو الرقم، تسمعه، تجرّب ٣ أسئلة، وتاخد نجمة. ولما تخلص المسار كله، الشهادة بتستنّاك في جنّتك.</div>`;
    view().querySelectorAll('[data-path]').forEach((b) => b.onclick = () => (location.hash = '#/learn/' + b.dataset.path));
  }

  /* ---------- شاشة المسار: كل الدروس ---------- */
  function skill(id) {
    const c = Store.child(); if (!c) return global.Views.welcome();
    const s = SK(id), all = lessonsOf(id);
    if (!s || !all.length) { location.hash = '#/learn'; return; }
    const prog = Store.lessonProg(c.id, id);
    const nextIdx = all.findIndex((l) => !prog[l.id]);
    const cells = all.map((l, i) => {
      const done = !!prog[l.id];
      return `<button class="learn-cell${done ? ' done' : ''}${i === nextIdx ? ' next' : ''}" data-i="${i}">
        <span class="num">${ar(i + 1)}</span>
        <span class="lbl">${id === 'letters' ? glyph(l.big) : esc(id === 'numbers' ? l.big : l.name)}</span>
        ${done ? '<span class="tick">✓</span>' : ''}
      </button>`;
    }).join('');
    view().innerHTML = `
      <div class="topbar">
        <div class="hello">${esc(KIND[id])}<small>${ar(Object.keys(prog).length)} من ${ar(all.length)} درس خلصوا</small></div>
        <button class="round-btn" data-go="#/learn">${I('back')}</button>
      </div>
      <div class="learn-grid">${cells}</div>
      ${nextIdx >= 0
        ? `<button class="btn green wide" style="margin-top:16px" data-act="next">يلا نبدأ الدرس ${ar(nextIdx + 1)}</button>`
        : `<div class="note" style="margin-top:16px"><b>خلّصت المسار كله.</b><br>روح جنّتك، الشهادة مستنياك هناك.</div>
           <button class="btn ghost wide" style="margin-top:10px" data-go="#/garden">افتح جنّتي</button>`}
      <div class="note" style="margin-top:14px">الترتيب مقترح مش إجباري: تقدر تفتح أي درس، واللي خلصته بيبان عليه علامة.</div>`;
    view().querySelectorAll('[data-go]').forEach((b) => b.onclick = () => (location.hash = b.dataset.go));
    view().querySelectorAll('[data-i]').forEach((b) => b.onclick = () => (location.hash = `#/lesson/${id}/${b.dataset.i}`));
    const n = view().querySelector('[data-act="next"]');
    if (n) n.onclick = () => (location.hash = `#/lesson/${id}/${nextIdx}`);
  }

  /* ---------- الدرس نفسه ---------- */
  function lesson(id, idx) {
    const c = Store.child(); if (!c) return global.Views.welcome();
    const all = lessonsOf(id), l = all[idx];
    if (!l) { location.hash = '#/learn/' + id; return; }
    const s = SK(id);
    let phase = 'teach', qi = 0, correct = 0, qs = [];
    const total = 3;

    /* إيه اللي بيتقال في شاشة التعلّم: الحروف بتقول الكلمة، والأرقام بتقول اسم
       الرقم، والألوان والأشكال صوتها في سؤال المحاولة — كله من مقاطع مسجّلة */
    function sayText() {
      if (id === 'letters') return l.word;
      if (id === 'numbers') return NUM_WORD[l.n - 1] || null;
      return null;
    }

    function head() {
      const dots = Array.from({ length: total }, (_, i) => `<i class="${phase === 'teach' ? '' : i < qi ? 'done' : i === qi ? 'now' : ''}"></i>`).join('');
      return `<div class="play-head">
        <button class="round-btn" data-act="quit">${I('back')}</button>
        <span style="font-family:var(--display);font-weight:700;font-size:.95rem">${titleHtml(l.title)}</span>
        <div class="dots">${dots}</div></div>`;
    }

    function teach() {
      view().innerHTML = `<div class="play">${head()}<div class="play-body">
        <div class="prompt">${titleHtml(l.title)}</div>
        <div class="helper">${id === 'letters' ? 'زي كلمة «' + esc(l.word) + '»' : 'شوفه كويس، وبعدين نجرب'}</div>
        ${bigArt(id, l)}
        <div style="display:grid;gap:10px;margin-top:auto;padding-top:14px">
          ${hasClip(sayText()) ? `<button class="btn ghost wide" data-act="hear">${I('sound')} اسمع تاني</button>` : ''}
          <button class="btn green wide" data-act="go">فهمت، جرّب</button>
        </div></div></div>`;
      view().querySelector('[data-act="quit"]').onclick = () => (location.hash = '#/learn/' + id);
      const hear = view().querySelector('[data-act="hear"]');
      if (hear) hear.onclick = () => speakClip(sayText());
      const w2b = view().querySelector('[data-w2]');
      if (w2b) w2b.onclick = () => speakClip(w2b.dataset.w2);
      view().querySelector('[data-act="go"]').onclick = () => { phase = 'check'; qs = [checkQ(id, l), checkQ(id, l), checkQ(id, l)]; paintQ(); };
      speakClip(sayText());
    }

    function paintQ() {
      const q = qs[qi];
      view().innerHTML = `<div class="play">${head()}<div class="play-body">
        <div class="prompt">${esc(q.prompt)}</div>
        <div class="helper">${titleHtml(l.title)}</div>
        ${q.countRow ? `<div class="count-row">${q.countRow}</div>` : ''}
        <div class="options ${q.options.length === 3 ? 'three' : ''}" data-opts>${q.options.map((o, i) => `<button class="opt" data-i="${i}">${o.html}</button>`).join('')}</div>
        <div class="feedback" data-fb></div></div></div>`;
      view().querySelector('[data-act="quit"]').onclick = () => (location.hash = '#/learn/' + id);
      view().querySelectorAll('.opt').forEach((b) => b.onclick = () => answer(+b.dataset.i, b));
      if (q.speak) setTimeout(() => speakClip(q.speak), 220);
    }

    function answer(i, btn) {
      const q = qs[qi];
      const opts = [...btn.parentElement.querySelectorAll('.opt')];
      if (btn.dataset.locked) return;
      opts.forEach((o) => (o.dataset.locked = '1'));
      const good = q.options[i].correct;
      const fb = view().querySelector('[data-fb]');
      if (good) {
        btn.classList.add('good'); correct++;
        fb.textContent = pick(['برافو!', 'صح كده', 'تمام أوي']);
        fb.className = 'feedback ok';
        const r = btn.getBoundingClientRect();
        Store.sparkle(r.left + r.width / 2, r.top, '✦');
      } else {
        btn.classList.add('bad');
        opts.find((o, k) => q.options[k].correct).classList.add('good');
        fb.textContent = 'بص على اللي نور، وجرّب اللي بعده';
        fb.className = 'feedback no';
      }
      setTimeout(() => { qi += 1; if (qi >= total) done(); else paintQ(); }, good ? 700 : 1400);
    }

    function done() {
      const stars = correct >= 3 ? 3 : correct >= 2 ? 2 : 1;
      const fresh = Store.markLesson(id, l.id, stars);
      const nxt = all[idx + 1];
      view().innerHTML = `<div class="play"><div class="result card pad">
        <div style="width:104px;height:104px;margin:0 auto">${A.birdImg('wave')}</div>
        <h2 style="font-size:1.4rem">${fresh ? 'درس جديد خلص!' : 'رجعت راجعته، تمام'}</h2>
        <p style="color:var(--muted)">${esc(l.title)} · عرفت ${ar(correct)} من ${ar(total)}</p>
        <div class="stars">${Array.from({ length: 3 }, (_, i) => `<span class="${i < stars ? '' : 'off'}">${A.star('#F5B93B')}</span>`).join('')}</div>
        <div style="display:grid;gap:10px;margin-top:8px">
          ${nxt ? `<button class="btn green wide" data-act="next">الدرس اللي بعده</button>` : ''}
          <button class="btn ghost wide" data-act="play">جرّب اللعب على ${esc(s.short)}</button>
          <button class="btn ghost wide" data-act="back">رجوع للمسار</button>
        </div></div></div>`;
      view().querySelector('[data-act="play"]').onclick = () => (location.hash = '#/play/' + id);
      view().querySelector('[data-act="back"]').onclick = () => (location.hash = '#/learn/' + id);
      const nx = view().querySelector('[data-act="next"]');
      if (nx) nx.onclick = () => (location.hash = `#/lesson/${id}/${idx + 1}`);
      speakClip(fresh ? 'برافو عليك' : 'خلّصنا، تعالى نجرب تاني');
    }

    teach();
  }

  global.Learn = { list, skill, lesson };
})(window);
