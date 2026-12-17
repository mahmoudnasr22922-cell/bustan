/* بستان — الألعاب: محطات قصيرة، الأسئلة بتتولّد، والصعوبة بتكبر مع المحطات */
(function (global) {
  const { ar, shuffle, pick, el, esc } = Store;
  const C = global.CONTENT;
  const A = global.ART;

  const SK = (id) => C.SKILLS.find((s) => s.id === id);
  /* سِكة الصعوبة بتتظبط على عمر الطفل: البراعم أسهل، النجوم أصعب */
  const bandOffset = () => { const b = Store.band ? Store.band() : null; return b ? (b.offset || 0) : 0; };
  const levelOf = (station) => Math.min(4, Math.max(1, 1 + Math.floor(station / 4) + bandOffset()));

  /* ---------- مولّدات الأسئلة ---------- */
  function qLetters(station) {
    const lvl = levelOf(station);
    const pool = C.LETTERS.slice(0, lvl >= 3 ? 28 : lvl === 2 ? 16 : 10);
    const target = pick(pool);
    const others = shuffle(pool.filter((x) => x.l !== target.l)).slice(0, 2);
    const opts = shuffle([target, ...others]);
    return {
      prompt: `أي حرف تبدأ بيه كلمة «${target.word}»؟`,
      helper: 'اضغط على الحرف',
      speak: target.word,
      options: opts.map((o) => ({ html: `<span>${Store.glyph(o.l)}</span>`, correct: o.l === target.l })),
    };
  }

  function qNumbers(station) {
    const lvl = levelOf(station);
    const max = [3, 5, 7, 10, 10][lvl - 1] || 5;
    const n = 1 + Math.floor(Math.random() * max);
    const flowers = Array.from({ length: n }, (_, i) => A.flower(['#E4713C', '#8B5FB0', '#C2456B', '#2F6FBF'][i % 4])).join('');
    const set = new Set([n]);
    while (set.size < 3) set.add(Math.max(1, n + (Math.random() < .5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2))));
    return {
      prompt: 'كام واحدة في الصورة؟',
      helper: 'عدّهم بصوت عالي',
      speak: 'عدّهم بصوت عالي',
      countRow: flowers,
      options: shuffle([...set]).map((v) => ({ html: `<span>${ar(v)}</span>`, correct: v === n })),
    };
  }

  function qColors(station) {
    const lvl = levelOf(station);
    const pool = C.COLORS.slice(0, lvl >= 2 ? 8 : 5);
    const target = pick(pool);
    const others = shuffle(pool.filter((c) => c.id !== target.id)).slice(0, 2);
    return {
      prompt: `فين اللون ${target.name}؟`,
      helper: 'اختار الدايرة الصح',
      speak: `فين اللون ${target.name}`,
      options: shuffle([target, ...others]).map((c) => ({
        html: `<span style="display:block;width:64px;height:64px;border-radius:50%;background:${c.hex};box-shadow:inset 0 -4px 0 rgba(0,0,0,.12)"></span>`,
        correct: c.id === target.id,
      })),
    };
  }

  function qShapes(station) {
    const lvl = levelOf(station);
    const pool = C.SHAPES.slice(0, lvl >= 2 ? 6 : 4);
    const target = pick(pool);
    const others = shuffle(pool.filter((s) => s.id !== target.id)).slice(0, 2);
    return {
      prompt: `فين ال${target.name}؟`,
      helper: 'بصّ على الشكل',
      speak: `فين ال${target.name}`,
      options: shuffle([target, ...others]).map((s) => ({ html: A.shape(s.id, '#1F6B4F'), correct: s.id === target.id })),
    };
  }

  const PAT_SYMBOLS = ['flower', 'leaf', 'star', 'heart', 'drop', 'cloud'];
  function sym(name, i) {
    switch (name) {
      case 'flower': return A.flower(['#E4713C', '#8B5FB0', '#C2456B'][i % 3]);
      case 'leaf': return A.leaf(['#3E9B4F', '#2F6FBF'][i % 2]);
      case 'star': return A.star('#F5B93B');
      case 'heart': return A.heart('#E36B9B');
      case 'drop': return A.drop();
      default: return A.cloud();
    }
  }
  function qPatterns(station) {
    const lvl = levelOf(station);
    const kinds = lvl >= 3 ? 3 : 2;
    const unit = shuffle(PAT_SYMBOLS).slice(0, kinds);
    const seq = [];
    for (let i = 0; i < kinds * 2; i++) seq.push(unit[i % kinds]);
    const missing = seq.pop();
    const opts = shuffle([missing, ...shuffle(PAT_SYMBOLS.filter((s) => s !== missing)).slice(0, 2)]);
    return {
      prompt: 'إيه اللي جاي بعد كده؟',
      helper: 'كمّل النمط',
      speak: 'كمّل النمط',
      patternRow: seq.map((s, i) => `<span style="width:46px;height:46px;display:inline-block">${sym(s, i)}</span>`).join('')
        + `<span style="width:46px;height:46px;display:inline-block;border:2px dashed #C9B693;border-radius:12px"></span>`,
      options: opts.map((s) => ({ html: sym(s, 0), correct: s === missing })),
    };
  }

  /* برمجة وعلوم: الخطوات بالترتيب، والسبب والنتيجة */
  function qCode(station) {
    const lvl = levelOf(station);
    if (Math.random() < .55) {
      const seq = pick(C.SEQUENCES);
      const at = Math.min(seq.steps.length - 1, lvl >= 3 ? 2 : 1);
      const target = seq.steps[at];
      const others = shuffle(C.SEQUENCES.map((x) => x.steps[at]).filter((v) => v !== target));
      while (others.length < 2) others.push(pick(['ورقة', 'حجر', 'قلم']));
      const uniq = [...new Set(others)].slice(0, 2);
      return {
        prompt: 'إيه اللي جاي بعد كده؟',
        helper: seq.steps.slice(0, at).join(' ← '),
        speak: 'إيه اللي جاي بعد كده؟',
        options: shuffle([target, ...uniq]).map((v) => ({ html: `<span style="font-size:1.05rem">${esc(v)}</span>`, correct: v === target })),
      };
    }
    const s = pick(C.SCIENCE);
    return {
      prompt: s.q,
      helper: 'فكّر شوية وجاوب',
      speak: s.q,
      options: shuffle([s.right, ...s.wrong]).map((v) => ({ html: `<span style="font-size:1rem">${esc(v)}</span>`, correct: v === s.right })),
    };
  }

  const QGEN = { letters: qLetters, numbers: qNumbers, colors: qColors, shapes: qShapes, patterns: qPatterns, code: qCode };

  /* ---------- واجهة اللعب ---------- */
  let round = null;

  function start(skillId, onDone) {
    const skill = SK(skillId);
    const c = Store.child();
    const station = Store.prog(c.id, skillId).station;
    if (skillId === 'memory') return startMemory(skill, station, onDone);
    round = { skillId, skill, station, i: 0, correct: 0, total: 5, t0: Date.now(), onDone,
      qs: Array.from({ length: 5 }, () => QGEN[skillId](station)) };
    renderQ();
  }

  function shell(inner, headExtra = '') {
    return `<div class="play">
      <div class="play-head">
        <button class="round-btn" data-act="quit" aria-label="رجوع">${icon('back')}</button>
        <span style="font-family:var(--display);font-weight:700;font-size:.95rem">${esc(round.skill.short)}</span>
        <div class="dots">${Array.from({ length: round.total }, (_, i) => `<i class="${i < round.i ? 'done' : i === round.i ? 'now' : ''}"></i>`).join('')}</div>
        ${headExtra}
      </div>${inner}</div>`;
  }

  function renderQ() {
    const q = round.qs[round.i];
    const two = q.options.length <= 2 ? '' : '';
    const html = shell(`<div class="play-body">
      <div class="prompt">${esc(q.prompt)}</div>
      <div class="helper">${esc(q.helper || '')}</div>
      ${q.countRow ? `<div class="count-row">${q.countRow}</div>` : ''}
      ${q.patternRow ? `<div class="count-row">${q.patternRow}</div>` : ''}
      <div class="options ${q.options.length === 3 ? 'three' : ''}" data-opts>${q.options.map((o, i) => `<button class="opt" data-i="${i}">${o.html}</button>`).join('')}</div>
      <div class="feedback" data-fb></div></div>`);
    const view = document.getElementById('view');
    view.innerHTML = html;
    view.querySelector('[data-act="quit"]').onclick = () => { round.onDone && round.onDone(); };
    const opts = view.querySelector('[data-opts]');
    opts.querySelectorAll('.opt').forEach((b) => {
      b.onclick = () => answer(+b.dataset.i, b);
    });
    if (q.speak && Store.state.settings.sound) setTimeout(() => Store.say(q.speak), 250);
  }

  function answer(i, btn) {
    const q = round.qs[round.i];
    const opts = [...btn.parentElement.querySelectorAll('.opt')];
    if (btn.dataset.locked) return;
    opts.forEach((o) => (o.dataset.locked = '1'));
    const good = q.options[i].correct;
    const fb = document.querySelector('[data-fb]');
    if (good) {
      btn.classList.add('good');
      round.correct++;
      fb.textContent = pick(['برافو!', 'صح كده', 'تمام أوي', 'إيه الشطارة دي']);
      fb.className = 'feedback ok';
      const r = btn.getBoundingClientRect();
      Store.sparkle(r.left + r.width / 2, r.top, '✦');
      if (round.correct === 3 && round.i < 3) Store.say('برافو، كده صح');
    } else {
      btn.classList.add('bad');
      opts.find((o, k) => q.options[k].correct).classList.add('good');
      fb.textContent = 'خلّينا نجرب اللي بعدها';
      fb.className = 'feedback no';
    }
    setTimeout(() => {
      round.i++;
      if (round.i >= round.total) finish(); else renderQ();
    }, good ? 700 : 1400);
  }

  function finish() {
    const sec = Math.round((Date.now() - round.t0) / 1000);
    const stars = round.correct >= 5 ? 3 : round.correct >= 4 ? 2 : 1;
    Store.recordRound(round.skillId, round.correct, round.total, stars, sec);
    const done = round.onDone;
    const skill = round.skill;
    const view = document.getElementById('view');
    view.innerHTML = `<div class="play"><div class="result card pad">
      <div style="width:110px;height:110px;margin:0 auto">${A.birdImg('wave')}</div>
      <h2 style="font-size:1.5rem">${round.correct >= 4 ? 'شغل جميل!' : 'خلّصنا المحطة'}</h2>
      <p style="color:var(--muted)">عرفت ${ar(round.correct)} من ${ar(round.total)}</p>
      <div class="stars">${Array.from({ length: 3 }, (_, i) => `<span class="${i < stars ? '' : 'off'}">${A.star('#F5B93B')}</span>`).join('')}</div>
      <div style="display:grid;gap:10px;margin-top:8px">
        <button class="btn green wide" data-act="more">محطة كمان</button>
        <button class="btn ghost wide" data-act="home">رجوع للبستان</button>
      </div></div></div>`;
    view.querySelector('[data-act="more"]').onclick = () => { if (done) done(); start(skill.id, done); };
    view.querySelector('[data-act="home"]').onclick = () => { if (done) done(); location.hash = '#/play'; };
    Store.say(round.correct >= 4 ? 'برافو عليك' : 'خلّصنا، تعالى نجرب تاني');
  }

  /* ---------- لعبة الذاكرة ---------- */
  function startMemory(skill, station, onDone) {
    const pairs = Math.max(2, Math.min(8, (station < 4 ? 3 : station < 8 ? 4 : 6) + bandOffset()));
    const symbols = shuffle(PAT_SYMBOLS).slice(0, pairs);
    const deck = shuffle([...symbols, ...symbols]).map((s, i) => ({ s, id: i }));
    let open = [], found = 0, moves = 0, locked = false;
    const view = document.getElementById('view');
    const cols = pairs <= 3 ? 3 : 4;
    view.innerHTML = `<div class="play">
      <div class="play-head">
        <button class="round-btn" data-act="quit">${icon('back')}</button>
        <span style="font-family:var(--display);font-weight:700;font-size:.95rem">ذاكرة</span>
        <div class="dots"><i class="done"></i></div>
      </div>
      <div class="prompt">لاقي الأزواج</div>
      <div class="helper">افتح كرتين، لو زي بعض خدهم</div>
      <div class="mem-grid" style="grid-template-columns:repeat(${cols},1fr)">
        ${deck.map((c, i) => `<button class="mem-card" data-i="${i}" data-s="${c.s}">${sym(c.s, i)}</button>`).join('')}
      </div></div>`;
    view.querySelector('[data-act="quit"]').onclick = () => onDone && onDone();
    view.querySelectorAll('.mem-card').forEach((card) => {
      card.onclick = () => {
        if (locked || card.classList.contains('open') || card.classList.contains('found')) return;
        card.classList.add('open');
        open.push(card);
        if (open.length === 2) {
          moves++;
          const [a, b] = open;
          if (a.dataset.s === b.dataset.s) {
            setTimeout(() => { a.classList.add('found'); b.classList.add('found'); found++; open = []; if (found === pairs) setTimeout(end, 450); }, 380);
          } else {
            locked = true;
            setTimeout(() => { a.classList.remove('open'); b.classList.remove('open'); open = []; locked = false; }, 850);
          }
        }
      };
    });
    function end() {
      const stars = moves <= pairs + 1 ? 3 : moves <= pairs * 2 ? 2 : 1;
      Store.recordRound('memory', pairs, pairs, stars, 30);
      view.innerHTML = `<div class="play"><div class="result card pad">
        <div style="width:110px;height:110px;margin:0 auto">${A.birdImg('think')}</div>
        <h2 style="font-size:1.5rem">ذاكرتك حديد!</h2>
        <p style="color:var(--muted)">خلصت الـ${ar(pairs)} أزواج في ${ar(moves)} محاولة</p>
        <div class="stars">${Array.from({ length: 3 }, (_, i) => `<span class="${i < stars ? '' : 'off'}">${A.star('#F5B93B')}</span>`).join('')}</div>
        <div style="display:grid;gap:10px;margin-top:8px">
          <button class="btn green wide" data-act="more">مرة كمان</button>
          <button class="btn ghost wide" data-act="home">رجوع للبستان</button>
        </div></div></div>`;
      view.querySelector('[data-act="more"]').onclick = () => { onDone && onDone(); start('memory', onDone); };
      view.querySelector('[data-act="home"]').onclick = () => { onDone && onDone(); location.hash = '#/play'; };
    }
  }

  /* ---------- أيقونات ---------- */
  function icon(name) {
    const paths = {
      back: '<path d="M15 5 L8 12 L15 19" stroke="#20322B" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      home: '<path d="M4 11 L12 4 L20 11" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="6" y="11" width="12" height="9" rx="2.5" fill="currentColor"/>',
      play: '<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M10 8.5 L16 12 L10 15.5 Z" fill="#FFFDF8"/>',
      book: '<path d="M4 5 h6 a2 2 0 0 1 2 2 v12 a2 2 0 0 0 -2 -2 H4z" fill="currentColor"/><path d="M20 5 h-6 a2 2 0 0 0 -2 2 v12 a2 2 0 0 1 2 -2 h6z" fill="currentColor" opacity=".6"/>',
      leaf: '<path d="M5 19 C5 10 11 5 19 5 C19 14 13 19 5 19 Z" fill="currentColor"/>',
      lock: '<rect x="5" y="10" width="14" height="10" rx="3" fill="currentColor"/><path d="M8 10 V7 a4 4 0 0 1 8 0 v3" stroke="currentColor" stroke-width="2" fill="none"/>',
      sound: '<path d="M4 10 h3 l4 -3.5 v11 L7 14 H4z" fill="currentColor"/><path d="M15 9 a4 4 0 0 1 0 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
      clock: '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 7.5 V12 l3 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
      chev: '<path d="M9 5 L16 12 L9 19" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      learn: '<path d="M12 3 L14.6 9.2 21 9.8 16.2 14 17.7 20.2 12 16.8 6.3 20.2 7.8 14 3 9.8 9.4 9.2 Z" fill="currentColor"/>',
      pause: '<rect x="7" y="5" width="3.6" height="14" rx="1.6" fill="currentColor"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.6" fill="currentColor"/>',
      stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2.6" fill="currentColor"/>',
      film: '<rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 5 v14 M16 5 v14 M3 9.5 h5 M3 14.5 h5 M16 9.5 h5 M16 14.5 h5" stroke="currentColor" stroke-width="1.7" fill="none"/>',
    };
    return `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${paths[name] || ''}</svg>`;
  }

  global.Games = { start, icon };
})(window);
