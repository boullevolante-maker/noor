/* Noor : l'app s'ouvre toujours avec la copie gardée sur le téléphone, sans attendre le réseau.
   - Une nouvelle version s'installe derrière, et seulement complète : les fichiers inchangés sont repris, les autres sont
     téléchargés, leur empreinte est vérifiée, puis tout est remplacé d'un coup.
   - Les empreintes sont écrites par outils/empreintes.py, à relancer après toute modification du site.
   - Récitations (everyayah, quranicaudio) : non interceptées, l'app les garde elle-même. */
/* empreintes */
const VERSION = '5f097c60';
const FICHIERS = {
  "index.html": "4a06c60e478487be",
  "data/mots.js": "af2243ffeef6c0a3",
  "data/quran.js": "a7d9ac3f2d9ace38",
  "data/sens.txt": "5a1dca00a4cea021",
  "fonts/amiri.woff2": "c89b5cd2d54bfaa5",
  "fonts/inter-bold.woff": "7117b54be3e2fa2a",
  "fonts/inter-medium.woff": "7cc584d428d71f56",
  "fonts/inter-regular.woff": "140e48d280ccce8c",
  "fonts/inter-semibold.woff": "e3052ad0dda65e55",
  "letters/v2-01.mp3": "dc41e9780555a445",
  "letters/v2-02.mp3": "0a8b94f009c164f4",
  "letters/v2-03.mp3": "3718a3f2caee8c81",
  "letters/v2-04.mp3": "8ba289eaf5458267",
  "letters/v2-05.mp3": "5af4111f546428cf",
  "letters/v2-06.mp3": "65005d7bd41494f3",
  "letters/v2-07.mp3": "3a06d3c19e9fac68",
  "letters/v2-08.mp3": "30003ecffe7ac4f4",
  "letters/v2-09.mp3": "309b94b8c269129e",
  "letters/v2-10.mp3": "834f8af6440aa0a4",
  "letters/v2-11.mp3": "939da921fd4b77bc",
  "letters/v2-12.mp3": "ca7fc07b3d46a831",
  "letters/v2-13.mp3": "f571c4c3f412ad84",
  "letters/v2-14.mp3": "5287a9e8d79c1015",
  "letters/v2-15.mp3": "df45c151a3461fff",
  "letters/v2-16.mp3": "6ab8712bb4e027a7",
  "letters/v2-17.mp3": "24ecc8188328f482",
  "letters/v2-18.mp3": "a0a24f395b70d9af",
  "letters/v2-19.mp3": "50352d30b81b8787",
  "letters/v2-20.mp3": "6f98a2ddec96684f",
  "letters/v2-21.mp3": "fd712c41e8a0a87c",
  "letters/v2-22.mp3": "d85beaedbc82bd82",
  "letters/v2-23.mp3": "fd31d261d2da6941",
  "letters/v2-24.mp3": "ddaada0d1fd7ed63",
  "letters/v2-25.mp3": "de3dad53cd270940",
  "letters/v2-26.mp3": "2db9c01ace61ef67",
  "letters/v2-27.mp3": "26b9367fa57630f4",
  "letters/v2-28.mp3": "6cb605112e06e42b",
  "syllabes/mots1.mp3": "7ed5cbc8f380cdad",
  "syllabes/v1.mp3": "5e6264dcecba43f1",
  "manifest.webmanifest": "92097ec1e8b6bb4b",
  "icon-180.png": "10fb13495edb6254",
  "icon-192.png": "a78b2ad4cb3e4b91",
  "icon-512.png": "b81b124f8a8a95a5",
  "icon.svg": "6eb0aa491455e226"
};
/* fin des empreintes */
const CACHE = 'noor-' + VERSION;
const RACINE = new URL('./', self.location).pathname;

const empreinte = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8)
  .map(x => x.toString(16).padStart(2, '0')).join('');
/* copie propre : une réponse « redirigée » ne peut pas servir à ouvrir l'app sur iPhone */
const copie = (b, r) => {
  const h = { 'content-type': r.headers.get('content-type') || 'application/octet-stream', 'content-length': b.byteLength }, e = r.headers.get('etag');
  if (e) h.etag = e;
  return new Response(b, { headers: h });
};

