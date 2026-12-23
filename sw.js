const CACHE = 'bustan-v57';
const ASSETS = [
  "./assets/art/bird-wave.webp",
  "./assets/art/bird-think.webp",
  "./assets/art/bird-point.webp",
  "./assets/art/bird-sleep.webp",
  "./assets/art/plate-garden.webp",
  "./assets/art/plate-garden-lawn.webp",
  "./assets/art/plate-sky.webp",
  "./assets/art/plate-sunset.webp",
  "./assets/art/plate-experiment.webp",
  "./assets/art/plate-bedroom.webp",
  "./assets/art/icon-home.webp",
  "./assets/art/icon-play.webp",
  "./assets/art/icon-stories.webp",
  "./assets/art/icon-garden.webp",
  "./assets/art/icon-parent.webp",
  "./assets/art/icon-skill-letters.webp",
  "./assets/art/icon-skill-numbers.webp",
  "./assets/art/icon-skill-colors.webp",
  "./assets/art/icon-skill-shapes.webp",
  "./assets/art/icon-skill-patterns.webp",
  "./assets/art/icon-skill-memory.webp",
  "./assets/art/scene-sky-1.webp",
  "./assets/art/scene-sky-2.webp",
  "./assets/art/scene-sky-3.webp",
  "./assets/art/scene-sky-4.webp",
  "./assets/art/scene-sky-5.webp",
  "./assets/art/scene-sky-6.webp",
  "./assets/audio/say/B01.mp3",
  "./assets/audio/say/U01.mp3",
  "./assets/audio/say/W01.mp3",
  "./assets/audio/say/ZQ01.mp3",
  "./assets/audio/say/ZQ02.mp3",
  "./assets/audio/say/ZQ03.mp3",
  "./assets/audio/say/ZQ04.mp3",
  "./assets/audio/say/W02.mp3",
  "./assets/audio/say/W03.mp3",
  "./assets/audio/say/W04.mp3",
  "./assets/audio/say/W05.mp3",
  "./assets/audio/say/W06.mp3",
  "./assets/audio/say/W07.mp3",
  "./assets/audio/say/W08.mp3",
  "./assets/audio/say/W09.mp3",
  "./assets/audio/say/W10.mp3",
  "./assets/audio/say/W11.mp3",
  "./assets/audio/say/W12.mp3",
  "./assets/audio/say/W13.mp3",
  "./assets/audio/say/W14.mp3",
  "./assets/audio/say/W15.mp3",
  "./assets/audio/say/W16.mp3",
  "./assets/audio/say/W17.mp3",
  "./assets/audio/say/W18.mp3",
  "./assets/audio/say/W19.mp3",
  "./assets/audio/say/W20.mp3",
  "./assets/audio/say/W21.mp3",
  "./assets/audio/say/W22.mp3",
  "./assets/audio/say/W23.mp3",
  "./assets/audio/say/W24.mp3",
  "./assets/audio/say/W25.mp3",
  "./assets/audio/say/W26.mp3",
  "./assets/audio/say/W27.mp3",
  "./assets/audio/say/W28.mp3",
  "./assets/audio/say/T13.mp3",
  "./assets/audio/say/T14.mp3",
  "./assets/audio/say/T15.mp3",
  "./assets/audio/say/T16.mp3",
  "./assets/audio/say/T17.mp3",
  "./assets/audio/say/T18.mp3",
  "./assets/audio/say/T19.mp3",
  "./assets/audio/say/T20.mp3",
  "./assets/audio/say/T21.mp3",
  "./assets/audio/say/T22.mp3",
  "./assets/audio/say/T23.mp3",
  "./assets/audio/say/T24.mp3",
  "./assets/audio/say/T25.mp3",
  "./assets/audio/say/T26.mp3",
  "./assets/audio/say/T27.mp3",
  "./assets/audio/say/T28.mp3",
  "./assets/audio/say/D01.mp3",
  "./assets/audio/say/D02.mp3",
  "./assets/audio/say/D03.mp3",
  "./assets/audio/say/D04.mp3",
  "./assets/audio/say/D05.mp3",
  "./assets/audio/say/D06.mp3",
  "./assets/audio/say/D07.mp3",
  "./assets/audio/say/D08.mp3",
  "./assets/audio/say/D09.mp3",
  "./assets/audio/say/D10.mp3",
  "./assets/audio/say/Q01.mp3",
  "./assets/audio/say/Q02.mp3",
  "./assets/audio/say/Q03.mp3",
  "./assets/audio/say/Q04.mp3",
  "./assets/audio/say/Q05.mp3",
  "./assets/audio/say/Q06.mp3",
  "./assets/audio/say/Q07.mp3",
  "./assets/audio/say/Q08.mp3",
  "./assets/audio/say/C01.mp3",
  "./assets/audio/say/C02.mp3",
  "./assets/audio/say/C03.mp3",
  "./assets/audio/say/C04.mp3",
  "./assets/audio/say/C05.mp3",
  "./assets/audio/say/C06.mp3",
  "./assets/audio/say/C07.mp3",
  "./assets/audio/say/C08.mp3",
  "./assets/audio/say/E07.mp3",
  "./assets/audio/say/E08.mp3",
  "./assets/audio/say/E09.mp3",
  "./assets/audio/say/E10.mp3",
  "./assets/audio/say/E11.mp3",
  "./assets/audio/say/E12.mp3",
  "./assets/audio/say/E13.mp3",
  "./assets/audio/say/E14.mp3",
  "./assets/audio/say/E15.mp3",
  "./assets/audio/say/E16.mp3",
  "./assets/audio/say/E17.mp3",
  "./assets/audio/say/E18.mp3",
  "./assets/audio/say/E19.mp3",
  "./assets/audio/say/E20.mp3",
  "./assets/audio/say/E21.mp3",
  "./assets/audio/say/G01.mp3",
  "./assets/audio/say/G02.mp3",
  "./assets/audio/say/G03.mp3",
  "./assets/audio/say/G04.mp3",
  "./assets/audio/say/G05.mp3",
  "./assets/audio/say/H01.mp3",
  "./assets/audio/say/H02.mp3",
  "./assets/audio/say/H03.mp3",
  "./assets/audio/say/H04.mp3",
  "./assets/audio/say/H05.mp3",
  "./assets/audio/say/H06.mp3",
  "./assets/audio/say/K01.mp3",
  "./assets/audio/say/K02.mp3",
  "./assets/audio/say/K03.mp3",
  "./assets/audio/say/L01.mp3",
  "./assets/audio/say/L02.mp3",
  "./assets/audio/say/L03.mp3",
  "./assets/audio/say/L04.mp3",
  "./assets/audio/say/L05.mp3",
  "./assets/audio/say/L06.mp3",
  "./assets/audio/say/L07.mp3",
  "./assets/audio/say/L08.mp3",
  "./assets/audio/say/L09.mp3",
  "./assets/audio/say/L10.mp3",
  "./assets/audio/say/L11.mp3",
  "./assets/audio/say/L12.mp3",
  "./assets/audio/say/L13.mp3",
  "./assets/audio/say/L14.mp3",
  "./assets/audio/say/L15.mp3",
  "./assets/audio/say/L16.mp3",
  "./assets/audio/say/L17.mp3",
  "./assets/audio/say/L18.mp3",
  "./assets/audio/say/L19.mp3",
  "./assets/audio/say/L20.mp3",
  "./assets/audio/say/L21.mp3",
  "./assets/audio/say/L22.mp3",
  "./assets/audio/say/L23.mp3",
  "./assets/audio/say/L24.mp3",
  "./assets/audio/say/L25.mp3",
  "./assets/audio/say/L26.mp3",
  "./assets/audio/say/L27.mp3",
  "./assets/audio/say/L28.mp3",
  "./assets/audio/say/N01.mp3",
  "./assets/audio/say/N02.mp3",
  "./assets/audio/say/N03.mp3",
  "./assets/audio/say/S01.mp3",
  "./assets/audio/say/S02.mp3",
  "./assets/audio/say/S03.mp3",
  "./assets/audio/say/S04.mp3",
  "./assets/audio/say/S05.mp3",
  "./assets/audio/say/S06.mp3",
  "./assets/audio/say/T01.mp3",
  "./assets/audio/say/T02.mp3",
  "./assets/audio/say/T03.mp3",
  "./assets/audio/say/T04.mp3",
  "./assets/audio/say/T05.mp3",
  "./assets/audio/say/T06.mp3",
  "./assets/audio/say/T07.mp3",
  "./assets/audio/say/T08.mp3",
  "./assets/audio/say/T09.mp3",
  "./assets/audio/say/T10.mp3",
  "./assets/audio/say/T11.mp3",
  "./assets/audio/say/T12.mp3",
  "./assets/audio/ep-sky-1.mp3",
  "./assets/audio/ep-sky-2.mp3",
  "./assets/audio/ep-sky-3.mp3",
  "./assets/audio/ep-sky-4.mp3",
  "./assets/audio/ep-sky-5.mp3",
  "./assets/audio/ep-sky-6.mp3",
  "./assets/art/bird-wave-blink.webp",
  "./assets/art/bird-think-blink.webp",
  "./assets/art/bird-point-blink.webp",
  "./assets/art/fx-cloud-1.webp",
  "./assets/art/fx-cloud-2.webp",
  "./assets/art/fx-rays.webp",
  "./app.html",
  "./assets/app.css",
  "./assets/art.js",
  "./assets/boot.js",
  "./assets/content.js",
  "./assets/demo.js",
  "./assets/fonts/baloo-500-ar.woff2",
  "./assets/fonts/baloo-500-lat.woff2",
  "./assets/fonts/baloo-600-ar.woff2",
  "./assets/fonts/baloo-600-lat.woff2",
  "./assets/fonts/baloo-700-ar.woff2",
  "./assets/fonts/baloo-700-lat.woff2",
  "./assets/fonts/baloo-800-ar.woff2",
  "./assets/fonts/baloo-800-lat.woff2",
  "./assets/fonts/baloo.css",
  "./assets/fonts/fonts.css",
  "./assets/fonts/plex-400-ar.woff2",
  "./assets/fonts/plex-400-lat.woff2",
  "./assets/fonts/plex-500-ar.woff2",
  "./assets/fonts/plex-500-lat.woff2",
  "./assets/fonts/plex-600-ar.woff2",
  "./assets/fonts/plex-600-lat.woff2",
  "./assets/fonts/plex-700-ar.woff2",
  "./assets/fonts/plex-700-lat.woff2",
  "./assets/fonts/plex.css",
  "./assets/games.js",
  "./assets/learn.js",
  "./assets/icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/landing.css",
  "./assets/voice.js",
  "./assets/store.js",
  "./assets/views.js",
  "./assets/cinema.js",
  "./assets/story.js",
  "./assets/parents.js",
  "./index.html",
  "./media/characters.html",
  "./media/chars/talia.webp",
  "./media/chars/nasr.webp",
  "./media/chars/omar.webp",
  "./media/chars/gamal.webp",
  "./media/chars/saleem.webp",
  "./media/chars/mahmoud.webp",
  "./media/chars/ahmed.webp",
  "./media/chars/fatima.webp",
  "./media/chars/zqzq.webp",
  "./media/muse-test.html",
  "./media/muse-test.mp4",
  "./manifest.webmanifest",
  "./assets/stories/st-dog1.webp",
  "./assets/audio/nar-dog1.mp3",
  "./assets/stories/st-dog2.webp",
  "./assets/audio/nar-dog2.mp3",
  "./assets/stories/st-dog3.webp",
  "./assets/audio/nar-dog3.mp3",
  "./assets/stories/st-dog4.webp",
  "./assets/audio/nar-dog4.mp3",
  "./assets/stories/st-dog5.webp",
  "./assets/audio/nar-dog5.mp3",
  "./assets/audio/nar-dog6.mp3",
  "./assets/stories/st-dog6.webp",
  "./assets/stories/st-cave1v2.webp",
  "./assets/audio/nar-cave1.mp3",
  "./assets/stories/st-cave2.webp",
  "./assets/audio/nar-cave2.mp3",
  "./assets/stories/st-cave3v2.webp",
  "./assets/audio/nar-cave3.mp3",
  "./assets/stories/st-cave4v2.webp",
  "./assets/audio/nar-cave4.mp3",
  "./assets/stories/st-cave5v2.webp",
  "./assets/audio/nar-cave5.mp3",
  "./assets/stories/st-cave6v2.webp",
  "./assets/audio/nar-cave6.mp3",
  "./assets/stories/st-cave7v2.webp",
  "./assets/audio/nar-cave7.mp3",
  "./assets/stories/st-abu1.webp",
  "./assets/audio/nar-abu1.mp3",
  "./assets/stories/st-abu2.webp",
  "./assets/audio/nar-abu2.mp3",
  "./assets/stories/st-abu3.webp",
  "./assets/audio/nar-abu3.mp3",
  "./assets/stories/st-yv1.webp",
  "./assets/audio/nar-yv1.mp3",
  "./assets/stories/st-yv2.webp",
  "./assets/audio/nar-yv2.mp3",
  "./assets/stories/st-yv3.webp",
  "./assets/audio/nar-yv3.mp3",
  "./assets/stories/st-yv4.webp",
  "./assets/audio/nar-yv4.mp3",
  "./assets/stories/st-yv5.webp",
  "./assets/audio/nar-yv5.mp3",
  "./assets/stories/st-yv6.webp",
  "./assets/audio/nar-yv6.mp3",
  "./assets/stories/st-yv7.webp",
  "./assets/audio/nar-yv7.mp3",
  "./assets/stories/st-yv8.webp",
  "./assets/audio/nar-yv8.mp3",
  "./assets/stories/st-ay1.webp",
  "./assets/audio/nar-ay1.mp3",
  "./assets/stories/st-ay2.webp",
  "./assets/audio/nar-ay2.mp3",
  "./assets/stories/st-ay3.webp",
  "./assets/audio/nar-ay3.mp3",
  "./assets/stories/st-ay4.webp",
  "./assets/audio/nar-ay4.mp3",
  "./assets/stories/st-ay5.webp",
  "./assets/audio/nar-ay5.mp3",
  "./assets/stories/st-ay6.webp",
  "./assets/audio/nar-ay6.mp3",
  "./assets/stories/st-ib1.webp",
  "./assets/audio/nar-ib1.mp3",
  "./assets/stories/st-ib2.webp",
  "./assets/audio/nar-ib2.mp3",
  "./assets/stories/st-ib3v2.webp",
  "./assets/audio/nar-ib3.mp3",
  "./assets/stories/st-ib4.webp",
  "./assets/audio/nar-ib4.mp3",
  "./assets/stories/st-ib5.webp",
  "./assets/audio/nar-ib5.mp3",
  "./assets/stories/st-ib6.webp",
  "./assets/audio/nar-ib6.mp3",
  "./assets/stories/st-no1v2.webp",
  "./assets/audio/nar-no1.mp3",
  "./assets/stories/st-no2v2.webp",
  "./assets/audio/nar-no2.mp3",
  "./assets/stories/st-no3v2.webp",
  "./assets/audio/nar-no3.mp3",
  "./assets/stories/st-no4v2.webp",
  "./assets/audio/nar-no4.mp3",
  "./assets/stories/st-no5v2.webp",
  "./assets/audio/nar-no5.mp3",
  "./assets/stories/st-no6v2.webp",
  "./assets/audio/nar-no6.mp3",
];

