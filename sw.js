// 인터넷이 되면 최신 파일을, 안 되거나 느리면 저장해 둔 파일을 쓴다.
const VERSION = 'card-magic-53';
const FONT_CACHE = 'card-magic-fonts';
const NETWORK_WAIT_MS = 2500;
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'assets/prophecy.webp',
  'assets/gallery.webp',
  'assets/gowun-bold.woff2',
  'js/logic.js',
  'js/tricks.js',
  'js/tricks-more.js',
  'js/tricks-more2.js',
  'js/tricks-hwatu.js',
  'js/tricks-hwatu2.js',
  'js/tricks-props.js',
  'js/kf.js',
  'js/tricks-kf1.js',
  'js/tricks-kf2.js',
  'js/tricks-kf3.js',
  'js/tricks-kf4.js',
  'js/tricks-kf5.js',
  'js/tricks-kf6.js',
  'js/tricks-kf7.js',
  'js/tricks-kf8.js',
  'js/tricks-kf9.js',
  'js/tricks-kf10.js',
  'js/tricks-kf11.js',
  'js/tricks-kf12.js',
  'js/tricks-kf13.js',
  'js/tricks-kf14.js',
  'js/tricks-kf15.js',
  'js/tricks-kf16.js',
  'js/tricks-kf17.js',
  'js/tricks-kf18.js',
  'js/tricks-kf19.js',
  'js/tricks-kf20.js',
  'js/tricks-kf21.js',
  'js/tricks-kf22.js',
  'js/tricks-kf23.js',
  'js/tricks-kf24.js',
  'js/tricks-kf25.js',
  'js/tricks-kf26.js',
  'js/tricks-kf27.js',
  'js/tricks-kf28.js',
  'js/tricks-kf29.js',
  'js/tricks-kf30.js',
  'js/tricks-kf31.js',
  'js/tricks-kf32.js',
  'js/tricks-kf33.js',
  'js/tricks-kf34.js',
  'js/tricks-kf35.js',
  'js/tricks-kf36.js',
  'js/tricks-kf37.js',
  'js/tricks-kf38.js',
  'js/deck-art.js',
  'js/stage.js',
  'js/proto3d.js',
  'js/app.js',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('card-magic-') && k !== VERSION && k !== FONT_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function fontFirstFromCache(request) {
  const cache = await caches.open(FONT_CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok || res.type === 'opaque') cache.put(request, res.clone());
  return res;
}

async function networkThenCache(request) {
  const cache = await caches.open(VERSION);
  const network = fetch(request).then((res) => {
    if (res.ok) cache.put(request, res.clone());
    return res;
  });
  const saved = () => cache.match(request, { ignoreSearch: true })
    .then((hit) => hit || (request.mode === 'navigate' ? cache.match('index.html') : undefined));

  const slow = new Promise((resolve) => setTimeout(resolve, NETWORK_WAIT_MS)).then(saved);
  try {
    const first = await Promise.race([network, slow]);
    return first || await network;
  } catch (err) {
    const hit = await saved();
    if (hit) return hit;
    throw err;
  }
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(fontFirstFromCache(e.request));
  } else if (url.origin === location.origin) {
    e.respondWith(networkThenCache(e.request));
  }
});
