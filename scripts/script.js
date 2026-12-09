(function () {
  'use strict';

  const STORAGE_KEY = 'theme';
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-theme]');

  function applyTheme(theme) {
    root.className = '';
    root.classList.add(`theme-${theme}`);
    localStorage.setItem(STORAGE_KEY, theme);
    updateButtons(theme);
  }

  function updateButtons(activeTheme) {
    buttons.forEach((btn) => {
      const isActive = btn.dataset.theme === activeTheme;
      btn.classList.toggle('is-active', isActive);
      btn.disabled = isActive;
    });
  }

  function init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      applyTheme(saved);
    } else {
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      applyTheme(prefersLight ? 'light' : 'dark');
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.theme);
    });
  });

  init();
})();
