// Roda antes do CSS para o tema salvo não piscar no carregamento.
(function () {
  document.documentElement.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch (e) { /* armazenamento bloqueado: segue o tema do sistema */ }
})();
