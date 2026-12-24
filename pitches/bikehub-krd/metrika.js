/* Внешний скрипт аналитики БайкХаб (совместим со строгим CSP без inline-скриптов).
 * После создания счётчика Яндекс Метрики впишите его числовой ID в METRIKA_ID ниже.
 */
(function () {
  'use strict';

  var METRIKA_ID = null; // Например: 98765432
  var fired = Object.create(null);

  function consentAllowsAnalytics() {
    try {
      return window.localStorage.getItem('bikehub_cookie_consent') !== 'essential';
    } catch (_) {
      return true;
    }
  }

  function loadMetrika() {
    if (!METRIKA_ID || !consentAllowsAnalytics()) return;
    if (window.ym) return;

    window.ym = function () {
      (window.ym.a = window.ym.a || []).push(arguments);
    };
    window.ym.l = Number(new Date());

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://mc.yandex.ru/metrika/tag.js';
    var first = document.getElementsByTagName('script')[0];
    if (first && first.parentNode) first.parentNode.insertBefore(s, first);

    window.ym(METRIKA_ID, 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true
    });
  }

  window.bikehubTrack = function (goalName) {
    if (!METRIKA_ID || typeof window.ym !== 'function' || !consentAllowsAnalytics()) return;
    var now = Date.now();
    if (fired[goalName] && now - fired[goalName] < 1500) return;
    fired[goalName] = now;
    try {
      window.ym(METRIKA_ID, 'reachGoal', goalName);
    } catch (_) {}
  };

  document.addEventListener('DOMContentLoaded', function () {
    loadMetrika();

    document.querySelectorAll('a[href^="https://t.me/"]').forEach(function (el) {
      el.addEventListener('click', function () { window.bikehubTrack('tg_click'); });
    });
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (el) {
      el.addEventListener('click', function () { window.bikehubTrack('wa_click'); });
    });
    document.querySelectorAll('a[href^="tel:"]').forEach(function (el) {
      el.addEventListener('click', function () { window.bikehubTrack('phone_click'); });
    });
  });
})();
