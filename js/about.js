/* About me view: photo card, music player card, favorite quote. Load with: <script src="js/about.js" defer></script> */
(function () {
  'use strict';

  /* ========== EDIT MO ITO ========== */
  var QUOTE = { text: 'Ilagay mo rito ang favorite quote mo.', by: 'Pangalan ng nagsabi' };

  var PHOTOS = [
    { key: 'people', label: 'People', src: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=800&h=800&fit=crop&auto=format&q=80' },
    { key: 'places', label: 'Places', src: 'https://images.unsplash.com/photo-1751380911319-565584c42467?w=800&h=800&fit=crop&auto=format&q=80' },
    { key: 'favorite', label: 'Favorite', src: 'https://images.unsplash.com/photo-1648762666517-51dfd840a4db?w=800&h=800&fit=crop&auto=format&q=80' },
    { key: 'pets', label: 'Pets', src: 'https://images.unsplash.com/photo-1711217012922-4cfe5e0257a5?w=800&h=800&fit=crop&auto=format&q=80' }
  ];

  /* Ang kanta mo. src = path ng mp3 (hal. 'audio/song.mp3') o direct link. art = cover image. */
  var SONG = {
    title: 'Sokkenai',
    artist: 'Radwimps',
    album: 'Anti Anti Generation',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    art: 'https://images.unsplash.com/photo-1751380911319-565584c42467?w=400&h=400&fit=crop&auto=format&q=80'
  };

  /* Status text ng music card */
  var STATUS_ON = 'Playing';
  var STATUS_OFF = 'Paused';

  /* Ilang segundo ang lalaktawan ng rewind / forward */
  var SKIP = 10;
  /* ================================= */

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('About me') === 0;
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#about');

  var svg = function (body, size) {
    size = size || 20;
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="currentColor" aria-hidden="true">' + body + '</svg>';
  };
  var ICON = {
    people: svg('<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2 19c0-3.5 3-6 7-6s7 2.500 7 6zM17 13c3 0 5 2 5 5h-4.500c0-2-.6-3.600-1.800-4.800z"/>'),
    places: svg('<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z"/>'),
    favorite: svg('<path d="M12 21S3 15.500 3 9a4.800 4.800 0 0 1 9-2.400A4.800 4.800 0 0 1 21 9c0 6.500-9 12-9 12z"/>'),
    pets: svg('<circle cx="5" cy="11" r="2.200"/><circle cx="9.500" cy="6.500" r="2.200"/><circle cx="14.500" cy="6.500" r="2.200"/><circle cx="19" cy="11" r="2.200"/><path d="M12 11c3 0 6 4.500 5 7-1 2-3 .5-5 .5s-4 1.500-5-.5c-1-2.500 2-7 5-7z"/>')
  };
  var PLAYER = {
    note: svg('<path d="M10 17V6.500L19 4.500V15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>', 22),
    back: svg('<path d="M11 6v12L2.500 12zM21 6v12l-8.500-6z"/>'),
    forward: svg('<path d="M13 6v12l8.500-6zM3 6v12l8.500-6z"/>'),
    play: svg('<path d="M7 4.500v15L20 12z"/>', 26),
    pause: svg('<path d="M6.500 4.500h4v15h-4zM13.500 4.500h4v15h-4z"/>', 26),
    volume: svg('<path d="M3 9.500v5h4l5 4.500V5L7 9.500z"/><path d="M15.500 8.500a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18.500 5.500a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    muted: svg('<path d="M3 9.500v5h4l5 4.500V5L7 9.500z"/><path d="M16 9.500l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')
  };

  var css = document.createElement('style');
  css.textContent = [
    '.about-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}',
    '.about-card{position:relative;aspect-ratio:1;border:1px solid var(--line);border-radius:22px;overflow:hidden;background:var(--surface);min-width:0}',
    '.about-photo{background:var(--tile)}',
    '.about-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s}',
    '.about-photo img.on{opacity:1}',
    '.about-tabs{position:absolute;left:14px;right:14px;bottom:14px;display:grid;grid-template-columns:repeat(4,1fr);padding:3px;border-radius:999px;background:#ffffff80;border:1px solid #fffc;backdrop-filter:blur(10px)}',
    '.about-tabs button{display:flex;justify-content:center;align-items:center;height:38px;border:0;border-radius:999px;background:0 0;color:#6e6e73;cursor:pointer}',
    '.about-tabs button[aria-pressed=true]{background:#fff;color:#111113}',
    '.about-tabs button[data-key=favorite][aria-pressed=true]{color:#ff5a6e}',
    /* Music card */
    '.about-card.sp{display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:20px}',
    '.sp-top{display:flex;justify-content:space-between;align-items:center}',
    '.sp-state{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;opacity:.75}',
    '.sp-eq{display:flex;align-items:flex-end;gap:2px;height:12px}',
    '.sp-eq i{width:3px;height:3px;border-radius:2px;background:currentColor;opacity:.45}',
    '.sp.on .sp-state{opacity:1}',
    '.sp.on .sp-eq i{background:currentColor;opacity:1;animation:sp-eq .9s ease-in-out infinite alternate}',
    '.sp.on .sp-eq i:nth-child(2){animation-delay:-.6s}',
    '.sp.on .sp-eq i:nth-child(3){animation-delay:-.3s}',
    '.sp-badge{display:flex;justify-content:center;align-items:center;width:36px;height:36px;border-radius:10px;background:#111113;color:#fff;flex:none}',
    '.sp-art{flex:none;width:clamp(84px,32%,170px);aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--tile)}',
    '.sp-art img{width:100%;height:100%;object-fit:cover;display:block}',
    '.sp-info{min-width:0}',
    '.sp-song,.sp-by{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.sp-song{font-size:18px;font-weight:600}',
    '.sp-by{font-size:14px;opacity:.6;margin-top:2px}',
    '.sp-controls{display:flex;align-items:center;height:48px;flex:none;border:1px solid var(--line);border-radius:999px;padding:0 6px}',
    '.sp-ctl{flex:1;display:flex;justify-content:center;align-items:center;height:100%;padding:0;border:0;border-radius:999px;background:0 0;color:inherit;opacity:.45;cursor:pointer;transition:opacity .2s}',
    '.sp-ctl:hover{opacity:.85}',
    '.sp-ctl.sp-play{opacity:.6}',
    '.sp-ctl:focus-visible{outline:2px solid currentColor;outline-offset:-2px}',
    '@keyframes sp-eq{to{height:12px}}',
    /* page */
    '.column > .ab-hide{display:none!important}',
    '.ab-page{gap:88px;min-width:0}',
    '.ab-page[hidden]{display:none}',
    '.ab-page .back,.about-touch{align-self:flex-start}',
    '.about-quote{margin:0}',
    '@media (max-width:900px){.ab-page{gap:56px}}',
    '@media (max-width:600px){.about-grid{grid-template-columns:1fr}}',
    '@media (prefers-reduced-motion:reduce){.about-card *{transition:none!important;animation:none!important}.sp.on .sp-eq i{height:10px}}'
  ].join('');
  document.head.appendChild(css);

  var view = document.createElement('div');
  view.className = 'ab-page stack-v';
  view.hidden = true;
  view.innerHTML =
    /* 1. title */
    '<header class="stack-v gap-24">' +
      '<a class="back" href="#"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home</a>' +
      '<h1 class="page-title">About me</h1>' +
    '</header>' +
    /* 2. images at music player */
    '<section>' +
    '<div class="about-grid">' +
      '<div class="about-card about-photo"><div class="about-tabs">' +
        PHOTOS.map(function (p, i) {
          return '<button type="button" data-key="' + p.key + '" aria-label="' + p.label + '" aria-pressed="' + (i === 0) + '">' + ICON[p.key] + '</button>';
        }).join('') +
      '</div></div>' +
      '<div class="about-card sp">' +
        '<div class="sp-top">' +
          '<span class="sp-state" aria-live="polite"><span class="sp-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="sp-status"></span></span>' +
          '<span class="sp-badge" aria-hidden="true">' + PLAYER.note + '</span>' +
        '</div>' +
        '<div class="sp-art"></div>' +
        '<div class="sp-info"><div class="sp-song"></div><div class="sp-by"></div></div>' +
        '<div class="sp-controls">' +
          '<button type="button" class="sp-ctl sp-back" aria-label="Back ' + SKIP + ' seconds">' + PLAYER.back + '</button>' +
          '<button type="button" class="sp-ctl sp-play" aria-label="Play"></button>' +
          '<button type="button" class="sp-ctl sp-fwd" aria-label="Forward ' + SKIP + ' seconds">' + PLAYER.forward + '</button>' +
          '<button type="button" class="sp-ctl sp-vol" aria-label="Mute" aria-pressed="false">' + PLAYER.volume + '</button>' +
        '</div>' +
      '</div>' +
    '</div></section>' +
    /* 3. name at description */
    '<section class="stack-v gap-24">' +
      '<div class="stack-v"><span class="identity-name">Rave Calangi</span><span class="identity-role">Software Developer</span></div>' +
      '<div class="about-bio stack-v gap-16"></div>' +
      '<button type="button" popovertarget="contact" class="btn btn-light about-touch">Get in touch</button>' +
    '</section>' +
    /* 4. quote, dulong dulo */
    '<blockquote class="about-quote stack-v gap-8"><p class="lead"></p><footer class="count"></footer></blockquote>';

  /* Kinokopya ang bio mula sa home */
  document.querySelectorAll('#bio .lead').forEach(function (p) {
    view.querySelector('.about-bio').appendChild(p.cloneNode(true));
  });
  view.querySelector('.about-touch').addEventListener('click', function () {
    var c = document.getElementById('contact');
    if (c) c.removeAttribute('data-anchored');
  });
  column.insertBefore(view, column.querySelector(':scope > .footer'));

  var $ = function (s) { return view.querySelector(s); };
  $('.about-quote p').textContent = '“' + QUOTE.text + '”';
  $('.about-quote footer').textContent = QUOTE.by;

  /* Photos: kapag wala pa ang file, tile lang ang lalabas */
  var photo = $('.about-photo');
  var imgs = PHOTOS.map(function (p, i) {
    var img = new Image();
    img.alt = p.label;
    if (!i) img.className = 'on';
    img.onerror = function () { img.hidden = true; };
    img.src = p.src;
    photo.insertBefore(img, photo.firstChild);
    return img;
  });
  view.querySelectorAll('.about-tabs button').forEach(function (btn, i, all) {
    btn.addEventListener('click', function () {
      all.forEach(function (b, j) {
        b.setAttribute('aria-pressed', i === j);
        imgs[j].classList.toggle('on', i === j);
      });
    });
  });

  /* ---------- Music player ---------- */
  var sp = $('.sp');
  var playBtn = $('.sp-play');
  var volBtn = $('.sp-vol');

  $('.sp-song').textContent = SONG.title;
  $('.sp-by').textContent = [SONG.artist, SONG.album].filter(Boolean).join(' — ');

  if (SONG.art) {
    var cover = new Image();
    cover.alt = '';
    cover.onerror = function () { cover.remove(); };
    cover.src = SONG.art;
    $('.sp-art').appendChild(cover);
  }

  var audio = new Audio();
  audio.loop = true;
  audio.preload = 'metadata';
  if (SONG.src) audio.src = SONG.src;

  function render(on) {
    sp.classList.toggle('on', on);
    $('.sp-status').textContent = on ? STATUS_ON : STATUS_OFF;
    playBtn.innerHTML = on ? PLAYER.pause : PLAYER.play;
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
  }

  function renderVolume() {
    volBtn.innerHTML = audio.muted ? PLAYER.muted : PLAYER.volume;
    volBtn.setAttribute('aria-pressed', audio.muted);
    volBtn.setAttribute('aria-label', audio.muted ? 'Unmute' : 'Mute');
  }

  audio.addEventListener('play', function () { render(true); });
  audio.addEventListener('pause', function () { render(false); });
  audio.addEventListener('error', function () { render(false); });
  audio.addEventListener('volumechange', renderVolume);

  playBtn.addEventListener('click', function () {
    if (audio.paused) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () { render(false); });
    } else {
      audio.pause();
    }
  });
  $('.sp-back').addEventListener('click', function () {
    audio.currentTime = Math.max(0, audio.currentTime - SKIP);
  });
  $('.sp-fwd').addEventListener('click', function () {
    var t = audio.currentTime + SKIP;
    audio.currentTime = isFinite(audio.duration) ? Math.min(t, audio.duration - 0.25) : t;
  });
  volBtn.addEventListener('click', function () {
    audio.muted = !audio.muted;
  });

  render(false);
  renderVolume();

  /* ---------- Show / hide (kapareho ng experience.js) ---------- */
  var shown = false;
  function route() {
    var show = location.hash === '#about';
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== view && !c.classList.contains('footer')) c.classList.toggle('ab-hide', show);
    });
    view.hidden = !show;
    if (show) {
      navLink.setAttribute('aria-current', 'page');
      scrollTo(0, 0);
    } else {
      navLink.removeAttribute('aria-current');
      audio.pause(); /* titigil ang music kapag umalis sa About */
      if (shown) {
        var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView(); else scrollTo(0, 0);
      }
    }
    shown = show;
  }
  addEventListener('hashchange', route);
  navLink.addEventListener('click', function () {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  });
  route();
})();