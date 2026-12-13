/* EduLearn Theme Manager — Persistence & Two-Way UI Sync */
window.EduLearn = window.EduLearn || {};

window.EduLearn.theme = (function () {
  const STORAGE_KEY = 'edulearn_theme';
  const SUN_ICON =
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path>';
  const MOON_ICON =
    '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"></path>';

  let themeButton = null;
  let themeIcon = null;

  function isDark() {
    return document.body.classList.contains('dark-mode');
  }

  function getInitialTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch (_) {
      // Ignore storage restrictions
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function syncUI(darkMode) {
    if (themeIcon) {
      themeIcon.innerHTML = darkMode ? MOON_ICON : SUN_ICON;
    }
    if (themeButton) {
      const label = darkMode ? 'Switch to light mode' : 'Switch to dark mode';
      themeButton.setAttribute('aria-label', label);
      themeButton.setAttribute('title', label);
      themeButton.setAttribute('aria-pressed', String(darkMode));
    }

    // Two-way sync with Settings page controls when visible
    const settingsBtn = document.getElementById('settingsThemeButton');
    const settingsSwitch = document.getElementById('settingsThemeSwitch');
    const settingsDesc = document.getElementById('settingsThemeDescription');
    const settingsIcon = document.getElementById('settingsThemeIcon');

    if (settingsBtn) settingsBtn.setAttribute('aria-pressed', String(darkMode));
    if (settingsSwitch) settingsSwitch.classList.toggle('active', darkMode);
    if (settingsDesc) {
      settingsDesc.textContent = darkMode
        ? 'Dark appearance is enabled'
        : 'Light appearance is enabled';
    }
    if (settingsIcon) settingsIcon.textContent = darkMode ? '🌙' : '☀️';
  }

  function apply(darkMode, persist = true) {
    document.body.classList.toggle('dark-mode', darkMode);
    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, darkMode ? 'dark' : 'light');
      } catch (_) {
        // Ignore storage restrictions
      }
    }
    syncUI(darkMode);
  }

  function toggle() {
    apply(!isDark(), true);
  }

  function init() {
    themeButton = document.getElementById('themeButton');
    themeIcon = document.getElementById('themeIcon');

    apply(getInitialTheme(), false);

    if (themeButton) {
      themeButton.addEventListener('click', toggle);
    }
  }

  return { init, toggle, apply, isDark, syncUI };
})();