/* le fichier voulu : celui d'une version précédente s'il n'a pas changé, sinon celui du site */
async function prends(f, h) {
  for (const k of (await caches.keys()).filter(k => k.startsWith('noor-'))) {
    const c = await caches.open(k);
    for (const u of f === 'index.html' ? [f, './'] : [f]) {
      const r = await c.match(u);
      if (r) { const b = await r.arrayBuffer(); if (await empreinte(b) === h) return copie(b, r); }
    }
  }
  for (const cache of ['no-cache', 'reload']) {
    const r = await fetch(f, { cache }), b = await r.arrayBuffer();
    if (r.ok && await empreinte(b) === h) return copie(b, r);
  }
  throw new Error('fichier pas encore en ligne : ' + f); // le navigateur réessaiera ; l'ancienne version reste
}
async function installe() {
  const c = await caches.open(CACHE);
  await Promise.all(Object.entries(FICHIERS).map(async ([f, h]) => { if (!await c.match(f)) await c.put(f, await prends(f, h)); }));
}
/* une mise à jour attend que l'app soit ouverte : elle ne lui dispute pas le téléphone */
const attends = () => self.registration.active ? new Promise(r => setTimeout(r, 1000)) : Promise.resolve();
self.addEventListener('install', e => e.waitUntil(attends().then(installe).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(K => Promise.all(K.filter(k => k.startsWith('noor-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

/* un lecteur audio peut ne demander qu'un morceau du fichier : l'iPhone attend alors une réponse 206 */
async function morceau(r, plage) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(plage || '');
  if (!r || !m) return r;
  const b = await r.arrayBuffer(), n = b.byteLength, d = +m[1], z = m[2] ? Math.min(+m[2], n - 1) : n - 1;
  return new Response(b.slice(d, z + 1), { status: 206, headers: { 'content-type': r.headers.get('content-type'), 'content-range': `bytes ${d}-${z}/${n}`, 'content-length': z - d + 1, 'accept-ranges': 'bytes' } });
}
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(RACINE)) return;
  const f = decodeURIComponent(url.pathname.slice(RACINE.length)) || 'index.html', page = req.mode === 'navigate';
  if (!FICHIERS[f] && !page) return;
  const garde = n => caches.open(CACHE).then(c => c.match(n));
  if (!FICHIERS[f]) { e.respondWith(fetch(req).catch(() => garde('index.html'))); return; }
  e.respondWith(garde(f).then(r => {
    if (r) return morceau(r, req.headers.get('range'));
    e.waitUntil(installe().catch(() => {})); // effacé par le téléphone : on le remet
    return fetch(req);
  }));
});

/* filet de sécurité : si index.html a changé en ligne sans que les empreintes soient refaites, tous les fichiers sont repris
   pour la prochaine ouverture */
async function verifie() {
  const c = await caches.open(CACHE), a = await c.match('index.html'), e = a && a.headers.get('etag');
  const r = await fetch('index.html', { cache: 'no-store', headers: e ? { 'if-none-match': e } : {} });
  if (!r.ok) return; // 304 : rien de nouveau, et rien de téléchargé
  const b = await r.arrayBuffer();
  if (!new TextDecoder().decode(b.slice(0, 600)).includes('<title>Noor')) return;
  if (a && await empreinte(await a.arrayBuffer()) === await empreinte(b)) return c.put('index.html', copie(b, r)); // même contenu, autre date
  const s = await fetch('sw.js', { cache: 'no-store' });
  if (!s.ok || !(await s.text()).includes(`VERSION = '${VERSION}'`)) return; // une version normale arrive : elle s'installera elle-même
  const T = await Promise.all(Object.keys(FICHIERS).map(async f => {
    if (f === 'index.html') return [f, copie(b, r)];
    const x = await fetch(f, { cache: 'no-cache' });
    if (!x.ok) throw new Error(f);
    return [f, copie(await x.arrayBuffer(), x)];
  }));
  for (const [f, x] of T) await c.put(f, x);
}
self.addEventListener('message', e => { if (e.data === 'verifie') e.waitUntil(verifie().catch(() => {})); });
