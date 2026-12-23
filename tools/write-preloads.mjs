// Writes the lines <link rel="modulepreload"> into every page:  node tools/write-preloads.mjs
//
// With these lines the browser fetches all scripts of a page together, not one after the other.
// Run it when a page is new, or when a shared script imports something new.
// tests/site.test.js fails when a line is missing.
import { writeFile } from 'node:fs/promises';
import { ROOT, allPages, modulesOf } from '../tests/pages.js';

for (const page of allPages()) {
  const up = '../'.repeat(page.folder.split('/').length - 1);
  // A module in the page's own folder needs no way up.
  const address = (path) => (page.folder && path.startsWith(page.folder) ? path.slice(page.folder.length) : up + path);
  const lines = modulesOf(page).map((path) => `  <link rel="modulepreload" href="${address(path)}">\n`).join('');
  const html = page.html.replace(/^ *<link rel="modulepreload".*\n/gm, '').replace(/^ *<script type="module"/m, `${lines}$&`);
  if (html === page.html) continue;
  await writeFile(new URL(page.path, ROOT), html);
  console.log(`${page.path}: ${modulesOf(page).length} modules`);
}
