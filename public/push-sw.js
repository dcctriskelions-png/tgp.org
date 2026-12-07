/* TGP DCC - phone notifications for the service worker.
   Add this as the FIRST line of /sw.js:        importScripts('/push-sw.js');
   Handles: a push arriving (shows the notification + puts a number on the app icon), a tap on the notification
   (opens / focuses the app on the right screen), and keeping the icon number in step with the app. */
(function () {
  var ICON = '/icons/apple-touch-icon.png', BADGE = '/icons/badge-96.png';
  var BADGE_CACHE = 'tgp-badge-v1', BADGE_KEY = '/__tgp_badge__';

  function getCount() {
    return caches.open(BADGE_CACHE).then(function (c) { return c.match(BADGE_KEY); })
      .then(function (r) { return r ? r.text() : '0'; }).then(function (t) { return parseInt(t, 10) || 0; }).catch(function () { return 0; });
  }
  function setCount(n) {                                    // remembers the number and shows it on the app icon
    n = Math.max(0, n | 0);
    return caches.open(BADGE_CACHE).then(function (c) { return c.put(BADGE_KEY, new Response(String(n))); }).catch(function () {})
      .then(function () {
        try {
          if (n > 0 && self.navigator && navigator.setAppBadge) return navigator.setAppBadge(n);
          if (n === 0 && self.navigator && navigator.clearAppBadge) return navigator.clearAppBadge();
        } catch (e) {}
      }).catch(function () {});
  }
  function tellPages(msg) {
    return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      list.forEach(function (c) { try { c.postMessage(msg); } catch (e) {} });
    }).catch(function () {});
  }

  // A phone that dislikes one of the options (actions, vibration, badge...) must still show the alert: retry with the bare minimum.
  function showSafely(title, opts) {
    var plain = { body: opts.body, tag: opts.tag, data: opts.data };
    try { return self.registration.showNotification(title, opts).catch(function () { return self.registration.showNotification(title, plain); }); }
    catch (err) { return self.registration.showNotification(title, plain); }
  }

  self.addEventListener('push', function (e) {
    var d = {};
    try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
    var urgent = !!d.urgent;
    var opts = {
      body: d.body || '', icon: ICON, badge: BADGE, tag: d.tag || ('tgp-' + Date.now()), renotify: true,
      requireInteraction: urgent, vibrate: urgent ? [250, 100, 250, 100, 250] : [120, 60, 120], timestamp: Date.now(),
      data: { url: d.url || '/', kind: d.kind || '' }
    };
    if (d.kind === 'pending') opts.actions = [{ action: 'open', title: 'REVIEW NOW' }];
    // Every push must show a notification (phones cancel the permission otherwise).
    e.waitUntil(Promise.all([
      showSafely(d.title || 'TGP DCC', opts),
      (d.kind === 'test' ? Promise.resolve() : getCount().then(function (n) { return setCount(n + 1); })),
      tellPages({ type: 'tgp-push', kind: d.kind || '' })
    ]));
  });

  self.addEventListener('notificationclick', function (e) {
    e.notification.close();
    var target = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin);
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      var mine = list.filter(function (c) { try { return new URL(c.url).origin === self.location.origin; } catch (x) { return false; } });
      var same = mine.filter(function (c) { return new URL(c.url).pathname === target.pathname; })[0];
      if (same) return same.focus().then(function () { same.postMessage({ type: 'tgp-open', hash: target.hash }); });
      if (mine[0] && mine[0].navigate) {
        return mine[0].focus().then(function (c) { return (c || mine[0]).navigate(target.href); }).catch(function () { return self.clients.openWindow(target.href); });
      }
      return self.clients.openWindow(target.href);
    }));
  });

  // The app tells us the real unread number whenever it is open (keeps the icon number honest).
  self.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'tgp-badge') e.waitUntil(setCount(Number(d.n) || 0));
    else if (d.type === 'tgp-ping' && e.source) { try { e.source.postMessage({ type: 'tgp-pong', v: 2 }); } catch (x) {} }   // "are you the version with notifications?"
  });

  // The phone replaced the subscription: make a new one; the app re-registers it with the server the next time it opens.
  self.addEventListener('pushsubscriptionchange', function (e) {
    e.waitUntil(self.registration.pushManager.subscribe(e.oldSubscription ? e.oldSubscription.options : { userVisibleOnly: true }).catch(function () {}));
  });
})();
