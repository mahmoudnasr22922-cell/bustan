/* بستان — معاينة: لوحة الأهل + شهادة إنجاز قابلة للطباعة
   ملف معاينة فقط: بيضيف شاشة «لوحة الأهل» وشاشة شهادة للطباعة،
   وبيقرا نفس البيانات اللي التطبيق بيحفظها (Store) من غير ما يغيّر شكلها. */
(function (global) {
  const S = global.Store, C = global.CONTENT, V = global.Views;
  if (!S || !C || !V) return;
  const ar = S.ar, esc = S.esc, el = S.el;
  const view = () => document.getElementById('view');
  const SK = (id) => C.SKILLS.find((s) => s.id === id) || null;
  const NAMEOF = (id) => (SK(id) ? SK(id).name : (id === 'cinema' ? 'فيلم' : 'لعب'));
  const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  /* ================= التنسيقات ================= */
  const CSS = [
    '.pb-top{display:flex;align-items:center;gap:10px;margin:2px 0 14px}',
    '.pb-top h2{font-family:var(--display);font-size:1.25rem;margin:0;flex:1}',
    '.pb-back{border:0;background:#fff;box-shadow:var(--shadow);border-radius:999px;width:40px;height:40px;display:grid;place-items:center;color:var(--ink);font-size:1.1rem;cursor:pointer}',
    '.pb-card{background:var(--card);border:1px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--shadow);padding:16px;margin-bottom:12px}',
    '.pb-h{font-family:var(--display);font-size:1.02rem;margin:0 0 10px;display:flex;align-items:center;gap:8px}',
    '.pb-h small{font-family:var(--body);font-weight:400;color:var(--muted);font-size:.78rem}',
    '.pb-ring{display:flex;align-items:center;gap:16px}',
    '.pb-ring svg{flex:0 0 auto;width:118px;height:118px}',
    '.pb-ring .num{font-family:var(--display);font-size:1.5rem;line-height:1}',
    '.pb-ring .lbl{color:var(--muted);font-size:.84rem;margin-top:4px}',
    '.pb-chip{display:inline-flex;align-items:center;gap:6px;background:#FFF3DE;color:#8A6A3A;border-radius:999px;padding:4px 10px;font-size:.78rem;margin-top:8px}',
    '.pb-ach{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px dashed var(--line)}',
    '.pb-ach:last-child{border-bottom:0}',
    '.pb-ach .dot{width:34px;height:34px;border-radius:12px;display:grid;place-items:center;flex:0 0 auto;font-size:.95rem}',
    '.pb-ach b{font-weight:600;font-size:.92rem;display:block}',
    '.pb-ach small{color:var(--muted);font-size:.76rem}',
    '.pb-day{display:grid;grid-template-columns:62px 1fr;align-items:center;gap:10px;padding:7px 0;font-size:.86rem}',
    '.pb-day .dn{color:var(--muted);font-size:.78rem;line-height:1.35}','.pb-day .dn b{display:block;color:var(--ink);font-size:.84rem;font-weight:600}',
    '.pb-day .tr{height:10px;background:#F4E8D3;border-radius:999px;overflow:hidden}',
    '.pb-day .tr i{display:block;height:100%;border-radius:999px;background:var(--green)}',
    '.pb-day .mm{display:none}',
    '.pb-day .sk{grid-column:2 / 3;color:var(--muted);font-size:.74rem;margin-top:-2px}',
    '.pb-day.rest .tr i{background:#DCE6DE}',
    '.pb-skill{display:flex;align-items:center;gap:10px;margin-bottom:12px}',
    '.pb-skill .art{width:32px;height:32px;flex:0 0 auto}',
    '.pb-skill .body{flex:1;min-width:0}',
    '.pb-skill .row1{display:flex;justify-content:space-between;gap:8px;font-size:.84rem;margin-bottom:5px}',
    '.pb-skill .row1 b{font-weight:600}',
    '.pb-skill .row1 span{color:var(--muted);font-size:.78rem}',
    '.pb-bar{height:9px;background:#F4E8D3;border-radius:999px;overflow:hidden}',
    '.pb-bar i{display:block;height:100%;border-radius:999px}',
    '.pb-done{color:var(--green);font-weight:600}',
    '.pb-certbtn{margin-top:6px;border:1px dashed var(--line);background:#fff;border-radius:14px;padding:8px 12px;font-family:var(--body);font-size:.8rem;color:var(--green);cursor:pointer;width:100%}',
    '.pb-int{display:flex;align-items:center;gap:10px;margin-bottom:10px}',
    '.pb-int .n{width:22px;height:22px;border-radius:8px;background:#FFF3DE;color:#8A6A3A;display:grid;place-items:center;font-size:.75rem;flex:0 0 auto}',
    '.pb-entry{display:flex;align-items:center;gap:12px;width:100%;text-align:right;background:var(--card);border:1px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--shadow);padding:14px 16px;margin:0 0 12px;font-family:var(--body);cursor:pointer}',
    '.pb-entry .ic{width:44px;height:44px;flex:0 0 auto;border-radius:14px;background:#E7F1E9;display:flex;align-items:center;justify-content:center}',
    '.pb-entry .tx{flex:1 1 auto;min-width:0;display:block}',
    '.pb-entry .tx b{display:block;font-family:var(--display);font-size:1rem;font-weight:700;line-height:1.5;color:var(--ink)}',
    '.pb-entry .tx small{display:block;font-size:.78rem;font-weight:400;line-height:1.5;color:var(--muted)}',
    '.pb-entry .ar{flex:0 0 auto;color:var(--muted);font-size:1.1rem;line-height:1}',
    '.pb-empty{color:var(--muted);font-size:.86rem;line-height:1.7}',
    '.pb-note{color:var(--muted);font-size:.76rem;line-height:1.6;margin:6px 0 0}',
    /* ---- الشهادة ---- */
    '.cert-screen{position:fixed;inset:0;background:#F1E6D2;z-index:60;overflow:auto;padding:14px 12px 28px}',
    '.cert-bar{max-width:1000px;margin:0 auto 12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
    '.cert-bar .sp{flex:1}',
    '.cert-sheet{max-width:1000px;margin:0 auto;background:#FFFBF3;border:10px solid var(--gold);border-radius:18px;box-shadow:0 18px 50px rgba(32,50,43,.18);padding:22px 26px 16px;position:relative;overflow:hidden;aspect-ratio:297/210;display:flex;flex-direction:column;text-align:center}',
    '.cert-sheet:before{content:"";position:absolute;inset:8px;border:2px solid #E8D3A8;border-radius:10px;pointer-events:none}',
    '.cert-body{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:0}',
    '.cert-bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;width:100%}',
    '.cert-brand{font-family:var(--display);font-size:1rem;letter-spacing:.5px;color:#8A6A3A}',
    '.cert-title{font-family:var(--display);font-size:2.4rem;margin:6px 0 0;color:var(--ink)}',
    '.cert-sub{color:var(--muted);font-size:.86rem;margin-top:2px}',
    '.cert-name{font-family:var(--display);font-size:3rem;line-height:1.15;margin:14px 0 2px}',
    '.cert-track{font-size:1.05rem;color:var(--ink);margin-top:6px}',
    '.cert-track b{color:#1F6B4F}',
    '.cert-meta{display:flex;gap:26px;justify-content:center;margin-top:14px;font-size:.86rem;color:var(--muted);flex-wrap:wrap}',
    '.cert-seal{flex:0 0 auto;width:clamp(58px,9vw,92px);height:clamp(58px,9vw,92px);border-radius:50%;border:3px solid var(--gold);display:grid;place-items:center;color:#8A6A3A;font-size:clamp(.5rem,1.1vw,.72rem);text-align:center;line-height:1.3;background:#FFF6E2}',
    '.cert-art{flex:0 0 auto;width:clamp(52px,8vw,86px);height:clamp(52px,8vw,86px);opacity:.95}',
    '.cert-foot{flex:1;text-align:center;color:var(--muted);font-size:clamp(.6rem,1.2vw,.74rem);padding:0 6px 4px}',
    '@media print{',
    ' body.cert-printing #app,body.cert-printing .nav,body.cert-printing .toast,body.cert-printing .cert-bar{display:none !important}',
    ' body.cert-printing{background:#fff}',
    ' body.cert-printing .cert-screen{position:static;background:#fff;padding:0;overflow:visible}',
    ' body.cert-printing .cert-sheet{box-shadow:none;border-color:#E0B94F;max-width:none;width:100%;border-radius:0;aspect-ratio:auto;height:186mm}',
    ' @page{size:A4 landscape;margin:8mm}',
    '}',
    '@media (max-width:520px){.cert-sheet{min-height:64vh}.cert-title{font-size:1.75rem}.cert-name{font-size:2.1rem}.cert-sheet{aspect-ratio:auto;padding:18px 14px 12px}.cert-track{font-size:.95rem}.cert-meta{gap:12px;font-size:.78rem}.cert-screen{padding:10px 8px 22px}}'
  ].join('\n');
  function style() {
    if (document.getElementById('bustan-parents-css')) return;
    const st = document.createElement('style');
    st.id = 'bustan-parents-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ================= تاريخ إتمام المسار ================= */
  const CK = 'bustan.cert.v1';
  function certsAll() { try { return JSON.parse(localStorage.getItem(CK)) || {}; } catch (e) { return {}; } }
  function certAt(childId, skillId) { const all = certsAll(); return ((all[childId] || {})[skillId] || {}).at || null; }
  function markCert(childId, skillId, at) {
    const all = certsAll();
    all[childId] = all[childId] || {};
    if (all[childId][skillId]) return;
    all[childId][skillId] = { at: at || Date.now() };
    try { localStorage.setItem(CK, JSON.stringify(all)); } catch (e) {}
  }
  const origRecord = S.recordRound;
  S.recordRound = function (skill, correct, total, stars, sec) {
    origRecord.call(S, skill, correct, total, stars, sec);
    const c = S.child(); if (!c) return;
    const s = SK(skill); if (!s) return;
    const p = S.prog(c.id, skill);
    if (p.station >= s.stations) markCert(c.id, s.id, Date.now());
  };
  function completedAt(childId, s) {
    const p = S.prog(childId, s.id);
    if (p.station < s.stations) return null;
    const at = certAt(childId, s.id);
    if (at) return new Date(at);
    const logs = (S.state.log || []).filter((r) => r.childId === childId && r.skill === s.id).sort((a, b) => b.at - a.at);
    return logs[0] ? new Date(logs[0].at) : null;
  }

  /* ================= مساعدات ================= */
  function dayLabel(at) {
    const d = new Date(at), now = new Date();
    const k = S.dayKey(d), kt = S.dayKey(now);
    const y = new Date(now.getTime() - 864e5);
    if (k === kt) return 'النهاردة';
    if (k === S.dayKey(y)) return 'امبارح';
    return DAYS[d.getDay()] + ' ' + ar(d.getDate()) + ' ' + MONTHS[d.getMonth()];
  }
  function clock(at) { const d = new Date(at); const h = d.getHours(); const m = d.getMinutes(); const h12 = h % 12 === 0 ? 12 : h % 12; return ar(h12) + ':' + ar(String(m).padStart(2, '0')) + (h < 12 ? ' ص' : ' م'); }
  function dateLong(d) { return ar(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + ar(d.getFullYear()); }
  function last7() {
    const out = [];
    const log = S.state.log || [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
      const k = S.dayKey(d);
      const rows = log.filter((r) => r.childId === S.child().id && r.d === k);
      const sec = ((S.state.usage[S.child().id] || {})[k] || 0);
      const skills = [];
      rows.forEach((r) => { const n = NAMEOF(r.skill); if (skills.indexOf(n) < 0) skills.push(n); });
      out.push({ d, k, sec, rows, skills, min: Math.round(sec / 60) });
    }
    return out;
  }

  /* ================= لوحة الأهل ================= */
  function board() {
    style();
    const c = S.child(); if (!c) { V.welcome(); return; }
    const used = S.usedToday(), lim = S.limitSeconds();
    const pct = lim ? Math.min(1, used / lim) : 0;
    const leftMin = Math.max(0, Math.round((lim - used) / 60));
    const R = 46, CIRC = 2 * Math.PI * R;
    const dash = (pct * CIRC).toFixed(1) + ' ' + CIRC.toFixed(1);

    const log = (S.state.log || []).filter((r) => r.childId === c.id).sort((a, b) => b.at - a.at);
    const ach = log.slice(0, 3).map((r) => {
      const s = SK(r.skill);
      const col = s ? s.color : '#8A6A3A', tint = s ? s.tint : '#FFF3DE';
      return '<div class="pb-ach"><span class="dot" style="background:' + tint + ';color:' + col + '">★</span>' +
        '<div style="flex:1;min-width:0"><b>محطة في ' + esc(NAMEOF(r.skill)) + '</b>' +
        '<small>' + esc(dayLabel(r.at)) + ' · ' + esc(clock(r.at)) + ' · ' + ar(r.stars) + ' نجمة</small></div></div>';
    }).join('');

    const week = last7();
    const maxMin = Math.max(1, ...week.map((d) => d.min));
    const daysHtml = week.map((d) => {
      const w = Math.round((d.min / maxMin) * 100);
      const skills = d.skills.slice(0, 3).join(' · ');
      return '<div class="pb-day' + (d.min ? '' : ' rest') + '">' +
        '<span class="dn">' + esc(DAYS[d.d.getDay()]) + '<b>' + (d.min ? ar(d.min) + ' دقيقة' : '—') + '</b></span>' +
        '<span class="tr"><i style="width:' + (d.min ? Math.max(6, w) : 4) + '%"></i></span>' +
        (skills ? '<span class="sk">' + esc(skills) + ' · ' + ar(d.rows.length) + ' محطة</span>' : '<span class="sk">مرتاح</span>') +
        '</div>';
    }).join('');

    const cut = Date.now() - 7 * 864e5;
    const bySkill = {};
    (S.state.log || []).filter((r) => r.childId === c.id && r.at >= cut).forEach((r) => {
      bySkill[r.skill] = (bySkill[r.skill] || 0) + 1;
    });
    let ints = Object.entries(bySkill).sort((a, b) => b[1] - a[1]).slice(0, 3);
    let intsScope = 'الأسبوع ده';
    if (!ints.length) {
      const all = {};
      (S.state.log || []).filter((r) => r.childId === c.id).forEach((r) => { all[r.skill] = (all[r.skill] || 0) + 1; });
      ints = Object.entries(all).sort((a, b) => b[1] - a[1]).slice(0, 3);
      intsScope = 'من أول ما بدأ';
    }
    const intTotal = ints.reduce((n, x) => n + x[1], 0) || 1;
    const intHtml = ints.map((x, i) => {
      const s = SK(x[0]);
      const share = Math.round((x[1] / intTotal) * 100);
      return '<div class="pb-int"><span class="n">' + ar(i + 1) + '</span>' +
        '<div style="flex:1"><div style="display:flex;justify-content:space-between;font-size:.86rem;margin-bottom:4px">' +
        '<b style="font-weight:600">' + esc(NAMEOF(x[0])) + '</b><span style="color:var(--muted);font-size:.78rem">' + ar(x[1]) + ' محطة</span></div>' +
        '<div class="pb-bar"><i style="width:' + share + '%;background:' + (s ? s.color : '#8A6A3A') + '"></i></div></div></div>';
    }).join('');

    const skillsHtml = C.SKILLS.map((s) => {
      const p = S.prog(c.id, s.id);
      const done = p.station >= s.stations;
      const w = Math.min(100, Math.round((p.station / s.stations) * 100));
      return '<div class="pb-skill"><span class="art">' + V.PLANT_ART(s, 32) + '</span>' +
        '<div class="body"><div class="row1"><b>' + esc(s.name) + '</b>' +
        '<span class="' + (done ? 'pb-done' : '') + '">' + (done ? 'المسار خلص ✓' : 'المحطة ' + ar(p.station) + ' من ' + ar(s.stations)) + '</span></div>' +
        '<div class="pb-bar"><i style="width:' + w + '%;background:' + s.color + '"></i></div>' +
        (done ? '<button class="pb-certbtn" data-pcert="' + s.id + '">شهادة ' + esc(s.name) + ' — اطبعها أو نزّلها</button>' : '') +
        '</div></div>';
    }).join('');

    view().innerHTML =
      '<div class="pb-top"><button class="pb-back" data-pbback="1">→</button><h2>لوحة الأهل</h2>' +
      '<span style="font-size:.8rem;color:var(--muted)">' + esc(c.name) + '</span></div>' +
      '<div class="pb-card"><div class="pb-h">اليوم <small>دقايق اللعب من أصل الوقت اللي اخترته</small></div>' +
      '<div class="pb-ring">' +
      '<svg viewBox="0 0 118 118"><circle cx="59" cy="59" r="' + R + '" fill="none" stroke="#F4E8D3" stroke-width="12"/>' +
      '<circle cx="59" cy="59" r="' + R + '" fill="none" stroke="' + (pct >= 1 ? '#E4713C' : '#1F6B4F') + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + dash + '" transform="rotate(-90 59 59)"/>' +
      '<text x="59" y="56" text-anchor="middle" font-size="24" font-weight="700" fill="#20322B" font-family="inherit">' + ar(Math.round(used / 60)) + '</text>' +
      '<text x="59" y="76" text-anchor="middle" font-size="12" fill="#6C7A72" font-family="inherit">من ' + ar(Math.round(lim / 60)) + ' دقيقة</text></svg>' +
      '<div><div class="num">' + ar(Math.round(used / 60)) + ' من ' + ar(Math.round(lim / 60)) + ' دقيقة</div>' +
      '<div class="lbl">' + (leftMin > 0 ? 'فاضل ' + ar(leftMin) + ' دقيقة النهاردة' : 'وقت النهاردة خلص') + '</div>' +
      '<div class="pb-chip">' + ar((S.state.log || []).filter((r) => r.childId === c.id && r.d === S.dayKey()).length) + ' محطة النهاردة</div></div></div></div>' +

      '<div class="pb-card"><div class="pb-h">إنجازات جديدة <small>آخر ٣ محطات خلّصها</small></div>' +
      (ach || '<p class="pb-empty">لسه مفيش محطات. أول محطة بتظهر هنا على طول.</p>') + '</div>' +

      '<div class="pb-card"><div class="pb-h">السجل <small>آخر ٧ أيام</small></div>' + daysHtml +
      '<p class="pb-note">الدقايق من وقت اللعب الفعلي، والمحطات من اللي خلّصه.</p></div>' +

      '<div class="pb-card"><div class="pb-h">اهتمامات ' + esc(c.name) + ' <small>' + esc(intsScope) + '</small></div>' +
      (intHtml || '<p class="pb-empty">لسه مفيش لعب كفاية نعرف هو بيحب إيه. خليه يجرّب مهارتين وأنا أقولك.</p>') + '</div>' +

      '<div class="pb-card"><div class="pb-h">مهارات بتكبر <small>كل شريط = مسافة المهارة</small></div>' + skillsHtml + '</div>' +
      '<p style="text-align:center;color:var(--muted);font-size:.74rem;margin:6px 0 0">أرقام اللعب بس · مفيش درجات ولا مقارنة</p>';

    view().querySelector('[data-pbback]').onclick = () => { V.dashboard(); };
    view().querySelectorAll('[data-pcert]').forEach((b) => b.onclick = () => cert(b.dataset.pcert));
  }

  /* ================= الشهادة ================= */
  function cert(skillId) {
    style();
    const c = S.child(), s = SK(skillId);
    if (!c || !s) return;
    const at = completedAt(c.id, s) || new Date();
    const p = S.prog(c.id, s.id);
    document.querySelectorAll('.cert-screen').forEach((x) => x.remove());
    const scr = el('<div class="cert-screen">' +
      '<div class="cert-bar"><button class="btn ghost sm" data-cert-back="1">رجوع</button><span class="sp"></span>' +
      '<button class="btn ghost sm" data-cert-png="1">تحميل صورة</button>' +
      '<button class="btn green sm" data-cert-print="1">طباعة / حفظ PDF</button></div>' +
      '<div class="cert-sheet">' +
      '<div class="cert-body">' +
      '<div class="cert-brand">بستان · يتعلّم ويلعب في الوقت اللي إنت تحدده</div>' +
      '<div class="cert-title">شهادة إنجاز</div>' +
      '<div class="cert-sub">تُمنح لـ</div>' +
      '<div class="cert-name">' + esc(c.name) + '</div>' +
      '<div class="cert-track">لإتمام مسار <b>' + esc(s.name) + '</b> كامل</div>' +
      '<div class="cert-meta"><span>' + ar(s.stations) + ' محطة</span><span>' + ar(p.stars) + ' نجمة</span><span>' + esc(dateLong(at)) + '</span></div>' +
      '</div>' +
      '<div class="cert-bottom"><div class="cert-seal">بستان<br>★<br>إنجاز</div>' +
      '<div class="cert-foot">' + esc(c.name) + ' · ' + esc(s.name) + ' · ' + esc(dateLong(at)) + '</div>' +
      '<div class="cert-art">' + V.PLANT_ART(s, 80) + '</div></div>' +
      '</div></div>');
    document.body.appendChild(scr);
    scr.querySelector('[data-cert-back]').onclick = () => { document.body.classList.remove('cert-printing'); scr.remove(); };
    scr.querySelector('[data-cert-print]').onclick = () => {
      document.body.classList.add('cert-printing');
      setTimeout(() => { window.print(); }, 60);
    };
    scr.querySelector('[data-cert-png]').onclick = () => {
      const W = 2000, H = 1414;
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const x = cv.getContext('2d');
      x.direction = 'rtl';
      const g = x.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#FFFBF3'); g.addColorStop(1, '#FBEFD9');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = '#F5B93B'; x.lineWidth = 18; x.strokeRect(36, 36, W - 72, H - 72);
      x.strokeStyle = '#E8D3A8'; x.lineWidth = 4; x.strokeRect(70, 70, W - 140, H - 140);
      x.textAlign = 'center';
      x.fillStyle = '#8A6A3A'; x.font = '400 30px "IBM Plex Sans Arabic", sans-serif';
      x.fillText('بستان · يتعلّم ويلعب في الوقت اللي إنت تحدده', W / 2, 150);
      x.fillStyle = '#20322B'; x.font = '700 96px "Baloo Bhaijaan 2", sans-serif';
      x.fillText('شهادة إنجاز', W / 2, 270);
      x.fillStyle = '#6C7A72'; x.font = '400 34px "IBM Plex Sans Arabic", sans-serif';
      x.fillText('بتتقدّم لـ', W / 2, 330);
      x.fillStyle = '#1F6B4F'; x.font = '700 128px "Baloo Bhaijaan 2", sans-serif';
      x.fillText(c.name, W / 2, 500);
      x.fillStyle = '#20322B'; x.font = '400 44px "IBM Plex Sans Arabic", sans-serif';
      x.fillText('لإتمام مسار «' + s.name + '» كامل', W / 2, 590);
      x.fillStyle = s.color; x.font = '600 40px "IBM Plex Sans Arabic", sans-serif';
      x.fillText(ar(s.stations) + ' محطة · ' + ar(p.stars) + ' نجمة', W / 2, 680);
      x.fillStyle = '#6C7A72'; x.font = '400 34px "IBM Plex Sans Arabic", sans-serif';
      x.fillText(dateLong(at), W / 2, 1140);
      x.strokeStyle = '#F5B93B'; x.lineWidth = 6;
      x.beginPath(); x.arc(210, 1080, 100, 0, Math.PI * 2); x.stroke();
      x.fillStyle = '#8A6A3A'; x.font = '400 26px "IBM Plex Sans Arabic", sans-serif';
      x.fillText('بستان', 210, 1068); x.fillText('★', 210, 1104); x.fillText('إنجاز', 210, 1140);
      cv.toBlob((b) => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(b);
        a.download = 'شهادة-' + s.name + '-' + c.name + '.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        S.toast('نزلت الشهادة');
      });
    };
  }
  global.addEventListener('afterprint', () => { document.body.classList.remove('cert-printing'); });

  /* ================= ربط مع الشاشات الموجودة ================= */
  function injectCard() {
    style();
    const v = view(); if (!v) return;
    if (!v.querySelector('[data-sess]')) return;
    if (v.querySelector('[data-pbcard]')) return;
    const top = v.querySelector('.topbar');
    const card = el('<button type="button" class="pb-entry" data-pbcard="1">' +
      '<span class="ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#1F6B4F" stroke-width="2" stroke-linecap="round"><path d="M6 3.5h9l3.5 3.5v13.5h-12.5z"/><path d="M9 11h6M9 14.5h6M9 7.5h3"/></svg></span>' +
      '<span class="tx"><b>لوحة الأهل</b><small>اليوم، والسجل، واهتماماته، ومهارات بتكبر</small></span>' +
      '<span class="ar">\u2039</span></button>');
    card.onclick = () => board();
    if (top && top.parentElement === v) v.insertBefore(card, top.nextSibling); else v.insertBefore(card, v.firstChild);
  }
  try {
    new MutationObserver(() => { try { injectCard(); } catch (e) {} }).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
  try {
    let n = 0;
    const iv = setInterval(() => { try { injectCard(); } catch (e) {} if (++n > 40) clearInterval(iv); }, 400);
    setTimeout(injectCard, 120);
  } catch (e) {}
  global.__bustanParentsReady = true;

  const origGarden = V.garden;
  V.garden = function () {
    origGarden.apply(V, arguments);
    style();
    const v = view(), c = S.child(); if (!v || !c) return;
    const done = C.SKILLS.filter((s) => S.prog(c.id, s.id).station >= s.stations);
    if (!done.length) {
      const none = el('<div><div class="section-title">شهادات</div><div class="card pad" style="text-align:center;color:var(--muted);font-size:.9rem">أول شهادة بتيجي لما ' + esc(c.name) + ' يخلّص مسار مهارة كامل. لسه بدري، وده طبيعي.</div></div>');
      v.appendChild(none);
      return;
    }
    const sec = el('<div><div class="section-title">شهادات</div><div class="card pad">' +
      done.map((s) => '<button class="pb-certbtn" data-pcert="' + s.id + '">شهادة ' + esc(s.name) + ' — اطبعها أو نزّلها</button>').join('') +
      '</div></div>');
    sec.querySelectorAll('[data-pcert]').forEach((b) => b.onclick = () => cert(b.dataset.pcert));
    v.appendChild(sec);
  };

  /* ================= بيانات المعاينة (?demo=1) ================= */
  if (global.Demo && new URLSearchParams(location.search).has('demo')) {
    const origSeed = global.Demo.seed;
    global.Demo.seed = function () {
      origSeed.apply(global.Demo, arguments);
      try {
        const c = S.child(); if (!c) return;
        const P = S.state.progress[c.id] = S.state.progress[c.id] || {};
        P.letters = { station: 28, stars: 41, correct: 120, wrong: 18 };
        P.numbers = { station: 9, stars: 14, correct: 44, wrong: 9 };
        P.colors = { station: 5, stars: 8, correct: 22, wrong: 4 };
        P.patterns = { station: 3, stars: 4, correct: 12, wrong: 5 };
        const now = Date.now();
        const plan = [
          [6, 11, ['numbers', 'letters']], [5, 0, []], [4, 17, ['letters']],
          [3, 14, ['colors', 'letters']], [2, 9, ['patterns']], [1, 16, ['letters', 'numbers']], [0, 12, ['colors']]
        ];
        S.state.log = [];
        S.state.usage[c.id] = {};
        plan.forEach((row) => {
          const d = new Date(now - row[0] * 864e5); d.setHours(17, 0, 0, 0);
          const k = S.dayKey(d);
          S.state.usage[c.id][k] = row[1] * 60;
          row[2].forEach((sk, i) => {
            S.state.log.push({ d: k, childId: c.id, skill: sk, sec: 120, stars: 3, correct: 5, wrong: 1, at: d.getTime() - i * 6e5 });
          });
        });
        markCert(c.id, 'letters', now - 3 * 864e5);
        S.save();
      } catch (e) {}
    };
  }
})(window);
