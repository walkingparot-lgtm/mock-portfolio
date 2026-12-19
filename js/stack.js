/* Stack page: gitna lang ang pinapalitan. Hindi ginagalaw ang laman ng sidebar. */
(function () {
  'use strict';

  /* ===== DITO MAG-EDIT ===== */
  var STACK = [
    {
      category: 'Frontend',
      items: ['HTML5','CSS3','JavaScript','TypeScript','React','Next.js','Tailwind CSS','Vite','jQuery','AJAX']
    },
    {
      category: 'Backend',
      items: ['Node.js','Express.js','Python','Java','PHP']
    },
    {
      category: 'Database & Backend Services',
      items: ['MySQL','PostgreSQL','Supabase','Firebase']
    },
    {
      category: 'API & Web Technologies',
      items: ['REST API','JSON','API Integration','CORS','JWT','Authentication','OAuth','Multer','dotenv']
    },
    {
      category: 'Developer Tools',
      items: ['Git','GitHub','GitLab','Visual Studio Code','JetBrains','PyCharm','IntelliJ IDEA','Eclipse','Apache NetBeans','Visual Studio','XAMPP','Android Studio','npm','Command Line']
    },
    {
      category: 'Deployment & Hosting',
      items: ['Vercel','Netlify','Render','Railway']
    },
    {
      category: 'Design',
      items: ['Figma']
    },
    {
      category: 'AI & AI-Assisted Development',
      items: ['Cursor','GitHub Copilot','Kiro','Claude Code','Codex','OpenAI','Gemini','Grok']
    }
  ];
  /* ========================= */

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim().indexOf('Stack') === 0;
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#stack');

  var style = document.createElement('style');
  style.textContent =
    '.column > .sk-hide{display:none!important}' +
    '.sk-page{gap:88px;min-width:0}' +
    '.sk-page[hidden]{display:none}' +
    '.sk-page .back{align-self:flex-start}' +
    '.sk-section{gap:16px}' +
    '.sk-grid{display:flex;flex-wrap:wrap;gap:8px;padding-top:4px}' +
    '.sk-chip{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--ink);background:var(--tile);border:1px solid var(--line);border-radius:999px;padding:5px 12px;line-height:1}' +
    '@media (max-width:900px){.sk-page{gap:56px}}';
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  var page = el('div', 'sk-page stack-v');
  page.hidden = true;

  /* header */
  var header = el('header', 'stack-v gap-24');
  var back = el('a', 'back');
  back.href = '#';
  back.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Home';

  var total = STACK.reduce(function (sum, cat) { return sum + cat.items.length; }, 0);

  header.append(
    back,
    el('h1', 'page-title', 'Stack'),
    el('p', 'lead', 'Tools, frameworks, and platforms I use to build things. ' + total + ' in total.')
  );
  page.appendChild(header);

  /* categories */
  STACK.forEach(function (cat) {
    var section = el('section', 'stack-v sk-section');
    section.appendChild(el('h2', 'label', cat.category));

    var grid = el('div', 'sk-grid');
    cat.items.forEach(function (item) {
      var chip = el('span', 'sk-chip');
      chip.appendChild(document.createTextNode(item));
      grid.appendChild(chip);
    });

    section.appendChild(grid);
    page.appendChild(section);
  });

  column.insertBefore(page, column.querySelector('.footer'));

  var shown = false;
  function render() {
    var show = location.hash === '#stack';
    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && !c.classList.contains('footer')) c.classList.toggle('sk-hide', show);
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
