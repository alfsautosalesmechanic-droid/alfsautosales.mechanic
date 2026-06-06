(function () {
  var btns = document.querySelectorAll('.theme-btn');
  var cur  = document.documentElement.dataset.theme || '';

  function setActive(t) {
    btns.forEach(function (b) {
      b.classList.toggle('active', (b.dataset.t || '') === t);
    });
    // date/time inputs need matching color-scheme
    document.querySelectorAll('input[type="date"],input[type="time"]').forEach(function (el) {
      el.style.colorScheme = t === 'blush' ? 'light' : 'dark';
    });
  }

  setActive(cur);

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var t = this.dataset.t || '';
      if (t) {
        document.documentElement.dataset.theme = t;
      } else {
        delete document.documentElement.dataset.theme;
      }
      localStorage.setItem('alf-theme', t);
      setActive(t);
    });
  });
})();
