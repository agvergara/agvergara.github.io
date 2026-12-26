{
  const root = document.documentElement;
  const button = document.querySelector('.sky');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.theme ?? (system.matches ? 'dark' : 'light')) === 'dark';
  const paint = () => {
    button.setAttribute('aria-pressed', isDark());
    for (const meta of document.querySelectorAll('meta[data-for]'))
      meta.media = root.dataset.theme ? (meta.dataset.for === root.dataset.theme ? 'all' : 'not all') : `(prefers-color-scheme: ${meta.dataset.for})`;
  };
  button.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    // Picking what the device already uses goes back to following it.
    if ((next === 'dark') === system.matches) delete root.dataset.theme;
    else root.dataset.theme = next;
    try {
      if (root.dataset.theme) localStorage.theme = next;
      else localStorage.removeItem('theme');
    } catch {}
    paint();
  });
  system.addEventListener('change', paint);
  button.hidden = false;
  paint();
}
