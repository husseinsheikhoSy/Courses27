/* theme.js — Day / Night (Kaggle Nebula palette). Button: any element with class .theme-btn. Remembered in localStorage. */
(function () {
  'use strict';
  var KEY = 'c27_theme_v1', tg = (window.Telegram && window.Telegram.WebApp) || null, root = document.documentElement;
  function stored() { try { var s = localStorage.getItem(KEY); return (s === 'light' || s === 'dark') ? s : null; } catch (e) { return null; } }
  function syncTelegram() {
    var bg = root.getAttribute('data-theme') === 'dark' ? '#070D1D' : '#F3F7FF';
    try { if (tg) { tg.setHeaderColor && tg.setHeaderColor(bg); tg.setBackgroundColor && tg.setBackgroundColor(bg); tg.setBottomBarColor && tg.setBottomBarColor(bg); } } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', bg);
  }
  function paint() {
    var d = root.getAttribute('data-theme') === 'dark';
    [].forEach.call(document.querySelectorAll('.theme-btn'), function (b) { b.textContent = d ? '☀️' : '🌙'; b.setAttribute('aria-label', d ? 'Switch to day mode' : 'Switch to night mode'); });
  }
  function set(t, persist) {
    t = t === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', t);
    if (persist !== false) { try { localStorage.setItem(KEY, t); } catch (e) {} }
    syncTelegram(); paint();
    try { document.dispatchEvent(new CustomEvent('themechange', { detail: t })); } catch (e) {}
  }
  root.setAttribute('data-theme', stored() || 'light');   // light by default; night only after the toggle is tapped
  window.AppTheme = {
    get: function () { return root.getAttribute('data-theme'); },
    set: function (t) { set(t, true); },
    toggle: function () { set(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true); },
    syncTelegram: syncTelegram
  };
  function mount() {
    [].forEach.call(document.querySelectorAll('.theme-btn'), function (b) {
      b.addEventListener('click', function () { window.AppTheme.toggle(); try { tg && tg.HapticFeedback && tg.HapticFeedback.impactOccurred('light'); } catch (e) {} });
    });
    paint(); syncTelegram();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
