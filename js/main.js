/* Vanilla JS: replaces the React/Next.js runtime. No dependencies. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- Dark mode ---------- */
  var themeBtn = $('[aria-label="Toggle dark mode"]');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var cur = root.getAttribute('data-theme');
    var isDark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    var next = isDark ? 'light' : 'dark';
    var apply = function () { root.setAttribute('data-theme', next); };
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply); else apply();
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- Sidebar collapse (desktop) / drawer (mobile) ---------- */
  var sidebar = $('#sidebar');
  var mobile = matchMedia('(max-width: 900px)');
  var scrim = null;
  var expandBtn = document.createElement('button');
  expandBtn.type = 'button';
  expandBtn.className = 'icon-btn sidebar-expand';
  expandBtn.setAttribute('aria-label', 'Expand sidebar');
  expandBtn.hidden = true;
  var collapseIcon = $('.sidebar-collapse svg');
  if (collapseIcon) expandBtn.innerHTML = collapseIcon.outerHTML;
  document.body.appendChild(expandBtn);

  function setDesktopCollapsed(v) {
    sidebar.classList.toggle('is-collapsed', v);
    expandBtn.hidden = !v;
    expandBtn.style.display = v ? 'inline-flex' : 'none';
  }
  function setDrawer(open) {
    sidebar.classList.toggle('is-open', open);
    if (open && !scrim) {
      scrim = document.createElement('div');
      scrim.className = 'scrim';
      scrim.addEventListener('click', function () { setDrawer(false); });
      document.body.appendChild(scrim);
    } else if (!open && scrim) { scrim.remove(); scrim = null; }
  }
  expandBtn.style.display = 'none';
  $('.sidebar-collapse').addEventListener('click', function () {
    if (mobile.matches) setDrawer(false); else setDesktopCollapsed(true);
  });
  expandBtn.addEventListener('click', function () { setDesktopCollapsed(false); });
  var menuBtn = $('#menu-btn');
  if (menuBtn) menuBtn.addEventListener('click', function () { setDrawer(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });
  mobile.addEventListener('change', function () { setDrawer(false); setDesktopCollapsed(false); });

  /* ---------- Contact popover ---------- */
  var contact = $('#contact');
  $$('[popovertarget="contact"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (contact.matches(':popover-open')) return;
      var a = btn.getAttribute('data-anchor') ||
        (btn.closest('.sidebar') ? 'sidebar' : (btn.style.anchorName === '--contact-below' ? 'below' : ''));
      if (a) contact.setAttribute('data-anchored', a); else contact.removeAttribute('data-anchored');
    });
  });
  contact.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(contact);
    var subject = 'Message from ' + f.get('first') + ' ' + f.get('last');
    var body = f.get('message') + '\n\n' + f.get('first') + ' ' + f.get('last') + '\n' + f.get('email');
    location.href = 'mailto:marwie@otomatesystems.com?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    contact.hidePopover();
    contact.reset();
  });

  /* ---------- Experience "+ N more" ---------- */
  $$('.collapse-btn').forEach(function (btn) {
    var panel = btn.previousElementSibling;
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var open = panel.getAttribute('data-open') !== 'true';
      panel.setAttribute('data-open', open);
      if (open) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Show less' : label;
    });
  });

  /* ---------- Projects: reveal hidden rows ---------- */
  var extra = {
    'Client projects': [
      { title: 'Darwin Instagram Chatbot', sub: 'Instagram DM assistant handling 200+ messages a day', tag: 'Creator' }
    ],
    'Personal projects': [
      { title: 'Snapsort', pill: 'Hackathon submission', sub: 'Offline Mac photo and video library that finds people, objects, and places with on-device AI', tag: 'Mac app', href: 'https://snapsort-ph.vercel.app/' },
      { title: 'Kiyub', pill: 'Soon', sub: 'Self-hostable AI chat app that runs on one API key', tag: 'Open source' },
      { title: 'Atelier', pill: 'Soon', sub: 'Mac app for running parallel Claude Code agents in isolated git worktrees', tag: 'Open source', href: 'https://www.atelierbuild.dev/' },
      { title: 'Which AI?', sub: 'Quiz site that tells you which AI to use and which plan to get', tag: 'Website', href: 'https://www.whataiforyou.site/' }
    ]
  };
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  $$('.more-btn').forEach(function (btn) {
    var group = btn.closest('.stack-v');
    var title = $('.label', group).textContent.trim();
    var list = $('.stack-v', group);
    var faded = $('.row-faded', list);
    var added = [];
    var original = btn.textContent;
    (extra[title] || []).forEach(function (p) {
      var a = document.createElement(p.href ? 'a' : 'div');
      a.className = 'row';
      if (p.href) { a.href = p.href; a.target = '_blank'; a.rel = 'noreferrer'; }
      a.innerHTML = '<div class="thumb"></div><div class="row-body"><span class="row-title">' + esc(p.title) +
        (title === 'Personal projects' && p.pill ? '<span class="soon">' + esc(p.pill) + '</span>' : '') +
        '</span><span class="row-sub">' + esc(p.sub) + '</span></div><span class="row-tag">' + esc(p.tag) + '</span>';
      a.hidden = true;
      list.appendChild(a);
      added.push(a);
    });
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Show less' : original;
      if (faded) {
        faded.classList.toggle('row-faded', !open);
        if (open) { faded.removeAttribute('aria-hidden'); faded.removeAttribute('tabindex'); }
        else { faded.setAttribute('aria-hidden', 'true'); faded.setAttribute('tabindex', '-1'); }
      }
      added.forEach(function (el) { el.hidden = !open; });
    });
  });

  /* ---------- Metric count-up ---------- */
  $$('[data-count]').forEach(function (el) {
    var target = +el.getAttribute('data-count'), suffix = el.getAttribute('data-suffix') || '';
    var fmt = function (n) { return Math.round(n).toLocaleString('en-US') + suffix; };
    if (reduceMotion || !('IntersectionObserver' in window)) { el.textContent = fmt(target); return; }
    el.textContent = fmt(0);
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      var t0 = performance.now(), dur = 1200;
      (function tick(t) {
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * e);
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
    io.observe(el);
  });

  /* ---------- Poke counter ---------- */
  var poke = $('.poke-btn'), pokeOut = $('.poke .sidebar-foot-place');
  if (poke && pokeOut) {
    var n = 0;
    try { n = +localStorage.getItem('pokes') || 0; } catch (e) {}
    pokeOut.textContent = n.toLocaleString('en-US');
    poke.addEventListener('click', function () {
      n++; pokeOut.textContent = n.toLocaleString('en-US');
      try { localStorage.setItem('pokes', n); } catch (e) {}
      if (reduceMotion) return;
      var s = document.createElement('span');
      s.textContent = '👉';
      var r = poke.getBoundingClientRect();
      s.style.cssText = 'position:fixed;pointer-events:none;z-index:99;font-size:22px;left:' +
        (r.left + r.width / 2 - 11) + 'px;top:' + (r.top - 4) + 'px';
      document.body.appendChild(s);
      s.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-46px)', opacity: 0 }],
        { duration: 800, easing: 'ease-out' }).onfinish = function () { s.remove(); };
    });
  }

  /* ---------- Voogle Edit card: animated gradient background ---------- */
  var mesh = $('.meshc');
  if (mesh) {
    var ctx = mesh.getContext('2d');
    var blobs = [[.2, .3, '#ff6a4d'], [.8, .2, '#c0392b'], [.6, .9, '#7a1e17'], [.1, .9, '#e8543a']];
    var draw = function (t) {
      var w = mesh.width = mesh.clientWidth, h = mesh.height = mesh.clientHeight;
      ctx.fillStyle = '#a3261b'; ctx.fillRect(0, 0, w, h);
      blobs.forEach(function (b, i) {
        var x = (b[0] + Math.sin(t / 3500 + i * 1.7) * .15) * w, y = (b[1] + Math.cos(t / 4200 + i) * .15) * h;
        var g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(w, h) * .7);
        g.addColorStop(0, b[2]); g.addColorStop(1, 'rgba(163,38,27,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      });
      if (!reduceMotion) requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }
})();

/* ----- click burst ----- */
addEventListener('pointerdown', function (e) {
  if (e.pointerType !== 'mouse' || e.button !== 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var b = document.createElement('div');
  b.className = 'click-burst';
  b.style.left = e.clientX + 'px';
  b.style.top  = e.clientY + 'px';
  [135, 180, 225, 270, 315].forEach(function (a) {
    var s = document.createElement('span');
    s.style.setProperty('--a', (a - 90) + 'deg');
    b.appendChild(s);
  });
  document.body.appendChild(b);
  setTimeout(function () { b.remove(); }, 500);
});

/* ----- pixel name (resolves from dithered blocks, once) ----- */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var PAL    = [17, 90, 170];
  var BAYER  = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  var BLOCKS = [8, 6, 4, 3, 2, 1];

  function drawPixel(el, cv, block) {
    var s    = getComputedStyle(el);
    var rect = el.getBoundingClientRect();
    var w    = Math.ceil(rect.width  / block);
    var h    = Math.ceil(rect.height / block);
    if (!w || !h) return;
    cv.width  = w; cv.height = h;
    cv.style.width  = w * block + 'px';
    cv.style.height = h * block + 'px';
    var c = cv.getContext('2d', { willReadFrequently: true });
    c.font = s.fontWeight + ' ' + (parseFloat(s.fontSize) / block) + 'px ' + s.fontFamily;
    if (s.letterSpacing && s.letterSpacing !== 'normal') {
      c.letterSpacing = (parseFloat(s.letterSpacing) / block) + 'px';
    }
    var name = el.textContent.trim();
    var m    = c.measureText(name);
    var ty   = (rect.height / block - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
    c.fillText(name, 0, ty);
    var img = c.getImageData(0, 0, w, h);
    var d   = img.data;
    for (var p = 0; p < w * h; p++) {
      var x  = p % w, y = (p / w) | 0;
      var th = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      var i  = Math.floor((1 - d[p * 4 + 3] / 255) * 3 + th);
      if (i < 3) { d[p*4] = d[p*4+1] = d[p*4+2] = PAL[i]; }
      d[p * 4 + 3] = i < 3 ? 255 : 0;
    }
    c.putImageData(img, 0, 0);
  }

  document.querySelectorAll('.pixel-name').forEach(function (el) {
    var cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.pointerEvents = 'none';
    el.classList.add('is-pixel');
    el.appendChild(cv);
    var step = 0;
    function frame() {
      if (step === BLOCKS.length) { el.classList.remove('is-pixel'); cv.remove(); return; }
      drawPixel(el, cv, BLOCKS[step++]);
      setTimeout(frame, 90);
    }
    document.fonts.ready.then(frame);
  });
})();

/* ----- bio read more (mobile) ----- */
(function () {
  var bio = document.getElementById('bio');
  var btn = bio && bio.querySelector('.bio-toggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var open = bio.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Show less' : 'Read more';
  });
})();
