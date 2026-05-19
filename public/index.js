window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  const themeToggle = document.getElementById('theme-toggle');
  const themeToggleMobile = document.getElementById('theme-toggle-mobile');

  function setTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    if (themeToggle) themeToggle.querySelector('i').className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    if (themeToggleMobile) themeToggleMobile.querySelector('i').className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  if (savedTheme === 'dark') {
    setTheme(true);
  }

  const titleContainer = document.querySelector('.title-container');
  if (titleContainer) {
    titleContainer.classList.add('animate');
  }

  const loader = document.getElementById('page-loader');
  if (loader) {
    loader.classList.add('loaded');
    setTimeout(() => loader.remove(), 700);
  }

  function setupThemeToggle(toggle) {
    if (!toggle) return;
    toggle.addEventListener('click', () => {
      setTheme(!document.body.classList.contains('dark'));
    });
  }

  setupThemeToggle(themeToggle);
  setupThemeToggle(themeToggleMobile);

  const getStartedBtn = document.querySelector('.get-started-btn');
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', () => {
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    });
  }
});

// Fallback: hide loader after 3 seconds if not already hidden
setTimeout(() => {
  const loader = document.getElementById('page-loader');
  if (loader && !loader.classList.contains('loaded')) {
    loader.classList.add('loaded');
    setTimeout(() => loader.remove(), 700);
  }
}, 3000);
