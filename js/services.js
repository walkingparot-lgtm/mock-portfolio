/* Services page: gitna lang ang pinapalitan. Hindi ginagalaw ang laman ng sidebar. */
(function () {
  'use strict';

  /* ===== DITO MAG-EDIT ===== */
  var SERVICES = [
    {
      title: 'Custom CRM Development',
      description: 'End-to-end CRM systems built around how your business actually runs — intake forms, pipelines, automations, and reporting, all in one platform.',
      price: 'Starting at $1,500 / ₱87,000',
      tags: ['Next.js', 'Convex', 'TypeScript'],
      available: true
    },
    {
      title: 'Full-Stack Web App',
      description: 'Production-ready web applications with auth, APIs, database, and deployment. Built to scale, designed for maintainability.',
      price: 'Starting at $2,000 / ₱116,000',
      tags: ['Next.js', 'React', 'Node.js'],
      available: true
    },
    {
      title: 'Third-Party Integrations',
      description: 'Connect your tools — Clio, Microsoft 365, RingCentral, GoHighLevel, Meta, Zoom, and more. Reliable, server-side integration with error handling and observability.',
      price: 'Starting at $800 / ₱46,400',
      tags: ['REST APIs', 'Webhooks', 'Node.js'],
      available: true
    },
    {
      title: 'Workflow Automation',
      description: 'Replace manual, repetitive work with automated systems. From simple triggers to complex multi-step workflows across your stack.',
      price: 'Starting at $500 / ₱29,000',
      tags: ['n8n', 'make.com', 'REST APIs'],
      available: true
    },
    {
      title: 'AI Chatbot Integration',
      description: 'Conversational AI for your website, Instagram, or Facebook — with grounded knowledge, lead qualification, safety guardrails, and human handoff.',
      price: 'Starting at $600 / ₱34,800',
      tags: ['OpenAI', 'Chatwoot', 'Meta API'],
      available: true
    }
  ];
  /* ========================= */

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('Services') === 0;
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#services');

  var style = document.createElement('style');
  style.textContent =
    '.column > .sv-hide{display:none!important}' +
    '.sv-page{gap:88px;min-width:0}' +
    '.sv-page[hidden]{display:none}' +
    '.sv-page .back{align-self:flex-start}' +
    '.sv-item{padding:24px;border:1px solid var(--line);border-radius:14px;background:var(--surface);display:flex;flex-direction:column;gap:12px}' +
    '.sv-item:hover{border-color:var(--line-strong)}' +
    '.sv-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap}' +
    '.sv-title{font-size:16px;font-weight:600;color:var(--ink);letter-spacing:-.01em}' +
    '.sv-price{font-size:13px;color:var(--muted);white-space:nowrap}' +
    '.sv-desc{font-size:14px;color:var(--ink-body);line-height:1.6}' +
    '.sv-tags{display:flex;flex-wrap:wrap;gap:6px}' +
    '.sv-tag{font-size:12px;color:var(--ink-2);background:var(--tile);border-radius:999px;padding:3px 10px}' +
    '.sv-dot{width:7px;height:7px;border-radius:50%;background:var(--green);flex-shrink:0;margin-top:2px}' +
    '.sv-cta{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:20px 24px;border-radius:14px;background:var(--tile);border:1px solid var(--line)}' +
    '.sv-cta-body{display:flex;flex-direction:column;gap:4px}' +
    '.sv-cta-title{font-size:15px;font-weight:600;color:var(--ink)}' +
    '.sv-cta-sub{font-size:13px;color:var(--muted)}' +
    '.sv-cta-btn{height:38px;padding:0 18px;font-size:14px}' +
    '@media (max-width:900px){.sv-page{gap:56px}}';
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  var page = el('div', 'sv-page stack-v');
  page.hidden = true;

  /* header */
  var header = el('header', 'stack-v gap-24');
  var back = el('a', 'back');
  back.href = '#';
  back.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home';
  header.append(
    back,
    el('h1', 'page-title', 'Services'),
    el('p', 'lead', 'Things I build for clients. Each project is scoped, priced, and owned end-to-end.')
  );
  page.appendChild(header);

  /* cta banner */
  var ctaBanner = el('div', 'sv-cta');
  ctaBanner.innerHTML =
    '<div class="sv-cta-body">' +
    '<span class="sv-cta-title">Ready to build something?</span>' +
    '<span class="sv-cta-sub">Tell me what you need and I\'ll get back to you within 24 hours.</span>' +
    '</div>' +
    '<button type="button" popovertarget="contact" class="btn btn-dark sv-cta-btn">Get in touch</button>';

  var section = el('section', 'stack-v gap-16');
  section.appendChild(el('h2', 'label', 'What I offer'));

  var list = el('div', 'stack-v gap-8');
  SERVICES.forEach(function (s) {
    var item = el('div', 'sv-item');

    var head = el('div', 'sv-head');
    head.append(el('span', 'sv-title', s.title), el('span', 'sv-price', s.price));

    var desc = el('p', 'sv-desc', s.description);

    var tags = el('div', 'sv-tags');
    s.tags.forEach(function (t) { tags.appendChild(el('span', 'sv-tag', t)); });

    var footer = el('div', '');
    footer.style.cssText = 'display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px';

    if (s.available) {
      var avail = el('span', 'sv-avail');
      avail.innerHTML = '<span class="sv-dot"></span>Available';
      footer.appendChild(avail);
    }

    var cta = el('button', 'btn btn-light', 'Get in touch');
    cta.type = 'button';
    cta.setAttribute('popovertarget', 'contact');
    cta.style.cssText = 'height:34px;font-size:13px;padding:0 14px';
    footer.appendChild(cta);

    item.append(head, desc, tags, footer);
    list.appendChild(item);
  });

  section.appendChild(list);
  page.appendChild(section);
  page.appendChild(ctaBanner);
  column.insertBefore(page, column.querySelector('.footer'));

  var shown = false;
  function render() {
    var show = location.hash === '#services';
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && !c.classList.contains('footer')) c.classList.toggle('sv-hide', show);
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
