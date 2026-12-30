/* Noor : fonctionnement hors ligne de l'application.
   - fichiers du site : réseau d'abord (toujours la dernière version), copie de secours sinon ;
   - polices Google : copie locale d'abord ;
   - récitations (everyayah, quranicaudio) : non interceptées, l'app les garde elle-même. */
const CACHE = 'noor-v8';
/* tout ce qu'il faut pour que l'app marche en mode avion (les récitations sont gardées par l'app elle-même) */
const CORE = ['./', 'index.html', 'data/quran.js', 'data/mots.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-180.png', 'icon-512.png',
  'fonts/amiri.woff2', 'fonts/inter-regular.woff', 'fonts/inter-medium.woff', 'fonts/inter-semibold.woff', 'fonts/inter-bold.woff']
  .concat(Array.from({ length: 28 }, (_, i) => 'letters/v2-' + String(i + 1).padStart(2, '0') + '.mp3'));
/* une réponse « redirigée » ne peut pas servir à ouvrir l'app sur iPhone : on en fait une copie propre */
const clean = res => res && res.redirected
  ? res.blob().then(b => new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers }))
  : Promise.resolve(res);
/* réseau faible : au bout de 3 s on ouvre la copie du téléphone */
const withTimeout = (p, ms) => new Promise((ok, ko) => { const t = setTimeout(() => ko(new Error('lent')), ms); p.then(r => { clearTimeout(t); ok(r); }, e => { clearTimeout(t); ko(e); }); });
const fromCache = req => caches.match(req, { ignoreSearch: true })
  .then(r => r || (req.mode === 'navigate' ? caches.match('./').then(x => x || caches.match('index.html')) : caches.match('index.html')))
  .then(clean);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u =>
    fetch(u, { cache: 'no-cache' }).then(clean).then(r => r.ok ? c.put(u, r) : null).catch(() => null)
  ))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    /* « no-cache » : demande toujours au serveur s'il y a une nouvelle version ;
       pas de réseau (ou trop lent) : copie gardée sur le téléphone */
    const net = fetch(req, { cache: 'no-cache' }).then(clean).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    });
    e.respondWith(withTimeout(net, 3000).catch(() =>
      fromCache(req).then(r => r || net)));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
      }))
    );
  }
});
