/* Service worker: lets the site be installed and show a friendly page when offline.
   It never touches requests to Apps Script (member data always comes live from the server)
   and never stores pages whose address contains a login token. */
importScripts('/push-sw.js');
var CACHE = 'tgp-v8';
var SHELL = ['/offline.html', '/splash.html', '/icons/icon-192.png', '/icons/icon-512.png', '/favicon.ico', '/gas-shim.js', '/session.js', '/motion.css'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf('tgp-badge') !== 0; })   /* keep the app-icon number memory from push-sw.js */.map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;       // Apps Script, CDNs, POSTs: not ours
  var cacheable = url.search.indexOf('token') === -1;
  e.respondWith(
    fetch(req.destination === 'script' ? new Request(req, { cache: 'no-cache' }) : req).then(function (res) {   /* scripts are always re-checked, so members get new announce.js right away */
      if (cacheable && res.ok && !res.redirected) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || (req.mode === 'navigate' ? caches.match('/offline.html') : Response.error());
      });
    })
  );
});
