(function () {
  'use strict';

  // Warm is the only style: a skin over the Swiss layout on the four-column grid (css/swiss.css, grid.css, warm.css)
  document.documentElement.classList.add('swiss', 'warm', 'g4');
  document.documentElement.setAttribute('data-theme', 'light');

  function getSaved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function save(lang) {
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  function detect() {
    var saved = getSaved();
    if (saved === 'en' || saved === 'ru') return saved;
    var nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
    return nav.startsWith('ru') ? 'ru' : 'en';
  }

  // Tab title and search/preview description follow the language too; RU copies sit in data-ru
  function meta(lang) {
    var t = document.querySelector('title'), d = document.querySelector('meta[name="description"]');
    [t, d].forEach(function (el) {
      if (!el || !el.hasAttribute('data-ru')) return;
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el === t ? document.title : el.content);
      var v = el.getAttribute(lang === 'ru' ? 'data-ru' : 'data-en');
      if (el === t) document.title = v; else el.content = v;
    });
    // Screen readers on the Russian version read Russian alt texts: RU copies sit in data-alt-ru
    document.querySelectorAll('img[data-alt-ru]').forEach(function (img) {
      if (!img.hasAttribute('data-alt-en')) img.setAttribute('data-alt-en', img.alt);
      img.alt = img.getAttribute(lang === 'ru' ? 'data-alt-ru' : 'data-alt-en');
    });
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    meta(lang);
    save(lang);
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('lang-active', btn.dataset.lang === lang);
    });
  }

  window.setLang = apply;

  window.toggleNav = function (force, skipFocus) {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    var open = typeof force === 'boolean' ? force : !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    var btn = nav.querySelector('.nav-hamburger');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var first = nav.querySelector('.nav-links a');
      if (first) first.focus();
    } else if (!skipFocus && nav.contains(document.activeElement) && btn) {
      btn.focus();
    }
  };

  // Set immediately to avoid flash of wrong language
  document.documentElement.lang = detect();

  document.addEventListener('DOMContentLoaded', function () {
    // No language picker: the browser language decides, the EN / RU toggle is always in the nav
    apply(detect());
    // Close mobile nav when any nav link is tapped
    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        window.toggleNav(false, true);
      });
    });
    // Escape closes the sheet and returns focus to the button
    document.addEventListener('keydown', function (e) {
      var nav = document.querySelector('.nav');
      if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) window.toggleNav(false);
    });
  });
})();
