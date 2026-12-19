/* Projects page: gitna lang ang pinapalitan. Hindi ginagalaw ang laman ng sidebar.
   Ang listahan ay galing sa Projects section ng home page mo (index.html + "extra" sa main.js).
   Ang laman ng bawat project page ay nasa projects-data.js.
   Pagkakasunod: main.js, projects-data.js, projects.js */
(function () {
  'use strict';
  var INTRO = "Systems I've built for clients, and the things I build for myself.";

  var DATA = window.PROJECTS || {};
  /* UNANG project: litrato sa list/grid, video sa loob ng project page */
  var FIRST_THUMB = 'project-vids/project-1.png';
  var FIRST_VIDEO = 'project-vids/project-1.mp4';
  var firstKey = '';

  var column = document.querySelector('.main .column');
  var work = document.getElementById('work');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('Projects') === 0;
  })[0];
  if (!column || !work || !navLink) return;
  navLink.setAttribute('href', '#projects');

  var style = document.createElement('style');
  style.textContent =
    '.column > .pj-hide{display:none!important}' +
    '.pj-page{gap:88px}' +
    '.pj-page[hidden]{display:none}' +
    '.pj-page .back{align-self:flex-start}' +
    '.pj-page{min-width:0}' +
    '.pj-visit{margin-left:auto;flex:none;display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border:1px solid rgba(127,127,127,.35);border-radius:999px;color:var(--ink);font-size:14px;white-space:nowrap;transition:background .15s,border-color .15s}' +
    '.pj-visit:hover{background:rgba(127,127,127,.12);border-color:rgba(127,127,127,.55)}' +
    '#work .row{cursor:pointer}' +
    /* grid: laging 2 columns, desktop man o mobile */
    '.pj-page:not(.pj-list) .pj-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px 32px}' +
    '.pj-page:not(.pj-list) .pj-grid .row{display:flex;flex-direction:column;align-items:stretch;gap:14px;padding:0!important;border:0!important;min-width:0}' +
    '.pj-page:not(.pj-list) .pj-grid .row .thumb{width:100%!important;height:auto!important;aspect-ratio:16/10;object-fit:cover;border-radius:10px}' +
    /* video: buong frame, walang crop */
    '.pj-page:not(.pj-list) .pj-grid .row .thumb.pj-full{aspect-ratio:auto;height:auto!important;object-fit:contain;background:#000;display:block}' +
    '.gallery video.shot{object-fit:contain;background:#000}' +
    /* video: walang native controls, fullscreen button lang */
    '.gallery .pj-vid{position:relative;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden}' +
    '.gallery .pj-vid video{width:100%;height:100%;object-fit:contain;display:block}' +
    '.pj-fs{position:absolute;right:10px;bottom:10px;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border:0;border-radius:8px;background:rgba(0,0,0,.55);color:#fff;cursor:pointer;opacity:.85}' +
    '.pj-fs:hover{opacity:1;background:rgba(0,0,0,.75)}' +
    '.pj-page:not(.pj-list) .pj-grid .row .row-tag{align-self:flex-start;margin:0}' +
    /* single view: 1 column */
    '.pj-page.pj-single:not(.pj-list) .pj-grid{grid-template-columns:minmax(0,1fr)}' +
    /* list view: nawawala ang wrapper kaya bumabalik ang dating itsura ng rows */
    '.pj-page.pj-list .pj-grid{display:contents}' +
    /* toggle ng view */
    '.pj-view{align-self:flex-end;display:inline-flex;gap:2px;padding:3px;border-radius:10px;background:rgba(127,127,127,.12)}' +
    '.pj-view button{display:inline-flex;align-items:center;justify-content:center;width:32px;height:28px;border:0;border-radius:8px;background:transparent;color:var(--muted);cursor:pointer}' +
    '.pj-view button:hover{color:var(--ink)}' +
    '.pj-lead-row{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}' +
    '.pj-lead-row .lead{flex:1 1 auto;min-width:0;margin:0}' +
    '.pj-lead-row .pj-view{align-self:center;flex:none}' +
    '.pj-view button[aria-pressed=true]{background:rgba(127,127,127,.22);color:var(--ink)}' +
    /* mas maliit na gaps sa tablet at mobile (2 columns pa rin) */
    '@media (max-width:900px){.pj-page{gap:56px}.pj-page:not(.pj-list):not(.pj-single) .pj-grid{gap:44px 20px}}' +
    '@media (max-width:640px){.pj-page:not(.pj-list):not(.pj-single) .pj-grid{gap:32px 14px}.pj-page:not(.pj-list) .pj-grid .row{gap:10px}}';
  document.head.appendChild(style);

  var page = document.createElement('div');
  page.className = 'pj-page stack-v';
  page.hidden = true;
  page.innerHTML =
    '<header class="stack-v gap-24"><a class="back" href="#"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home</a>' +
    '<h1 class="page-title">Projects</h1><p class="lead"></p></header>';
  page.querySelector('.lead').textContent = INTRO;

  var ARROW = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="PATH"/></svg>';
  function icon(path) { return ARROW.replace('PATH', path); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function video(src, cls) {
    var v = el('video', cls);
    v.src = src;
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.preload = 'metadata';
    return v;
  }
  function slug(title) { return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }

  /* ---------- pili ng view: grid o list ---------- */
  var view = 'single';
  try {
    var saved = localStorage.getItem('pj-view-v4');
    view = (saved === 'list' || saved === 'grid' || saved === 'single') ? saved : 'single';
  } catch (e) {}
  var SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var toggle = el('div', 'pj-view');
  toggle.setAttribute('role', 'group');
  toggle.setAttribute('aria-label', 'Layout');
  var viewBtns = {};
  [
    ['single', 'Single column view', SVG + '<rect x="2" y="2" width="12" height="7" rx="1"/><path d="M2 12.5h8"/></svg>'],
    ['grid', 'Grid view', SVG + '<rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg>'],
    ['list', 'List view', SVG + '<path d="M2 4h12M2 8h12M2 12h12"/></svg>']
  ].forEach(function (v) {
    var b = el('button');
    b.type = 'button';
    b.title = v[1];
    b.setAttribute('aria-label', v[1]);
    b.innerHTML = v[2];
    b.addEventListener('click', function () { setView(v[0]); });
    viewBtns[v[0]] = b;
    toggle.appendChild(b);
  });
  function setView(v) {
    view = v;
    try { localStorage.setItem('pj-view-v4', v); } catch (e) {}
    page.classList.toggle('pj-list', v === 'list');
    page.classList.toggle('pj-single', v === 'single');
    viewBtns.grid.setAttribute('aria-pressed', String(v === 'grid'));
    viewBtns.single.setAttribute('aria-pressed', String(v === 'single'));
    viewBtns.list.setAttribute('aria-pressed', String(v === 'list'));
  }
  var leadEl = page.querySelector('header .lead');
  var leadRow = el('div', 'pj-lead-row');
  leadEl.parentNode.insertBefore(leadRow, leadEl);
  leadRow.append(leadEl, toggle);
  setView(view);

  /* ---------- listahan ---------- */
  var info = {};
  Array.prototype.forEach.call(work.children, function (group) {
    var copy = group.cloneNode(true);
    var more = copy.querySelector('.more-btn');
    if (more) more.remove();
    var originals = group.querySelectorAll('.row');
    var rows = copy.querySelectorAll('.row');
    var links = [];
    Array.prototype.forEach.call(rows, function (row, i) {
      var title = row.querySelector('.row-title').firstChild.textContent.trim();
      var key = slug(title);
      var thumb = row.querySelector('img.thumb');
      var custom = DATA[key] && DATA[key].thumb;
      if (custom) {
        var pic = el('img', 'thumb');
        pic.alt = '';
        pic.src = custom;
        row.querySelector('.thumb').replaceWith(pic);
        thumb = pic;
      }
      var sub = row.querySelector('.row-sub'), tag = row.querySelector('.row-tag');
      info[key] = {
        title: title,
        sub: sub ? sub.textContent : '',
        tag: tag ? tag.textContent : '',
        thumb: thumb ? thumb.getAttribute('src') : '',
        href: /^https?:/.test(row.getAttribute('href') || '') ? row.getAttribute('href') : ''
      };
      if (!firstKey) {
        firstKey = key;
        info[key].video = FIRST_VIDEO;
        var vid = el('img', 'thumb pj-full');
        vid.alt = '';
        vid.src = FIRST_THUMB;
        var oldThumb = row.querySelector('.thumb');
        if (oldThumb) oldThumb.replaceWith(vid); else row.insertBefore(vid, row.firstChild);
      }

      var link = el('a', 'row');
      link.href = '#projects/' + key;
      while (row.firstChild) link.appendChild(row.firstChild);
      row.replaceWith(link);
      links.push(link);

      /* sa home page, buksan din ang project page pag kinlick */
      var home = originals[i];
      if (!home.hasAttribute('href')) { home.tabIndex = 0; home.setAttribute('role', 'link'); }
      else { home.setAttribute('href', '#projects/' + key); home.removeAttribute('target'); }
      home.addEventListener('click', function (e) { e.preventDefault(); location.hash = 'projects/' + key; });
      home.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !home.href) location.hash = 'projects/' + key; });
    });

    /* ilagay ang lahat ng rows sa isang grid wrapper */
    if (links.length) {
      var grid = el('div', 'pj-grid');
      links[0].parentNode.insertBefore(grid, links[0]);
      links.forEach(function (l) { grid.appendChild(l); });
    }

    var count = copy.querySelector('.count');
    if (count) count.textContent = (rows.length < 10 ? '0' : '') + rows.length;
    page.appendChild(copy);
  });
  column.insertBefore(page, column.querySelector('.footer'));

  /* ---------- isang project ---------- */
  var detail = el('div', 'pj-page stack-v');
  detail.hidden = true;
  column.insertBefore(detail, column.querySelector('.footer'));

  function section(parent, label, body) {
    var s = el('section', 'stack-v gap-16');
    s.append(el('h2', 'label', label), body);
    parent.appendChild(s);
  }
  function bullets(items) {
    var ul = el('ul', 'bullets');
    items.forEach(function (t) { ul.appendChild(el('li', '', t)); });
    return ul;
  }
  function gallery(files, key, title, note) {
    var box = el('div', 'gallery');
    var track = el('div', 'carousel');
    files.forEach(function (src, i) {
      if (/\.(mp4|webm)$/i.test(src)) {
        var wrap = el('div', 'shot pj-vid');
        var vid = video(src, '');
        vid.controls = false;
        vid.setAttribute('disablepictureinpicture', '');
        var fs = el('button', 'pj-fs');
        fs.type = 'button';
        fs.title = 'Fullscreen';
        fs.setAttribute('aria-label', 'Fullscreen');
        fs.innerHTML = icon('M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4');
        fs.addEventListener('click', function () {
          if (vid.requestFullscreen) vid.requestFullscreen();
          else if (vid.webkitRequestFullscreen) vid.webkitRequestFullscreen();
          else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen(); /* iOS Safari */
        });
        /* sa loob ng fullscreen, ilabas ang controls para may play/pause at exit */
        var fsChange = function () {
          var on = document.fullscreenElement === vid || document.webkitFullscreenElement === vid;
          vid.controls = on;
        };
        document.addEventListener('fullscreenchange', fsChange);
        document.addEventListener('webkitfullscreenchange', fsChange);
        wrap.append(vid, fs);
        track.appendChild(wrap);
        return;
      }
      var img = el('img', 'shot');
      img.src = src;
      img.alt = title + ' screenshot ' + (i + 1);
      track.appendChild(img);
    });
    box.appendChild(track);
    if (files.length > 1) {
      var nav = el('div', 'carousel-nav');
      var count = el('span', 'count');
      var prev = el('button', 'foot-btn'), next = el('button', 'foot-btn');
      prev.type = next.type = 'button';
      prev.setAttribute('aria-label', 'Previous');
      next.setAttribute('aria-label', 'Next');
      prev.innerHTML = icon('M13 8H3M7 4L3 8l4 4');
      next.innerHTML = icon('M3 8h10M9 4l4 4-4 4');
      var step = function () { return track.clientWidth + 12; };
      var update = function () {
        var i = step() > 12 ? Math.round(track.scrollLeft / step()) : 0;
        count.textContent = (i + 1) + ' / ' + files.length;
        prev.disabled = i === 0;
        next.disabled = i === files.length - 1;
      };
      prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
      next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
      track.addEventListener('scroll', update);
      update();
      nav.append(count, prev, next);
      box.appendChild(nav);
    }
    if (note) box.appendChild(el('p', 'shot-note', note));
    return box;
  }

  function show(key) {
    var p = info[key], d = DATA[key] || {};
    detail.textContent = '';

    var head = el('header', 'stack-v gap-24');
    var back = el('a', 'back');
    back.href = '#projects';
    back.innerHTML = icon('M13 8H3M7 4L3 8l4 4') + 'Projects';
    head.append(back, el('h1', 'page-title', p.title), el('p', 'lead', p.sub));
    detail.appendChild(head);

    var body = el('div', 'stack-v gap-56');
    var top = el('div', 'stack-v gap-40');

    var client = d.client || { name: p.title, meta: p.tag };
    var bar = el('div', 'client');
    if (client.logo) { var logo = el('img'); logo.src = client.logo; logo.alt = ''; bar.appendChild(logo); }
    var who = el('span', 'row-body');
    who.append(el('span', 'row-title', client.name), el('span', 'row-sub', client.meta));
    bar.appendChild(who);
    var url = d.visit || p.href || 'https://example.com'; /* TEMP PREVIEW: burahin ang "|| 'https://example.com'" pag tapos */
    if (url) {
      var visit = el('a', 'pj-visit', 'Visit website');
      visit.href = url; visit.target = '_blank'; visit.rel = 'noreferrer';
      visit.insertAdjacentHTML('beforeend', icon('M5 11l6-6M6 5h5v5'));
      bar.appendChild(visit);
    }
    top.appendChild(bar);

    var files = (d.images || []).map(function (f) { return 'images/projects/' + key + '/' + f; });
    if (!files.length && p.thumb && !p.video) files = [p.thumb];
    if (p.video) files.unshift(p.video);
    if (files.length) top.appendChild(gallery(files, key, p.title, d.note));
    body.appendChild(top);

    if (d.overview) {
      var text = el('div', 'stack-v gap-16');
      d.overview.forEach(function (t) { text.appendChild(el('p', 'lead', t)); });
      section(body, 'Overview', text);
    }
    if (d.features) section(body, 'Features', bullets(d.features));
    if (d.highlights) section(body, 'Highlights', bullets(d.highlights));
    if (d.builtWith) {
      var list = el('div', 'stack-v');
      Object.keys(d.builtWith).forEach(function (k) {
        var row = el('div', 'kv');
        row.append(el('span', '', k), el('span', '', d.builtWith[k]));
        list.appendChild(row);
      });
      section(body, 'Built with', list);
    }
    detail.appendChild(body);
  }

  var shown = false;
  function render() {
    var key = location.hash.indexOf('#projects/') === 0 ? location.hash.slice(10) : '';
    var one = Object.prototype.hasOwnProperty.call(info, key);
    var list = !one && location.hash.indexOf('#projects') === 0;
    var active = one || list;
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && c !== detail && !c.classList.contains('footer')) c.classList.toggle('pj-hide', active);
    });
    page.hidden = !list;
    detail.hidden = !one;
    if (one) show(key); else detail.textContent = '';
    if (active) navLink.setAttribute('aria-current', 'page'); else navLink.removeAttribute('aria-current');
    if (active) {
      scrollTo(0, 0);
    } else if (shown) {
      var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView(); else scrollTo(0, 0);
    }
    shown = active;
  }
  addEventListener('hashchange', render);
  navLink.addEventListener('click', function () {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  });
  render();
})();