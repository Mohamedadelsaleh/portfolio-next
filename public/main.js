/* Progressive enhancement only. With this file missing or broken, every
   section is still visible and every link works. */
(function () {
  'use strict';

  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };

  /* ---------- scroll progress ---------- */
  var bar = doc.getElementById('bar');
  function progress() {
    if (!bar) return;
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) * 100 : 0).toFixed(2) + '%';
  }

  /* ---------- reveal: visible by default, hidden only when JS confirms
       the element starts below the fold ---------- */
  var revealables = [].slice.call(doc.querySelectorAll('.reveal'));
  var pending = [];

  function below(el) { return el.getBoundingClientRect().top > window.innerHeight * 0.94; }
  function show(el) {
    el.classList.remove('is-below');
    var i = pending.indexOf(el);
    if (i > -1) pending.splice(i, 1);
  }

  if (!reduce.matches && 'IntersectionObserver' in window && revealables.length) {
    revealables.forEach(function (el) {
      if (below(el)) { el.classList.add('is-below'); pending.push(el); }
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });

    pending.forEach(function (el) { io.observe(el); });

    var clearAll = function () { pending.slice().forEach(show); };
    window.addEventListener('scroll', function () {
      pending.slice().forEach(function (el) { if (!below(el)) show(el); });
    }, { passive: true });
    window.addEventListener('resize', function () {
      pending.slice().forEach(function (el) { if (!below(el)) show(el); });
    });
    window.addEventListener('touchstart', clearAll, { passive: true, once: true });
    window.addEventListener('pointerdown', clearAll, { passive: true, once: true });
    setTimeout(clearAll, 6000);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    raf(function () { progress(); ticking = false; });
  }, { passive: true });
  progress();
  /* ---------- ambient sound ----------
     The visitor's first action anywhere on the page starts it, and it plays on.
     Pressing the sound button stops it completely: after that no scroll, no
     click, no download brings it back, only the button itself. */
  var soundBtn = doc.getElementById('sound');
  if (soundBtn) {
    var audio = null;
    var playing = false;
    var starting = false;
    var armed = false;
    var muted = false;                 // the visitor pressed it off: final until they press it on
    var fadeTimer = 0;
    var attempt = 0;
    var lastNudge = 0;
    var TARGET = 0.55;                 // sits under the page, never over it
    var FADE = 1500;                   // it arrives while someone is reading
    var label = soundBtn.querySelector('.sound__label');

    // A mute stored by an earlier build belongs to that visit, not this one, so
    // it is cleared instead of obeyed: it used to leave the site silent forever.
    try {
      localStorage.removeItem('ma-ambient-v3');
      sessionStorage.removeItem('ma-ambient-v3');
    } catch (e) {}

    var paint = function (state) {
      playing = state;
      soundBtn.setAttribute('aria-pressed', state ? 'true' : 'false');
      if (label) label.textContent = state ? 'Sound on' : 'Sound off';
    };

    // The element is built the first time the page decides to play, so the file
    // is never fetched before that and nothing waits on it.
    var ensure = function () {
      if (audio) return audio;
      audio = new Audio();
      audio.loop = true;
      audio.preload = 'auto';
      audio.src = '/assets/ambient-loop.mp3';
      audio.volume = 0;
      return audio;
    };

    var fadeIn = function () {
      clearInterval(fadeTimer);
      audio.volume = 0;
      var t0 = Date.now();
      fadeTimer = setInterval(function () {
        var k = Math.min(1, (Date.now() - t0) / FADE);
        audio.volume = TARGET * k;
        if (k === 1) clearInterval(fadeTimer);
      }, 50);
    };

    var start = function () {
      if (muted || playing || starting) return;   // many gestures, one start; a mute is final
      starting = true;
      var mine = ++attempt;
      var a = ensure();
      var p = null;
      try { p = a.play(); } catch (e) { p = null; }
      var ok = function () {
        if (mine !== attempt) return;
        starting = false;
        fadeIn();
        paint(true);
        disarm();
      };
      var no = function () {
        if (mine !== attempt) return;
        starting = false;
        clearInterval(fadeTimer);
        try { a.pause(); } catch (e) {}
        a.volume = 0;
        paint(false);                 // nothing is playing, so it says off
      };
      if (p && p.then) { p.then(ok, no); } else { ok(); }
    };

    var stop = function () {
      muted = true;                   // from here on nothing but the button restarts it
      attempt++;
      starting = false;
      disarm();
      clearInterval(fadeTimer);
      if (audio) {
        try { audio.pause(); } catch (e) {}
        try { audio.currentTime = 0; } catch (e) {}
        audio.volume = 0;
      }
      paint(false);
    };

    // Any action counts, but the button deals with itself. Once the visitor has
    // turned the sound off these listeners are gone, so nothing can fire them.
    var onAction = function (e) {
      if (muted) return;
      if (e && e.target && soundBtn.contains(e.target)) return;
      start();
    };
    // Scrolling is not a user activation everywhere, so it gets one attempt a
    // second rather than one per event; the press and key listeners are exact.
    var onScroll = function (e) {
      if (muted) return;
      if (e && e.target && soundBtn.contains(e.target)) return;
      var now = Date.now();
      if (now - lastNudge < 1000) return;
      lastNudge = now;
      start();
    };
    var arm = function () {
      if (armed || muted) return;
      armed = true;
      window.addEventListener('pointerdown', onAction, { passive: true });
      window.addEventListener('touchstart', onAction, { passive: true });
      window.addEventListener('click', onAction);
      window.addEventListener('keydown', onAction);
      window.addEventListener('wheel', onScroll, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
    };
    var disarm = function () {
      if (!armed) return;
      armed = false;
      window.removeEventListener('pointerdown', onAction);
      window.removeEventListener('touchstart', onAction);
      window.removeEventListener('click', onAction);
      window.removeEventListener('keydown', onAction);
      window.removeEventListener('wheel', onScroll);
      window.removeEventListener('scroll', onScroll);
    };

    soundBtn.addEventListener('click', function () {
      if (playing || starting) { stop(); return; }   // a press while it plays means off
      muted = false;                                 // and it is the only way back on
      start();
      if (!playing && !starting) arm();              // the browser refused: a later action retries
    });

    arm();   // no autoplay attempt at load: the visitor's first action starts it
  }
})();
