const CACHE_NAME = 'kiuto-roach-v76';
const ASSETS = [
  './',
  './index.html',
  './css/base.css',
  './css/hud.css',
  './css/menus.css',
  './css/responsive.css',
  './css/themes.css',
  './sprites.js',
  './audio.js',
  './js/ui/dom.js',
  './js/core/diagnostics.js',
  './js/core/save.js',
  './js/data/talents-weapons.js',
  './js/data/skins.js',
  './js/data/worlds.js',
  './js/data/upgrades.js',
  './js/state.js',
  './js/ui/audio-ui.js',
  './js/ui/achievements-ui.js',
  './js/ui/bestiary-ui.js',
  './js/ui/cheat-ui.js',
  './js/ui/map-talents-ui.js',
  './js/ui/skins-ui.js',
  './js/ui/wardrobe-ui.js',
  './js/core/input.js',
  './js/core/helpers.js',
  './js/gameplay/combat.js',
  './js/gameplay/upgrades-ui.js',
  './js/gameplay/bosses.js',
  './js/gameplay/update.js',
  './js/render/renderer.js',
  './js/gameplay/colossus.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match(e.request))
  );
});
