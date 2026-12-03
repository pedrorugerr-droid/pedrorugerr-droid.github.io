/* Service worker do aplicativo Mindfulness-IBE.
   Rede primeiro (para que versões novas apareçam logo) e cópia local quando não há internet.
   Ao mudar qualquer arquivo do aplicativo, aumente VERSAO. */
var VERSAO = 'mindfulness-app-v11';
var ARQUIVOS = [
  './', 'index.html', 'app.css', 'regras.js', 'pdf.js', 'app.js',
  'protocolo.json', 'instrumentos.json', 'manifest.webmanifest',
  'icones/icone-192.png', 'icones/icone-512.png', 'icones/icone-maskable-512.png', 'icones/apple-touch-icon.png'
];
self.addEventListener('install', function (ev) {
  /* cache: 'reload' pega a versão do servidor, não a cópia do navegador (importa para os áudios regravados) */
  ev.waitUntil(caches.open(VERSAO).then(function (c) {
    return c.addAll(ARQUIVOS.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (ev) {
  ev.waitUntil(caches.keys().then(function (nomes) {
    return Promise.all(nomes.filter(function (n) { return n.indexOf('mindfulness-app-') === 0 && n !== VERSAO; })
      .map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (ev) {
  var req = ev.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.indexOf('/mindfulness-app/') !== 0) return;
  /* falas gravadas (audio/*.mp3): cópia local primeiro. Elas só mudam junto com VERSAO, que renova o cache.
     O manifesto (audio/manifesto.json) segue a regra geral, rede primeiro. */
  if (url.pathname.indexOf('/mindfulness-app/audio/') === 0 && /\.mp3$/i.test(url.pathname)) {
    ev.respondWith(caches.match(req, { ignoreSearch: true }).then(function (r) {
      return r || fetch(req).then(function (resp) {
        if (resp && resp.status === 200) { var copia = resp.clone(); caches.open(VERSAO).then(function (c) { c.put(req, copia); }); }
        return resp;
      });
    }));
    return;
  }
  ev.respondWith(
    fetch(req).then(function (resp) {
      if (resp && resp.status === 200) {
        var copia = resp.clone();
        caches.open(VERSAO).then(function (c) { c.put(req, copia); });
      }
      return resp;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (r) {
        return r || (req.mode === 'navigate' ? caches.match('index.html') : undefined);
      });
    })
  );
});
