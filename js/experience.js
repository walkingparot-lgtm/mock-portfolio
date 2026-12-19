/* Experience page: gitna lang ang pinapalitan. Hindi ginagalaw ang laman ng sidebar. */
(function () {
  'use strict';

  /* ===== DITO MAG-EDIT ===== */
  var OPEN_TO_WORK = true;

  var EXPERIENCE = [
    {
      title: 'Software Developer',
      type: 'Freelance',
      url: '',
      period: '2026 to Present',
      bullets: [
        'Build custom CRMs, web apps, and workflow systems for US law firms and other client businesses, owning implementation from architecture through deployment and handoff.',
        'Develop full-stack products with production integrations across Clio, Microsoft 365, RingCentral, GoHighLevel, Meta, Zoom, and Chatwoot.',
        'Design for reliability and security with authentication controls, server-side API boundaries, testing, observability, scheduled jobs, and durable integration workflows.',
        'Building open source projects and my own application Voogle.'
      ],
      stack: 'Next.js · React · TypeScript · Convex · Node.js · Vercel'
    },
    {
      title: 'Founder & Community Leader',
      type: 'AI Dev PH',
      url: '',
      period: '2026 to Present',
      bullets: [
        'Founded and lead a 1,400+ member Discord community of Filipino developers learning AI-native development, backed by a 7,000+ follower TikTok audience.',
        'Wrote and teach a 4-course, 16-lesson curriculum on course.marwieang.com covering AI workflow setup, building, deployment, and a from-scratch project build.',
        'Host free milestone webinars with up to 350+ live attendees, with advanced courses unlocked by a donation to the Angat Buhay Foundation, raising ₱7,000+ for charity so far.'
      ],
      stack: 'Community · Discord · TikTok · Teaching · AI-Native Development · Webinars'
    },
    {
      title: 'AI Automations Specialist',
      type: 'Freelance',
      url: '',
      period: '2024 to 2026',
      bullets: [
        'Automated cross-application business workflows with make.com, n8n, REST APIs, and webhooks, then moved projects to fully coded systems when they needed more flexibility and maintainability.',
        'Built AI chatbots for Instagram, Facebook, and the web with grounded knowledge, lead qualification, safety rules, and human handoff.'
      ],
      stack: 'make.com · n8n · Node.js · REST APIs · Webhooks · AI Chatbots'
    },
  ];

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('Experience') === 0;
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#experience');

  var style = document.createElement('style');
  style.textContent =
    '.column > .ex-hide{display:none!important}' +
    '.ex-page{gap:88px;min-width:0}' +
    '.ex-page[hidden]{display:none}' +
    '.ex-page .back{align-self:flex-start}' +
    '.ex-item{padding:20px 0;border-top:1px solid var(--line)}' +
    '.ex-item:first-child{border-top:none;padding-top:0}' +
    '.ex-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap}' +
    '.ex-url{font-size:13px;color:var(--muted);text-decoration:none;display:inline-flex;align-items:center;gap:4px}' +
    '.ex-url:hover{color:var(--ink)}' +
    '.ex-stack{font-size:13px;color:var(--muted);padding-top:4px}' +
    '@media (max-width:900px){.ex-page{gap:56px}}';
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  var page = el('div', 'ex-page stack-v');
  page.hidden = true;
  page.innerHTML =
    '<header class="stack-v gap-24">' +
    '<a class="back" href="#"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home</a>' +
    '<h1 class="page-title">Experience</h1>' +
    '<p class="lead">Where I\'ve worked, what I\'ve built, and how I got here.</p>' +
    '</header>';

  /* open to work pill */
  if (OPEN_TO_WORK) {
    var pill = el('div', 'open-pill');
    pill.innerHTML =
      '<span class="dot"></span>' +
      '<span class="row-title">Currently open to new work</span>' +
      '<button type="button" popovertarget="contact" class="btn btn-light">Contact me</button>';
    page.appendChild(pill);
  }

  /* experience list */
  var section = el('section', 'stack-v gap-16');
  section.appendChild(el('h2', 'label', 'Work history'));

  var list = el('div', 'stack-v');
  EXPERIENCE.forEach(function (e) {
    var item = el('div', 'ex-item stack-v gap-16');

    /* header row: title + period */
    var head = el('div', 'ex-head');
    var titleEl = el('span', 'row-title');
    titleEl.innerHTML = e.title + ' <span style="color:var(--muted)">· ' + e.type + '</span>';
    var period = el('span', 'count', e.period);
    head.append(titleEl, period);

    /* optional company url */
    if (e.url) {
      var link = el('a', 'ex-url');
      link.href = e.url;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.innerHTML = e.type +
        '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';
      head.append(link);
    }

    var ul = el('ul', 'bullets');
    e.bullets.forEach(function (b) { ul.appendChild(el('li', '', b)); });

    var stack = el('span', 'ex-stack', e.stack);

    item.append(head, ul, stack);
    list.appendChild(item);
  });

  section.appendChild(list);
  page.appendChild(section);
  column.insertBefore(page, column.querySelector('.footer'));

  var shown = false;
  function render() {
    var show = location.hash === '#experience';
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && !c.classList.contains('footer')) c.classList.toggle('ex-hide', show);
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
