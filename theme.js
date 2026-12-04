const storageKey = 'resume-theme';
const root = document.documentElement;
const toggle = document.querySelector('[data-theme-toggle]');
const label = toggle.querySelector('[data-theme-label]');

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(storageKey);
} catch {
  // Keep the theme control working when storage is disabled.
}

let theme = savedTheme === 'light' || savedTheme === 'dark'
  ? savedTheme
  : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function applyTheme(nextTheme, persist = false) {
  theme = nextTheme;
  root.dataset.theme = theme;
  toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  label.textContent = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';

  if (persist) {
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // Theme still changes for this visit when storage is disabled.
    }
  }
}

applyTheme(theme);
toggle.addEventListener('click', () => {
  applyTheme(theme === 'dark' ? 'light' : 'dark', true);
});
