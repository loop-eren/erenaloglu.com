// Stil dosyası yüklenmeden önce kayıtlı temayı (yoksa sistem temasını) uygular.
(() => {
  let saved = null;
  try { saved = localStorage.getItem('eren-portfolio-theme'); } catch { /* depolama kapalı olabilir */ }
  const theme = saved === 'light' || saved === 'dark'
    ? saved
    : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#141414' : '#ffffff';
})();
