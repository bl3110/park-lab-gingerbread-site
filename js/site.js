/*
 * Park Lab gingerbread site: how the page behaves.
 *
 * You should not need to edit this file to change names, photos, notebook
 * entries or the brain: those all live in js/content.js.
 *
 * What it does:
 *  - Builds the credits, the notebook and the brain from js/content.js
 *  - Credits photo slideshow (crossfade, progress bars, tap to skip, pause)
 *  - Auto-roll: scrolls the page itself, slowly, until the last credit.
 *    Any touch, wheel or key press hands control back to the visitor.
 *  - The brain: tap a part of the drawing (or use the arrows) to read about it
 *  - Credits | Notebook | Brain switch, "Read entry" links, full-screen photo viewer, Share
 */
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Small helpers
  // ---------------------------------------------------------------------------

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // el('p', { class: 'x', text: 'Hello' }, [children]) builds an element safely
  // (text is always set as text, never as HTML).
  function el(tag, props, children) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === undefined || v === null || v === false) return;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k === 'on') Object.keys(v).forEach(function (ev) { node.addEventListener(ev, v[ev]); });
        else node.setAttribute(k, v === true ? '' : String(v));
      });
    }
    (children || []).forEach(function (c) {
      if (c === undefined || c === null || c === false) return;
      node.append(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  var ICONS = {
    photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18 L10 12.5 L14 16 L16.5 13.8 L20 16.8"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20 C4.5 15.6 7.8 13.4 12 13.4 C16.2 13.4 19.5 15.6 19.5 20"/></svg>',
    stack: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="1.5" y="4" width="10" height="10" rx="1"/><path d="M4.5 1.5 H14.5 V11.5"/></svg>',
    replay: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8 A5.5 5.5 0 1 0 4.2 4"/><path d="M2.5 1.8 V5 H5.7"/></svg>'
  };

  function icon(name, size) {
    var t = document.createElement('template');
    t.innerHTML = ICONS[name];
    var svg = t.content.firstElementChild;
    if (size) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
    }
    return svg;
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  // A photo can be written as an object { src, alt, caption } or just as "path.jpg"
  function normPhoto(p) { return typeof p === 'string' ? { src: p } : p; }

  // ---------------------------------------------------------------------------
  // Content
  // ---------------------------------------------------------------------------

  var C = window.SITE_CONTENT;
  if (!C) {
    document.body.prepend(el('p', {
      class: 'load-error',
      role: 'alert',
      text: 'The site content could not be loaded. There is probably a typing mistake in js/content.js ' +
        '(a missing comma or quote). Open the browser console to see the line number.'
    }));
    return;
  }

  var SITE = C.site || {};
  var CR = C.credits || {};
  var NB = C.notebook || {};
  var BR = C.brain || {};

  // Notebook entries and parts of the brain both act as photo albums:
  // { label, title, photos, seed } is all the thumbnails and the viewer need.
  var ENTRIES = (NB.entries || []).filter(Boolean).map(function (e, i) {
    var id = String(e.id != null ? e.id : pad2(i + 1));
    return {
      id: id,
      label: 'Entry ' + id,
      seed: i,
      date: e.date || '',
      title: e.title || '',
      text: e.text || '',
      noteToSelf: e.noteToSelf || '',
      photos: (e.photos || []).map(normPhoto).filter(Boolean)
    };
  });
  var entryIndex = {};
  ENTRIES.forEach(function (e, i) { entryIndex[e.id] = i; });

  var LOBES = (BR.lobes || []).filter(Boolean).map(function (b, i) {
    return {
      id: String(b.id || ''),
      label: 'The brain',
      seed: i,
      title: b.name || '',
      job: b.job || '',
      does: b.does || '',
      scene: b.scene || '',
      photos: (b.photos || []).map(normPhoto).filter(Boolean)
    };
  });

  var PHOTOS = (CR.photos || []).map(normPhoto).filter(Boolean);
  var N = PHOTOS.length;
  var MANY = N > 12; // past 12 photos, one progress bar with a counter
  var SECONDS = Math.max(1.5, Number(CR.secondsPerPhoto) || 4.2);
  var SPEED = Math.max(5, Number(CR.rollSpeed) || 40);
  // Seconds the visitor leaves the page alone before the roll starts again (0 = never)
  var RESUME = CR.resumeAfter == null ? 5 : Number(CR.resumeAfter);
  if (isNaN(RESUME)) RESUME = 5;
  RESUME = Math.max(0, RESUME);

  var SHOT_TONES = ['#7A5A40', '#9A7350', '#3F2A1E', '#A57C55', '#8A6748', '#34221A', '#7D5B44', '#94704C'];
  var LIGHT_TONES = ['#E8DAC4', '#DCC8AC', '#D2BC9D', '#E4D4BD'];
  var DARK_TONES = ['#8A6748', '#6F4F3A', '#A57C55', '#5E4434', '#94704C', '#7A5A40'];
  var WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

  var creditsEl = $('#credits');
  var notebookEl = $('#notebook');
  var brainEl = $('#brain');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function scrollBehavior() { return reduceMotion.matches ? 'auto' : 'smooth'; }

  function fillText(key, value) {
    if (value === undefined || value === null || value === '') return;
    $$('[data-text="' + key + '"]').forEach(function (n) { n.textContent = value; });
  }
  fillText('title', SITE.title);
  fillText('description', SITE.description);
  fillText('competition', SITE.competition);
  fillText('nbHeading', NB.heading);
  fillText('brHeading', BR.heading);
  fillText('brIntro', BR.intro);
  fillText('brHint', BR.hint);
  if (SITE.title) document.title = SITE.title + (SITE.team ? ' · ' + SITE.team : '');

  // ---------------------------------------------------------------------------
  // The rolling names
  // ---------------------------------------------------------------------------

  function buildRoll() {
    var kids = [];
    if (CR.presents) kids.push(el('p', { class: 'roll__kicker', text: CR.presents }));
    kids.push(el('h1', { class: 'roll__title', text: SITE.title || '' }));
    if (CR.blurb) kids.push(el('p', { class: 'roll__blurb', text: CR.blurb }));

    (CR.groups || []).filter(Boolean).forEach(function (g) {
      // A heading like "Icing / Set Decoration" only wraps after a slash
      if (g.heading) kids.push(el('h2', { class: 'roll__heading' }, String(g.heading).split(' / ').map(function (part, i, all) {
        return el('span', { class: 'roll__heading-part', text: part + (i < all.length - 1 ? ' /' : '') });
      }).reduce(function (out, span, i) { if (i) out.push(' '); out.push(span); return out; }, [])));
      kids.push(el('ul', { class: 'roll__people' }, (g.people || []).filter(Boolean).map(function (p) {
        // roles: ["One", "Two"] for several, or role: "One" for a single one
        var roles = [].concat(p.roles || p.role || []);
        return el('li', null, [el('span', { class: 'roll__name', text: p.name || '' })].concat(
          roles.filter(Boolean).map(function (r) { return el('span', { class: 'roll__role', text: r }); })
        ));
      })));
    });

    var th = CR.thanks;
    if (th && th.names && th.names.length) {
      kids.push(el('h2', { class: 'roll__heading', text: th.heading || 'With thanks to' }));
      kids.push(el('ul', { class: 'roll__thanks' }, th.names.map(function (n) { return el('li', { text: n }); })));
    }

    if (CR.affiliation && CR.affiliation.length) {
      kids.push(el('p', { class: 'roll__affil' }, CR.affiliation.map(function (t) {
        return el('span', { class: 'roll__affil-line', text: t });
      })));
    }

    var rc = CR.recipe;
    if (rc) {
      kids.push(el('div', { class: 'recipe' }, [
        el('p', { class: 'recipe__label', text: rc.label || 'Recipe card' }),
        el('p', { class: 'recipe__title', text: rc.title || SITE.title || '' }),
        el('dl', null, (rc.rows || []).filter(Boolean).map(function (r) {
          return el('div', { class: 'recipe__row' }, [el('dt', { text: r.label }), el('dd', { text: r.value })]);
        }))
      ]));
    }

    kids.push(el('p', { class: 'roll__end', text: CR.ending || 'Thanks for watching.' }));
    kids.push(el('div', { class: 'roll__actions' }, [
      el('button', { type: 'button', class: 'btn btn--gold', 'data-go': 'notebook', text: 'Read the notebook' }),
      el('button', { type: 'button', class: 'btn btn--ghost', 'data-replay': true }, [icon('replay', 14), 'Watch again'])
    ]));

    $('[data-roll]').replaceChildren.apply($('[data-roll]'), kids);
  }

  // ---------------------------------------------------------------------------
  // Auto-roll state (shared by the slideshow and the roll)
  //   rolling: the page scrolls itself and photos advance
  //   manual:  the visitor took over, or the roll reached the end; photos still
  //            advance, so the button still shows Pause. Leaving the page alone
  //            for RESUME seconds while still in the credits resumes the roll
  //   paused:  the visitor pressed Pause; nothing moves until Play
  // ---------------------------------------------------------------------------

  var R = { mode: 'rolling', raf: 0, rw: 0, delay: 0, idle: 0, pos: 0, last: 0, prevT: 0, t0: 0, rewinding: false };
  var toggleBtn = $('[data-toggle]');

  function setMode(m) {
    R.mode = m;
    if (m !== 'manual') { clearTimeout(R.idle); R.idle = 0; }
    // The button shows Pause whenever the photos are moving, Play only after Pause
    var moving = m !== 'paused';
    toggleBtn.classList.toggle('is-paused', !moving);
    toggleBtn.setAttribute('aria-label', moving ? 'Pause the credits' : 'Play the credits');
  }

  // ---------------------------------------------------------------------------
  // Credits photo slideshow
  // ---------------------------------------------------------------------------

  var shotsEl = $('[data-shots]');
  var progressEl = $('[data-progress]');
  var capLabel = $('[data-cap-label]');
  var capTitle = $('[data-cap-title]');
  var readBtn = $('[data-read-entry]');
  var idx = 0;
  var photoTimer = 0;
  var creditsVisible = true;
  var fills = [];
  var counterEl = null;

  function photoLabel(p) {
    if (p.label) return p.label;
    if (p.entry != null) {
      var i = entryIndex[String(p.entry)];
      var date = i != null ? ENTRIES[i].date : '';
      return 'Entry ' + p.entry + (date ? ' · ' + date : '');
    }
    return '';
  }

  var shots = PHOTOS.map(function (p, i) {
    var inner;
    if (p.src) {
      var img = el('img', { alt: p.alt || p.caption || '', decoding: 'async', draggable: 'false' });
      img.dataset.src = p.src; // loaded just before it is shown
      if (p.position) img.style.objectPosition = p.position;
      inner = [img];
    } else {
      inner = [
        icon(p.entry != null ? 'photo' : 'person', 72),
        el('span', { class: 'tag', text: '[Photo] ' + (p.caption || '') })
      ];
    }
    var shot = el('div', { class: 'shot', 'aria-hidden': 'true' }, inner);
    if (!p.src) shot.style.background = SHOT_TONES[i % SHOT_TONES.length];
    shotsEl.append(shot);
    return shot;
  });

  if (N === 0) creditsEl.classList.add('credits--no-photos');
  if (N < 2) {
    progressEl.hidden = true;
    $$('.panel__tap').forEach(function (b) { b.hidden = true; });
  } else {
    var segCount = MANY ? 1 : N;
    for (var s = 0; s < segCount; s++) {
      var f = el('span', { class: 'progress__fill' });
      fills.push(f);
      progressEl.append(el('span', { class: 'progress__seg' }, [f]));
    }
    if (MANY) {
      counterEl = el('span', { class: 'progress__count' });
      progressEl.append(counterEl);
    }
  }

  function loadShot(i) {
    if (!N) return;
    var shot = shots[((i % N) + N) % N];
    var img = shot && shot.querySelector('img[data-src]');
    if (img) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    }
  }

  // how: 'animate' (fill the current bar over SECONDS) or 'static'
  function renderProgress(how) {
    if (N < 2) return;
    var animate = how === 'animate';
    var f;
    if (MANY) {
      f = fills[0];
      f.style.transition = 'none';
      f.style.width = ((animate ? idx : idx + 1) / N * 100) + '%';
      counterEl.textContent = (idx + 1) + ' / ' + N;
      if (animate) {
        void f.offsetWidth; // restart the transition
        f.style.transition = 'width ' + SECONDS + 's linear';
        f.style.width = ((idx + 1) / N * 100) + '%';
      }
      return;
    }
    fills.forEach(function (bar, i) {
      bar.style.transition = 'none';
      bar.style.width = (i < idx || (i === idx && !animate)) ? '100%' : '0%';
    });
    if (animate) {
      f = fills[idx];
      void f.offsetWidth;
      f.style.transition = 'width ' + SECONDS + 's linear';
      f.style.width = '100%';
    }
  }

  function freezeProgress() {
    fills.forEach(function (bar) {
      var w = window.getComputedStyle(bar).width;
      bar.style.transition = 'none';
      bar.style.width = w;
    });
  }

  function photosRunning() {
    return N > 1 && R.mode !== 'paused' && !reduceMotion.matches && !document.hidden && creditsVisible;
  }

  function schedule() {
    clearTimeout(photoTimer);
    if (photosRunning()) {
      renderProgress('animate');
      photoTimer = setTimeout(function () { showPhoto(idx + 1); }, SECONDS * 1000);
    } else {
      renderProgress('static');
    }
  }

  function showPhoto(i) {
    if (!N) return;
    idx = ((i % N) + N) % N;
    shots.forEach(function (shot, k) {
      var on = k === idx;
      shot.classList.toggle('is-active', on);
      shot.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    loadShot(idx);
    loadShot(idx + 1);
    var p = PHOTOS[idx];
    capLabel.textContent = photoLabel(p);
    capTitle.textContent = p.caption || '';
    readBtn.hidden = !(p.entry != null && entryIndex[String(p.entry)] != null);
    schedule();
  }

  $('[data-prev]').addEventListener('click', function () { showPhoto(idx - 1); });
  $('[data-next]').addEventListener('click', function () { showPhoto(idx + 1); });
  readBtn.addEventListener('click', function () { goEntry(PHOTOS[idx].entry); });

  // ---------------------------------------------------------------------------
  // Auto-roll: the page scrolls itself until the last credit
  // ---------------------------------------------------------------------------

  // The scroll position at which the bottom of the credits meets the bottom of the screen
  function creditsEnd() {
    var r = creditsEl.getBoundingClientRect();
    return Math.max(0, r.bottom + window.scrollY - window.innerHeight);
  }

  function haltRoll() {
    clearTimeout(R.delay);
    R.delay = 0;
    if (R.raf) cancelAnimationFrame(R.raf);
    R.raf = 0;
    if (R.rw) cancelAnimationFrame(R.rw);
    R.rw = 0;
    R.rewinding = false;
  }

  function rollActive() { return !!(R.delay || R.raf || R.rewinding); }

  // The visitor scrolled, touched or pressed a key: stop rolling, keep the photos going
  function takeOver() {
    haltRoll();
    if (R.mode === 'rolling') setMode('manual');
    armResume();
  }

  function startRoll(delay) {
    haltRoll();
    R.delay = setTimeout(function () {
      R.delay = 0;
      if (R.mode !== 'rolling') return;
      R.pos = window.scrollY;
      R.last = window.scrollY;
      R.prevT = 0;
      R.t0 = 0;
      R.raf = requestAnimationFrame(tick);
    }, delay || 0);
  }

  function tick(t) {
    R.raf = 0;
    if (R.mode !== 'rolling') return;
    // Something else moved the page (a scrollbar drag, a link): the visitor is in charge
    if (Math.abs(window.scrollY - R.last) > 3) {
      takeOver();
      return;
    }
    var end = creditsEnd();
    var dt = R.prevT ? Math.min(0.1, (t - R.prevT) / 1000) : 0;
    R.prevT = t;
    if (R.pos >= end - 0.5) {
      // Reached the last credit: stop here. Play now restarts the credits from the top.
      setMode('manual');
      return;
    }
    if (!R.t0) R.t0 = t;
    var ease = Math.min(1, (t - R.t0) / 800); // build up to full speed over 0.8 s
    R.pos = Math.min(end, R.pos + SPEED * ease * dt);
    window.scrollTo(0, R.pos);
    R.last = window.scrollY;
    R.raf = requestAnimationFrame(tick);
  }

  // Back to the top, then roll again
  function replay() {
    haltRoll();
    setMode('rolling');
    showPhoto(0);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
    R.rewinding = true;
    var t0 = performance.now();
    var wait = function () {
      R.rw = 0;
      if (!R.rewinding) return;
      if (window.scrollY < 2 || performance.now() - t0 > 2500) {
        R.rewinding = false;
        if (window.scrollY >= 2) window.scrollTo(0, 0);
        startRoll(900);
        return;
      }
      R.rw = requestAnimationFrame(wait);
    };
    R.rw = requestAnimationFrame(wait);
  }

  function pauseAll() {
    haltRoll();
    setMode('paused');
    clearTimeout(photoTimer);
    freezeProgress();
  }

  function resumeAll() {
    var wasPaused = R.mode === 'paused';
    setMode('rolling');
    if (wasPaused) schedule();
    if (window.scrollY >= creditsEnd() - 2) replay();
    else startRoll(50);
  }

  toggleBtn.addEventListener('click', function () {
    if (R.mode === 'paused') resumeAll();
    else pauseAll();
  });

  var SCROLL_KEYS = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'];

  function onVisitorInput(ev) {
    if (!rollActive()) return;
    if (ev.type === 'keydown') {
      if (SCROLL_KEYS.indexOf(ev.key) < 0) return;
      if (ev.target && ev.target.closest && ev.target.closest('button, a, input, textarea, select, dialog')) return;
    }
    // Taps on the photo controls (skip, pause, Read entry) don't stop the roll
    if (ev.type === 'touchstart' && ev.target && ev.target.closest && ev.target.closest('.stage button')) return;
    takeOver();
  }
  window.addEventListener('wheel', onVisitorInput, { passive: true });
  window.addEventListener('touchstart', onVisitorInput, { passive: true });
  window.addEventListener('keydown', onVisitorInput);

  // Starting again by itself: once the visitor has left the page alone for
  // RESUME seconds and is still in the credits, the names roll on from where
  // they are. It never happens after Pause, in the notebook, past the last
  // credit, with a finger on the screen, or with Reduce Motion on.
  var touching = false;

  function canResume() {
    return R.mode === 'manual' && !rollActive() && !touching && !reduceMotion.matches &&
      !document.hidden && !viewer.hasAttribute('open') && window.scrollY < creditsEnd() - 2;
  }

  function armResume() {
    clearTimeout(R.idle);
    R.idle = 0;
    if (!RESUME || R.mode !== 'manual') return;
    R.idle = setTimeout(function () {
      R.idle = 0;
      if (!canResume()) return;
      setMode('rolling');
      startRoll(0);
    }, RESUME * 1000);
  }

  // Any scroll, touch, click or key press restarts the countdown
  function onActivity(ev) {
    if (ev.type === 'touchstart') touching = true;
    else if (ev.type === 'touchend' || ev.type === 'touchcancel') touching = !!(ev.touches && ev.touches.length);
    if (R.mode === 'manual') armResume();
  }
  ['scroll', 'wheel', 'touchstart', 'touchmove', 'touchend', 'touchcancel', 'pointerdown', 'keydown'].forEach(function (type) {
    window.addEventListener(type, onActivity, { passive: true });
  });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && R.mode === 'manual') armResume();
  });

  // ---------------------------------------------------------------------------
  // The notebook
  // ---------------------------------------------------------------------------

  function placeholder(kind, tone, label, iconSize) {
    var ph = el('span', { class: 'ph ph--' + kind, 'aria-hidden': 'true' }, [
      iconSize ? icon('photo', iconSize) : null,
      label ? el('span', { class: 'ph__tag', text: label }) : null
    ]);
    if (tone) ph.style.background = tone;
    return ph;
  }

  // A cropped photo. A photo's `position` in content.js picks which part stays in view.
  function croppedImg(p) {
    var img = el('img', { src: p.src, alt: '', loading: 'lazy', decoding: 'async' });
    if (p.position) img.style.objectPosition = p.position;
    return img;
  }

  // The large photo and the thumbnails under it, for a notebook entry or a part of the brain
  function photoBlock(album) {
    var photos = album.photos;
    var n = photos.length;
    if (!n) return [];
    var p0 = photos[0];
    var out = [el('button', {
      type: 'button',
      class: 'entry__main',
      'aria-label': n > 1 ? 'Open photo 1 of ' + n + ': ' + album.title : 'Open the photo: ' + album.title,
      on: { click: function () { openViewer(album, 0); } }
    }, [
      p0.src
        ? croppedImg(p0)
        : placeholder('main', null, '[Photo] ' + album.title, 56),
      n > 1 ? el('span', { class: 'entry__count' }, [icon('stack', 12), n + ' photos']) : null
    ])];
    if (n === 1) return out;

    var rest = n - 1;
    var shown = rest <= 4 ? rest : 3; // more than 5 photos: 3 thumbnails and a "+N" tile
    var thumbs = photos.slice(1, shown + 1).map(function (p, j) {
      var k = j + 1;
      return el('button', {
        type: 'button',
        class: 'thumb',
        'aria-label': 'Open photo ' + (k + 1) + ' of ' + n,
        on: { click: function () { openViewer(album, k); } }
      }, [
        p.src
          ? croppedImg(p)
          : placeholder('thumb', LIGHT_TONES[(album.seed + k) % LIGHT_TONES.length], '', 0)
      ]);
    });
    if (rest > 4) {
      thumbs.push(el('button', {
        type: 'button',
        class: 'thumb thumb--more',
        'aria-label': 'See all ' + n + ' photos',
        on: { click: function () { openViewer(album, 4); } }
      }, ['+' + (n - 4)]));
    }
    out.push(el('div', { class: 'thumbs' }, thumbs));
    return out;
  }

  function buildEntry(e) {
    var titleId = 'entry-title-' + e.id;
    var kids = [
      el('div', { class: 'entry__meta' }, [
        el('span', { class: 'entry__num', text: e.label }),
        el('span', { class: 'entry__date', text: e.date })
      ]),
      el('h3', { class: 'entry__title', id: titleId, text: e.title })
    ].concat(photoBlock(e));

    if (e.text) kids.push(el('p', { class: 'entry__text', text: e.text }));
    if (e.noteToSelf) kids.push(el('p', { class: 'entry__note', text: 'Note to self: ' + e.noteToSelf }));

    return el('article', { class: 'entry', id: 'entry-' + e.id, 'aria-labelledby': titleId }, kids);
  }

  function buildNotebook() {
    var n = ENTRIES.length;
    var countText = n === 1 ? 'One entry' : (WORDS[n] || String(n)) + ' entries';
    $('[data-nb-intro]').textContent = (NB.intro || '{entries}.').replace('{entries}', countText);
    var list = $('[data-entries]');
    list.replaceChildren.apply(list, ENTRIES.map(buildEntry));
    // Two or four entries look better in pairs than in rows of three
    list.classList.toggle('entries--pairs', n === 2 || n === 4);
  }

  // ---------------------------------------------------------------------------
  // The brain: one part is always chosen and lit up on the drawing
  // ---------------------------------------------------------------------------

  var lobeIdx = 0;

  function showLobe(i) {
    var n = LOBES.length;
    lobeIdx = ((i % n) + n) % n;
    var b = LOBES[lobeIdx];
    $$('[data-lobe]', brainEl).forEach(function (g) {
      g.classList.toggle('is-on', g.getAttribute('data-lobe') === b.id);
    });
    $('[data-l-pos]').textContent = (lobeIdx + 1) + ' of ' + n;
    $('[data-l-name]').textContent = b.title;
    $('[data-l-job]').textContent = b.job;
    $('[data-l-does]').textContent = b.does;
    $('[data-l-scene]').textContent = b.scene;
    var box = $('[data-l-photos]');
    box.replaceChildren.apply(box, photoBlock(b));
  }

  function buildBrain() {
    if (!LOBES.length) {
      brainEl.hidden = true;
      $$('[data-go="brain"]').forEach(function (b) { b.hidden = true; });
      return;
    }
    // The drawing gently pulses to show it can be tapped, until the visitor
    // picks a part (on the drawing or with the arrows)
    function explored() { brainEl.classList.add('is-explored'); }
    $('[data-l-nav]').hidden = LOBES.length < 2;
    $('[data-l-prev]').addEventListener('click', function () { explored(); showLobe(lobeIdx - 1); });
    $('[data-l-next]').addEventListener('click', function () { explored(); showLobe(lobeIdx + 1); });
    $$('[data-lobe]', brainEl).forEach(function (g) {
      g.addEventListener('click', function () {
        explored();
        var id = g.getAttribute('data-lobe');
        LOBES.forEach(function (b, i) { if (b.id === id) showLobe(i); });
      });
    });
    showLobe(0);
  }

  // ---------------------------------------------------------------------------
  // Full-screen photo viewer
  // ---------------------------------------------------------------------------

  var viewer = $('[data-viewer]');
  var vPos = $('[data-v-pos]');
  var vStage = $('[data-v-stage]');
  var vTitle = $('[data-v-title]');
  var vCap = $('[data-v-caption]');
  var vNav = $('[data-v-nav]');
  var vDots = $('[data-v-dots]');
  var V = { album: null, k: 0, opener: null };

  function renderViewer() {
    var a = V.album;
    var photos = a.photos;
    var n = photos.length;
    var p = photos[V.k];
    vPos.textContent = a.label + ' · ' + (V.k + 1) + ' of ' + n;
    vStage.replaceChildren(p.src
      ? el('img', { src: p.src, alt: p.alt || p.caption || a.title })
      : placeholder('viewer', DARK_TONES[(a.seed + V.k) % DARK_TONES.length], '[Photo ' + (V.k + 1) + '] ' + a.title, 80));
    vTitle.textContent = a.title;
    vCap.textContent = p.caption || '';
    vNav.hidden = n < 2;
    var dots = n <= 12 ? photos.map(function (_, k) { return el('span', { class: 'dot' + (k === V.k ? ' is-on' : '') }); }) : [];
    vDots.replaceChildren.apply(vDots, dots);
    var next = photos[(V.k + 1) % n];
    if (next && next.src) { var pre = new Image(); pre.src = next.src; }
  }

  function openViewer(album, k) {
    V.album = album;
    V.k = k;
    V.opener = document.activeElement;
    renderViewer();
    if (typeof viewer.showModal === 'function') viewer.showModal();
    else viewer.setAttribute('open', '');
    document.documentElement.classList.add('is-locked');
  }

  function onViewerClosed() {
    document.documentElement.classList.remove('is-locked');
    if (V.opener && V.opener.focus) V.opener.focus({ preventScroll: true });
  }

  function closeViewer() {
    if (typeof viewer.close === 'function') viewer.close();
    else { viewer.removeAttribute('open'); onViewerClosed(); }
  }

  function stepViewer(d) {
    var n = V.album.photos.length;
    if (n < 2) return;
    V.k = (V.k + d + n) % n;
    renderViewer();
  }

  viewer.addEventListener('close', onViewerClosed);
  $('[data-v-close]').addEventListener('click', closeViewer);
  $('[data-v-prev]').addEventListener('click', function () { stepViewer(-1); });
  $('[data-v-next]').addEventListener('click', function () { stepViewer(1); });
  viewer.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowLeft') stepViewer(-1);
    else if (ev.key === 'ArrowRight') stepViewer(1);
  });

  // Swipe sideways for the next photo, swipe down to close
  var swipe = null;
  vStage.addEventListener('pointerdown', function (ev) { swipe = { x: ev.clientX, y: ev.clientY, id: ev.pointerId }; });
  vStage.addEventListener('pointercancel', function () { swipe = null; });
  vStage.addEventListener('pointerup', function (ev) {
    if (!swipe || swipe.id !== ev.pointerId) return;
    var dx = ev.clientX - swipe.x;
    var dy = ev.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) stepViewer(dx < 0 ? 1 : -1);
    else if (dy > 80 && dy > Math.abs(dx)) closeViewer();
  });

  // ---------------------------------------------------------------------------
  // Navigation: the Credits | Notebook | Brain switch, Read entry, Watch again, Share
  // ---------------------------------------------------------------------------

  function goSection(name) {
    var target = name === 'notebook' ? notebookEl : name === 'brain' ? brainEl : null;
    if (target) target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    else window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }
  function goEntry(id) {
    var a = document.getElementById('entry-' + id);
    if (a) a.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var go = t.closest('[data-go]');
    if (go) { goSection(go.getAttribute('data-go')); return; }
    if (t.closest('[data-replay]')) { replay(); return; }
    if (t.closest('[data-share]')) share();
  });

  var switchBtns = $$('.switch [data-go]');
  function updateSection() {
    var mid = window.innerHeight * 0.5;
    var here = 'credits';
    if (notebookEl.getBoundingClientRect().top <= mid) here = 'notebook';
    if (!brainEl.hidden && brainEl.getBoundingClientRect().top <= mid) here = 'brain';
    switchBtns.forEach(function (b) {
      var on = b.getAttribute('data-go') === here;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'location');
      else b.removeAttribute('aria-current');
    });
  }
  var sectionQueued = false;
  window.addEventListener('scroll', function () {
    if (sectionQueued) return;
    sectionQueued = true;
    requestAnimationFrame(function () { sectionQueued = false; updateSection(); });
  }, { passive: true });
  window.addEventListener('resize', updateSection);

  var toastEl = $('[data-toast]');
  var toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  }

  function share() {
    var url = location.href.split('#')[0];
    if (navigator.share) {
      navigator.share({ title: SITE.title || document.title, text: SITE.shareText || '', url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('Link copied'); }, function () { toast(url); });
    } else {
      toast(url);
    }
  }

  // ---------------------------------------------------------------------------
  // Start
  // ---------------------------------------------------------------------------

  buildRoll();
  buildNotebook();
  buildBrain();
  setMode('rolling');
  showPhoto(0);
  updateSection();

  // Pause the slideshow while the credits are off screen or the tab is hidden
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (items) {
      creditsVisible = items[0].isIntersecting;
      schedule();
    }).observe(creditsEl);
  }
  document.addEventListener('visibilitychange', schedule);

  var atTop = window.scrollY < 10 && !location.hash;
  if (reduceMotion.matches) setMode('paused');
  else if (!atTop) { setMode('manual'); armResume(); }
  else startRoll(1200);
})();
