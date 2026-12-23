// Runs before the first paint, so that the page never flashes in the wrong theme.
(function (root, media) {
  let theme = null; let motion = null;
  try { theme = localStorage.getItem('ganit-marg:theme'); motion = localStorage.getItem('ganit-marg:motion'); } catch { /* storage is off */ }
  root.dataset.theme = theme ?? (media.matches ? 'dark' : 'light');
  if (motion === 'less') root.dataset.motion = 'less';
}(document.documentElement, matchMedia('(prefers-color-scheme: dark)')));
