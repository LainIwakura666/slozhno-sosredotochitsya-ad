(function () {
  'use strict';

  const STORAGE_KEY = 'theme';
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-theme]');

  function applyTheme(theme) {
    root.classList.remove('theme-dark', 'theme-light', 'theme-auto');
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
      applyTheme('dark');
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.theme);
    });
  });

  init();
})();
