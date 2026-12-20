/**
 * ASIES — Ortak Aydınlık (Eski Kitap) & Karanlık (Karanlık Orman) Tema Yöneticisi
 * Kullanıcının tema seçimini localStorage'da saklar ve tüm sayfalarda eşitler.
 */
(function (global) {
  'use strict';

  const THEME_KEY = 'asies_v1_theme'; // 'light' | 'dark'

  function getTheme() {
    try {
      return global.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('theme-dark-forest', isDark);
    if (document.body) {
      document.body.classList.toggle('theme-dark-forest', isDark);
    }
    try {
      global.localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch (e) {
      // yoksay
    }
    syncButtons(isDark);
    window.dispatchEvent(new CustomEvent('asies-theme-change', { detail: { theme: isDark ? 'dark' : 'light' } }));
  }

  function syncButtons(isDark) {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      const label = btn.querySelector('[data-theme-label]');
      if (label) {
        label.textContent = isDark ? 'Aydınlık Mod' : 'Karanlık Mod';
      }
    });
  }

  function initThemeToggle() {
    applyTheme(getTheme());
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const next = getTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        if (global.AsiesAudio) global.AsiesAudio.playPageFlip();
      });
    });
  }

  global.AsiesTheme = {
    get: getTheme,
    set: applyTheme,
    toggle() {
      const next = getTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      return next;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeToggle);
  } else {
    initThemeToggle();
  }
})(window);
