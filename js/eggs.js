/* Easter egg on every page (not the CV): a note in the DevTools console for the curious */
(function () {
  'use strict';

  var ru = function () { return document.documentElement.lang === 'ru'; };

  // Console
  var tram =
    '   _____________________\n' +
    '  |  [ ]  [ ]  [ ]  [ ] |  22 → your team\n' +
    '  |_____________________|\n' +
    '    (o)            (o)\n' +
    '==========================';
  try {
    console.log('%c' + tram, 'font-family:monospace;color:#FFB547');
    console.log(ru()
      ? '%cРаз вы заглянули сюда, нам точно есть о чём поговорить\nanastasiia.suhanek@gmail.com · t.me/suhastasiia'
      : '%cIf you’re reading this, we definitely have things to talk about\nanastasiia.suhanek@gmail.com · t.me/suhastasiia',
      'font:14px/20px system-ui,sans-serif');
  } catch (e) {}

})();
