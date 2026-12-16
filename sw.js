const CACHE = 'bustan-v25';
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
  "./assets/icon.svg",
  "./assets/landing.css",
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
  "./manifest.webmanifest"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./app.html')))
  );
});
