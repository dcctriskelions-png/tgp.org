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
   2) The photo on a member's profile cannot be saved with a long press.
   A website cannot stop the phone's screenshot button itself. Only an installed Android app can do that. */
(function () {
  var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/i, '').toLowerCase();
  if (page === 'index' || page === 'splash' || page === 'offline') return;
  var st = document.createElement('style');
  st.textContent = '#tgp-cover{position:fixed;inset:0;z-index:2147483647;background:#000;color:#d4af37;display:none;align-items:center;justify-content:center;font:700 16px Arial,sans-serif;letter-spacing:.08em}' +
    '#tgp-cover.on{display:flex}' +
    (page === 'profile' ? '#member-photo{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none}' : '') +
    '@media print{#tgp-cover{display:none!important}}';
  document.head.appendChild(st);
  var cover = document.createElement('div'); cover.id = 'tgp-cover'; cover.textContent = 'TGP DCC'; cover.setAttribute('aria-hidden', 'true');
  function set(on) { if (!cover.parentNode) document.documentElement.appendChild(cover); cover.className = on ? 'on' : ''; }
  document.addEventListener('visibilitychange', function () { set(document.hidden); });
  window.addEventListener('pagehide', function () { set(true); });
  window.addEventListener('pageshow', function () { set(document.hidden); });

  function ready() {
    if (page === 'profile') { var ph = document.getElementById('member-photo'); if (ph) { ph.draggable = false; ph.addEventListener('contextmenu', function (e) { e.preventDefault(); }); } }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
