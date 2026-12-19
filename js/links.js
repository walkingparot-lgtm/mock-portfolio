/* Links page: pinapalitan lang ang gitnang content. Hindi ginagalaw ang laman ng sidebar. */
(function () {
  'use strict';

  /* ===== DITO MAG-EDIT ng links mo =====
     icon: pangalan sa ICONS sa ibaba, o path ng sarili mong image (hal. 'images/discord.svg') */
  var GROUPS = [
    { title: 'Community', links: [
      { name: 'Discord', sub: 'Your community name', href: 'https://discord.gg/your-invite', icon: 'chat' },
      { name: 'Course Site', sub: 'your-site.com', href: 'https://your-site.com', icon: 'book' }
    ] },
    { title: 'Social', links: [
      { name: 'TikTok', sub: '@your_username', href: 'https://www.tiktok.com/@your_username', icon: 'tiktok' },
      { name: 'Instagram', sub: '@your_username', href: 'https://www.instagram.com/your_username', icon: 'camera' },
      { name: 'Facebook', href: 'https://www.facebook.com/your_username', icon: 'facebook' },
      { name: 'X', sub: '@your_username', href: 'https://x.com/your_username', icon: 'at' },
      { name: 'Threads', sub: '@your_username', href: 'https://www.threads.net/@your_username', icon: 'at' }
    ] },
    { title: 'Work', links: [
      { name: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username', icon: 'linkedin' },
      { name: 'GitHub', sub: '@your-username', href: 'https://github.com/your-username', icon: 'code' },
      { name: 'Email', sub: 'you@example.com', href: 'mailto:you@example.com', icon: 'mail' },
      { name: 'Resume', sub: 'PDF', href: 'resume.pdf', icon: 'file' }
    ] }
  ];

  function line(paths) {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var ICONS = {
    chat: line('<path d="M4 5h16v11H10l-5 4v-4H4z"/>'),
    book: line('<path d="M12 6C10 4.5 7 4 3 4v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>'),
    camera: line('<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>'),
    at: line('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),
    code: line('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'),
    mail: line('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>'),
    file: line('<path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6"/>')
  };
  /* Gamitin ang mga icon na nasa index.html mo na */
  [['tiktok', 'a.row[href*="tiktok.com"] svg'], ['facebook', 'a.row[href*="facebook.com"] svg'],
   ['linkedin', '.foot-btn[aria-label="LinkedIn"] svg']].forEach(function (p) {
    var el = document.querySelector(p[1]);
    if (el) { var c = el.cloneNode(true); c.setAttribute('width', 18); c.setAttribute('height', 18); ICONS[p[0]] = c.outerHTML; }
    else ICONS[p[0]] = ICONS.at;
  });

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('Links') === 0;
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#links');

  /* Fonts, laki at kulay ay galing sa css/style.css mo; ito lang ang wala roon */
  var style = document.createElement('style');
  style.textContent =
    '.column > .lk-hide{display:none!important}' +
    '.lk-page{gap:88px}' +
    '.lk-page[hidden]{display:none}' +
    '.lk-page .back{align-self:flex-start}' +
    '.lk-icon{width:40px;height:40px;border-radius:var(--radius);background:var(--tile);display:flex;align-items:center;justify-content:center;flex-shrink:0}' +
    '.lk-icon img{width:18px;height:18px}' +
    '.lk-page .row-body{overflow-wrap:anywhere}' +
    '.lk-arrow{color:var(--faint);flex-shrink:0}' +
    '@media (max-width:900px){.lk-page{gap:56px}}';
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  var page = el('div', 'lk-page stack-v');
  page.hidden = true;
  var head = el('header', 'stack-v gap-24');
  var back = el('a', 'back');
  back.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home';
  back.href = '#';
  head.append(back, el('h1', 'page-title', 'Links'), el('p', 'lead', 'Where to find me online.'));
  page.appendChild(head);

  GROUPS.forEach(function (g) {
    var section = el('section', 'stack-v gap-16');
    var list = el('div', 'stack-v');
    g.links.forEach(function (l) {
      var a = el('a', 'row');
      a.href = l.href;
      if (l.href.indexOf('mailto:') !== 0) { a.target = '_blank'; a.rel = 'noreferrer'; }
      var icon = el('span', 'lk-icon');
      if (ICONS[l.icon]) icon.innerHTML = ICONS[l.icon];
      else { var img = el('img'); img.src = l.icon; img.alt = ''; icon.appendChild(img); }
      var text = el('span', 'row-body');
      text.appendChild(el('span', 'row-title', l.name));
      if (l.sub) text.appendChild(el('span', 'row-sub', l.sub));
      a.append(icon, text);
      a.insertAdjacentHTML('beforeend', '<svg class="lk-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>');
      list.appendChild(a);
    });
    section.append(el('h2', 'label', g.title), list);
    page.appendChild(section);
  });
  column.insertBefore(page, column.querySelector('.footer'));

  var shown = false;
  function render() {
    var show = location.hash === '#links';
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && !c.classList.contains('footer')) c.classList.toggle('lk-hide', show);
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
  /* isara ang drawer sa mobile pag kinlick ang Links */
  navLink.addEventListener('click', function () {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  });
  render();
})();