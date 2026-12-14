/* Flow cover on the home page (Warm): hovering or focusing the case card plays the flow once, leaving fades back.
   Markup and look: .rb-flow in index.html and css/warm.css; prototype dev/cover-flow.html.
   The stage is drawn in 400×400 px and scaled to the cover's width through --k */
(function () {
  var covers = document.querySelectorAll('.rb-flow');
  if (!covers.length) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var spring = 'cubic-bezier(.2, .9, .25, 1)', glide = 'cubic-bezier(.65, 0, .35, 1)', out = 'cubic-bezier(.2, .7, .3, 1)';
  /* Buttons in phone px (k = 200/360): Top up wallet, Preview & top up, Top up */
  var W = [100, 236], P = [100, 267], T = [100, 380];
  /* Camera: zoom s on phone point p, put it at stage point (sx, sy); the phone sits at stage (100, 24) */
  function cam(s, p, sx, sy) { return 'translate(' + (sx - 100 - s * p[0]) + 'px,' + (sy - 24 - s * p[1]) + 'px) scale(' + s + ')'; }
  function at(p, s, dx, dy) { return 'translate(' + (p[0] + (dx || 0)) + 'px,' + (p[1] + (dy || 0)) + 'px) scale(' + s + ')'; }
  var REST = 'translate(0px,0px) scale(1)';

  covers.forEach(function (cover) {
    var stage = cover.querySelector('.fl-stage'), row = cover.closest('.rb-row') || cover;
    var $ = function (s) { return cover.querySelector(s); };
    var anims = [], playing = false;
    new ResizeObserver(function () { stage.style.setProperty('--k', cover.clientWidth / 400); }).observe(cover);

    function a(sel, frames, opt) { anims.push($(sel).animate(frames, Object.assign({ fill: 'both' }, opt))); }

    function play() {
      if (reduce.matches || playing) return;
      playing = true; anims.forEach(function (x) { x.cancel(); }); anims = [];
      var D = 4600, t1 = .2 * D, t2 = .42 * D, t3 = .66 * D, t4 = .8 * D;
      a('.fl-cam', [
        { offset: 0,   transform: REST, easing: glide },
        { offset: .13, transform: cam(1.45, W, 200, 210), easing: glide },
        { offset: .2,  transform: cam(1.45, W, 200, 210), easing: glide },
        { offset: .3,  transform: cam(1.45, P, 200, 220), easing: glide },
        { offset: .42, transform: cam(1.45, P, 200, 220), easing: glide },
        { offset: .54, transform: cam(1.45, T, 200, 250), easing: glide },
        { offset: .66, transform: cam(1.45, T, 200, 250), easing: spring },
        { offset: .8,  transform: REST },
        { offset: 1,   transform: REST }
      ], { duration: D });
      a('.fl-touch', [
        { offset: 0,   opacity: 0, transform: at(W, 1, 70, 94) },
        { offset: .1,  opacity: 0, transform: at(W, 1, 50, 64) },
        { offset: .15, opacity: 1, transform: at(W, 1) },
        { offset: .17, opacity: 1, transform: at(W, .75) },
        { offset: .2,  opacity: 1, transform: at(W, 1) },
        { offset: .36, opacity: 1, transform: at(P, 1) },
        { offset: .38, opacity: 1, transform: at(P, .75) },
        { offset: .41, opacity: 1, transform: at(P, 1) },
        { offset: .6,  opacity: 1, transform: at(T, 1) },
        { offset: .62, opacity: 1, transform: at(T, .75) },
        { offset: .65, opacity: 1, transform: at(T, 1) },
        { offset: .7,  opacity: 0, transform: at(T, 1, 20, 30) },
        { offset: 1,   opacity: 0, transform: at(T, 1, 20, 30) }
      ], { duration: D });
      [['.fl-b1', .17], ['.fl-b2', .38], ['.fl-b3', .62]].forEach(function (r) {
        a(r[0] + ' .fl-rip', [{ opacity: 1, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(.7)', offset: .6 }, { opacity: 0, transform: 'scale(1)' }], { duration: 500, delay: r[1] * D, easing: out });
      });
      a('.fl-scrim', [{ opacity: 0 }, { opacity: .45 }], { duration: 300, delay: t1, easing: out });
      a('.fl-amount', [{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 560, delay: t1, easing: spring });
      a('.fl-amount', [{ transform: 'none' }, { transform: 'translateX(-30%)', opacity: .6 }], { duration: 480, delay: t2, easing: glide, fill: 'forwards' });
      a('.fl-confirm', [{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 480, delay: t2, easing: glide });
      a('.fl-confirm', [{ transform: 'none' }, { transform: 'translateX(-30%)', opacity: .6 }], { duration: 480, delay: t3, easing: glide, fill: 'forwards' });
      a('.fl-success', [{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 480, delay: t3, easing: glide });
      a('.fl-check', [{ transform: 'scale(0) rotate(-30deg)' }, { transform: 'scale(1.18) rotate(6deg)', offset: .65 }, { transform: 'none' }], { duration: 560, delay: t4, easing: out });
      a('.fl-check path', [{ strokeDashoffset: 20 }, { strokeDashoffset: 0 }], { duration: 360, delay: t4 + 280, easing: out });
      a('.fl-burst', [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(.9)', offset: .35 }, { opacity: 0, transform: 'scale(1.25)' }], { duration: 640, delay: t4 + 120, easing: out });
    }

    function reset() {
      if (!playing) return;
      playing = false;
      var fo = stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'ease-out' });
      fo.onfinish = function () {
        if (playing) return;
        anims.forEach(function (x) { x.cancel(); }); anims = [];
        stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-in' });
      };
    }
    row.addEventListener('mouseenter', play);
    row.addEventListener('mouseleave', reset);
    row.addEventListener('focus', play);
    row.addEventListener('blur', reset);
  });
})();
