/* ==========================================================================
   KD Presents — Deck engine
   Navigation + quizzes + interactive widgets. Vanilla JS, no dependencies.
   ========================================================================== */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ======================================================================
     1. DECK NAVIGATION
     ====================================================================== */
  var slides = $$('.slide');
  var total  = slides.length;
  var cur    = 0;
  var score  = { correct: 0, answered: 0, total: 0 };

  /* Per-slide reset registry — each module registers how to clear its own state. */
  var slideResetters = [];
  function registerReset(el, fn) {
    var slide = el && el.closest ? el.closest('.slide') : null;
    if (slide) slideResetters.push({ slide: slide, fn: fn });
  }

  var elCur   = $('#cur');
  var elTot   = $('#tot');
  var elDots  = $('#dots');
  var elOv    = $('#overview');
  var elOvGrid= $('#ovGrid');
  var elHelp  = $('#help');
  var elLb    = $('#lightbox');
  var btnPrev = $('[data-prev]');
  var btnNext = $('[data-next]');

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* count quizzes for the score */
  score.total = $$('[data-quiz]').length + $$('[data-vote]').length;

  /* build rail dots */
  slides.forEach(function (s, i) {
    var b = document.createElement('button');
    b.className = 'rail__dot';
    b.type = 'button';
    b.setAttribute('aria-label', 'Go to page ' + (i + 1) + ': ' + (s.dataset.title || ''));
    b.title = (i + 1) + '. ' + (s.dataset.title || '');
    b.appendChild(document.createElement('i'));
    b.addEventListener('click', function () { go(i); });
    elDots.appendChild(b);
  });

  /* build overview cards */
  slides.forEach(function (s, i) {
    var c = document.createElement('button');
    c.className = 'ov-card';
    c.type = 'button';
    c.dataset.ov = i;
    c.innerHTML =
      '<span class="ov-card__n">' + pad(i + 1) + '</span>' +
      '<span class="ov-card__t"></span>' +
      '<span class="ov-card__d"></span>';
    c.querySelector('.ov-card__t').textContent = s.dataset.title || 'Page ' + (i + 1);
    var q = $$('[data-quiz]', s).length + $$('[data-vote]', s).length;
    c.querySelector('.ov-card__d').textContent =
      q ? q + (q === 1 ? ' interaction' : ' interactions') : 'Read & explore';
    c.addEventListener('click', function () { go(i); closeOverview(); });
    elOvGrid.appendChild(c);
  });

  // Fit the active slide's content into the viewport without clipping.
  // Measuring happens at zoom 1; --fit then scales only what overflows.
  function fitSlide() {
    var s = slides[cur];
    if (!s) return;
    var inner = s.querySelector('.slide__inner');
    if (!inner) return;
    // On phones/tablets, slides scroll at full size instead of shrinking.
    if (window.innerWidth <= 900 || window.innerHeight < 820) {
      inner.style.setProperty('--fit', 1);
      return;
    }
    var cs = getComputedStyle(s);
    var pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    var avail = Math.max(320, window.innerHeight - pad - 8);
    inner.style.setProperty('--fit', 1);
    var fit = 1;
    // Zoom alters the shell width, which changes line wrapping and thus height,
    // so converge over a few passes instead of trusting a single measurement.
    for (var pass = 0; pass < 5; pass++) {
      var natural = inner.getBoundingClientRect().height;
      if (natural <= avail) break;
      fit = Math.max(0.6, fit * (avail / natural) * 0.99);
      inner.style.setProperty('--fit', fit.toFixed(4));
    }
  }

  var fitTimer;
  window.addEventListener('resize', function () {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitSlide, 120);
  });

  function render() {
    slides.forEach(function (s, i) { s.classList.toggle('is-active', i === cur); });
    fitSlide();
    $$('.rail__dot', elDots).forEach(function (d, i) {
      d.classList.toggle('is-current', i === cur);
      d.classList.toggle('is-done', i < cur);
    });
    $$('.ov-card', elOvGrid).forEach(function (c, i) { c.classList.toggle('is-current', i === cur); });
    elCur.textContent = pad(cur + 1);
    elTot.textContent = pad(total);
    var rc = $('#railCount');
    if (rc) rc.textContent = pad(cur + 1) + ' / ' + pad(total);
    btnPrev.disabled = cur === 0;
    btnNext.disabled = cur === total - 1;
    if (history.replaceState) history.replaceState(null, '', '#p' + cur);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function go(i) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i === cur) return;
    cur = i;
    render();
  }
  function next() { go(cur + 1); }
  function prev() { go(cur - 1); }

  btnNext.addEventListener('click', next);
  btnPrev.addEventListener('click', prev);
  $$('[data-next]').forEach(function (b) {
    if (b.closest('.rail')) return;
    b.addEventListener('click', next);
  });
  $$('[data-goto]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); go(+b.dataset.goto); });
  });

  /* keyboard */
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;

    if (elLb.classList.contains('is-open')) {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      return;
    }
    if (elHelp.classList.contains('is-open')) {
      if (e.key === 'Escape' || e.key === '?' || e.key === '/') { e.preventDefault(); closeHelp(); }
      return;
    }
    if (elOv.classList.contains('is-open')) {
      if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') { e.preventDefault(); closeOverview(); }
      return;
    }
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Enter':
        if (tag === 'button' || tag === 'a') return;
        e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': case 'Backspace':
        e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); go(0); break;
      case 'End':  e.preventDefault(); go(total - 1); break;
      case 'c': case 'C': e.preventDefault(); openOverview(); break;
      case '?': case '/': e.preventDefault(); openHelp(); break;
      case 'f': case 'F':
        e.preventDefault();
        if (!document.fullscreenElement) {
          if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
        } else if (document.exitFullscreen) {
          document.exitFullscreen();
        }
        break;
      case 'r': case 'R': e.preventDefault(); resetDeck(); break;
    }
  });

  /* overview */
  function openOverview()  { elOv.classList.add('is-open'); }
  function closeOverview() { elOv.classList.remove('is-open'); }
  $$('[data-open-overview]').forEach(function (b) { b.addEventListener('click', openOverview); });
  elOv.addEventListener('click', function (e) { if (e.target === elOv) closeOverview(); });

  /* keyboard help */
  function openHelp()  { elHelp.classList.add('is-open'); }
  function closeHelp() { elHelp.classList.remove('is-open'); }
  $$('[data-open-help]').forEach(function (b) { b.addEventListener('click', openHelp); });
  $$('[data-close-help]').forEach(function (b) { b.addEventListener('click', closeHelp); });
  elHelp.addEventListener('click', function (e) { if (e.target === elHelp) closeHelp(); });

  /* screenshot lightbox */
  function openLightbox(btn) {
    var side = btn.closest('.vote__side');
    var img = side ? $('img', side) : null;
    if (!img) return;
    $('#lbImg').src = img.src;
    $('#lbImg').alt = img.alt;
    $('#lbTitle').textContent = btn.dataset.title || '';
    $('#lbCaption').textContent = btn.dataset.caption || '';
    elLb.classList.add('is-open');
    $('[data-close-lightbox]').focus();
  }
  function closeLightbox() {
    elLb.classList.remove('is-open');
  }
  $$('[data-zoom]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      openLightbox(btn);
    });
  });
  $$('[data-close-lightbox]').forEach(function (b) { b.addEventListener('click', closeLightbox); });
  elLb.addEventListener('click', function (e) { if (e.target === elLb) closeLightbox(); });

  /* reset — reload to page 0, clearing every interaction and the score */
  function resetDeck() {
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    location.reload();
  }
  $$('[data-reset]').forEach(function (b) { b.addEventListener('click', resetDeck); });

  /* deep link */
  var m = /^#p(\d+)$/.exec(location.hash || '');
  if (m) cur = Math.max(0, Math.min(total - 1, +m[1]));
  render();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSlide);

  /* ======================================================================
     2. QUIZ ENGINE
     ====================================================================== */
  $$('[data-quiz]').forEach(function (quiz) {
    var opts = $$('.opt', quiz);
    var explain = $('.explain', quiz);
    var chosen = null;        // currently chosen option, or null
    var chosenCorrect = false;

    function choose(opt) {
      var isRight = opt.dataset.correct === 'true';
      if (opt === chosen) return;           // re-tapping the same option: no change

      // keep the running score in sync when the answer is changed
      if (!chosen) score.answered++;
      if (chosenCorrect && !isRight) score.correct--;
      else if (!chosenCorrect && isRight) score.correct++;

      chosen = opt;
      chosenCorrect = isRight;

      opts.forEach(function (o) {
        o.classList.remove('is-locked', 'is-correct', 'is-wrong');
        o.setAttribute('aria-pressed', o === chosen ? 'true' : 'false');
        if (o.dataset.correct === 'true') o.classList.add('is-correct');
      });
      if (!isRight) opt.classList.add('is-wrong');

      if (explain) explain.classList.add('is-shown');
    }

    opts.forEach(function (opt) {
      opt.setAttribute('aria-pressed', 'false');
      opt.addEventListener('click', function () { choose(opt); });
    });

    registerReset(quiz, function () {
      if (chosen) {
        score.answered--;
        if (chosenCorrect) score.correct--;
      }
      chosen = null;
      chosenCorrect = false;
      opts.forEach(function (o) {
        o.classList.remove('is-locked', 'is-correct', 'is-wrong');
        o.setAttribute('aria-pressed', 'false');
      });
      if (explain) explain.classList.remove('is-shown');
    });
  });

  /* ======================================================================
     3. PAGE 1 — DOORS
     ====================================================================== */
  var doorMsg = {
    a: 'Pulled. Pushed. Twisted. Nothing works.',
    b: 'Opened in one try.'
  };
  $$('[data-door]').forEach(function (door) {
    var key = door.dataset.door;
    var wrap = door.closest('.door-wrap');
    var msg = $('[data-door-msg="' + key + '"]');
    var msgInitial = msg ? msg.textContent : '';
    door.addEventListener('click', function () {
      if (key === 'a') {
        door.classList.remove('is-shake');
        void door.offsetWidth;
        door.classList.add('is-shake');
      } else {
        door.classList.add('is-open');
      }
      if (msg) msg.textContent = doorMsg[key];
      wrap.classList.add('is-done');
      $$('[data-step]').forEach(function (c) { c.classList.add('chip--kd'); });
    });
    registerReset(door, function () {
      door.classList.remove('is-shake', 'is-open');
      if (msg) msg.textContent = msgInitial;
      if (wrap) wrap.classList.remove('is-done');
      $$('[data-step]').forEach(function (c) { c.classList.remove('chip--kd'); });
    });
  });

  /* ======================================================================
     4. PAGE 2 — UI / UX LENS
     ====================================================================== */
  var lensButtons = $$('[data-lens]');
  var lensInitial = lensButtons.filter(function (b) { return b.classList.contains('is-on'); })[0] || lensButtons[0];
  function selectLens(btn) {
    var lens = btn.dataset.lens;
    lensButtons.forEach(function (b) {
      var on = b === btn;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('[data-pane]').forEach(function (p) { p.classList.toggle('is-on', p.dataset.pane === lens); });
  }
  lensButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { selectLens(btn); });
  });
  registerReset(lensButtons[0], function () { selectLens(lensInitial); });

  /* ======================================================================
     5. PAGE 3 — VOTING
     ====================================================================== */
  var voteCopy = {
    '1': {
      good: '<b>Left wins.</b> One idea per card, one chart doing one job, and the numbers are the largest thing on screen. The right side makes you hunt: neon metric boxes, colour-coded table rows, and an edit icon that could mean anything.',
      bad:  '<b>Not quite.</b> The left one is easier. It has a clear reading order: headline metrics, then the trend. The right side competes with itself &mdash; every element is loud, so none of them leads.'
    },
    '2': {
      good: '<b>Left wins.</b> Three calm columns, readable card titles, one small priority chip, one owner. The right side shouts in capitals, stacks six tags on one card, and hides its actions in unlabelled icon buttons.',
      bad:  '<b>Not quite.</b> The left one is easier. You can scan it. The right side uses uppercase headers, competing tag colours and tiny icon buttons &mdash; hierarchy, spacing, readability and accessibility all fail at once.'
    }
  };

  $$('[data-vote]').forEach(function (vote) {
    var pair = vote.dataset.pair;
    var sides = $$('.vote__side', vote);
    var result = $('.vote__result', vote);
    var chip = $('[data-pair-state="' + pair + '"]');
    var chipInitial = chip ? { text: chip.textContent, cls: chip.className } : null;
    var chosen = null;                 // currently chosen side, or null
    var chosenCorrect = false;

    function castVote(side) {
      var isRight = side.dataset.correct === 'true';
      if (side === chosen) return;     // re-tapping the same side: no change

      // keep the running score in sync when the vote is changed
      if (!chosen) score.answered++;
      if (chosenCorrect && !isRight) score.correct--;
      else if (!chosenCorrect && isRight) score.correct++;

      chosen = side;
      chosenCorrect = isRight;

      sides.forEach(function (s) {
        s.classList.remove('is-locked', 'is-correct', 'is-wrong');
        s.setAttribute('aria-pressed', s === chosen ? 'true' : 'false');
        if (s.dataset.correct === 'true') s.classList.add('is-correct');
      });
      if (!isRight) side.classList.add('is-wrong');

      var copy = voteCopy[pair];
      result.innerHTML = isRight ? copy.good : copy.bad;
      result.classList.add('is-shown');

      if (chip) {
        chip.textContent = isRight ? 'Correct' : 'Revealed';
        chip.className = 'chip ' + (isRight ? 'chip--good' : 'chip--bad');
      }
    }

    sides.forEach(function (side) {
      side.setAttribute('aria-pressed', 'false');
      side.addEventListener('click', function () { castVote(side); });
      side.addEventListener('keydown', function (e) {
        if (e.target !== side) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); castVote(side); }
      });
    });

    registerReset(vote, function () {
      if (chosen) {
        score.answered--;
        if (chosenCorrect) score.correct--;
      }
      chosen = null;
      chosenCorrect = false;
      sides.forEach(function (s) {
        s.classList.remove('is-locked', 'is-correct', 'is-wrong');
        s.setAttribute('aria-pressed', 'false');
      });
      if (result) { result.innerHTML = ''; result.classList.remove('is-shown'); }
      if (chip && chipInitial) { chip.textContent = chipInitial.text; chip.className = chipInitial.cls; }
    });
  });

  /* ======================================================================
     6. PAGE 6 — COLOUR CONSTRAINTS
     ====================================================================== */
  function hsl(h, s, l) { return 'hsl(' + h + ',' + s + '%,' + l + '%)'; }

  function buildSwatches() {
    var gridA = $('[data-swatches="a"]');
    var gridB = $('[data-swatches="b"]');
    if (!gridA || !gridB) return;

    /* 100 colours — every hue, every lightness, no rules */
    for (var i = 0; i < 100; i++) {
      var h = (i * 37) % 360;
      var s = 35 + ((i * 13) % 55);
      var l = 28 + ((i * 7) % 52);
      var b = document.createElement('button');
      b.className = 'sw';
      b.type = 'button';
      b.style.background = hsl(h, s, l);
      b.setAttribute('aria-label', 'Colour ' + (i + 1));
      gridA.appendChild(b);
    }

    /* 5 colours — a real palette */
    var five = ['#C9A0DC', '#60267C', '#FBF9F6', '#EDE7DC', '#1E1B18'];
    five.forEach(function (c, i) {
      var b = document.createElement('button');
      b.className = 'sw';
      b.type = 'button';
      b.style.background = c;
      b.setAttribute('aria-label', 'Palette colour ' + (i + 1));
      gridB.appendChild(b);
    });

    [['a', gridA], ['b', gridB]].forEach(function (pair) {
      var key = pair[0], grid = pair[1];
      var timerEl = $('[data-timer="' + key + '"]');
      var preview = $('[data-preview="' + key + '"]');
      var note = $('[data-note="' + key + '"]');
      var start = null, raf = null, picked = false;
      var noteInitial = note.textContent;
      var noteClassInitial = note.className;
      var previewBgInitial = preview.style.background;
      var previewColorInitial = preview.style.color;
      var timerInitial = timerEl.textContent;

      function tick() {
        if (picked) return;
        timerEl.textContent = ((performance.now() - start) / 1000).toFixed(1) + 's';
        raf = requestAnimationFrame(tick);
      }
      function begin() {
        if (start || picked) return;
        start = performance.now();
        raf = requestAnimationFrame(tick);
      }
      grid.addEventListener('mouseenter', begin);
      grid.addEventListener('focusin', begin);
      grid.addEventListener('touchstart', begin, { passive: true });

      $$('.sw', grid).forEach(function (sw) {
        sw.addEventListener('click', function () {
          if (picked) return;
          picked = true;
          if (raf) cancelAnimationFrame(raf);
          var secs = ((performance.now() - (start || performance.now())) / 1000).toFixed(1);
          timerEl.textContent = secs + 's';
          $$('.sw', grid).forEach(function (s) { s.classList.remove('is-on'); });
          sw.classList.add('is-on');

          var bg = sw.style.background;
          preview.style.background = bg;
          /* keep the label readable */
          var m = /hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/.exec(bg);
          var light = m ? +m[3] > 62 : false;
          if (bg === '#FBF9F6' || bg === '#EDE7DC') light = true;
          if (bg === '#60267C' || bg === '#1E1B18') light = false;
          preview.style.color = light ? '#1E1B18' : '#FBF9F6';
          preview.style.boxShadow = 'none';

          note.textContent = 'You decided in ' + secs + ' seconds.';
          note.classList.add('is-done');
        });
      });

      registerReset(grid, function () {
        if (raf) cancelAnimationFrame(raf);
        start = null; raf = null; picked = false;
        timerEl.textContent = timerInitial;
        $$('.sw', grid).forEach(function (s) { s.classList.remove('is-on'); });
        preview.style.background = previewBgInitial;
        preview.style.color = previewColorInitial;
        preview.style.boxShadow = '';
        note.textContent = noteInitial;
        note.className = noteClassInitial;
      });
    });
  }
  buildSwatches();

  /* ======================================================================
     7. PAGE 7 — PYRAMID
     ====================================================================== */
  var pyrData = {
    language: {
      n: 'Layer 01', t: 'Design Language',
      b: 'The vocabulary you use to describe what you want. "Japandi", "editorial", "calm", "high-contrast". Without words, you cannot direct anything \u2014 you can only hope.',
      q: ['Which two styles are we blending?', 'What three adjectives describe the feeling?', 'What is this deliberately not?']
    },
    mood: {
      n: 'Layer 02', t: 'Mood Board',
      b: 'Images, colours, type and texture gathered into one surface. This is where a feeling becomes something two people can actually agree on \u2014 before a single component exists.',
      q: ['Which three images carry the feeling?', 'Warm or cool? Dense or airy?', 'What texture appears twice?']
    },
    system: {
      n: 'Layer 03', t: 'Design System',
      b: 'The decisions you stop re-making: palette tokens, type scale, spacing rhythm, radius, elevation. A system turns taste into rules a machine can follow.',
      q: ['How many colours, exactly?', 'What is the spacing unit?', 'Which radius applies to which surface?']
    },
    components: {
      n: 'Layer 04', t: 'Components',
      b: 'Buttons, cards, inputs, navigation. The last layer, and the one most people start with. Components built without the layers below them always look borrowed.',
      q: ['Which components do we actually need?', 'Which states are missing?', 'What does this reuse?']
    }
  };
  var QICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><use href="#i-question"/></svg>';

  var layerButtons = $$('[data-layer]');
  var layerInitial = layerButtons.filter(function (b) { return b.classList.contains('is-on'); })[0] || layerButtons[0];
  function selectLayer(btn) {
    var d = pyrData[btn.dataset.layer];
    if (!d) return;
    layerButtons.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
    $('[data-pyr-kicker]').textContent = d.n;
    $('[data-pyr-title]').textContent = d.t;
    $('[data-pyr-body]').textContent = d.b;
    $('[data-pyr-list]').innerHTML = d.q.map(function (q) {
      return '<li>' + QICON + '<span>' + q + '</span></li>';
    }).join('');
  }
  layerButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { selectLayer(btn); });
  });
  registerReset(layerButtons[0], function () { selectLayer(layerInitial); });

  /* ======================================================================
     8. PAGE 8 — DESIGN LANGUAGE
     ====================================================================== */
  var styleData = {
    artdeco:  { t: 'Art Deco', b: 'Geometric symmetry, gold on deep navy, sunburst motifs, stepped forms. Glamorous and confident \u2014 it announces itself.', tags: ['geometric', 'gold', 'symmetry'], p: '"Art Deco: deep navy and gold, strict symmetry, geometric ornament, high contrast, generous margins."' },
    japandi:  { t: 'Japandi', b: 'Japanese minimalism meets Scandinavian warmth. Low furniture, natural materials, generous empty space, muted earth tones.', tags: ['calm', 'warm minimal', 'organic'], p: '"Japandi: warm neutral palette, low-density layout, soft rounded forms, natural textures, generous whitespace."' },
    bauhaus:  { t: 'Bauhaus', b: 'Form follows function. Primary colour, pure geometry, no ornament, asymmetric grids. Every element justifies its place.', tags: ['primary', 'geometric', 'functional'], p: '"Bauhaus: primary colours, flat geometric shapes, strong grid, no decoration, bold sans-serif type."' },
    bento:    { t: 'Bento', b: 'A compartment grid that groups related content into rounded cells of different sizes. Dense but ordered \u2014 everything has a box and a neighbour.', tags: ['grid', 'modular', 'dense'], p: '"Bento UI: rounded modular cards on a 12-column grid, varied cell sizes, one idea per cell, soft shadows."' },
    glass:    { t: 'Glassmorphism', b: 'Frosted translucent panels floating over a colourful background, with hairline borders and soft depth.', tags: ['translucent', 'blur', 'layered'], p: '"Glassmorphism: frosted blur panels, 1px white borders, soft inner glow, layered depth over a vivid gradient."' },
    brutal:   { t: 'Neo-Brutalism', b: 'Thick black outlines, hard offset shadows, flat saturated fills, deliberately unpolished. Loud, honest, hard to ignore.', tags: ['outline', 'hard shadow', 'loud'], p: '"Neo-Brutalism: 3px black borders, hard offset shadows, flat saturated fills, no gradients, no blur."' },
    lightacad:{ t: 'Light Academia', b: 'Warm paper, serif display type, classical proportion, quiet scholarship. Premium without being cold.', tags: ['serif', 'warm', 'editorial'], p: '"Light Academia: warm paper background, elegant serif display, classical proportions, muted ink, generous margins."' },
    darkacad: { t: 'Dark Academia', b: 'Deep browns, low lamplight, old-library texture. Scholarly, moody, intimate \u2014 the same bones as Light Academia in a darker room.', tags: ['moody', 'deep', 'scholarly'], p: '"Dark Academia: deep brown and ink palette, low-key lighting, serif display, aged texture, restrained gold accent."' }
  };

  var styleCards = $$('[data-style]');
  var styleInitial = styleCards.filter(function (c) { return c.classList.contains('is-on'); })[0] || styleCards[0];
  function selectStyle(card) {
    var d = styleData[card.dataset.style];
    if (!d) return;
    styleCards.forEach(function (c) { c.classList.toggle('is-on', c === card); });
    $('[data-style-title]').textContent = d.t;
    $('[data-style-body]').textContent = d.b;
    $('[data-style-tags]').innerHTML = d.tags.map(function (t) {
      return '<span class="chip">' + t + '</span>';
    }).join('');
    var pre = $('[data-style-panel] .code pre');
    if (pre) pre.innerHTML = '<span class="s">' + d.p + '</span>';
  }
  styleCards.forEach(function (card) {
    card.addEventListener('click', function () { selectStyle(card); });
  });
  registerReset(styleCards[0], function () { selectStyle(styleInitial); });

  /* ======================================================================
     9. PAGE 9 — MOOD BOARD
     ====================================================================== */
  var TILES = [
    { k: 'sw',   bg: '#EDE7DC', label: 'Warm paper' },
    { k: 'sw',   bg: '#C9A0DC', label: 'Dusty lavender' },
    { k: 'sw',   bg: '#8C7A66', label: 'Clay' },
    { k: 'sw',   bg: '#2F3A34', label: 'Deep moss' },
    { k: 'type', bg: '#FBF9F6', label: 'Aa', color: '#1E1B18' },
    { k: 'type', bg: '#EFE9F2', label: 'Rg', color: '#60267C' },
    { k: 'ui',   bg: '#FFFFFF' },
    { k: 'ui',   bg: '#FBF9F6' },
    { k: 'tex',  bg: 'repeating-linear-gradient(45deg,#EDE7DC 0 6px,#E2D9C9 6px 12px)' },
    { k: 'tex',  bg: 'radial-gradient(circle at 30% 30%,#EFE9F2,#DDD3E4)' },
    { k: 'tex',  bg: 'linear-gradient(160deg,#D8C9B4,#B5A48F)' },
    { k: 'sw',   bg: '#D8C9B4', label: 'Sand' }
  ];
  var board = $('[data-board]');
  var tray  = $('[data-tray]');
  var countEl = $('[data-board-count]');
  var SLOTS = 8;
  var placed = [];

  function tileHTML(t) {
    var cls = 'tile tile--' + t.k;
    var style = 'background:' + t.bg + (t.color ? ';color:' + t.color : '');
    if (t.k === 'ui') {
      return '<span class="' + cls + '" style="' + style + '" draggable="true"><i></i><i></i><i></i></span>';
    }
    return '<span class="' + cls + '" style="' + style + '" draggable="true">' + (t.label || '') + '</span>';
  }

  if (board && tray) {
    for (var s = 0; s < SLOTS; s++) {
      var slot = document.createElement('div');
      slot.className = 'board__slot';
      slot.dataset.slot = s;
      slot.textContent = pad(s + 1);
      board.appendChild(slot);
    }

    TILES.forEach(function (t, i) {
      var wrap = document.createElement('div');
      wrap.style.display = 'contents';
      wrap.innerHTML = tileHTML(t);
      var el = wrap.firstChild;
      el.dataset.tile = i;
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', 'Add tile ' + (t.label || t.k));
      tray.appendChild(el);
    });

    function place(tileEl) {
      var idx = +tileEl.dataset.tile;
      if (placed.indexOf(idx) > -1) return;
      var slot = $$('.board__slot', board).filter(function (x) { return !x.classList.contains('is-filled'); })[0];
      if (!slot) return;
      slot.classList.add('is-filled');
      slot.innerHTML = tileHTML(TILES[idx]);
      placed.push(idx);
      tileEl.classList.add('is-used');
      updateCount();
    }
    function updateCount() {
      countEl.textContent = placed.length + ' of ' + SLOTS + ' slots filled';
    }

    /* click / keyboard */
    $$('.tile', tray).forEach(function (el) {
      el.addEventListener('click', function () { place(el); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); place(el); }
      });
      el.addEventListener('dragstart', function (e) {
        e.dataTransfer.setData('text/plain', el.dataset.tile);
        e.dataTransfer.effectAllowed = 'copy';
      });
    });

    board.addEventListener('dragover', function (e) { e.preventDefault(); board.classList.add('is-over'); });
    board.addEventListener('dragleave', function () { board.classList.remove('is-over'); });
    board.addEventListener('drop', function (e) {
      e.preventDefault();
      board.classList.remove('is-over');
      var idx = e.dataTransfer.getData('text/plain');
      var el = $('.tile[data-tile="' + idx + '"]', tray);
      if (el) place(el);
    });

    function clearBoard() {
      placed = [];
      $$('.board__slot', board).forEach(function (sl, i) {
        sl.classList.remove('is-filled');
        sl.textContent = pad(i + 1);
      });
      $$('.tile', tray).forEach(function (t) { t.classList.remove('is-used'); });
      updateCount();
    }
    function restoreBoard() {
      clearBoard();
      /* seed a calm board so the quiz makes sense immediately */
      [0, 1, 2, 4, 6, 8, 9, 11].forEach(function (i) {
        var el = $('.tile[data-tile="' + i + '"]', tray);
        if (el) place(el);
      });
    }

    var reset = $('[data-board-reset]');
    if (reset) reset.addEventListener('click', clearBoard);
    restoreBoard();
    registerReset(board, restoreBoard);
  }

  /* ======================================================================
     10. PAGE 10 — LEGO
     ====================================================================== */
  var brickData = {
    colour:  '<b>Colour</b> &mdash; five values, named, with roles. "Primary", "ink", "paper". A system never says "a nice purple".',
    type:    '<b>Type</b> &mdash; three families and a fixed scale. 14 / 16 / 20 / 32 / 56. No new sizes at 3am.',
    space:   '<b>Space</b> &mdash; one unit, one rhythm. 4 / 8 / 12 / 16 / 24 / 32 / 48. Everything aligns because nothing is arbitrary.',
    radius:  '<b>Radius</b> &mdash; a card is 20, a button is a pill, an input is 14. Consistency you can feel without seeing.',
    button:  '<b>Button</b> &mdash; built from the tokens below it. Change the accent once and every button in the product follows.',
    card:    '<b>Card</b> &mdash; surface, border, shadow, radius, padding. All inherited. Nothing invented locally.',
    input:   '<b>Input</b> &mdash; label above, error below, focus ring defined once. The boring parts are already solved.',
    page:    '<b>A whole page</b> &mdash; and this is the point. The page is not designed. It is <b>assembled</b> from decisions that were made once, correctly.'
  };
  var bricks = $$('[data-brick]');
  var brickInitial = bricks.filter(function (b) { return b.classList.contains('is-on'); })[0] || bricks[0];
  function selectBrick(b) {
    bricks.forEach(function (x) { x.classList.toggle('is-on', x === b); });
    var out = $('[data-lego-out]');
    out.innerHTML = brickData[b.dataset.brick] || '';
  }
  bricks.forEach(function (b) {
    b.addEventListener('click', function () { selectBrick(b); });
  });
  registerReset(bricks[0], function () { selectBrick(brickInitial); });

  /* ======================================================================
     11. PAGE 11 — TAILWIND TOGGLE
     ====================================================================== */
  var twCode = {
    messy:
'<span class="c">/* styles.css — somewhere around line 2,400 */</span>\n' +
'<span class="k">.card</span> { <span class="p">background</span>: <span class="s">#fff</span>; <span class="p">border</span>: <span class="s">1px solid #eee</span>; }\n' +
'<span class="k">.card-inner</span> { <span class="p">padding</span>: <span class="n">18px</span>; }\n' +
'<span class="k">.card .title</span> { <span class="p">font-size</span>: <span class="n">24px</span>; <span class="p">font-family</span>: <span class="s">serif</span>; }\n' +
'<span class="k">.card .meta</span> { <span class="p">color</span>: <span class="s">#888</span>; <span class="p">font-size</span>: <span class="n">12.5px</span>; }\n' +
'<span class="k">.card .price</span> { <span class="p">font-family</span>: <span class="s">monospace</span>; }\n' +
'<span class="k">.btn-primary</span> { <span class="p">background</span>: <span class="s">#C9A0DC</span>; <span class="p">border-radius</span>: <span class="n">99px</span>; }\n' +
'<span class="k">.card .btn-primary</span> { <span class="p">padding</span>: <span class="n">8px 16px</span>; }\n' +
'<span class="k">.card .row</span> { <span class="p">display</span>: flex; <span class="p">justify-content</span>: space-between; }\n\n' +
'<span class="c">&lt;!-- card.html --&gt;</span>\n' +
'<span class="p">&lt;div</span> <span class="n">class</span>=<span class="s">"card"</span><span class="p">&gt;</span>\n' +
'  <span class="p">&lt;div</span> <span class="n">class</span>=<span class="s">"card-inner"</span><span class="p">&gt;</span>\n' +
'    <span class="p">&lt;div</span> <span class="n">class</span>=<span class="s">"title"</span><span class="p">&gt;</span>Ethiopia Yirgacheffe<span class="p">&lt;/div&gt;</span>\n' +
'    <span class="p">&lt;div</span> <span class="n">class</span>=<span class="s">"meta"</span><span class="p">&gt;</span>Floral &middot; Light roast<span class="p">&lt;/div&gt;</span>\n' +
'    <span class="p">&lt;div</span> <span class="n">class</span>=<span class="s">"row"</span><span class="p">&gt;</span>\n' +
'      <span class="p">&lt;span</span> <span class="n">class</span>=<span class="s">"price"</span><span class="p">&gt;</span>$18<span class="p">&lt;/span&gt;</span>\n' +
'      <span class="p">&lt;button</span> <span class="n">class</span>=<span class="s">"btn-primary"</span><span class="p">&gt;</span>Add to box<span class="p">&lt;/button&gt;</span>\n' +
'    <span class="p">&lt;/div&gt;</span>\n' +
'  <span class="p">&lt;/div&gt;</span>\n' +
'<span class="p">&lt;/div&gt;</span>',
    tailwind:
'<span class="c">// card.tsx — one file, everything visible</span>\n' +
'<span class="p">&lt;div</span> <span class="n">className</span>=<span class="s">"bg-white border border-stone-200\n' +
'  rounded-[20px] p-[18px] shadow-md"</span><span class="p">&gt;</span>\n' +
'  <span class="p">&lt;p</span> <span class="n">className</span>=<span class="s">"text-[10px] tracking-[.16em]\n' +
'    uppercase font-bold text-purple-900"</span><span class="p">&gt;</span>\n' +
'    Small batch\n' +
'  <span class="p">&lt;/p&gt;</span>\n' +
'  <span class="p">&lt;h3</span> <span class="n">className</span>=<span class="s">"font-serif text-2xl\n' +
'    leading-tight mt-1.5"</span><span class="p">&gt;</span>\n' +
'    Ethiopia Yirgacheffe\n' +
'  <span class="p">&lt;/h3&gt;</span>\n' +
'  <span class="p">&lt;p</span> <span class="n">className</span>=<span class="s">"text-[12.5px] text-stone-500\n' +
'    mt-1.5"</span><span class="p">&gt;</span>Floral &middot; Light roast<span class="p">&lt;/p&gt;</span>\n\n' +
'  <span class="p">&lt;div</span> <span class="n">className</span>=<span class="s">"flex items-center\n' +
'    justify-between mt-4"</span><span class="p">&gt;</span>\n' +
'    <span class="p">&lt;span</span> <span class="n">className</span>=<span class="s">"font-mono text-lg\n' +
'      font-bold"</span><span class="p">&gt;</span>$18<span class="p">&lt;/span&gt;</span>\n' +
'    <span class="p">&lt;button</span> <span class="n">className</span>=<span class="s">"bg-[#C9A0DC] px-4 py-2\n' +
'      rounded-full text-[12.5px] font-bold"</span><span class="p">&gt;</span>\n' +
'      Add to box\n' +
'    <span class="p">&lt;/button&gt;</span>\n' +
'  <span class="p">&lt;/div&gt;</span>\n' +
'<span class="p">&lt;/div&gt;</span>'
  };
  var twNote = {
    messy:   'Eleven selectors across two files. To change the padding, a model has to find the right rule and reason about the cascade.',
    tailwind:'One file, one vocabulary, no cascade. The model can see every decision that affects this card without opening anything else.'
  };
  var twFile = { messy: 'card.html + styles.css', tailwind: 'card.tsx' };

  function setTW(key) {
    $$('[data-tw]').forEach(function (b) {
      var on = b.dataset.tw === key;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $('[data-tw-code]').innerHTML = twCode[key];
    $('[data-tw-note]').textContent = twNote[key];
    $('[data-tw-file]').textContent = twFile[key];
  }
  var twButtons = $$('[data-tw]');
  twButtons.forEach(function (b) {
    b.addEventListener('click', function () { setTW(b.dataset.tw); });
  });
  setTW('tailwind');
  registerReset(twButtons[0], function () { setTW('tailwind'); });

  /* ======================================================================
     12. PAGE 15 — TIMELINE
     ====================================================================== */
  var tlData = {
    spec:      { p: 'Direction', t: 'Specification', b: 'Write down what you are building and who it is for, in plain sentences. This is the artefact every later step is measured against \u2014 and the one that stops you building the wrong thing beautifully.', o: 'Output: a one-page brief you would be happy to hand to a stranger.' },
    questions: { p: 'Direction', t: 'Questions', b: 'Interrogate the brief before you accept it. Who is it for, what should they do, how should it feel, what must we avoid? Most bad design is a bad question answered well.', o: 'Output: six answered questions, in writing.' },
    mood:      { p: 'Direction', t: 'Mood Board', b: 'Collect images, colours, type and texture until a feeling emerges. This is the cheapest way to disagree early, while disagreement is still free.', o: 'Output: one board, eight to twelve tiles, one feeling.' },
    refs:      { p: 'Direction', t: 'Visual Reference', b: 'Pick concrete references \u2014 a site, a magazine spread, a screenshot. References beat imagination because imagination silently averages everything you have ever seen.', o: 'Output: three references, each with one specific thing you are taking.' },
    designmd:  { p: 'Direction', t: 'DESIGN.md', b: 'Write the direction down as rules: palette with hex values, type scale, spacing, and the anti-rules. This is the file that carries your taste into every future session.', o: 'Output: DESIGN.md, committed to the repo.' },
    stitch:    { p: 'Building', t: 'Google Stitch', b: 'Generate layout options from your specification and references. Treat them as sketches to react to, not answers to accept.', o: 'Output: two or three layouts worth arguing about.' },
    v0:        { p: 'Building', t: 'V0', b: 'Turn the chosen layout into working components. This is where structure becomes real, and where DESIGN.md starts earning its keep.', o: 'Output: a running component set.' },
    vibe:      { p: 'Building', t: 'Vibe Coding', b: 'Now you code \u2014 with the model, against the system. Because direction and rules already exist, you spend your attention on decisions instead of instructions.', o: 'Output: a working product you can click through.' },
    deploy:    { p: 'Shipping', t: 'Deploy', b: 'Put it somewhere a stranger can reach it. Unshipped work teaches you nothing about your taste, because you never watch anyone use it.', o: 'Output: a live URL.' },
    showcase:  { p: 'Shipping', t: 'KD Showcase', b: 'Publish it, get it in front of people who design, and let them tell you what they see. This is the loop that actually builds taste.', o: 'Output: feedback you did not expect.' }
  };
  // Tool links surfaced on the relevant workflow steps.
  var L = 'https://';
  var tlTools = {
    spec:     [{ t: 'Microsoft Copilot \u2014 write the spec', u: L + 'copilot.com/home' }],
    questions:[{ t: 'Microsoft Copilot \u2014 interrogate the brief', u: L + 'copilot.com/home' }],
    refs:     [{ t: 'Style grid \u2014 choose a direction', u: L + 'c-fu.github.io/kracked_designs/index.html#grid' },
               { t: 'Medium \u2014 50 design styles', u: L + 'uxplanet.org/50-design-styles-every-designer-should-know-for-better-prompting-56c09d55db62', ghost: true }],
    designmd: [{ t: 'Microsoft Copilot \u2014 make DESIGN.md', u: L + 'copilot.com/home' },
               { t: 'Style grid \u2014 pick the direction', u: L + 'c-fu.github.io/kracked_designs/index.html#grid', ghost: true }],
    stitch:   [{ t: 'Google Stitch \u2014 make the wireframe', u: L + 'stitch.google.com/' }],
    v0:       [{ t: 'V0 \u2014 build apps + deploy', u: L + 'v0.app/' }],
    deploy:   [{ t: 'V0 \u2014 build apps + deploy', u: L + 'v0.app/' }],
    showcase: [{ t: 'KD Showcase \u2014 community work', u: L + 'krackeddevs.com/showcase' }]
  };
  var ICON_LINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><use href="#i-link"/></svg>';
  function renderTools(step) {
    var box = $('[data-tl-tools]');
    if (!box) return;
    box.innerHTML = '';
    (tlTools[step] || []).forEach(function (x) {
      var a = document.createElement('a');
      a.className = 'tool-link' + (x.ghost ? ' tool-link--ghost' : '');
      a.href = x.u;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = ICON_LINK + '<span></span>';
      a.querySelector('span').textContent = x.t;
      box.appendChild(a);
    });
  }
  $$('[data-step]').forEach(function (btn) {
    if (!btn.classList.contains('tl__step')) return;
    btn.addEventListener('click', function () {
      var d = tlData[btn.dataset.step];
      if (!d) return;
      $$('.tl__step').forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      $('[data-tl-phase]').textContent = d.p;
      $('[data-tl-title]').textContent = d.t;
      $('[data-tl-body]').textContent = d.b;
      $('[data-tl-out]').textContent = d.o;
      renderTools(btn.dataset.step);
    });
  });
  renderTools('spec');
  registerReset($('.tl__step'), function () {
    $$('.tl__step').forEach(function (b) { b.classList.toggle('is-on', b.dataset.step === 'spec'); });
    var d = tlData.spec;
    $('[data-tl-phase]').textContent = d.p;
    $('[data-tl-title]').textContent = d.t;
    $('[data-tl-body]').textContent = d.b;
    $('[data-tl-out]').textContent = d.o;
    renderTools('spec');
  });

  /* ======================================================================
     13. PAGE 16 — QUESTIONS
     ====================================================================== */
  var qData = {
    who:    { l: '01 \u00b7 Who is it for?', w: '"Everyone who wants to learn."', s: '"A woman in her first year of a tech job, working nights, who needs a mentor in the same field and has twenty minutes."' },
    do:     { l: '02 \u00b7 What should users do?', w: '"Engage with the platform."', s: '"Book a twenty-minute session with a mentor in her field. One verb, one screen, one button."' },
    feel:   { l: '03 \u00b7 How should it feel?', w: '"Nice and modern."', s: '"Calm and credible. Like a good mentor: unhurried, specific, never performative."' },
    avoid:  { l: '04 \u00b7 What should we avoid?', w: '"Bad design."', s: '"No stock photos of laptops, no purple-to-blue gradients, no startup jargon, no streak notifications."' },
    refs:   { l: '05 \u00b7 What references should inspire it?', w: '"Something like Airbnb."', s: '"Headspace for the calm, Cosmos for the curation, and one National Geographic annual report for the layout rhythm."' },
    limits: { l: '06 \u00b7 What constraints should exist?', w: '"No constraints, be creative."', s: '"Five colours, two typefaces, one accent. Every screen must work at 390px wide."' }
  };
  var qCards = $$('[data-q]');
  var qInitial = qCards.filter(function (c) { return c.classList.contains('is-on'); })[0] || qCards[0];
  function selectQ(card) {
    var d = qData[card.dataset.q];
    if (!d) return;
    qCards.forEach(function (c) { c.classList.toggle('is-on', c === card); });
    $('[data-q-label]').textContent = d.l;
    $('[data-q-weak]').textContent = d.w;
    $('[data-q-strong]').textContent = d.s;
  }
  qCards.forEach(function (card) {
    card.addEventListener('click', function () { selectQ(card); });
  });
  registerReset(qCards[0], function () { selectQ(qInitial); });

  /* ======================================================================
     14. PAGE 17 — FINAL TASTE CHALLENGE
     ====================================================================== */
  var fc = {
    style: 1, colour: 1, type: 1, mood: 1
  };

  var styleScore  = [8, 25, 14, 19];
  var colourScore = [6, 25, 10, 12, 9];
  var typeScore   = [8, 25, 11, 9];
  var moodScore   = [8, 25, 13, 6];

  var styleName  = ['cyber', 'japandi', 'brutal', 'dark'];
  var colourHex  = ['#8B5CF6', '#C9A0DC', '#22C55E', '#0EA5E9', '#F97316'];
  var typeClass  = ['is-mono', '', 'is-caps', 'is-multi'];
  var moodClass  = ['is-chaos', '', 'is-poster', 'is-chaos'];

  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><use href="#i-check"/></svg>';
  var CROSS  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><use href="#i-x"/></svg>';

  function levelFor(n) {
    if (n >= 85) return 'Vibe Architect';
    if (n >= 70) return 'Vibe Builder';
    if (n >= 55) return 'Prompt Decorator';
    return 'Slop Generator';
  }

  function renderFC() {
    var el = $('[data-fc]');
    if (!el) return;

    /* reset theme classes */
    el.className = 'fc';
    var sc = styleName[fc.style];
    if (sc === 'cyber') el.classList.add('is-cyber');
    if (sc === 'brutal') el.classList.add('is-brutal');
    if (sc === 'dark') el.classList.add('is-dark');
    if (typeClass[fc.type]) el.classList.add(typeClass[fc.type]);
    if (fc.style === 1 && moodClass[fc.mood]) el.classList.add(moodClass[fc.mood]);

    /* accent */
    var hex = colourHex[fc.colour];
    var cta = $('[data-fc-cta]');
    cta.style.background = hex;
    var dark = ['#8B5CF6', '#0EA5E9', '#22C55E', '#F97316'].indexOf(hex) > -1;
    cta.style.color = dark ? '#fff' : '#1E1B18';

    var eb = $('[data-fc-eyebrow]');
    eb.style.color = (sc === 'cyber' || sc === 'dark' || sc === 'brutal') ? '' : hex;

    /* score */
    var total = styleScore[fc.style] + colourScore[fc.colour] + typeScore[fc.type] + moodScore[fc.mood];
    var numEl = $('[data-score-num]');
    var barEl = $('[data-score-bar]');
    var lvlEl = $('[data-score-level]');
    var notes = $('[data-score-notes]');

    numEl.textContent = total;
    barEl.style.width = total + '%';
    lvlEl.textContent = levelFor(total);

    var n = [];
    if (fc.style === 1) n.push([true, 'Style fits the brief: calm, credible, unhurried.']);
    else if (fc.style === 3) n.push([true, 'Dark Academia is a defensible choice \u2014 serious, scholarly.']);
    else n.push([false, 'The style fights the product. A mentorship platform must feel safe before it feels cool.']);

    if (fc.colour === 1) n.push([true, 'One accent, used sparingly. Lavender reads as premium without shouting.']);
    else n.push([false, 'The accent is louder than the message. It competes with the headline for attention.']);

    if (fc.type === 1) n.push([true, 'Serif display with a sans body: warmth up top, clarity underneath.']);
    else n.push([false, 'The typography works against readability. Voice is good; legibility is non-negotiable.']);

    if (fc.mood === 1) n.push([true, 'The mood board has one thread \u2014 warm neutrals and texture. Coherent.']);
    else n.push([false, 'The mood board has no thread. Mixed references read as indecision, not range.']);

    notes.innerHTML = n.map(function (x) {
      return '<li>' + (x[0] ? CHECK : CROSS) + '<span>' + x[1] + '</span></li>';
    }).join('');
    notes.className = 'ticklist' + (total < 70 ? ' ticklist--bad' : '');

    var st = $('[data-fc-state]');
    st.textContent = total >= 85 ? 'Strong direction' : total >= 70 ? 'Getting there' : 'Needs direction';
    st.className = 'chip ' + (total >= 85 ? 'chip--kd' : total >= 70 ? '' : 'chip--bad');
  }

  $$('[data-pick]').forEach(function (group) {
    var key = group.dataset.pick;
    $$('.pick__o', group).forEach(function (opt) {
      opt.addEventListener('click', function () {
        $$('.pick__o', group).forEach(function (o) { o.classList.toggle('is-on', o === opt); });
        fc[key] = +opt.dataset.v;
        renderFC();
      });
    });
  });
  renderFC();
  registerReset($('[data-pick]'), function () {
    fc.style = 1; fc.colour = 1; fc.type = 1; fc.mood = 1;
    $$('[data-pick]').forEach(function (group) {
      $$('.pick__o', group).forEach(function (o) {
        o.classList.toggle('is-on', +o.dataset.v === 1);
      });
    });
    renderFC();
  });

  /* ----------------------------------------------------------------------
     Per-slide "Try again" buttons — one on every interactive slide.
     Each one runs only the reset hooks registered for that slide.
     ---------------------------------------------------------------------- */
  var RESET_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 2.64-6.36"/><path d="M3 4v5h5"/></svg>';
  var resetSlides = [];
  slideResetters.forEach(function (r) {
    if (resetSlides.indexOf(r.slide) === -1) resetSlides.push(r.slide);
  });
  resetSlides.forEach(function (slide) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'slide-reset';
    btn.innerHTML = RESET_ICON + '<span>Try again</span>';
    btn.setAttribute('aria-label', 'Reset this slide');
    btn.title = 'Clear this slide and start again';
    btn.addEventListener('click', function () {
      slideResetters.forEach(function (r) { if (r.slide === slide) r.fn(); });
      btn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(0.94)' }, { transform: 'scale(1)' }],
        { duration: 220, easing: 'ease-out' }
      );
    });
    var anchor = $('.takeaway', slide);
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(btn, anchor);
    else {
      var inner = $('.slide__inner', slide) || slide;
      inner.appendChild(btn);
    }
  });

  /* expose a small hook for presenters */
  window.KDDeck = {
    go: go, next: next, prev: prev,
    score: function () { return score; },
    total: total
  };
})();
