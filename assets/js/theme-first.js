// Runs before the first paint, so that the page never flashes in the wrong language or theme.
(function (root, media) {
  const kept = (key) => { try { return localStorage.getItem(`ganit-marg:${key}`); } catch { return null; } }; // storage may be off
  const theme = kept('theme');
  if (kept('language') === 'en') root.lang = 'en'; // Hindi unless the reader chose English
  root.dataset.theme = theme ?? (media.matches ? 'dark' : 'light');
  if (kept('motion') === 'less') root.dataset.motion = 'less';
  addEventListener('load', () => { root.dataset.loaded = ''; }); // from now on a missing picture is a fault, not a slow line
}(document.documentElement, matchMedia('(prefers-color-scheme: dark)')));
