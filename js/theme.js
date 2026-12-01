// Theme: the page follows the system setting until the visitor picks a theme with the
// button, then remembers that choice. The inline script in <head> applies a saved choice
// before the first paint; this file only wires the button and keeps its label current.
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme-toggle');
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var colors = { light: '#f3f3ef', dark: '#131316' };

  function current() {
    return root.dataset.theme || (system.matches ? 'dark' : 'light');
  }

  function sync() {
    var theme = current();
    if (button) button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    // Once the visitor has chosen, the browser bar follows the choice, not the system.
    if (root.dataset.theme) {
      document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
        meta.setAttribute('content', colors[theme]);
      });
    }
  }

  if (button) {
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });
  }

  if (system.addEventListener) system.addEventListener('change', sync);
  else if (system.addListener) system.addListener(sync);
  sync();
})();
