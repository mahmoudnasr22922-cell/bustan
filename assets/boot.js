/* بستان — التشغيل: المسارات، شريط الوقت، النوم */
(function (global) {
  const { ar, mmss, el, esc } = Store;
  const V = global.Views, A = global.ART, I = global.Games.icon;
  const root = () => document.getElementById('view');
  let tick = null, warned = false, slept = false;
  let deferredInstall = null;

  /* ---------- تثبيت على الشاشة الرئيسية ---------- */
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; try { installCard(); } catch (err) {} });
  window.addEventListener('appinstalled', () => { deferredInstall = null; const c = document.querySelector('.install-card'); if (c) c.remove(); });
  function installOff() { try { return localStorage.getItem('bustan.install') === 'off'; } catch (e) { return true; } }
  function installCard() {
    if (!deferredInstall || installOff()) return;
    if ((location.hash.replace(/^#\/?/, '').split('/')[0] || 'home') !== 'home') return;
    if (document.querySelector('.install-card')) return;
    const v = document.getElementById('view');
    if (!v) return;
    const card = el(`<div class="install-card">
      <div><b>ثبّت بستان على الشاشة</b><small>يفتح زي التطبيقات، ويشتغل من غير نت بعد أول مرة.</small></div>
      <div class="row"><button class="btn green sm" data-act="install">ثبّت</button><button class="btn ghost sm" data-act="later">مش دلوقتي</button></div></div>`);
    v.insertBefore(card, v.firstChild);
    card.querySelector('[data-act="install"]').onclick = async () => {
      const p = deferredInstall; deferredInstall = null; card.remove();
      try { p.prompt(); await p.userChoice; } catch (e) {}
    };
    card.querySelector('[data-act="later"]').onclick = () => { try { localStorage.setItem('bustan.install', 'off'); } catch (e) {} card.remove(); };
  }

  function nav(active) {
    const items = [
      { id: 'home', label: 'البيت', icon: 'home', href: '#/home' },
      { id: 'play', label: 'العب', icon: 'play', href: '#/play' },
      { id: 'learn', label: 'تعلّم', icon: 'learn', href: '#/learn' },
      { id: 'stories', label: 'حكايات', icon: 'book', href: '#/stories' },
      { id: 'garden', label: 'جنّتي', icon: 'leaf', href: '#/garden' },
    ];
    return `<nav class="nav">${items.map((i) => `<button data-nav="${i.href}" class="${active === i.id ? 'on' : ''}">${'<span class="tab-ico">' + A.ico(i.id, I(i.icon)) + '</span>'}<span>${i.label}</span></button>`).join('')}</nav>`;
  }

  function route() {
    const h = location.hash || '#/home';
    const seg = h.replace(/^#\/?/, '').split('/');
    const page = seg[0] || 'home';
    if (!Store.child() && page !== 'welcome') { location.hash = '#/welcome'; return; }
    document.querySelectorAll('.reader').forEach((r) => r.remove());
    if (page === 'welcome') { V.welcome(); document.querySelectorAll('.nav').forEach((n) => n.remove()); return; }
    if (page === 'home') V.home();
    else if (page === 'learn' && seg[1]) { global.Learn.skill(seg[1]); }
    else if (page === 'learn') global.Learn.list();
    else if (page === 'lesson' && seg[1] && seg[2] !== undefined) { global.Learn.lesson(seg[1], +seg[2]); document.querySelectorAll('.nav').forEach((n) => n.remove()); paintSky(); return; }
    else if (page === 'play' && seg[1]) { global.Games.start(seg[1], () => { location.hash = '#/play'; }); document.querySelectorAll('.nav').forEach((n) => n.remove()); paintSky(); return; }
    else if (page === 'play') V.playList();
    else if (page === 'stories') V.stories();
    else if (page === 'story' && seg[1]) { V.stories(); V.reader(seg[1]); }
    else if (page === 'garden') V.garden();
    else if (page === 'cinema' && seg[1]) { V.home(); global.Cinema.open(seg[1]); document.querySelectorAll('.nav').forEach((n) => n.remove()); paintSky(); return; }
    else if (page === 'cinema') V.home(), global.Cinema.list();
    else if (page === 'parent') V.parent();
    else V.home();
    document.querySelectorAll('.nav').forEach((n) => n.remove());
    document.getElementById('app').insertAdjacentHTML('beforeend', nav(page));
    document.querySelectorAll('[data-nav]').forEach((b) => b.onclick = () => {
      b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap');
      setTimeout(() => b.classList.remove('tap'), 460);
      location.hash = b.dataset.nav;
    });
    paintSky();
    try { installCard(); } catch (e) {}
  }

  /* ---------- شريط السماء ---------- */
  function paintSky() {
    const sky = document.querySelector('.sky');
    if (!sky) return;
    const used = Store.usedToday(), lim = Store.limitSeconds();
    const p = Math.max(0, Math.min(1, used / lim));
    const sun = sky.querySelector('.sun-dot');
    const pill = sky.querySelector('[data-left]');
    if (sun) {
      sun.style.right = `${7 + p * 66}%`;
      sun.style.top = `${44 - Math.sin(p * Math.PI) * 18}px`;
      sun.classList.toggle('sleeping', p >= 1);
    }
    if (pill) pill.textContent = Store.child() ? mmss(Math.max(0, lim - used)) : '--:--';
    sky.classList.toggle('night', p > .88);
  }

  /* ---------- المؤقّت ---------- */
  function startClock() {
    if (tick) clearInterval(tick);
    tick = setInterval(() => {
      if (document.hidden) return;
      if (!Store.child()) return;
      const used = Store.usedToday(), lim = Store.limitSeconds();
      Store.addSeconds(1);
      if (!warned && lim - used <= 120 && used > 30) {
        warned = true;
        Store.toast('فاضل دقيقتين يا بطل، خلّص اللي في إيدك');
        Store.say('فاضل دقيقتين');
      }
      if (used >= lim && !slept) { slept = true; sleepOverlay(); }
      paintSky();
    }, 1000);
  }

  function sleepOverlay() {
    document.querySelectorAll('.overlay').forEach((o) => o.remove());
    const o = el(`<div class="overlay"><div class="sheet">
      <div class="art">${A.moon()}</div>
      <h2>زقزوق نام</h2>
      <p>خلص وقت النهاردة. البستان بيرتاح، وبيرجع بكرة بإذن الله.</p>
      <div class="actions">
        <button class="btn ghost" data-act="pin">وقت إضافي برقم بابا أو ماما</button>
        <button class="btn green" data-act="close">خلاص، أشوفكم بكرة</button>
      </div></div></div>`);
    document.body.appendChild(o);
    o.querySelector('[data-act="close"]').onclick = () => o.remove();
    if (!Store.state.settings.pin) {
      o.querySelector('[data-act="pin"]').textContent = 'اضبط الرقم السري من ركن بابا وماما';
      o.querySelector('[data-act="pin"]').onclick = () => { o.remove(); location.hash = '#/parent'; };
      return;
    }
    o.querySelector('[data-act="pin"]').onclick = () => {
      o.remove();
      const w = el(`<div class="overlay"><div class="sheet">
        <h2>الرقم السري</h2>
        <p>مدة إضافية 5 دقايق</p>
        <div class="pin-pad" style="margin-top:14px">${[1,2,3,4,5,6,7,8,9].map((n) => `<button data-n="${n}">${ar(n)}</button>`).join('')}
          <button class="fn" data-n="del">مسح</button><button data-n="0">${ar(0)}</button><button class="fn" data-n="x">إلغاء</button></div>
      </div></div>`);
      document.body.appendChild(w);
      let buf = '';
      w.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => {
        const k = b.dataset.n;
        if (k === 'x') return w.remove();
        if (k === 'del') return (buf = buf.slice(0, -1));
        buf += k;
        if (buf.length === 4) {
          if (buf === Store.state.settings.pin) {
            Store.addExtra(5); slept = false; warned = false; w.remove(); Store.toast('اتضاف 5 دقايق');
          } else { buf = ''; Store.toast('الرقم مش صح'); }
        }
      });
    };
  }

  function boot() {
    if (new URLSearchParams(location.search).has('demo') && global.Demo) global.Demo.seed();
    window.addEventListener('hashchange', route);
    route();
    startClock();
    document.addEventListener('visibilitychange', () => {
      document.documentElement.classList.toggle('is-hidden', document.hidden);
      if (!document.hidden) paintSky();
    });
    /* شاشة البداية: بنشيلها بعد ما الحركة تخلص (أو بسرعة لو المستخدم طالب حركة أقل) */
    const sp = document.getElementById('splash');
    if (sp) {
      const less = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => { if (sp && sp.parentNode) sp.remove(); }, less ? 450 : 1700);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
