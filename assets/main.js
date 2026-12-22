(function () {
  var root = document.documentElement;

  // Tema
  var themeBtn = document.querySelector('.theme-btn');
  var system = matchMedia('(prefers-color-scheme: dark)');
  var isDark = function () {
    return root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  };
  var syncTheme = function () {
    themeBtn.setAttribute('aria-label', isDark() ? 'Usar tema claro' : 'Usar tema escuro');
    if (!root.dataset.theme) return;
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      meta.content = isDark() ? '#17222F' : '#F3F6FA';
    });
  };
  themeBtn.addEventListener('click', function () {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* sem persistência */ }
    syncTheme();
  });
  system.addEventListener('change', syncTheme);
  syncTheme();

  // Menu no celular
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  var setMenu = function (open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Fechar' : 'Menu';
    menu.classList.toggle('open', open);
  };
  var isOpen = function () { return menuBtn.getAttribute('aria-expanded') === 'true'; };
  menuBtn.addEventListener('click', function () { setMenu(!isOpen()); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (isOpen() && !e.target.closest('.top')) setMenu(false);
  });

  menu.addEventListener('focusout', function (e) {
    if (isOpen() && e.relatedTarget && !e.relatedTarget.closest('.top')) setMenu(false);
  });

  // Seção atual na navegação
  var links = menu.querySelectorAll('a');
  var sections = document.querySelectorAll('main > section[id]');
  var clicked = ''; // item escolhido no menu vale até a pessoa rolar a página
  var mark = function () {
    var id = clicked;
    if (!id) {
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= innerHeight * 0.35) id = s.id;
      });
      // O contato é curto e pode não alcançar a linha de leitura no fim da página.
      if (scrollY + innerHeight >= root.scrollHeight - 2) id = 'contato';
    }
    links.forEach(function (link) {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  var release = function () { clicked = ''; };
  menu.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (link) { clicked = link.hash.slice(1); mark(); }
  });
  addEventListener('wheel', release, { passive: true });
  addEventListener('touchmove', release, { passive: true });
  addEventListener('pointerdown', function (e) {
    if (!e.target.closest || !e.target.closest('.nav')) release();
  });
  addEventListener('keydown', function (e) {
    if (/^(Arrow|Page|Home|End| )/.test(e.key)) release();
  });
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
})();
