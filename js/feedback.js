/* Feedback page: gitna lang ang pinapalitan. Hindi ginagalaw ang laman ng sidebar. */
(function () {
  'use strict';

  /* ===== DITO MAG-EDIT ===== */
  var EMAIL = 'you@example.com';   // dito mapupunta ang ipapadalang feedback
  var FEEDBACK = [
    {
      quote: 'Rave delivered exactly what we needed — a clean, fast intake system that actually fits how our team works. He asked the right questions upfront and didn\'t need handholding through the build.',
      name: 'James Holloway',
      role: 'Managing Partner, Holloway Legal Group',
      avatar: ''
    },
    {
      quote: 'What stood out was how quickly he understood our workflow. Most developers need weeks of back-and-forth. Rave had a working prototype in days and the final product was solid.',
      name: 'Sandra Reyes',
      role: 'Operations Director, Salinas Solar',
      avatar: ''
    },
    {
      quote: 'He built our iPad form site from scratch and integrated it straight into our CRM. The whole thing just works. We\'ve had zero issues since launch.',
      name: 'Mark Liu',
      role: 'Senior Attorney, JL Law Offices',
      avatar: ''
    },
    {
      quote: 'Took our messy automation stack and turned it into something maintainable. Code is clean, well-documented, and he actually explained every decision he made.',
      name: 'Tricia Fontaine',
      role: 'Founder, Fontaine Consulting',
      avatar: ''
    },
    {
      quote: 'I hired Rave to fix a broken integration and he ended up refactoring the whole thing properly. Went above what was asked without overcharging. Rare to find that.',
      name: 'Daniel Park',
      role: 'Product Lead, Taskbase',
      avatar: ''
    },
  ];

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('Feedback') === 0;
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#feedback');

  var style = document.createElement('style');
  style.textContent =
    '.column > .fb-hide{display:none!important}' +
    '.fb-page{gap:88px;min-width:0}' +
    '.fb-page[hidden]{display:none}' +
    '.fb-page .back{align-self:flex-start}' +
    '.fb-item{margin:0;padding:20px 0;border-top:1px solid var(--line)}' +
    '.fb-item blockquote{margin:0;font-size:15px;line-height:1.6;color:var(--ink-body)}' +
    '.fb-who{display:flex;align-items:center;gap:10px}' +
    '.fb-avatar{width:36px;height:36px;border-radius:50%;background:var(--tile);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:var(--muted);overflow:hidden}' +
    '.fb-avatar img{width:100%;height:100%;object-fit:cover}' +
    '.fb-form label{display:flex;flex-direction:column;gap:6px;color:var(--muted);font-size:13px;font-weight:500}' +
    '.fb-form .btn{align-self:flex-start;border:0}' +
    '@media (max-width:900px){.fb-page{gap:56px}}';
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  var page = el('div', 'fb-page stack-v');
  page.hidden = true;
  page.innerHTML =
    '<header class="stack-v gap-24"><a class="back" href="#"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home</a>' +
    '<h1 class="page-title">Feedback</h1><p class="lead">What people say about working with me.</p></header>';

  var wall = el('section', 'stack-v gap-16');
  wall.appendChild(el('h2', 'label', 'From people I\'ve worked with'));
  if (!FEEDBACK.length) wall.appendChild(el('p', 'placeholder', 'No feedback yet. Be the first to leave one.'));
  else {
    var list = el('div', 'stack-v');
    FEEDBACK.forEach(function (f) {
      var item = el('figure', 'fb-item stack-v gap-16');

      var who = el('figcaption', 'fb-who');
      var avatar = el('div', 'fb-avatar');
      if (f.avatar) {
        var img = document.createElement('img');
        img.src = f.avatar;
        img.alt = f.name;
        avatar.appendChild(img);
      } else {
        avatar.textContent = f.name.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
      }
      var info = el('div', 'stack-v');
      info.append(el('span', 'row-title', f.name), el('span', 'row-sub', f.role));
      who.append(avatar, info);

      item.append(who, el('blockquote', '', f.quote));
      list.appendChild(item);
    });
    wall.appendChild(list);
  }
  page.appendChild(wall);

  var send = el('section', 'stack-v gap-16');
  send.innerHTML =
    '<h2 class="label">Leave feedback</h2>' +
    '<form class="fb-form stack-v gap-16">' +
    '<label>Name<input class="input" name="name" required maxlength="100" autocomplete="name"></label>' +
    '<label>Message<textarea class="input" name="message" required maxlength="2000" rows="4"></textarea></label>' +
    '<button type="submit" class="btn btn-dark">Send</button>' +
    '</form>';
  send.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(e.target);
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Feedback from ' + f.get('name')) +
      '&body=' + encodeURIComponent(f.get('message') + '\n\n' + f.get('name'));
  });
  page.appendChild(send);
  column.insertBefore(page, column.querySelector('.footer'));

  var shown = false;
  function render() {
    var show = location.hash === '#feedback';
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && !c.classList.contains('footer')) c.classList.toggle('fb-hide', show);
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