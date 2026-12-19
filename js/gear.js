/* Gear page: gitna lang ang pinapalitan. Hindi ginagalaw ang laman ng sidebar. */
(function () {
  'use strict';

  /* ===== DITO MAG-EDIT =====
     image: path ng picture, mas maganda kung PNG na transparent ang background
            (hal. 'images/gear/laptop.png'). Awtomatiko itong gagawing pixel/dithered,
            at lalabas ang totoong kulay pag hover. Pag walang image, icon ang lalabas. */
  var INTRO = 'The hardware I use every day.';

  var GEAR = [
    { title: 'Setup', items: [
      { name: 'Laptop',   detail: 'Model · specs',   image: '', icon: 'laptop' },
      { name: 'Monitor',  detail: 'Size · refresh rate', image: '', icon: 'monitor' },
      { name: 'Phone',    detail: 'Model · storage', image: '', icon: 'phone' },
      { name: 'Keyboard', detail: 'Model · switches', image: '', icon: 'keyboard' },
      { name: 'Mouse',    detail: 'Model',           image: '', icon: 'mouse' },
      { name: 'Headset',  detail: 'Model',           image: '', icon: 'headset' }
    ] }
    // Dagdag na section: , { title: 'Motorcycle', items: [ { name: '', detail: '', image: '' } ] }
  ];

  /* ========================= */

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('Gear') === 0;
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#gear');

  var style = document.createElement('style');
  style.textContent =
    '.column > .gr-hide{display:none!important}' +
    '.gr-page{gap:88px;min-width:0}' +
    '.gr-page[hidden]{display:none}' +
    '.gr-page .back{align-self:flex-start}' +
    '.gr-page .section-head{border-bottom:1px solid var(--line);padding-bottom:16px}' +
    '.gr-page .section-head .label{margin:0}' +
    '.gr-page .gear-image svg{width:56px;height:56px}' +
    '.gr-page .gear-card{min-width:0}' +
    '@media (max-width:900px){.gr-page{gap:56px}}';
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function line(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var ICONS = {
    laptop: line('<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M2.5 19h19"/>'),
    monitor: line('<rect x="2.5" y="4" width="19" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>'),
    phone: line('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
    keyboard: line('<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
    mouse: line('<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v4"/>'),
    headset: line('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>')
  };

  /* ---------- dithered na version ng picture ---------- */
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function dither(img) {
    var scale = Math.min(1, 180 / img.naturalWidth, 130 / img.naturalHeight);
    var w = Math.max(1, Math.round(img.naturalWidth * scale));
    var h = Math.max(1, Math.round(img.naturalHeight * scale));
    var cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    var c = cv.getContext('2d');
    c.drawImage(img, 0, 0, w, h);
    var data = c.getImageData(0, 0, w, h), d = data.data;
    for (var p = 0; p < w * h; p++) {
      var i = p * 4;
      var gray = d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114;
      var th = (BAYER[((p / w | 0) % 4) * 4 + (p % w) % 4] + .5) / 16;
      var level = Math.min(3, Math.floor(gray / 255 * 3 + th));
      d[i] = d[i + 1] = d[i + 2] = [14, 80, 160, 230][level];
      d[i + 3] = d[i + 3] > 127 ? 255 : 0;
    }
    c.putImageData(data, 0, 0);
    return cv.toDataURL();
  }

  function picture(item) {
    var box = el('div', 'gear-image');
    var fallback = ICONS[item.icon] || ICONS.laptop;
    if (!item.image) { box.innerHTML = fallback; return box; }
    var color = el('img', 'gear-color');
    var pixel = el('img');
    color.alt = '';
    pixel.alt = item.name;
    color.onload = function () {
      /* sa file:// bawal basahin ang pixels, kaya grayscale na lang */
      try { pixel.src = dither(color); }
      catch (e) { pixel.src = item.image; pixel.style.filter = 'grayscale(1) contrast(1.2)'; }
    };
    color.onerror = function () { box.innerHTML = fallback; };
    color.src = item.image;
    box.append(color, pixel);
    return box;
  }

  function section(title, items) {
    var s = el('section', 'stack-v gap-16');
    var head = el('div', 'section-head');
    head.append(el('h2', 'label', title), el('span', 'count', (items.length < 10 ? '0' : '') + items.length));
    var grid = el('div', 'gear-grid');
    items.forEach(function (item) {
      var card = el('div', 'gear-card');
      var text = el('div', 'gear-text');
      text.append(el('span', 'gear-name', item.name), el('span', 'gear-detail', item.detail));
      card.append(picture(item), text);
      grid.appendChild(card);
    });
    s.append(head, grid);
    return s;
  }

  /* ---------- page ---------- */
  var page = el('div', 'gr-page stack-v');
  page.hidden = true;
  page.innerHTML =
    '<header class="stack-v gap-24"><a class="back" href="#"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home</a>' +
    '<h1 class="page-title">Gear</h1><p class="lead"></p></header>';
  page.querySelector('.lead').textContent = INTRO;
  GEAR.forEach(function (g) { page.appendChild(section(g.title, g.items)); });

  column.insertBefore(page, column.querySelector('.footer'));

  /* ---------- routing ---------- */
  var shown = false;
  function render() {
    var show = location.hash === '#gear';
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && !c.classList.contains('footer')) c.classList.toggle('gr-hide', show);
    });
    page.hidden = !show;
    if (show) navLink.setAttribute('aria-current', 'page'); else navLink.removeAttribute('aria-current');
    if (show) {
      scrollTo(0, 0);
    } else if (shown) {
      var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView(); else scrollTo(0, 0);
    }
    shown = show;
  }
  addEventListener('hashchange', render);
  navLink.addEventListener('click', function () {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  });
  render();
})();