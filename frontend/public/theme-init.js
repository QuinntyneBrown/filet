// Sets the theme before first paint: the shopper's stored choice, else the system setting.
// A separate same-origin file, so the content security policy needs no inline script.
(function () {
  var stored = null;
  try {
    var saved = JSON.parse(localStorage.getItem('filet.v1.theme'));
    stored = saved && saved.v === 1 ? saved.value : null;
  } catch {
    // Storage is blocked or holds something unreadable: follow the system.
  }
  var system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', stored === 'light' || stored === 'dark' ? stored : system);
})();
