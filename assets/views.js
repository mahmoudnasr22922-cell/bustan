/* بستان — الشاشات */
(function (global) {
  const { ar, esc, el, mmss, mins, stn, sts } = Store;
  const C = global.CONTENT, A = global.ART, icon = () => global.Games.icon();
  const I = global.Games.icon;
  const SK = (id) => C.SKILLS.find((s) => s.id === id);
  const view = () => document.getElementById('view');

  const PLANT_ART = (skill, scale) => {
    const a = { letters: A.flower(skill.color), numbers: A.leaf(skill.color), colors: A.butterfly(),
      shapes: A.star(skill.color), patterns: A.drop(), memory: A.heart(skill.color), code: A.seed() }[skill.id];
    return `<span style="display:block;width:${scale}px;height:${scale}px">${A.ico('skill-' + skill.id, a)}</span>`;
  };

  /* ================= الترحيب ================= */
  function welcome() {
    const html = `<div class="welcome">
      <div class="art">${A.birdImg('wave')}</div>
      <h1>أهلاً في بستان</h1>
      <p style="color:var(--muted)">حاجة صغيرة نتعلّم فيها ونلعب، بوقت إنت اللي تحدده.</p>
      <div class="card pad" style="margin-top:18px;text-align:right">
        <div class="field"><label>اسم الطفل</label><input id="w-name" placeholder="مثال: ليان" autocomplete="off"></div>
        <div class="field"><label>عمره كام؟</label>
          <div class="seg" data-ages>${[3, 4, 5, 6, 7, 8].map((n) => `<button class="chip${n === 4 ? ' on' : ''}" data-age="${n}">${ar(n)} سنين</button>`).join('')}</div>
        </div>
        <div class="field"><label>وقت اللعب كل يوم</label>
          <div class="seg" data-mins>${[10, 15, 20, 30].map((n) => `<button class="chip${n === 15 ? ' on' : ''}" data-min="${n}">${ar(n)} دقيقة</button>`).join('')}</div>
        </div>
        <button class="btn green wide" data-act="go" style="margin-top:6px">يلا نبدأ</button>
        <p style="font-size:.78rem;color:var(--muted);margin-top:10px;text-align:center">من غير تسجيل، ومن غير إيميل. كل حاجة بتتحفظ على جهازك.</p>
      </div></div>`;
    view().innerHTML = html;
    let age = 4, mins = 15;
    view().querySelectorAll('[data-age]').forEach((b) => b.onclick = () => {
      age = +b.dataset.age; view().querySelectorAll('[data-age]').forEach((x) => x.classList.toggle('on', x === b));
    });
    view().querySelectorAll('[data-min]').forEach((b) => b.onclick = () => {
      mins = +b.dataset.min; view().querySelectorAll('[data-min]').forEach((x) => x.classList.toggle('on', x === b));
    });
    view().querySelector('[data-act="go"]').onclick = () => {
      const name = (view().querySelector('#w-name').value || '').trim() || 'صاحب البستان';
      Store.addChild(name, age);
      Store.state.settings.sessionMinutes = mins;
      Store.save();
      location.hash = '#/home';
    };
  }

  /* ================= البيت ================= */
  function home() {
    const c = Store.child();
    if (!c) return welcome();
    const w = Store.week();
    const band = Store.band ? Store.band() : null;
    const next = nextMission();
    const used = Store.usedToday(), lim = Store.limitSeconds();
    const left = Math.max(0, lim - used);
    view().innerHTML = `
      <div class="topbar">
        <div class="hello">أهلاً يا ${esc(c.name)}<small>${left > 60 ? `فاضلك ${ar(Math.round(left / 60))} دقيقة في البستان` : 'الوقت خلص تقريبًا'}${band ? ' · ' + esc(band.name) + ' ' + esc(band.age) : ''}</small></div>
        <div class="avatar-bird">${A.birdImg('wave')}</div>
      </div>

      <button class="mission" data-act="mission" style="width:100%;text-align:right;border:0">
        <div class="k">مهمة النهاردة</div>
        <h3>${esc(next.title)}</h3>
        <p>${esc(next.sub)}</p>
        <span class="btn sm" style="background:#F5B93B">يلا نبدأ</span>
      </button>

      <div class="section-title">أركان البستان</div>
      <div class="tiles">
        <button class="tile" data-go="#/play"><div class="art">${A.ico('play', A.flower('#E4713C'))}</div><b>العب</b><small>${ar(C.SKILLS.length)} مهارات، محطات قصيرة</small></button>
        <button class="tile" data-go="#/learn"><div class="art">${A.ico('learn', A.star('#F5B93B'))}</div><b>تعلّم</b><small>دروس صغيرة قبل اللعب</small></button>
        <button class="tile" data-go="#/stories"><div class="art">${A.ico('stories', A.moon())}</div><b>حكايات</b><small>${ar(C.STORIES.length)} حكايات قبل النوم</small></button>
        <button class="tile" data-go="#/garden"><div class="art">${A.ico('garden', A.leaf('#3E9B4F'))}</div><b>جنّتي</b><small>${stn(w.stations)} · ${sts(w.stars)}</small></button>
        <button class="tile" data-go="#/cinema"><div class="art">${A.ico('cinema', A.sun())}</div><b>سينما</b><small>حلقة قصيرة، وتسأل، وتجرّب</small></button>
        <button class="tile" data-go="#/parent"><div class="art">${A.ico('parent', A.house())}</div><b>بابا وماما</b><small>الوقت والتقرير</small></button>
      </div>

      <div class="note" style="margin-top:16px">
        <b>${mins(w.minutes)}</b> لعب في آخر 7 أيام، و<b>${stn(w.stations)}</b> خلّصها ${esc(c.name)}.
      </div>

      <button type="button" class="card pad zq" data-act="zq" ontouchstart="" aria-label="زقزوق بيقول: ${esc(tipOfDay())} — دوس تسمعها">
        <span class="zq-bird" aria-hidden="true">${A.birdImg('think')}</span>
        <span class="zq-txt"><b>زقزوق بيقول:</b> ${esc(tipOfDay())}</span>
      </button>`;
    wire();
  }

  function nextMission() {
    const c = Store.child();
    const w = Store.week();
    const skills = C.SKILLS.map((s) => {
      const p = Store.prog(c.id, s.id);
      const st = w.skills[s.id] || { correct: 0, wrong: 0, stations: 0 };
      const acc = st.correct + st.wrong ? st.correct / (st.correct + st.wrong) : null;
      return { s, p, acc, played: st.stations };
    });
    const weak = skills.filter((x) => x.acc !== null && x.acc < .7).sort((a, b) => a.acc - b.acc)[0];
    if (weak) return { skill: weak.s, title: `نقوّي ${weak.s.short}`, sub: `${weak.s.line} محتاج شوية تدريب، والمحطة الجاية سهلة.`, href: `#/play/${weak.s.id}` };
    const fresh = skills.filter((x) => x.p.station === 0)[0];
    if (fresh) return { skill: fresh.s, title: `نفتح ${fresh.s.name}`, sub: fresh.s.line, href: `#/play/${fresh.s.id}` };
    const low = skills.sort((a, b) => a.p.station - b.p.station)[0];
    return { skill: low.s, title: `نكمّل ${low.s.short}`, sub: `واقفين عند المحطة ${ar(low.p.station + 1)}.`, href: `#/play/${low.s.id}` };
  }

  /* ================= قائمة المهارات ================= */
  function playList() {
    const c = Store.child();
    const band = Store.band ? Store.band() : null;
    const ids = band ? band.skills : C.SKILLS.map((s) => s.id);
    const list = ids.map((id) => C.SKILLS.find((s) => s.id === id)).filter(Boolean);
    const rows = list.map((s) => {
      const p = Store.prog(c.id, s.id);
      const pct = Math.min(100, Math.round((p.station / s.stations) * 100));
      return `<button class="skill-row" data-skill="${s.id}">
        <div class="ico" style="background:${s.tint}">${PLANT_ART(s, 34)}</div>
        <div style="flex:1;min-width:0">
          <b>${s.name}</b>
          <small>المحطة ${ar(p.station + 1)} · ${sts(p.stars)}</small>
          <div class="bar"><i style="width:${pct}%;background:${s.color}"></i></div>
        </div>
        <span class="chev">${I('chev')}</span>
      </button>`;
    }).join('');
    const bands = C.AGE_BANDS.map((b) => `<div class="band-card${band && band.id === b.id ? ' on' : ''}">
        <b>${esc(b.name)}</b><small>${esc(b.age)} سنة</small>
        <span>${esc(b.line)}</span>
        ${band && band.id === b.id ? '<i class="pill new">عمر طفلك</i>' : ''}</div>`).join('');
    view().innerHTML = `
      <div class="topbar"><div class="hello">العب واتعلّم<small>كل لعبة 5 أسئلة قصيرة، والصعوبة بتكبر مع المحطة</small></div></div>
      <div class="section-title">ألعاب لكل عمر <span>${band ? 'طفلك في ' + esc(band.name) : ''}</span></div>
      <div class="band-strip">${bands}</div>
      <div class="section-title">المهارات <span>مرتبة على عمر ${esc(c.name)}</span></div>
      ${rows}
      <div class="note" style="margin-top:6px">مفيش خسارة ولا وقت بيضيع: كل محطة بتتحسب، ولو غلط بنعيد بهدوء.</div>`;
    wire();
  }

  /* ================= الجنينة ================= */
  function garden() {
    const c = Store.child();
    const w = Store.week();
    const beds = C.SKILLS.map((s) => {
      const p = Store.prog(c.id, s.id);
      const grow = Math.min(1, p.station / Math.max(4, s.stations * .5));
      const size = 42 + Math.round(grow * 40);
      return `<button class="bed" data-skill="${s.id}">
        ${PLANT_ART(s, size)}
        <b>${s.short}</b><small>${stn(p.station)}</small></button>`;
    }).join('');
    view().innerHTML = `
      <div class="topbar"><div class="hello">جنّة ${esc(c.name)}<small>كل محطة بتكبّر زرعة في البستان</small></div>
        <div class="avatar-bird">${A.butterfly()}</div></div>
      <div class="garden has-plate">
        <img class="g-plate" src="${A.PLATE('garden-lawn')}" alt="">
        <div class="beds">${beds}</div>
        <div class="ground"></div>
      </div>
      <div class="stats">
        <div class="stat"><b>${ar(w.minutes)}</b><small>دقيقة</small></div>
        <div class="stat"><b>${ar(w.stations)}</b><small>محطة</small></div>
        <div class="stat"><b>${ar(w.stars)}</b><small>نجمة</small></div>
      </div>
      ${Store.badges().length ? `<div class="section-title">شارات</div>
        <div class="badges">${Store.badges().map((b) => `<span class="badge-chip"><i>${A.star('#F5B93B')}</i>${esc(b.name)}</span>`).join('')}</div>` : ''}`;
    wire();
  }

  const TIPS = [
    'الوقت المحدد أهم من كتر المحتوى. ربع ساعة كل يوم أحسن من ساعة كل فين وفين.',
    'لو غلط، بلاش تصحّح على طول. سيبه يجرب تاني، ده اللي بيثبّت المعلومة.',
    'أحسن حاجة بعد اللعب: اسأله «إيه اللي عجبك النهاردة؟»',
    'العدّ في المطبخ والشغل في البيت بيعمل أكتر من أي تطبيق.',
  ];
  function tipOfDay() { return TIPS[new Date().getDate() % TIPS.length]; }

  /* زقزوق: دوسة على الكارت (الصورة والفقاعة) بتشغّل نفس الجملة اللي مكتوبة، ومن غير أي تنقّل */
  function sayTip(btn) {
    if (!Store.state.settings.sound) { Store.toast('الصوت مقفول من «بابا وماما»'); return; }
    const line = tipOfDay();
    Store.say(line);
    btn.classList.add('is-playing');
    const t0 = Date.now();
    let tries = 1;
    clearInterval(btn._zq);
    btn._zq = setInterval(() => {
      const v = Store.voiceInfo(), age = Date.now() - t0;
      /* أول دوسة بعد فتح التطبيق: المتصفح ساعات بيرفض التشغيل لحد ما يفكّ الصوت، فبنحاول مرة كمان */
      if (!v.playing && tries < 2 && age > 320 && age < 1300) { tries++; Store.say(line); return; }
      if (age > 20000 || (!v.playing && age > 1600)) { btn.classList.remove('is-playing'); clearInterval(btn._zq); }
    }, 180);
  }

  /* ================= الحكايات ================= */
  function stories() {
    view().innerHTML = `
      <div class="topbar"><div class="hello">حكايات قبل النوم<small>بصوت هادي، من غير موسيقى، وبتخفت في الآخر</small></div></div>
      ${C.STORIES.map((s) => `<button class="story-card" data-story="${s.id}" style="background:linear-gradient(135deg,${s.color},${s.color}cc)">
        <b>${s.title}</b><small>${s.about} · ${ar(s.scenes.length)} صفحات</small>
        <div class="art">${A.moon()}</div></button>`).join('')}
      <div class="note" style="margin-top:4px">كل حكاية بتخلص والنور بيوطى، ومفيش حكاية تانية بتبدأ لوحدها.</div>
      <div class="section-title">حكايات من القرآن والسيرة <span>${ar(C.HERITAGE.length)} حكايات</span></div>
      ${C.HERITAGE.map((s) => `<button class="story-card h" data-hstory="${s.id}" style="background:linear-gradient(135deg,${s.color},${s.color}cc)">
        <b>${s.title}</b><small>${s.about} · ${ar(s.story.length)} مشاهد</small>
        <div class="art">${A.moon()}</div></button>`).join('')}
      <div class="note" style="margin-top:4px">الأنبياء والصحابة في الصور دايرة نور، من غير رسم وشوش. وتحت كل مشهد مكتوب مصدره.</div>`;
    wire();
  }

  function reader(id) {
    const s = C.STORIES.find((x) => x.id === id); if (!s) return;
    let i = 0;
    const r = el(`<div class="reader ${i >= s.scenes.length - 1 ? 'dark' : ''}">
      <div class="play-head" style="padding:12px 16px 0">
        <button class="round-btn" data-act="close">${I('back')}</button>
        <span style="font-family:var(--display);font-weight:700">${s.title}</span>
        <button class="round-btn" data-act="read" style="margin-inline-start:auto">${I('sound')}</button>
      </div>
      <div class="scene" data-scene></div>
      <div class="bar-row"><span data-count></span><div class="bar"><i data-bar></i></div></div>
      <div class="txt" data-txt></div>
      <div style="display:flex;gap:10px;padding:0 18px calc(18px + env(safe-area-inset-bottom))">
        <button class="btn ghost" data-act="prev" style="flex:1">قبل</button>
        <button class="btn green" data-act="next" style="flex:2">بعدين</button>
      </div></div>`);
    document.body.appendChild(r);
    const txt = r.querySelector('[data-txt]');
    function paint() {
      const sc = s.scenes[i];
      txt.innerHTML = sc.text.split('\n').map((p, k) => `<p class="${k === 0 ? 'on' : ''}">${esc(p)}</p>`).join('');
      r.querySelector('[data-scene]').innerHTML = sceneArt(sc.art, s.color);
      r.querySelector('[data-count]').textContent = `${ar(i + 1)}/${ar(s.scenes.length)}`;
      r.querySelector('[data-bar]').style.width = `${((i + 1) / s.scenes.length) * 100}%`;
      r.classList.toggle('dark', i === s.scenes.length - 1);
      r.querySelector('[data-act="prev"]').style.visibility = i ? 'visible' : 'hidden';
      r.querySelector('[data-act="next"]').textContent = i === s.scenes.length - 1 ? 'خلصنا، تصبح على خير' : 'بعدين';
      Store.say(sc.text.replace(/\n/g, '. '));
    }
    r.querySelector('[data-act="close"]').onclick = () => { Store.stopSay(); r.remove(); };
    r.querySelector('[data-act="read"]').onclick = () => Store.say(s.scenes[i].text.replace(/\n/g, '. '));
    r.querySelector('[data-act="prev"]').onclick = () => { if (i > 0) { i--; paint(); } };
    r.querySelector('[data-act="next"]').onclick = () => {
      if (i < s.scenes.length - 1) { i++; paint(); }
      else { Store.stopSay(); r.remove(); Store.toast('تصبح على خير'); }
    };
    paint();
  }

  function sceneArt(kind, color) {
    if (kind === 'sleep') return `<img class="scene-photo" src="${A.PLATE('bedroom')}" alt=""><img class="scene-bird" src="assets/art/bird-sleep.webp" alt="">`;
    const sky = kind === 'sleep' ? '#1B2740' : '#2C3B60';
    const moon = `<circle cx="70" cy="52" r="26" fill="#F5D98B"/>`;
    const stars = Array.from({ length: 22 }, () => `<circle cx="${Math.random() * 380}" cy="${Math.random() * 150}" r="${1 + Math.random() * 1.6}" fill="#FFF3DC" opacity="${.4 + Math.random() * .6}"/>`).join('');
    let extra = '';
    if (kind === 'moon') extra = `<g><rect x="252" y="96" width="66" height="86" rx="8" fill="#0F1830"/><rect x="252" y="96" width="66" height="86" rx="8" fill="none" stroke="#F5D98B" stroke-width="3"/><path d="M285 96 v86 M252 139 h66" stroke="#F5D98B" stroke-width="2" opacity=".7"/></g>`;
    if (kind === 'star') extra = `<path d="M60 170 l10 20 22 3 -16 15 4 22 -20 -11 -20 11 4 -22 -16 -15 22 -3z" fill="#F5B93B"/>`;
    if (kind === 'rain') extra = Array.from({ length: 40 }, () => `<line x1="${Math.random() * 380}" y1="${Math.random() * 200}" x2="${Math.random() * 380 - 6}" y2="${Math.random() * 200 + 22}" stroke="#9EC5E8" stroke-width="2" opacity=".7"/>`).join('');
    if (kind === 'leaf') extra = `<path d="M120 230 C120 150 200 120 300 130 C300 210 230 250 130 246 z" fill="#3E9B4F"/>`;
    if (kind === 'sun') extra = `<circle cx="310" cy="90" r="34" fill="#F5B93B"/><g stroke="#F5B93B" stroke-width="5" stroke-linecap="round"><path d="M310 40 v-14M310 140 v14M260 90 h-14M360 90 h14"/></g>`;
    if (kind === 'bird') extra = `<g transform="translate(150,140) scale(1.1)">${A.bird()}</g>`;
    if (kind === 'butterfly') extra = `<g transform="translate(240,120) scale(.9)">${A.butterfly()}</g>`;
    const hills = `<path d="M0 240 q80 -50 180 -10 q90 34 200 -6 v66 H0z" fill="#1E3B2E"/>`;
    return `<svg viewBox="0 0 380 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="380" height="300" fill="${kind === 'sleep' ? '#101A2E' : '#23335A'}"/>${stars}
      ${kind !== 'sleep' ? moon : `<circle cx="70" cy="52" r="26" fill="#EFE3C0" opacity=".5"/>`}
      ${extra}${hills}</svg>`;
  }

  /* ================= بابا وماما ================= */
  function parent() {
    if (window.DEMO_UNLOCK) return dashboard();
    if (!Store.state.settings.pin) return pinScreen(() => dashboard(), true);
    pinScreen(() => dashboard());
  }

  function pinPadHtml() {
    return `<div class="pin-dots">${[0, 1, 2, 3].map((i) => `<i data-dot="${i}"></i>`).join('')}</div>
      <div class="pin-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-n="${n}">${ar(n)}</button>`).join('')}
        <button class="fn" data-n="del">مسح</button><button data-n="0">${ar(0)}</button><button class="fn" data-n="ok">تم</button></div>`;
  }

  function bindPad(onFull) {
    let buf = '';
    const dots = view().querySelectorAll('[data-dot]');
    const paint = () => dots.forEach((d, i) => d.classList.toggle('on', i < buf.length));
    const check = () => {
      if (buf.length < 4) return;
      const v = buf; buf = ''; paint();
      onFull(v);
    };
    view().querySelectorAll('[data-n]').forEach((b) => b.onclick = () => {
      const k = b.dataset.n;
      if (k === 'del') buf = buf.slice(0, -1);
      else if (k === 'ok') { check(); return; }
      else if (buf.length < 4) buf += k;
      paint();
      if (buf.length === 4) setTimeout(check, 160);
    });
  }

  function pinScreen(onOk, first) {
    view().innerHTML = `<div class="topbar"><div class="hello">ركن بابا وماما<small>${first ? 'اختار رقم سري من 4 أرقام' : 'اكتب الرقم السري'}</small></div></div>
      <div class="pin-wrap card pad">
        <div style="width:84px;height:84px;margin:0 auto">${A.lock()}</div>
        ${pinPadHtml()}
        ${first ? '' : '<button class="linkish" data-forgot>نسيت الرقم السري؟</button>'}
      </div>`;
    bindPad((buf) => {
      if (first) {
        Store.state.settings.pin = buf; Store.save(); Store.toast('اتحفظ الرقم السري');
        recoverySetup(onOk); return;
      }
      if (buf === Store.state.settings.pin) { onOk(); return; }
      Store.toast('الرقم مش صح');
    });
    const f = view().querySelector('[data-forgot]');
    if (f) f.onclick = () => forgotScreen(onOk);
  }

  /* سؤال الأمان: بيتطلب مرة واحدة مع الرقم، وبيفتح الطريق لو الأب نسيه */
  function recoverySetup(after) {
    const qs = Store.REC_QUESTIONS.map((q) => `<option value="${q.id}">${esc(q.t)}</option>`).join('');
    view().innerHTML = `<div class="topbar"><div class="hello">خطوة أخيرة<small>عشان تدخل لو نسيت الرقم</small></div></div>
      <div class="card pad">
        <p style="color:var(--muted);font-size:.9rem;line-height:1.75">الرقم السري مش متخزن عندنا ومفيش استرجاع ليه. اختار سؤال، واكتب إجابة إنت فاكرها: لو نسيت الرقم هنسألك عليه ونرجّعك.</p>
        <div class="field"><label>السؤال</label><select data-q>${qs}</select></div>
        <div class="field"><label>الإجابة</label><input data-a placeholder="اكتب الإجابة" autocomplete="off"></div>
        <p style="color:var(--muted);font-size:.78rem;line-height:1.6">الإجابة بتتحفظ مشفّرة على الجهاز، ومش بتتبعت لحد.</p>
        <button class="btn green wide" style="margin-top:12px" data-save>حفظ وكمّل</button>
      </div>`;
    view().querySelector('[data-save]').onclick = async () => {
      const q = view().querySelector('[data-q]').value;
      const a = view().querySelector('[data-a]').value;
      if (String(a).trim().length < 2) { Store.toast('اكتب إجابة أول'); return; }
      const ok = await Store.setRecovery(q, a);
      if (!ok) { Store.toast('الاسترجاع مش متاح على المتصفح ده'); after(); return; }
      Store.toast('اتحفظ سؤال الأمان');
      after();
    };
  }

  function forgotScreen(onOk) {
    if (!Store.hasRecovery()) {
      view().innerHTML = `<div class="topbar"><div class="hello">نسيت الرقم السري<small>مفيش سؤال أمان متظبط</small></div></div>
        <div class="card pad">
          <p style="color:var(--muted);font-size:.92rem;line-height:1.8">الرقم السري مش متخزن عندنا، ومفيش سؤال أمان متظبط على الجهاز ده، فمفيش حاجة نقدر نتحقق بيها.</p>
          <p style="color:var(--muted);font-size:.92rem;line-height:1.8;margin-top:8px">لو فاكر الرقم ارجع واكتبه. ولو مش فاكر، الحل الأخير مسح بيانات الموقع من إعدادات المتصفح، وبيمسح تقدم الطفل معاها.</p>
          <button class="btn ghost wide" style="margin-top:12px" data-back>رجوع</button>
        </div>`;
      view().querySelector('[data-back]').onclick = () => pinScreen(onOk);
      return;
    }
    const r = Store.state.settings.recovery;
    view().innerHTML = `<div class="topbar"><div class="hello">نسيت الرقم السري<small>جاوب سؤال الأمان</small></div></div>
      <div class="card pad">
        <div class="field"><label>${esc(Store.recQ(r.q))}</label><input data-a placeholder="الإجابة" autocomplete="off"></div>
        <p data-msg style="font-size:.86rem;color:#B4432F;min-height:1.2em;margin:2px 0 10px"></p>
        <button class="btn green wide" data-ok>تحقّق</button>
        <button class="btn ghost wide" style="margin-top:8px" data-back>رجوع</button>
      </div>`;
    const msg = (t) => { view().querySelector('[data-msg]').textContent = t || ''; };
    const back = () => pinScreen(onOk);
    view().querySelector('[data-back]').onclick = back;
    view().querySelector('[data-ok]').onclick = async () => {
      const locked = Store.recLocked();
      if (locked) { msg(`مقفول مؤقتًا. جرّب بعد ${ar(locked)} دقيقة`); return; }
      const btn = view().querySelector('[data-ok]');
      btn.disabled = true;
      const ok = await Store.checkRecovery(view().querySelector('[data-a]').value);
      btn.disabled = false;
      if (ok) { Store.recClear(); Store.toast('تمام، اختار رقم جديد'); newPin(onOk); return; }
      Store.recFail();
      msg(Store.recLocked() ? 'الإجابة مش صح. القفل 5 دقايق عشان محدش يجرّب.' : 'الإجابة مش صح. جرّب تاني.');
    };
  }

  function newPin(onOk) {
    view().innerHTML = `<div class="topbar"><div class="hello">اختار رقم جديد<small>4 أرقام</small></div></div>
      <div class="pin-wrap card pad">${pinPadHtml()}</div>`;
    bindPad((buf) => {
      Store.state.settings.pin = buf; Store.save();
      Store.toast('اتحفظ الرقم الجديد');
      onOk();
    });
  }

  function dashboard() {
    const c = Store.child();
    const w = Store.week();
    const weakest = C.SKILLS.map((s) => {
      const st = w.skills[s.id] || { correct: 0, wrong: 0 };
      return { s, acc: st.correct + st.wrong ? st.correct / (st.correct + st.wrong) : null };
    }).filter((x) => x.acc !== null).sort((a, b) => a.acc - b.acc)[0];
    const used = Store.usedToday(), lim = Store.limitSeconds();
    view().innerHTML = `
      <div class="topbar"><div class="hello">ركن بابا وماما<small>كل الأرقام من لعب ${esc(c.name)} الحقيقي</small></div>
        <button class="round-btn" data-go="#/home">${I('home')}</button></div>
      ${Store.state.settings.pin && !Store.hasRecovery() ? `<button class="note-banner" data-act="set-recovery"><b>رقمك السري مفيش له استرجاع لسه</b>لو نسيته مش هتقدر تدخل ركن الأهل. <span>ظبط سؤال أمان دلوقتي</span></button>` : ''}

      <div class="seg" style="margin-bottom:14px">${Store.state.children.map((ch) => `<button class="chip${ch.id === c.id ? ' on' : ''}" data-child="${ch.id}">${esc(ch.name)}</button>`).join('')}
        <button class="chip" data-act="add-child">+ طفل</button></div>

      <div class="card pad">
        <b style="font-family:var(--display);font-size:1.05rem">هذا الأسبوع مع ${esc(c.name)}</b>
        <div class="stats" style="margin-top:10px">
          <div class="stat"><b>${ar(w.minutes)}</b><small>دقيقة</small></div>
          <div class="stat"><b>${ar(w.stations)}</b><small>محطة</small></div>
          <div class="stat"><b>${ar(w.days)}/7</b><small>أيام</small></div>
        </div>
      </div>

      <div class="section-title">محتاج تدريب</div>
      <div class="card pad">
        ${weakest ? `<b style="font-family:var(--display)">${weakest.s.name}</b>
          <p style="color:var(--muted);font-size:.9rem;margin:4px 0 8px">أقل مهارة اتدرب عليها الأسبوع ده. أسهل حاجة تعملها معاه في البيت:</p>
          <div class="note">${C.HOME_IDEAS[weakest.s.id]}</div>`
        : `<p style="color:var(--muted);font-size:.9rem">لسه مفيش بيانات كفاية. خلّيه يلعب محطتين وأنا أقولك على نقطة يشتغل عليها.</p>`}
      </div>

      <div class="section-title">الوقت</div>
      <div class="card pad">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <b style="font-family:var(--display)">جلسة اليوم</b><span style="color:var(--muted);font-size:.88rem">${mmss(used)} من ${ar(Store.state.settings.sessionMinutes)} دقيقة</span>
        </div>
        <div class="bar" style="margin-bottom:14px"><i style="width:${Math.min(100, (used / lim) * 100)}%;background:var(--green)"></i></div>
        <div style="font-size:.86rem;color:var(--muted);margin-bottom:6px">مدة الجلسة اليومية</div>
        <div class="seg four" data-sess>${[10, 15, 20, 30].map((n) => `<button class="chip${n === Store.state.settings.sessionMinutes ? ' on' : ''}" data-sess="${n}">${ar(n)} دقيقة</button>`).join('')}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px">
          <button class="btn ghost sm" data-act="extra" style="font-size:.82rem">+5 دقايق النهاردة</button>
          <button class="btn ghost sm" data-act="sound" style="font-size:.82rem">${Store.state.settings.sound ? 'الصوت شغال' : 'الصوت مقفول'}</button>
        </div>
      </div>

      <div class="section-title">حاجات تانية</div>
      <div class="list">
        <button class="row" data-act="backup"><b>نسخة احتياطية من بيانات الطفل</b><small>ملف على جهازك</small></button>
        <button class="row" data-act="pin"><b>تغيير الرقم السري</b><small>${Store.state.settings.pin ? 'مضبوط' : 'لسه'}</small></button>
        <button class="row" data-act="wipe"><b style="color:#B4432F">مسح كل البيانات</b><small>بيرجع البستان جديد</small></button>
      </div>
      <p style="text-align:center;color:var(--muted);font-size:.76rem;margin:16px 0 0">بستان · نسخة أولى للتجربة · مفيش حسابات ولا سيرفرات</p>`;
    wire();
    view().querySelectorAll('[data-sess]').forEach((b) => b.onclick = () => {
      Store.state.settings.sessionMinutes = +b.dataset.sess; Store.save(); dashboard();
    });
  }

  /* ================= الشهادة ================= */
  function certificate(skillId) {
    const c = Store.child(), s = SK(skillId);
    const cv = document.createElement('canvas');
    cv.width = 1200; cv.height = 850;
    const x = cv.getContext('2d');
    x.direction = 'rtl';
    const g = x.createLinearGradient(0, 0, 0, 850);
    g.addColorStop(0, '#FFF7EC'); g.addColorStop(1, '#FBEFD9');
    x.fillStyle = g; x.fillRect(0, 0, 1200, 850);
    x.strokeStyle = s.color; x.lineWidth = 10; x.strokeRect(34, 34, 1132, 782);
    x.strokeStyle = '#F5B93B'; x.lineWidth = 3; x.strokeRect(58, 58, 1084, 734);
    x.fillStyle = '#20322B'; x.textAlign = 'center';
    x.font = '700 74px "Baloo Bhaijaan 2", sans-serif';
    x.fillText('شهادة إنجاز', 600, 190);
    x.font = '400 34px "IBM Plex Sans Arabic", sans-serif';
    x.fillStyle = '#6C7A72';
    x.fillText('بستان · نتعلّم ونلعب بوقت محدد', 600, 250);
    x.font = '700 64px "Baloo Bhaijaan 2", sans-serif';
    x.fillStyle = '#1F6B4F';
    x.fillText(c.name, 600, 400);
    x.font = '400 36px "IBM Plex Sans Arabic", sans-serif';
    x.fillStyle = '#20322B';
    x.fillText(`خلّص مسار «${s.name}» كامل`, 600, 480);
    x.font = '600 40px "IBM Plex Sans Arabic", sans-serif';
    x.fillStyle = s.color;
    x.fillText(`★ ${ar(s.stations)} محطة`, 600, 560);
    x.font = '400 30px "IBM Plex Sans Arabic", sans-serif';
    x.fillStyle = '#6C7A72';
    x.fillText(new Date().toLocaleDateString('ar-EG-u-nu-latn'), 600, 690);
    cv.toBlob((b) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = `شهادة-${s.name}-${c.name}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      Store.toast('نزلت الشهادة');
    });
  }

  /* ================= ربط الأحداث ================= */
  function wire() {
    view().querySelectorAll('[data-go]').forEach((b) => b.onclick = () => (location.hash = b.dataset.go));
    view().querySelectorAll('[data-skill]').forEach((b) => b.onclick = () => (location.hash = '#/play/' + b.dataset.skill));
    view().querySelectorAll('[data-story]').forEach((b) => b.onclick = () => {
      const s = C.STORIES.find((x) => x.id === b.dataset.story);
      if (s && global.Story) global.Story.play(Object.assign({}, s, { story: s.scenes, listen: true, done: 'خلصت الحكاية. تصبح على خير.' }));
      else if (s) reader(s.id);
    });
    view().querySelectorAll('[data-hstory]').forEach((b) => b.onclick = () => {
      const s = C.HERITAGE.find((x) => x.id === b.dataset.hstory);
      if (s && global.Story) global.Story.play(s); else if (s) reader(s.id);
    });
    view().querySelectorAll('[data-cert]').forEach((b) => b.onclick = () => certificate(b.dataset.cert));
    view().querySelectorAll('[data-child]').forEach((b) => b.onclick = () => { Store.setActive(b.dataset.child); dashboard(); });
    const m = view().querySelector('[data-act="mission"]');
    if (m) m.onclick = () => { const n = nextMission(); location.hash = n.href; };
    const zq = view().querySelector('[data-act="zq"]');
    if (zq) zq.onclick = () => sayTip(zq);
    const acts = {
      'add-child': () => { const n = prompt('اسم الطفل؟'); if (n) { Store.addChild(n.trim(), 4); dashboard(); } },
      extra: () => { Store.addExtra(5); Store.toast('اتضاف 5 دقايق للنهاردة'); dashboard(); },
      sound: () => { Store.state.settings.sound = !Store.state.settings.sound; Store.save(); dashboard(); },
      backup: () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([Store.exportJSON()], { type: 'application/json' }));
        a.download = 'bustan-backup.json'; a.click(); Store.toast('نزلت النسخة');
      },
      pin: () => { Store.state.settings.pin = null; Store.save(); pinScreen(() => dashboard(), true); },
      'set-recovery': () => recoverySetup(() => dashboard()),
      wipe: () => { if (confirm('هيتمسح كل حاجة. متأكد؟')) { Store.reset(); location.hash = '#/welcome'; } },
    };
    Object.entries(acts).forEach(([k, fn]) => { const b = view().querySelector(`[data-act="${k}"]`); if (b) b.onclick = fn; });
  }

  global.Views = { welcome, home, playList, garden, stories, reader, parent, dashboard, pinScreen, wire, nextMission, PLANT_ART, sceneArt };
})(window);
