// Sets the theme before first paint: the shopper's stored choice, else the system setting.
// A separate same-origin file, so the content security policy needs no inline script.
(function () {
  var stored = null;
  try {
    stored = localStorage.getItem('filet.v1.theme');
  } catch {
    // Storage is blocked: follow the system.
  }
  var system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', stored === 'light' || stored === 'dark' ? stored : system);
})();
