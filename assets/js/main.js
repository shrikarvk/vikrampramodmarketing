/* Pramod Marketing — small, dependency-free enhancements.
   The page works without this file; it adds the menu, the drawing/finished
   slider, WhatsApp messages and the enquiry form. */
(function () {
  'use strict';

  var WA_NUMBER = '919620224616';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  function waLink(text) {
    return 'https://wa.me/' + WA_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function store(key, value) {
    try {
      if (value === undefined) return window.sessionStorage.getItem(key);
      window.sessionStorage.setItem(key, value);
    } catch (e) { /* storage can be blocked; that's fine */ }
    return null;
  }

  /* ---- WhatsApp links: the message lives in data-wa so it's easy to edit ---- */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waLink(a.getAttribute('data-wa'));
  });

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---- Header shadow once the page scrolls ---- */
  var header = document.querySelector('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- Mobile menu ---- */
  var nav = document.querySelector('[data-nav]');
  var menuBtn = document.querySelector('[data-menu-btn]');
  if (nav && menuBtn) {
    var setNav = function (open) {
      menuBtn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    };
    menuBtn.addEventListener('click', function () {
      setNav(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        menuBtn.focus();
      }
    });
    var desktop = window.matchMedia('(min-width: 1024px)');
    var closeOnDesktop = function () { if (desktop.matches) setNav(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', closeOnDesktop);
    else if (desktop.addListener) desktop.addListener(closeOnDesktop);
  }

  /* ---- Reveal sections as they scroll into view ---- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (hasIO && !reduceMotion) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { revealer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---- Highlight the menu item for the section on screen ---- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
  if (hasIO && navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (a) { linkFor[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
        var link = linkFor[entry.target.id];
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section').forEach(function (s) { spy.observe(s); });
  }

  /* ---- Drawing vs finished kitchen slider ---- */
  var compare = document.querySelector('[data-compare]');
  if (compare) {
    var render = compare.querySelector('.scene--render');
    var bpHost = compare.querySelector('[data-compare-bp]');
    var range = compare.querySelector('[data-compare-range]');

    // The blueprint is the same drawing, restyled by CSS.
    var bp = render.cloneNode(true);
    bp.querySelectorAll('[id]').forEach(function (n) { n.removeAttribute('id'); });
    ['defs', 'title', 'desc'].forEach(function (tag) {
      var el = bp.querySelector(tag);
      if (el) el.parentNode.removeChild(el);
    });
    bp.removeAttribute('role');
    bp.removeAttribute('aria-labelledby');
    bp.setAttribute('aria-hidden', 'true');
    bp.setAttribute('focusable', 'false');
    bp.classList.remove('scene--render');
    bp.classList.add('scene--bp');
    bpHost.appendChild(bp);
    compare.classList.add('is-enhanced');

    var touched = false;
    var hintFrame = 0;
    var setPos = function (p) {
      p = Math.max(0, Math.min(100, p));
      var r = Math.round(p);
      compare.style.setProperty('--pos', p + '%');
      range.value = String(r);
      range.setAttribute('aria-valuetext', r + '% design drawing, ' + (100 - r) + '% finished kitchen');
      compare.classList.toggle('is-bp-small', p < 24);
      compare.classList.toggle('is-render-small', p > 76);
    };
    var stopHint = function () {
      touched = true;
      if (hintFrame) cancelAnimationFrame(hintFrame);
      hintFrame = 0;
    };
    var posFrom = function (e) {
      var box = compare.getBoundingClientRect();
      return (e.clientX - box.left) / box.width * 100;
    };
    setPos(50);

    var activePointer = null;
    var moved = false;
    compare.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      stopHint();
      activePointer = e.pointerId;
      moved = false;
      compare.classList.add('is-dragging');
      if (e.pointerType === 'mouse') {
        e.preventDefault();
        try { compare.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        setPos(posFrom(e));
      }
    });
    compare.addEventListener('pointermove', function (e) {
      if (e.pointerId !== activePointer) return;
      moved = true;
      setPos(posFrom(e));
    });
    var endDrag = function (e) {
      if (e.pointerId !== activePointer) return;
      // A tap on a touch screen jumps the handle to that spot.
      if (e.type === 'pointerup' && e.pointerType !== 'mouse' && !moved) setPos(posFrom(e));
      activePointer = null;
      compare.classList.remove('is-dragging');
    };
    compare.addEventListener('pointerup', endDrag);
    compare.addEventListener('pointercancel', endDrag);

    range.addEventListener('input', function () { stopHint(); setPos(+range.value); });
    range.addEventListener('focus', function () {
      var visible = true;
      try { visible = range.matches(':focus-visible'); } catch (err) { /* older browsers */ }
      compare.classList.toggle('is-focused', visible);
    });
    range.addEventListener('blur', function () { compare.classList.remove('is-focused'); });

    // A gentle sweep the first time the slider is seen, so people know it moves.
    var playHint = function () {
      if (reduceMotion || touched) return;
      var keys = [[0, 50], [950, 26], [2050, 74], [2900, 50]];
      var start = performance.now();
      var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
      var step = function (now) {
        if (touched) return;
        var t = now - start;
        var i = 1;
        while (i < keys.length && keys[i][0] <= t) i++;
        if (i >= keys.length) { setPos(50); hintFrame = 0; return; }
        var a = keys[i - 1], b = keys[i];
        setPos(a[1] + (b[1] - a[1]) * ease((t - a[0]) / (b[0] - a[0])));
        hintFrame = requestAnimationFrame(step);
      };
      hintFrame = requestAnimationFrame(step);
    };
    if (hasIO) {
      var seen = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) {
          seen.disconnect();
          setTimeout(playHint, 800);
        }
      }, { threshold: 0.6 });
      seen.observe(compare);
    }
  }

  /* ---- Enquiry form: compose a WhatsApp message ---- */
  var form = document.querySelector('[data-enquiry]');
  if (form) {
    var error = form.querySelector('[data-form-error]');
    var field = function (name) { return form.elements.namedItem(name); };

    form.addEventListener('input', function (e) {
      var el = e.target;
      if (el.getAttribute('aria-invalid') === 'true' && el.value.trim()) {
        el.setAttribute('aria-invalid', 'false');
        if (!form.querySelector('[aria-invalid="true"]')) error.hidden = true;
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = field('name').value.trim();
      var need = field('need').value;
      var area = field('area').value.trim();
      var message = field('message').value.trim();

      var missing = [];
      [['name', name], ['need', need]].forEach(function (pair) {
        var el = field(pair[0]);
        el.setAttribute('aria-invalid', pair[1] ? 'false' : 'true');
        if (!pair[1]) missing.push(el);
      });
      if (missing.length) {
        error.textContent = missing.length === 2
          ? 'Please add your name and choose what you are interested in.'
          : (missing[0].name === 'name' ? 'Please add your name.' : 'Please choose what you are interested in.');
        error.hidden = false;
        missing[0].focus();
        return;
      }
      error.hidden = true;

      var lines = ['Hello Pramod Marketing!', '', 'Name: ' + name, 'Interested in: ' + need];
      if (area) lines.push('Area: ' + area);
      if (message) lines.push('', message);
      var url = waLink(lines.join('\n'));
      var win = window.open(url, '_blank');
      if (win) { try { win.opener = null; } catch (err) { /* ignore */ } }
      else window.location.href = url;
    });
  }

  /* ---- A friendly WhatsApp nudge, once per visit ---- */
  var bubble = document.querySelector('[data-wa-bubble]');
  if (bubble && store('pm-wa-bubble') !== 'done') {
    var hideBubble = function () {
      bubble.hidden = true;
      store('pm-wa-bubble', 'done');
      clearTimeout(bubbleTimer);
    };
    var bubbleTimer = setTimeout(function () {
      if (!document.body.classList.contains('nav-open')) bubble.hidden = false;
    }, 12000);
    bubble.querySelector('[data-wa-bubble-close]').addEventListener('click', hideBubble);
    document.querySelectorAll('.fab-wa, [data-wa]').forEach(function (a) {
      a.addEventListener('click', hideBubble);
    });
    form && form.addEventListener('focusin', hideBubble);
  }
})();
