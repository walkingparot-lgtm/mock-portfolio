/* Blog page: gitna lang ang pinapalitan. Hindi ginagalaw ang laman ng sidebar.
   Ang laman ng bawat blog post ay nasa blog-data.js.
   Pagkakasunod: main.js, blog-data.js, blog.js */
(function () {
  'use strict';

  /* bagong post: nauuna sa listahan, kasama pa rin ang mga nasa blog-data.js */
  var DATA = Object.assign({
    'first-hackathon-heartbreak': {
      title: 'My First Hackathon Broke My Heart',
      date: 'December 13, 2026',
      tag: 'Hackathon',
      summary: 'I came in with a big idea and high hopes. I left without a win, but not empty-handed.',
      content: [
        'I walked into my first hackathon thinking we had a real shot. We had an idea we loved, a lot of energy, and very little sense of how fast the hours would disappear.',
        'At first, everything felt possible. We planned features, split the tasks, and imagined how good the demo would look. Then the bugs showed up. Things that worked a minute ago suddenly didn’t, and our long list of features kept getting shorter.',
        'Still, we kept going. By the time we presented, I was tired, nervous, and strangely proud of what we had made. A part of me really believed they would call our name.',
        'They didn’t. It hurt more than I expected, because it wasn’t just a project anymore. I had put my time, sleep, and hope into it.',
        'Looking back, I learned to start small, get one feature working first, and practice the demo before the last minute. I also learned that losing doesn’t erase what you built.',
        'My first hackathon broke my heart a little. I’d still join another one.'
      ]
    }
  }, window.BLOGS || {});

  var column = document.querySelector('.main .column');
  var navLink = Array.prototype.filter.call(document.querySelectorAll('.sidebar .nav-link'), function (a) {
    return a.textContent.trim() === 'Blog';
  })[0];
  if (!column || !navLink) return;
  navLink.setAttribute('href', '#blog');

  var style = document.createElement('style');
  style.textContent =
    '.column > .bl-hide{display:none!important}' +
    '.bl-page{gap:88px;min-width:0}' +
    '.bl-page[hidden]{display:none}' +
    '.bl-page .back{align-self:flex-start}' +
    '.bl-post{padding:20px 0;border-top:1px solid var(--line);display:flex;align-items:flex-start;gap:20px;cursor:pointer;text-decoration:none;color:inherit}' +
    '.bl-post:first-child{border-top:none;padding-top:0}' +
    '.bl-post:hover .bl-title{color:var(--ink)}' +
    '.bl-thumb{width:100px;height:76px;border-radius:10px;overflow:hidden;background:var(--tile);border:1px solid var(--line);flex-shrink:0;display:flex;align-items:center;justify-content:center}' +
    '.bl-thumb img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.bl-thumb-placeholder{width:32px;height:32px;opacity:.18}' +
    '.bl-right{display:flex;flex-direction:column;gap:4px;min-width:0}' +
    '.bl-meta{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)}' +
    '.bl-title{font-size:15px;font-weight:600;color:var(--ink-2);letter-spacing:-.01em;transition:color .15s;line-height:1.35}' +
    '.bl-summary{font-size:13px;color:var(--ink-body);line-height:1.55;margin-top:2px}' +
    '.bl-readtime{font-size:12px;color:var(--muted);margin-top:4px}' +
    '.bl-detail{gap:56px}' +
    '.bl-detail[hidden]{display:none}' +
    '.bl-hero{width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--line)}' +
    '.bl-hero img{width:100%;display:block;object-fit:cover}' +
    '.bl-body{display:flex;flex-direction:column;gap:16px}' +
    '.bl-body p{font-size:16px;color:var(--ink-body);line-height:1.75}' +
    '@media (max-width:900px){.bl-page{gap:56px}}';
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function icon(path) {
    return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
  }

  /* -------- list page -------- */
  var page = el('div', 'bl-page stack-v');
  page.hidden = true;

  var header = el('header', 'stack-v gap-24');
  var back = el('a', 'back');
  back.href = '#';
  back.innerHTML = icon('M13 8H3M7 4L3 8l4 4') + 'Home';
  var count = Object.keys(DATA).length;
  header.append(
    back,
    el('h1', 'page-title', 'Blog'),
    el('p', 'lead', 'Thoughts on building, learning, and working in public. ' + count + ' post' + (count !== 1 ? 's' : '') + '.')
  );
  page.appendChild(header);

  var list = el('section', 'stack-v');
  list.appendChild(el('h2', 'label', 'All posts'));

  var posts = el('div', 'stack-v');
  Object.keys(DATA).forEach(function (slug) {
    var d = DATA[slug];
    var post = el('a', 'bl-post');
    post.href = '#blog/' + slug;

    /* thumbnail */
    var thumb = el('div', 'bl-thumb');
    if (d.image) {
      var timg = el('img');
      timg.src = d.image;
      timg.alt = '';
      thumb.appendChild(timg);
    } else {
      thumb.innerHTML = '<svg class="bl-thumb-placeholder" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16v12H4zM4 20h16M9 20v-4M15 20v-4"/></svg>';
    }
    post.appendChild(thumb);

    /* right side */
    var right = el('div', 'bl-right');

    var meta = el('div', 'bl-meta');
    if (d.date) meta.appendChild(document.createTextNode(d.date));
    right.appendChild(meta);
    right.appendChild(el('span', 'bl-title', d.title || slug));
    if (d.summary) right.appendChild(el('p', 'bl-summary', d.summary));

    /* read time */
    var words = (d.content || []).join(' ').split(/\s+/).length;
    var mins = Math.max(1, Math.round(words / 200));
    right.appendChild(el('span', 'bl-readtime', 'Read · ' + mins + ' min'));

    post.appendChild(right);
    post.addEventListener('click', function (e) {
      e.preventDefault();
      location.hash = 'blog/' + slug;
    });
    posts.appendChild(post);
  });

  list.appendChild(posts);
  page.appendChild(list);
  column.insertBefore(page, column.querySelector('.footer'));

  /* -------- detail page -------- */
  var detail = el('div', 'bl-detail stack-v');
  detail.hidden = true;
  column.insertBefore(detail, column.querySelector('.footer'));

  function showPost(slug) {
    var d = DATA[slug];
    if (!d) return;
    detail.textContent = '';

    var dHead = el('header', 'stack-v gap-24');
    var dBack = el('a', 'back');
    dBack.href = '#blog';
    dBack.innerHTML = icon('M13 8H3M7 4L3 8l4 4') + 'Blog';

    var dMeta = el('div', 'bl-meta');
    if (d.date) dMeta.appendChild(document.createTextNode(d.date));
    if (d.tag) {
      if (d.date) dMeta.appendChild(document.createTextNode(' · '));
      dMeta.appendChild(el('span', 'bl-tag', d.tag));
    }

    dHead.append(dBack, dMeta, el('h1', 'page-title', d.title || slug));
    if (d.summary) dHead.appendChild(el('p', 'lead', d.summary));
    detail.appendChild(dHead);

    if (d.image) {
      var hero = el('div', 'bl-hero');
      var img = el('img');
      img.src = d.image;
      img.alt = d.title || '';
      hero.appendChild(img);
      detail.appendChild(hero);
    }

    if (d.content && d.content.length) {
      var body = el('div', 'bl-body');
      d.content.forEach(function (para) {
        body.appendChild(el('p', '', para));
      });
      detail.appendChild(body);
    }
  }

  /* -------- routing -------- */
  var shown = false;
  function render() {
    var slug = location.hash.indexOf('#blog/') === 0 ? location.hash.slice(6) : '';
    var one = slug && Object.prototype.hasOwnProperty.call(DATA, slug);
    var isList = !one && location.hash.indexOf('#blog') === 0;
    var active = one || isList;

    Array.prototype.forEach.call(column.children, function (c) {
      if (c !== page && c !== detail && !c.classList.contains('footer'))
        c.classList.toggle('bl-hide', active);
    });
    page.hidden = !isList;
    detail.hidden = !one;
    if (one) showPost(slug); else detail.textContent = '';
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