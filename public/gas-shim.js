/* Drop-in replacement for google.script.run.
   Existing code like  google.script.run.withSuccessHandler(ok).withFailureHandler(fail).someFunction(a, b)
   keeps working: it is sent to your Apps Script backend as a POST request.
   Every request now gives up after 40 seconds and says why, instead of waiting forever. */
(function () {
  var API_URL = 'https://script.google.com/macros/s/AKfycbxjbyRlMPnxxAKBLSedAl6xccdIY9lSGf3MOIo4m-nA5FzkFDTD9Xq_cO7kHrjlu4EaLw/exec';
  var TIMEOUT_MS = 40000;

  function makeRunner(onOk, onFail) {
    return new Proxy({}, {
      get: function (_, name) {
        if (typeof name !== 'string' || name === 'then') return undefined;
        if (name === 'withSuccessHandler') return function (f) { return makeRunner(f, onFail); };
        if (name === 'withFailureHandler') return function (f) { return makeRunner(onOk, f); };
        if (name === 'withUserObject') return function () { return makeRunner(onOk, onFail); };
        return function () {
          var args = Array.prototype.slice.call(arguments);
          var started = Date.now();
          var ctl = new AbortController();
          var timer = setTimeout(function () { ctl.abort(); }, TIMEOUT_MS);
          function fail(msg) {
            clearTimeout(timer);
            console.error('[' + name + '] ' + msg + ' (after ' + Math.round((Date.now() - started) / 1000) + 's)');
            var e = { message: msg };
            if (onFail) onFail(e);
          }
          fetch(API_URL, {
            method: 'POST',
            // text/plain avoids a CORS preflight, which Apps Script cannot answer
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ fn: name, args: args }),
            signal: ctl.signal
          })
            .then(function (r) { return r.text(); })
            .then(function (text) {
              var j;
              try { j = JSON.parse(text); }
              catch (x) { return fail('The server sent a web page instead of data. Check that the deployment is set to "Anyone" and that you deployed a New version.'); }
              clearTimeout(timer);
              console.log('[' + name + '] ' + Math.round((Date.now() - started) / 100) / 10 + 's');
              if (j && j.ok && j.result && j.result.blocked && !/MemberLogin/.test(location.pathname)) {      // suspended or expelled: sign out and explain
                try { sessionStorage.removeItem('tgp_token'); sessionStorage.removeItem('tgp_info'); sessionStorage.setItem('tgp_notice', j.result.message || 'Your membership is not active. Please contact the Admin.'); } catch (x) {}
                location.href = 'MemberLogin.html'; return;
              }
              if (j && j.ok) { if (onOk) onOk(j.result); }
              else fail((j && j.error) || 'Server error');
            })
            .catch(function (err) {
              if (err && err.name === 'AbortError') fail('The server did not answer in 40 seconds.');
              else fail('Could not reach the server (' + String((err && err.message) || err) + ').');
            });
        };
      }
    });
  }

  window.google = window.google || {};
  window.google.script = { run: makeRunner(null, null) };
})();

/* Browser-tab logo: every page loads this file, so the icon is added here too. */
(function () {
  if (document.querySelector('link[rel~="icon"]')) return;
  var l = document.createElement('link');
  l.rel = 'icon'; l.type = 'image/png'; l.href = '/icons/favicon-32.png';
  document.head.appendChild(l);
})();

/* Privacy screen (every page loads this file).
   1) When the app goes to the background, the page turns black, so the "recent apps" picture does not show member details.
   2) On pages for logged-in members, the viewer's own name is repeated very lightly across the screen, so a leaked screenshot shows who took it.
      The certificate, the forms and the QR code are left clean. It is not printed.
   A website cannot stop the phone's screenshot button itself. Only an installed Android app can do that. */
(function () {
  var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/i, '').toLowerCase();
  if (page === 'index' || page === 'splash' || page === 'offline') return;
  var st = document.createElement('style');
  st.textContent = '#tgp-cover{position:fixed;inset:0;z-index:2147483647;background:#000;color:#d4af37;display:none;align-items:center;justify-content:center;font:700 16px Arial,sans-serif;letter-spacing:.08em}' +
    '#tgp-cover.on{display:flex}#tgp-mark{position:fixed;inset:0;z-index:2147483000;pointer-events:none;background-repeat:repeat}' +
    (page === 'profile' ? '#member-photo{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none}' : '') +
    '@media print{#tgp-cover,#tgp-mark{display:none!important}}';
  document.head.appendChild(st);
  var cover = document.createElement('div'); cover.id = 'tgp-cover'; cover.textContent = 'TGP DCC'; cover.setAttribute('aria-hidden', 'true');
  function set(on) { if (!cover.parentNode) document.documentElement.appendChild(cover); cover.className = on ? 'on' : ''; }
  document.addEventListener('visibilitychange', function () { set(document.hidden); });
  window.addEventListener('pagehide', function () { set(true); });
  window.addEventListener('pageshow', function () { set(document.hidden); });

  function mark() {
    if (!/^(aboutus|activities|dashboard|files|profile)$/.test(page) || document.getElementById('tgp-mark')) return;
    var info = null;
    try { var c = JSON.parse(sessionStorage.getItem('tgp_info') || 'null'); if (c && c.token === sessionStorage.getItem('tgp_token')) info = c.info; } catch (e) {}
    if (!info) return;
    // name + last 5 digits only: the whole Member ID is half of the log-in, so it is never shown here
    var d = new Date(), two = function (n) { return ('0' + n).slice(-2); };
    var text = String(info.name || '').slice(0, 40).toUpperCase() + (/^[\d-]{8,}$/.test(info.id) ? ' \u00b7 ' + String(info.id).slice(-5) : '') + ' \u00b7 ' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
    text = text.replace(/[&<>"']/g, ' ');
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="340" height="200"><text x="170" y="100" text-anchor="middle" transform="rotate(-24 170 100)" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#808080" fill-opacity=".17">' + text + '</text></svg>';
    var m = document.createElement('div'); m.id = 'tgp-mark'; m.setAttribute('aria-hidden', 'true');
    m.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27') + '")';
    document.body.appendChild(m);
  }
  function ready() {
    mark();
    if (page === 'profile') { var ph = document.getElementById('member-photo'); if (ph) { ph.draggable = false; ph.addEventListener('contextmenu', function (e) { e.preventDefault(); }); } }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