/* التحميل المسبق: على دفعات صغيرة، والفشل في ملف واحد ميفشّلش التثبيت كله */
async function precache() {
  const c = await caches.open(CACHE);
  const CHUNK = 20;
  for (let i = 0; i < ASSETS.length; i += CHUNK) {
    const slice = ASSETS.slice(i, i + CHUNK);
    await Promise.allSettled(slice.map(async (u) => {
      try {
        if (await c.match(u)) return;
        const res = await fetch(u, { cache: 'reload' });
        if (res && res.ok) await c.put(u, res);
      } catch (err) { /* ملف واحد وقع مش مشكلة */ }
    }));
  }
}

self.addEventListener('install', (e) => {
  e.waitUntil(precache().then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
/* ---------- جلب الملفات ----------
   HTML والسكربتات والستايل: من الشبكة الأول (والكاش بديل لو النت قطع)،
   عشان أي تعديل ينزل على طول من غير ما الجهاز يفضل على نسخة قديمة.
   الصور والصوت والخطوط: من الكاش الأول لأنها ثابتة. */
const NET_TIMEOUT = 3000;

/* الكاش ممكن يكون متخزّن من غير ?v=N، فبندوّر بالاتنين */
function matchAny(req) {
  return caches.match(req).then((hit) => hit || caches.match(req.url.split('?')[0]));
}

function networkFirst(req, fallbackKey) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      matchAny(req).then((hit) => { if (hit && !settled) { settled = true; resolve(hit); } }).catch(() => {});
    }, NET_TIMEOUT);
    fetch(req).then((res) => {
      clearTimeout(timer);
      if (settled) return;
      settled = true;
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      resolve(res);
    }).catch(() => {
      clearTimeout(timer);
      if (settled) return;
      matchAny(req).then((hit) => {
        if (settled) return;
        if (hit) { settled = true; resolve(hit); return; }
        caches.match(fallbackKey).then((fb) => { settled = true; resolve(fb || Response.error()); });
      }).catch(() => { settled = true; resolve(Response.error()); });
    });
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const dest = req.destination;

  /* فيديوهات الأفلام: الشبكة مباشرة، مفيش كاش ومفيش تدخّل (تحميل عند الطلب) */
  if (dest === 'video' || /\/assets\/films\//.test(url.pathname)) return;

  /* صفحات HTML: من الشبكة الأول دايمًا، والكاش بديل بس */
  if (req.mode === 'navigate' || dest === 'document') {
    e.respondWith(networkFirst(req, './app.html'));
    return;
  }
  /* سكربت/ستايل/مانيفست: من الشبكة الأول كمان */
  if (dest === 'script' || dest === 'style' || dest === 'manifest' || dest === 'worker') {
    e.respondWith(networkFirst(req, req));
    return;
  }
  /* صور/صوت/خطوط: من الكاش الأول */
  e.respondWith(
    matchAny(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => matchAny(req).then((fb) => fb || Response.error()));
    })
  );
});
