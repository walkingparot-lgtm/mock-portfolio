/* AI chatbot widget. Vanilla JS, gamit ang CSS variables ng style.css. */
(function () {
  'use strict';

  var style = document.createElement('style');
  style.textContent =
    // parehong frame at slide animation ng kaliwang sidebar
    '.cb{position:fixed;right:12px;bottom:12px;height:min(460px,100dvh - 24px);z-index:40;width:min(360px,100vw - 24px);padding:5px;border-radius:26px;border:1px solid var(--lightningcss-light,#e2e2de)var(--lightningcss-dark,#232327);background:var(--grain),linear-gradient(var(--lightningcss-light,#f3f3f1)var(--lightningcss-dark,#151518),var(--lightningcss-light,#ecece9)var(--lightningcss-dark,#111114));box-shadow:inset 0 1px 0 var(--highlight),0 1px 2px #1111130d,0 18px 40px #11111317;transform:translateX(110%);visibility:hidden;transition:transform .22s,visibility 0s .22s}' +
    '.cb.is-open{transform:none;visibility:visible;transition:transform .22s}' +
    '.cb .sidebar-panel{padding:14px 12px 0;gap:10px}' +
    '.cb-log{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--line-strong) transparent}' +
    '@media (max-width:900px){.cb{right:10px;bottom:10px}}' +
    '@media (prefers-reduced-motion:reduce){.cb,.cb.is-open{transition:none}}' +
    '.cb-msg{max-width:85%;padding:9px 13px;border-radius:14px;font-size:14px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}' +
    '.cb-bot{align-self:flex-start;background:var(--tile)}' +
    '.cb-user{align-self:flex-end;background:var(--ink);color:var(--bg)}' +
    '.cb-form{display:flex;gap:6px;margin:0 -12px;padding:12px;border-top:1px solid var(--line)}' +
    '.cb-form .input{flex:1;min-width:0;padding:0 10px}.cb-form .btn{padding:0 14px}';
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.innerHTML =
    '<aside class="cb" id="cb" aria-label="Chat"><div class="sidebar-panel">' +
      '<div class="sidebar-top"><span class="sidebar-name">Chat</span>' +
      '<button type="button" class="icon-btn cb-close" aria-label="Close chat"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="14" height="12" rx="2.5"></rect><path d="M12 4v12"></path></svg></button></div>' +
      '<div class="cb-log" aria-live="polite"></div>' +
      '<form class="cb-form"><input class="input" maxlength="500" placeholder="Ask me" aria-label="Your question" autocomplete="off">' +
      '<button class="btn btn-dark">Send</button></form>' +
    '</div></aside>';
  document.body.appendChild(root);

  var panel = root.querySelector('.cb');

  // Chat item sa sidebar, huli sa listahan (pagkatapos ng Resources)
  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'nav-link';
  toggle.setAttribute('aria-controls', 'cb');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5a5.5 5.5 0 1 1-2.700 10.3L2.5 13.5l.7-2.800A5.500 5.500 0 0 1 8 2.500z"></path></svg>Chat';
  var links = document.querySelectorAll('.sidebar .nav-link');
  links[links.length - 1].parentNode.appendChild(toggle);
  var log = root.querySelector('.cb-log');
  var form = root.querySelector('form');
  var input = form.querySelector('input');
  var send = form.querySelector('button');

  function add(who, text) {
    var el = document.createElement('div');
    el.className = 'cb-msg cb-' + who;
    el.textContent = text; // textContent para iwas XSS
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    if (open) input.focus();
  }
  toggle.addEventListener('click', function () {
    // sa mobile, isara muna ang sidebar drawer
    if (matchMedia('(max-width: 900px)').matches) document.querySelector('.sidebar-collapse').click();
    setOpen(!panel.classList.contains('is-open'));
  });
  root.querySelector('.cb-close').addEventListener('click', function () { setOpen(false); });
  panel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setOpen(false); toggle.focus(); }
  });

  add('bot', 'Hi! Ask me about projects, skills, or experience.');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text || send.disabled) return;
    input.value = '';
    send.disabled = true;
    add('user', text);
    var bubble = add('bot', 'Typing…');

    // Pansamantalang sagot. Dito ikakabit ang AI sa susunod.
    setTimeout(function () {
      bubble.textContent = 'Demo pa lang ito, wala pang AI. For now, use the Contact button.';
      send.disabled = false;
      log.scrollTop = log.scrollHeight;
    }, 600);
  });
})();