(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = document.documentElement;

  const text = root.lang === 'en'
    ? { light: 'Light theme', dark: 'Dark theme', all: 'Show all', less: 'Show fewer', found: n => `${n} records found` }
    : { light: 'Açık tema', dark: 'Koyu tema', all: 'Tümünü göster', less: 'Daha az göster', found: n => `${n} kayıt bulundu` };

  // Tema
  const themeButton = $('theme-toggle');
  const setTheme = theme => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#141414' : '#ffffff';
    themeButton.textContent = theme === 'dark' ? text.light : text.dark;
  };
  setTheme(root.dataset.theme);
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('eren-portfolio-theme', next); } catch { /* yalnızca bu sayfada geçerli */ }
  });

  // CVE tablosu: arama ve ilk 10 satır
  const LIMIT = 10;
  const rows = [...document.querySelectorAll('#cve-table tbody tr')];
  const input = $('cve-search');
  const showAll = $('show-all');
  let expanded = false;
  const normalize = text => text.toLocaleLowerCase('tr-TR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
  const index = rows.map(row => normalize(row.textContent + ' ' + (row.dataset.vendor || '')));

  function update() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    let found = 0;
    rows.forEach((row, i) => {
      const match = words.every(word => index[i].includes(word));
      if (match) found++;
      row.hidden = !match || (!words.length && !expanded && found > LIMIT);
    });
    $('cve-table').hidden = found === 0;
    $('empty').hidden = found > 0;
    $('count').textContent = words.length ? text.found(found) : '';
    showAll.hidden = words.length > 0;
    showAll.textContent = expanded ? text.less : text.all;
    showAll.setAttribute('aria-expanded', String(expanded));
  }
  input.addEventListener('input', update);
  showAll.addEventListener('click', () => {
    expanded = !expanded;
    update();
    if (!expanded) $('cve').scrollIntoView();
  });
  $('search-box').hidden = false;
  update();
})();
