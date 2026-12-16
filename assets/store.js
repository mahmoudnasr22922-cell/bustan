/* بستان — الحالة والتخزين والوقت والصوت */
(function (global) {
  const KEY = 'bustan.v1';
  /* كل الأرقام في التطبيق بتعدي من هنا. عايز ترجع للأرقام العربية (٠١٢٣)؟
     غيّر السطر اللي تحت ده لـ: String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]) */
  const ar = (n) => String(n);
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const mmss = (sec) => {
    sec = Math.max(0, Math.round(sec));
    return `${ar(Math.floor(sec / 60))}:${ar(String(sec % 60).padStart(2, '0'))}`;
  };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const plural = (n, one, two, many) => { n = +n; if (n === 1) return one; if (n === 2) return two; if (n >= 3 && n <= 10) return `${ar(n)} ${many}`; return `${ar(n)} ${one}`; };
  const mins = (n) => plural(n, 'دقيقة', 'دقيقتين', 'دقايق');
  const stn = (n) => plural(n, 'محطة', 'محطتين', 'محطات');
  const sts = (n) => plural(n, 'نجمة', 'نجمتين', 'نجوم');

  const DEFAULT = () => ({
    version: 1,
    children: [],
    active: null,
    settings: { pin: null, recovery: null, sessionMinutes: 15, extraMinutes: 0, sound: true, maxExtraPerDay: 10 },
    progress: {},   // childId -> { skill: { station, stars, correct, wrong, best } }
    log: [],        // { d, childId, skill, sec, stars, correct, wrong, at }
    badges: {},     // childId -> [{ id, name, at }]
    usage: {},      // childId -> { 'YYYY-MM-DD': seconds }
    lessons: {},    // childId -> { skill -> { lessonId: stars } }
    createdAt: Date.now(),
  });

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return DEFAULT();
      const s = JSON.parse(raw);
      return Object.assign(DEFAULT(), s, { settings: Object.assign(DEFAULT().settings, s.settings || {}) });
    } catch (e) { return DEFAULT(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  /* ---------- الأطفال ---------- */
  function child() { return state.children.find((c) => c.id === state.active) || state.children[0] || null; }
  function addChild(name, age, avatar) {
    const id = 'c' + Math.random().toString(36).slice(2, 8);
    state.children.push({ id, name, age: +age || 4, avatar: avatar || 'sun', createdAt: Date.now() });
    state.active = id;
    if (!state.progress[id]) state.progress[id] = {};
    if (!state.usage[id]) state.usage[id] = {};
    save();
    return id;
  }
  function setActive(id) { state.active = id; save(); }
  function prog(childId, skill) {
    state.progress[childId] = state.progress[childId] || {};
    const p = state.progress[childId];
    if (!p[skill]) p[skill] = { station: 0, stars: 0, correct: 0, wrong: 0 };
    return p[skill];
  }

  /* ---------- الحي حسب العمر ---------- */
  function bandOf(age) {
    const B = (global.CONTENT && global.CONTENT.AGE_BANDS) || [];
    return B.find((b) => b.years.indexOf(+age) >= 0) || B[1] || null;
  }
  function band() { const c = child(); return c ? bandOf(c.age) : null; }

  /* ---------- مسار التعلّم: الدروس اللي خلصها ---------- */
  function lessonProg(childId, skill) {
    state.lessons = state.lessons || {};
    state.lessons[childId] = state.lessons[childId] || {};
    const p = state.lessons[childId];
    p[skill] = p[skill] || {};
    return p[skill];
  }
  function lessonsDone(childId, skill) {
    const id = childId || (child() || {}).id; if (!id) return 0;
    return Object.keys(lessonProg(id, skill)).length;
  }
  function markLesson(skill, lessonId, stars) {
    const c = child(); if (!c) return false;
    const p = lessonProg(c.id, skill);
    const fresh = !p[lessonId];
    p[lessonId] = Math.max(p[lessonId] || 0, stars || 3);
    state.log.push({ d: dayKey(), childId: c.id, skill, sec: 0, stars: fresh ? 1 : 0, correct: 1, wrong: 0, lesson: lessonId, at: Date.now() });
    if (state.log.length > 2000) state.log = state.log.slice(-1500);
    save();
    return fresh;
  }

  /* ---------- نتائج ---------- */
  function recordRound(skill, correct, total, stars, sec) {
    const c = child(); if (!c) return;
    const p = prog(c.id, skill);
    p.station += 1;
    p.stars += stars;
    p.correct += correct;
    p.wrong += (total - correct);
    state.log.push({ d: dayKey(), childId: c.id, skill, sec: sec || 0, stars, correct, wrong: total - correct, at: Date.now() });
    if (state.log.length > 2000) state.log = state.log.slice(-1500);
    save();
  }

  /* ---------- الشارات ---------- */
  function awardBadge(id, name) {
    const c = child(); if (!c) return false;
    state.badges = state.badges || {};
    const list = state.badges[c.id] = state.badges[c.id] || [];
    if (list.some((b) => b.id === id)) return false;
    list.push({ id, name, at: Date.now() }); save(); return true;
  }
  function badges(childId) {
    const id = childId || (child() || {}).id;
    return ((state.badges || {})[id] || []);
  }

  /* ---------- الوقت ---------- */
  function usedToday(childId) {
    const id = childId || (child() || {}).id; if (!id) return 0;
    state.usage[id] = state.usage[id] || {};
    return state.usage[id][dayKey()] || 0;
  }
  function addSeconds(n) {
    const c = child(); if (!c) return;
    state.usage[c.id] = state.usage[c.id] || {};
    const k = dayKey();
    state.usage[c.id][k] = (state.usage[c.id][k] || 0) + n;
    save();
  }
  function limitSeconds() { return (state.settings.sessionMinutes + (state.settings.extraMinutes || 0)) * 60; }
  function addExtra(min) { state.settings.extraMinutes = (state.settings.extraMinutes || 0) + min; save(); }

  /* ---------- أرقام الأسبوع ---------- */
  function week(childId) {
    const id = childId || (child() || {}).id; if (!id) return { minutes: 0, stations: 0, stars: 0, days: 0, skills: {} };
    const out = { minutes: 0, stations: 0, stars: 0, days: 0, skills: {} };
    const days = new Set();
    const cutoff = Date.now() - 7 * 864e5;
    state.log.filter((r) => r.childId === id && r.at >= cutoff).forEach((r) => {
      out.stations += 1; out.stars += r.stars; days.add(r.d);
      out.skills[r.skill] = out.skills[r.skill] || { correct: 0, wrong: 0, stations: 0 };
      out.skills[r.skill].correct += r.correct; out.skills[r.skill].wrong += r.wrong; out.skills[r.skill].stations += 1;
    });
    const u = state.usage[id] || {};
    let sec = 0;
    Object.entries(u).forEach(([d, s]) => { if (new Date(d).getTime() >= cutoff) { sec += s; if (s > 20) days.add(d); } });
    out.minutes = Math.round(sec / 60) || (sec > 30 ? 1 : 0);
    out.days = days.size;
    return out;
  }

  /* ---------- الرقم السري والاسترجاع ---------- */
  const REC_QUESTIONS = [
    { id: 'school', t: 'اسم أول مدرسة للطفل' },
    { id: 'street', t: 'اسم الشارع اللي ساكنين فيه' },
    { id: 'pet', t: 'اسم حيوان ربّيته' },
    { id: 'city', t: 'مدينة الميلاد' },
    { id: 'friend', t: 'اسم أقرب صديق للطفل' },
  ];
  const recQ = (id) => (REC_QUESTIONS.find((q) => q.id === id) || REC_QUESTIONS[0]).t;
  /* توحيد الإجابة: مسافات، تشكيل، وأشكال الحروف اللي بتتلخبط في الكتابة */
  const normAns = (v) => String(v || '').trim().toLowerCase()
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[^\u0621-\u064A0-9a-z ]/g, '').replace(/\s+/g, ' ').trim();
  const toHex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  async function digest(saltHex, text) {
    try {
      if (!global.crypto || !crypto.subtle) return null;
      const salt = new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16)));
      const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(text), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 60000, hash: 'SHA-256' }, key, 256);
      return toHex(bits);
    } catch (e) { return null; }
  }
  function hasRecovery() { return !!(state.settings.recovery && state.settings.recovery.hash); }
  async function setRecovery(qId, answer) {
    const a = normAns(answer);
    if (a.length < 2) return false;
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await digest(salt, a);
    if (!hash) return false;
    state.settings.recovery = { q: qId, salt, hash, at: Date.now() };
    save();
    return true;
  }
  async function checkRecovery(answer) {
    const r = state.settings.recovery;
    if (!r || !r.hash) return false;
    const hash = await digest(r.salt, normAns(answer));
    return !!hash && hash === r.hash;
  }
  const REC_KEY = KEY + '.rec';
  const recState = () => { try { return JSON.parse(localStorage.getItem(REC_KEY) || '{}'); } catch (e) { return {}; } };
  const recSave = (o) => { try { localStorage.setItem(REC_KEY, JSON.stringify(o)); } catch (e) {} };
  function recLocked() {
    const o = recState();
    return o.until && o.until > Date.now() ? Math.max(1, Math.ceil((o.until - Date.now()) / 60000)) : 0;
  }
  function recFail() {
    const o = recState();
    o.n = (o.n || 0) + 1;
    if (o.n >= 3) { o.until = Date.now() + 5 * 60000; o.n = 0; }
    recSave(o);
    return o;
  }
  function recClear() { recSave({}); }

  /* ---------- الصوت ---------- */
  /* كل اللي التطبيق بيقوله بيتشغّل من ملف mp3 مسجّل (assets/voice.js)،
     وصوت المتصفح احتياطي بس لو الملف مش موجود. */
  let voice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    const vs = speechSynthesis.getVoices();
    voice = vs.find((v) => /ar[-_]EG/i.test(v.lang)) || vs.find((v) => /^ar/i.test(v.lang)) || null;
    return voice;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  const SILENT = 'data:audio/wav;base64,UklGRqQCAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YYACAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
  let clipEl = null, unlocked = false;
  function audioEl() {
    if (!clipEl) { try { clipEl = new Audio(); clipEl.preload = 'auto'; } catch (e) { clipEl = null; } }
    return clipEl;
  }
  function unlockAudio() {
    if (unlocked) return;
    const a = audioEl(); if (!a) return;
    unlocked = true;
    try { a.src = SILENT; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach((ev) => {
    try { document.addEventListener(ev, unlockAudio, { passive: true }); } catch (e) {}
  });

  function stopSay() {
    try { if (clipEl) clipEl.pause(); } catch (e) {}
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
  }
  function playClip(src, text) {
    const a = audioEl(); if (!a) return false;
    try {
      a.pause();
      a.onerror = () => { if (text) speakFallback(text); };
      a.src = src;
      try { a.currentTime = 0; } catch (e) {}
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
      return true;
    } catch (e) { return false; }
  }
  function speakFallback(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-EG'; u.rate = .86; u.pitch = 1.05;
      if (!voice) pickVoice();
      if (voice) u.voice = voice;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function say(text) {
    if (!state.settings.sound) return;
    stopSay();
    const clip = global.VOICE && global.VOICE.get ? global.VOICE.get(text) : null;
    if (clip) playClip(clip, text);
    /* مفيش مقطع مسجّل؟ بنسكت. صوت المتصفح ممنوع في بستان: بينطق العربي غلط. */
  }
  const canSpeak = () => !!((global.VOICE && global.VOICE.count) || 'speechSynthesis' in window);
  const voiceInfo = () => ({
    clips: (global.VOICE && global.VOICE.count) || 0,
    src: clipEl ? clipEl.src : '',
    playing: !!clipEl && !clipEl.paused && clipEl.currentTime > 0,
    t: clipEl ? clipEl.currentTime : 0,
  });

  /* ---------- مساعدات ---------- */
  function toast(msg, ms = 2600) {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = el(`<div class="toast">${esc(msg)}</div>`);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  }
  function sparkle(x, y, glyph = '✦') {
    const s = el(`<div class="sparkle" style="left:${x}px;top:${y}px;color:#F5B93B">${glyph}</div>`);
    document.body.appendChild(s); setTimeout(() => s.remove(), 750);
  }

  global.Store = {
    get state() { return state; }, save, child, addChild, setActive, prog, band, bandOf,
    lessonProg, lessonsDone, markLesson,
    recordRound, usedToday, addSeconds, limitSeconds, addExtra, week, plural, mins, stn, sts,
    say, stopSay, canSpeak, voiceInfo, ar, dayKey, mmss, shuffle, pick, el, esc, toast, sparkle, awardBadge, badges,
    REC_QUESTIONS, recQ, hasRecovery, setRecovery, checkRecovery, recLocked, recFail, recClear,
    reset() { state = DEFAULT(); save(); },
    exportJSON() { return JSON.stringify(state, null, 2); },
    importJSON(txt) { const s = JSON.parse(txt); state = Object.assign(DEFAULT(), s); save(); },
  };
})(window);
