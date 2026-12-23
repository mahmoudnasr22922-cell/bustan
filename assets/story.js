/* بستان — مشغّل الحلقة المصوّرة: مشهد بصورة وصوت، أكتر من صوت في المشهد، بالترتيب، من غير نت */
(function (global) {
  const { ar } = Store;
  const I = global.Games.icon;
  const ART = 'assets/art/';
  const AUD = 'assets/audio/';
  let live = null;

  const clipsOf = (s) => (Array.isArray(s.audio) ? s.audio : [{ file: s.audio }]);

  function play(ep, startAt) {
    if (live) { try { live.close(); } catch (e) {} }
    const scenes = ep.story || [];
    if (!scenes.length) return;

    const node = document.createElement('div');
    node.className = 'story';
    node.innerHTML = `
      <div class="story-stage">
        <img class="story-bg" data-bg alt="" aria-hidden="true" decoding="async">
        <div class="story-plate">
          <img class="story-img" data-img alt="" decoding="async">
          <video class="story-vid" data-vid playsinline muted loop autoplay preload="auto" aria-hidden="true" disablepictureinpicture disableremoteplayback controlslist="nodownload noplaybackrate nofullscreen noremoteplayback"></video>
          <img class="story-sway" data-sway alt="" aria-hidden="true" decoding="async">
        </div>
        <div class="story-fx" aria-hidden="true">
          <img class="fx-rays" src="assets/art/fx-rays.webp" alt="">
        </div>
        <div class="story-scrim"></div>
        <div class="story-top">
          <button class="round-btn story-x" data-act="close" aria-label="قفل">${I('back')}</button>
          <span class="story-name" data-name></span>
          <span class="story-count" data-count></span>
        </div>
        <button class="story-big on" data-big aria-label="شغّل"><span data-bigico>${I('play')}</span></button>
        <div class="story-cap"><span data-cap></span><small class="cap-src" data-src></small></div>
        <div class="story-progress"><i data-bar></i></div>
      </div>
      <div class="story-bar">
        <button class="story-ctl" data-act="toggle"><span data-ico>${I('play')}</span><span data-lbl>شغّل الحلقة</span></button>
        <button class="story-ctl ghost" data-act="film"><span>${I('film')}</span><span>فيديو</span></button>
        <button class="story-ctl ghost" data-act="stop" aria-label="إيقاف"><span>${I('stop')}</span></button>
      </div>`;
    document.body.appendChild(node);
    document.querySelectorAll('.nav').forEach((n) => n.style.display = 'none');
    const nameEl = node.querySelector('[data-name]');
    if (nameEl) nameEl.textContent = ep.title || '';
    if (!ep.film) { const fb = node.querySelector('[data-act="film"]'); if (fb) fb.style.display = 'none'; }

    const imgEl = node.querySelector('[data-img]');
    const vidEl = node.querySelector('[data-vid]');
    const bgEl = node.querySelector('[data-bg]');
    const swayEl = node.querySelector('[data-sway]');
    const capEl = node.querySelector('[data-cap]');
    const srcEl = node.querySelector('[data-src]');
    const countEl = node.querySelector('[data-count]');
    const barEl = node.querySelector('[data-bar]');
    const bigBtn = node.querySelector('[data-big]');
    const bigIco = node.querySelector('[data-bigico]');
    const toggleBtn = node.querySelector('[data-act="toggle"]');
    const toggleIco = toggleBtn.querySelector('[data-ico]');
    const toggleLbl = toggleBtn.querySelector('[data-lbl]');
    const audio = new Audio();
    audio.preload = 'auto';
    let i = Math.max(0, Math.min(startAt || 0, scenes.length - 1)), ci = 0, playing = false, done = false, fallback = null;
    const startedAt = Date.now();

    const cur = () => scenes[i];
    const clips = () => clipsOf(cur());
    const clearFallback = () => { if (fallback) { clearTimeout(fallback); fallback = null; } };

    audio.addEventListener('ended', () => {
      if (done) return;
      if (ci < clips().length - 1) { ci += 1; loadClip(); playNow(); return; }
      advance();
    });
    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      const n = clips().length;
      const pct = ((ci + Math.min(1, audio.currentTime / audio.duration)) / n) * 100;
      barEl.style.width = Math.min(100, pct) + '%';
    });
    audio.addEventListener('error', () => { if (!done) armFallback(); });

    function stopVid() {
      if (!vidEl) return;
      try { vidEl.pause(); } catch (e) {}
      vidEl.removeAttribute('src');
      try { vidEl.load(); } catch (e) {}
      node.classList.remove('has-video');
    }

    function pauseVid() {
      if (!vidEl || vidEl.paused) return;
      vidEl.dataset.wasPlaying = '1';
      try { vidEl.pause(); } catch (e) {}
    }

    function resumeVid() {
      if (!vidEl || vidEl.dataset.wasPlaying !== '1' || !node.classList.contains('has-video')) return;
      delete vidEl.dataset.wasPlaying;
      try { const p = vidEl.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
    }

    function setImg(src) {
      imgEl.onerror = () => { imgEl.onerror = null; const f = ART + (cur().fallback || 'scene-sky-1.webp'); imgEl.src = f; bgEl.src = f; swayEl.src = f; };
      imgEl.onload = () => {
        const portrait = imgEl.naturalHeight > imgEl.naturalWidth * 1.05;
        node.classList.toggle('is-portrait', portrait);
      };
      imgEl.src = src; bgEl.src = src; swayEl.src = src;
      imgEl.style.objectPosition = cur().pos || '50% 50%';
      swayEl.style.objectPosition = imgEl.style.objectPosition;
      swayEl.style.display = cur().img ? 'none' : '';
      setClip(src);
    }

    /* فيديو المشهد: بيتشغّل مالي الشاشة، بدون صوت، والصورة تفضل بوستر ولو الفيديو وقع */
    function setClip(posterSrc) {
      stopVid();
      const clip = cur().clip;
      if (!clip || !vidEl) return;
      vidEl.poster = posterSrc;
      vidEl.onerror = () => { vidEl.onerror = null; stopVid(); };
      vidEl.src = clip;
      node.classList.add('has-video');
      const p = vidEl.play();
      if (p && p.catch) p.catch(() => {});
    }

    function paint() {
      clearFallback();
      const s = cur();
      ci = 0;
      setImg(s.img || (ART + 'scene-' + s.id + '.webp'));
      capEl.textContent = s.line;
      const srcLine = s.src || ep.src || '';
      srcEl.textContent = srcLine;
      srcEl.style.display = srcLine ? 'block' : 'none';
      countEl.textContent = ar(i + 1) + ' من ' + ar(scenes.length);
      barEl.style.width = '0%';
      audio.pause();
      const noAudio = !((clips()[0] || {}).file);
      node.classList.toggle('no-audio', noAudio);
      loadClip();
      const n = scenes[i + 1];
      if (n) { const im = new Image(); im.src = n.img || (ART + 'scene-' + n.id + '.webp'); }
    }

    function loadClip() {
      const c = clips()[ci] || {};
      audio.pause();
      if (c.file) { audio.src = AUD + c.file; audio.load(); }
      else { audio.removeAttribute('src'); try { audio.load(); } catch (e) {} }
      const line = c.line || cur().line;
      if (line) capEl.textContent = line;
      node.classList.toggle('is-dialog', !!c.who);
      if (c.who) capEl.setAttribute('data-who', c.who); else capEl.removeAttribute('data-who');
    }

    function setPlaying(v) {
      playing = v;
      bigBtn.classList.toggle('on', v);
      bigIco.innerHTML = v ? I('pause') : I('play');
      toggleIco.innerHTML = v ? I('pause') : I('play');
      toggleLbl.textContent = v ? 'وقّف شوية'
        : node.classList.contains('no-audio') ? 'المشهد اللي بعده'
        : (audio.currentTime > 0 ? 'كمّل' : (ep.listen ? 'استمع للمشهد' : 'شغّل الحلقة'));
      node.classList.toggle('is-playing', v);
    }

    function playNow() {
      clearFallback();
      done = false;
      node.classList.remove('done');
      resumeVid();
      const p = audio.play();
      if (p && p.catch) p.catch(() => armFallback());
      setPlaying(true);
    }

    function armFallback() {
      clearFallback();
      if (node.classList.contains('no-audio')) return;
      setPlaying(true);
      const s = cur();
      const rest = clips().slice(ci).reduce((a, c) => a + (c.dur || s.dur || 7), 0);
      fallback = setTimeout(() => { if (!done) advance(); }, Math.max(2, rest) * 1000);
    }

    function advance() {
      if (done) return;
      if (i >= scenes.length - 1) return finish();
      i += 1;
      paint();
      playNow();
    }

    function finish() {
      done = true;
      clearFallback();
      audio.pause();
      pauseVid();
      setPlaying(false);
      bigBtn.classList.add('on');
      node.classList.add('done');
      if (ep.badge) Store.awardBadge(ep.badge.id, ep.badge.name);
      Store.recordRound('cinema', 1, 1, 1, Math.round((Date.now() - startedAt) / 1000));
      capEl.textContent = ep.done || 'خلصت الحلقة. شارتك وصلت، وروح زّرعها في جنّتك.';
      capEl.removeAttribute('data-who');
      toggleIco.innerHTML = I('play');
      toggleLbl.textContent = 'من الأول';
      barEl.style.width = '100%';
    }

    function toggle() {
      if (done) return restart();
      if (node.classList.contains('no-audio')) return advance();
      if (playing) { audio.pause(); pauseVid(); clearFallback(); setPlaying(false); return; }
      playNow();
    }

    function restart() { i = 0; paint(); playNow(); }

    function stop() {
      clearFallback();
      audio.pause();
      pauseVid();
      try { audio.currentTime = 0; } catch (e) {}
      i = 0; done = false;
      node.classList.remove('done');
      paint();
      setPlaying(false);
      toggleIco.innerHTML = I('play');
      toggleLbl.textContent = 'شغّل الحلقة';
    }

    /* رجوع بالسحب/زرار الرجوع: كل طبقة (الفيلم ثم الحكاية) بتتقفل لوحدها */
    let histOpen = 0, filmShut = null;
    function histPush() { histOpen += 1; try { history.pushState({ bst: histOpen }, ''); } catch (e) {} }
    function onPop() {
      if (histOpen <= 0) return;
      histOpen -= 1;
      if (filmShut) { const f = filmShut; filmShut = null; f(); return; }
      if (histOpen === 0) close(true);
    }
    window.addEventListener('popstate', onPop);

    function openFilm() {
      if (!ep.film) return;
      audio.pause(); pauseVid(); clearFallback(); setPlaying(false);
      const w = document.createElement('div');
      w.className = 'film-wrap';
      w.innerHTML = `<video class="film-vid" src="${ep.film}" controls playsinline preload="metadata"
          poster="assets/art/scene-${(scenes[0] || {}).id || 'sky-1'}.webp"></video>
        <button class="film-x" aria-label="قفل">${I('back')}</button>`;
      node.appendChild(w);
      const v = w.querySelector('video');
      const p = v.play(); if (p && p.catch) p.catch(() => {});
      const shut = () => { try { v.pause(); } catch (e) {} w.remove(); resumeVid(); };
      filmShut = () => { shut(); };
      histPush();
      w.querySelector('.film-x').onclick = (e) => { e.stopPropagation(); filmShut = null; shut(); if (histOpen > 0) { histOpen -= 1; try { history.back(); } catch (err) {} } };
      w.addEventListener('click', (e) => { if (e.target === w) { filmShut = null; shut(); if (histOpen > 0) { histOpen -= 1; try { history.back(); } catch (err) {} } } });
    }

    function close(fromPop) {
      window.removeEventListener('popstate', onPop);
      filmShut = null;
      if (!fromPop && histOpen > 0) { histOpen -= 1; try { history.back(); } catch (e) {} }
      histOpen = 0;
      stopVid();
      clearFallback();
      try { audio.pause(); } catch (e) {}
      node.remove();
      live = null;
      document.querySelectorAll('.nav').forEach((n) => n.style.display = '');
    }

    bigBtn.onclick = (e) => { e.stopPropagation(); if (done) restart(); else toggle(); };
    toggleBtn.onclick = (e) => { e.stopPropagation(); toggle(); };
    node.querySelector('[data-act="film"]').onclick = (e) => { e.stopPropagation(); openFilm(); };
    node.querySelector('[data-act="stop"]').onclick = (e) => { e.stopPropagation(); stop(); };
    node.querySelector('[data-act="close"]').onclick = (e) => { e.stopPropagation(); close(); };
    node.querySelector('.story-stage').addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      if (done) restart(); else toggle();
    });

    live = { close };
    paint();
    setPlaying(false);
    histPush();
  }

  global.Story = { play };
})(window);
