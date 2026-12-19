/* Resources page: gitna lang ang pinapalitan. Hindi ginagalaw ang laman ng sidebar. */
(function () {
  'use strict';

  /* ===== DITO MAG-EDIT =====
     name:  pamagat
     sub:   maliit na text sa ilalim (optional)
     href:  link o path ng file (optional). Pag walang href, hindi clickable.
     tag:   text sa kanan, hal. 'Download' o 'View files'. Pag wala, arrow ang lalabas.
     logo:  path ng image (optional). Pag wala, unang letra ng name ang lalabas. */
  var INTRO = "Templates, tools and guides I've found useful, collected in one place.";

  var GROUPS = [
    { title: 'Tools I use', icons: true, items: [
      { name: 'Claude Code', sub: 'AI-assisted development', href: '', logo: '' },
      { name: 'Codex',       sub: 'AI-assisted development', href: '', logo: '' },
      { name: 'Cursor',      sub: 'Code editor', href: '', logo: '' },
      { name: 'Figma',       sub: 'For designing', href: '', logo: '' }
    ] },
    { title: 'Skills I use', items: [
      { name: 'Skill name', sub: 'Maikling description', href: '', tag: 'Download' },
      { name: 'Skill name', sub: 'Maikling description', href: '', tag: 'Download' }
    ] },
    { title: 'Templates & guides', items: [
      { name: 'Template name', sub: 'Ano ang laman nito', href: '', tag: 'View files' },
      { name: 'Guide name',    sub: 'Ano ang laman nito', href: '', tag: 'View files' }
    ] },
    { title: 'Informative channels', icons: true, round: true, items: [
      { name: 'Channel name', href: '', logo: '' },
      { name: 'Channel name', href: '', logo: '' },
      { name: 'Channel name', href: '', logo: '' }
    ] }
  ];
  /* ========================= */

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('Resources') === 0;
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#resources');

  var style = document.createElement('style');
  style.textContent =
    '.column > .rs-hide{display:none!important}' +
    '.rs-page{gap:88px;min-width:0}' +
    '.rs-page[hidden]{display:none}' +
    '.rs-page .back{align-self:flex-start}' +
    '.rs-page .label{margin:0}' +
    '.rs-page .row{min-height:72px;padding:14px 0}' +
    '.rs-page .row-body{overflow-wrap:anywhere}' +
    '.rs-logo{width:32px;height:32px;border-radius:8px;background:var(--tile);color:var(--muted);display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;font-size:14px;font-weight:600}' +
    '.rs-logo.is-round{border-radius:50%}' +
    '.rs-logo img{width:100%;height:100%;object-fit:cover}' +
    '.rs-arrow{color:var(--faint);flex-shrink:0}' +
    '@media (max-width:900px){.rs-page{gap:56px}}';
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  var page = el('div', 'rs-page stack-v');
  page.hidden = true;
  page.innerHTML =
    '<header class="stack-v gap-24"><a class="back" href="#"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home</a>' +
    '<h1 class="page-title">Resources</h1><p class="lead"></p></header>';
  page.querySelector('.lead').textContent = INTRO;

  GROUPS.forEach(function (g) {
    var section = el('section', 'stack-v gap-16');
    var list = el('div', 'stack-v');
    g.items.forEach(function (item) {
      var row = el(item.href ? 'a' : 'div', 'row');
      if (item.href) {
        row.href = item.href;
        if (/^https?:/.test(item.href)) { row.target = '_blank'; row.rel = 'noreferrer'; }
        else row.setAttribute('download', '');
      }
      if (g.icons) {
        var logo = el('span', 'rs-logo' + (g.round ? ' is-round' : ''));
        if (item.logo) { var img = el('img'); img.src = item.logo; img.alt = ''; logo.appendChild(img); }
        else logo.textContent = item.name.charAt(0);
        row.appendChild(logo);
      }
      var body = el('span', 'row-body');
      body.appendChild(el('span', 'row-title', item.name));
      if (item.sub) body.appendChild(el('span', 'row-sub', item.sub));
      row.appendChild(body);
      if (item.tag) row.appendChild(el('span', 'row-tag', item.tag));
      else if (item.href) row.insertAdjacentHTML('beforeend', '<svg class="rs-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>');
      list.appendChild(row);
    });
    section.append(el('h2', 'label', g.title), list);
    page.appendChild(section);
  });
  column.insertBefore(page, column.querySelector('.footer'));

  var shown = false;
  function render() {
    var show = location.hash === '#resources';
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && !c.classList.contains('footer')) c.classList.toggle('rs-hide', show);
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