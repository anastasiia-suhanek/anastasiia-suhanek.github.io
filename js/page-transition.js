/* Home tile → case cover: one cross-document view transition (2026-12-15).
   The clicked tile and the case cover share names, so the tile's colour, title, number and sheet fly to their places.
   Browsers without cross-document view transitions just load the page */
(function () {
  'use strict';
  // [name, part of the home tile, part of the case cover]
  // Text rides along too (2026-12-15): the tile's meta and title land on the eyebrow and the h1, the lead and the caption fade in on the cover,
  // so the colour box never hides the cover's words and nothing pops in after it lands
  var parts = [
    ['cover-bg',    null,          '.hero--cover > .cover-bg'],
    ['cover-eye',   '.vc-meta',    '.hero--cover > .hero-eyebrow'],
    ['cover-title', '.vc-title',   '.hero--cover > h1'],
    ['cover-desc',  null,          '.hero--cover > .hero-desc'],
    ['cover-num',   '.vc-bot b',   '.cover-num b'],
    ['cover-cap',   '.vc-bot > span', '.cover-num > span'],
    ['cover-sheet', '.vc-sheet, .tp-phone', '.cover-art .fan-c']
  ];
  // The first shown match: the RU and EN leads are two paragraphs, one hidden, and a name may sit on one box only
  function shown(root, sel) {
    return Array.prototype.find.call(root.querySelectorAll(sel), function (el) { return el.getClientRects().length > 0; }) || null;
  }
  function page(url) {
    try { return new URL(url, location.href).pathname.split('/').pop().replace(/\.html$/, ''); } catch (e) { return ''; }
  }
  function tileFor(url) {
    var p = page(url);
    if (!p) return null;
    return Array.prototype.find.call(document.querySelectorAll('a.vc'), function (a) { return page(a.href) === p; }) || null;
  }
  function nameTile(tile, on) {
    parts.forEach(function (x) {
      if (!x[1] && x[0] !== 'cover-bg') return; // cover-only part
      var el = x[1] ? shown(tile, x[1]) : tile;
      if (el) el.style.viewTransitionName = on ? x[0] : '';
    });
  }
  function nameCover() {
    if (!document.querySelector('.hero--cover')) return false;
    parts.forEach(function (x) {
      var el = shown(document, x[2]);
      if (el) el.style.viewTransitionName = x[0];
    });
    return true;
  }

  // Leaving a page: the home names the clicked tile, a case names its cover
  window.addEventListener('pageswap', function (e) {
    if (!e.viewTransition || !e.activation) return;
    // Only home → case morphs. Going back is a plain page load: the tile may be off screen and the home page scrolls into place late
    var tile = tileFor(e.activation.entry.url);
    if (tile) nameTile(tile, true);
    else e.viewTransition.skipTransition();
  });

  // Arriving: the same names on this side
  window.addEventListener('pagereveal', function (e) {
    if (!e.viewTransition) return;
    var from = window.navigation && navigation.activation && navigation.activation.from;
    if (!from) return;
    if (tileFor(from.url)) { e.viewTransition.skipTransition(); return; }
    var hero = document.querySelector('.hero--cover');
    var fromHome = page(from.url) === 'index' || page(from.url) === '';
    if (!hero || !fromHome) { e.viewTransition.skipTransition(); return; } // a case without a cover yet: plain load
    {
      nameCover();
      // The colour box is drawn by the transition itself, in the case's tint (see warm.css)
      document.documentElement.style.setProperty('--vt-tint', hero.style.getPropertyValue('--tint'));
      // The cover is already in place: the front sheet skips its entrance, the side sheets fan out once the morph lands.
      // A prerendered page may have played them already, so they start over
      document.documentElement.classList.add('vt-in');
      document.querySelectorAll('.cover-art--fan .fan-l, .cover-art--fan .fan-r').forEach(function (el) {
        el.getAnimations().forEach(function (a) { a.currentTime = 0; a.play(); });
      });
    }
  });
})();
