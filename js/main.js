(function () {
  var html = document.documentElement;
  var ls = localStorage;

  /* ── Theme ── */
  function resolveAutoTheme() {
    var h = new Date().getHours();
    return (h >= 20 || h < 7 || window.matchMedia('(prefers-color-scheme: dark)').matches)
      ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    html.classList.remove('dark', 'light');
    html.classList.add(theme);
    document.getElementById('iconSun').style.display  = theme === 'light' ? 'block' : 'none';
    document.getElementById('iconMoon').style.display = theme === 'dark'  ? 'block' : 'none';
  }

  /* Class first: loaded in <head>, the page never paints in the wrong theme */
  var theme = ls.getItem('theme') || resolveAutoTheme();
  html.classList.add(theme);

  function init() {
    /* ── Shared controls, so every page gets the same two buttons.
       Play pages have a bar and a footer for them, others get them in the corners ── */
    var bar = document.querySelector('.app-bar');
    (bar || document.body).insertAdjacentHTML(bar ? 'beforeend' : 'afterbegin',
      '<button type="button" lang="en" class="theme-toggle" id="themeToggle" aria-label="Toggle dark/light mode">' +
      '<svg id="iconSun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="4"/>' +
      '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>' +
      '</svg>' +
      '<svg id="iconMoon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
      '</svg>' +
      '</button>'
    );
    (document.querySelector('.app-end') || document.body).insertAdjacentHTML('beforeend',
      '<button type="button" lang="en" class="a11y-btn" id="a11yBtn" aria-label="Enable accessibility mode" aria-pressed="false" title="Accessibility: high contrast + reduce motion">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="4" r="1.5" fill="currentColor" stroke="none"/>' +
      '<path d="M9 9h6M12 9v7M9 21l3-5 3 5"/>' +
      '<line class="strike" x1="3" y1="3" x2="21" y2="21" stroke-width="1.5"/>' +
      '</svg>' +
      '</button>'
    );

    applyTheme(theme);

    document.getElementById('themeToggle').addEventListener('click', function () {
      var btn = this;
      var next = html.classList.contains('dark') ? 'light' : 'dark';
      ls.setItem('theme', next);
      applyTheme(next);
      btn.classList.remove('spin');
      void btn.offsetWidth;
      btn.classList.add('spin');
      btn.addEventListener('animationend', function () {
        btn.classList.remove('spin');
      }, { once: true });
    });

    /* ── Accessibility mode (high contrast + reduce motion) ── */
    var a11yBtn = document.getElementById('a11yBtn');

    function setA11y(on) {
      html.classList.toggle('a11y', on);
      html.classList.toggle('no-motion', on);
      a11yBtn.classList.toggle('active', on);
      a11yBtn.setAttribute('aria-pressed', String(on));
      a11yBtn.setAttribute('aria-label', on ? 'Disable accessibility mode' : 'Enable accessibility mode');
    }

    var saved = ls.getItem('a11y');
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setA11y(saved === '1' || (saved === null && prefersReduced));

    a11yBtn.addEventListener('click', function () {
      var on = !html.classList.contains('a11y');
      setA11y(on);
      ls.setItem('a11y', on ? '1' : '0');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
