// Links between the pages. A lesson or page that is not built yet is never a link:
// its place says «शीघ्र आ रहा है» until lessons.js marks it as built.
import { LESSONS, PAGES, lessonById } from '../../data/lessons.js';
import { WORDS } from './words.js';

// The address of the site's own folder, found from the address of this file.
const SITE = new URL('../../../', import.meta.url);

// A full address from a path that starts at the site's folder.
export function siteAddress(path) {
  return new URL(path, SITE).href;
}

// The address of a lesson, or of one of its nine pieces.
export function lessonAddress(id, piece = '') {
  return siteAddress(`lessons/${lessonById(id).folder}/index.html${piece ? `#${piece}` : ''}`);
}

// The address of a page such as 'glossary'.
export function pageAddress(id, place = '') {
  const page = PAGES.find((p) => p.id === id);
  return siteAddress(`${page.path}index.html${place ? `#${place}` : ''}`);
}

// The address of the map of lessons. On the home page itself only the #place is needed, so that nothing loads again.
export function mapAddress() {
  const isHome = [siteAddress(''), siteAddress('index.html')].includes(location.href.split('#')[0]);
  return `${isHome ? '' : siteAddress('index.html')}#manchitra`;
}

// Gives one <a> its address, or marks it as "coming soon".
function complete(link, built, address) {
  if (built) {
    link.href = address;
    return;
  }
  const soon = document.createElement('span');
  soon.className = 'soon';
  soon.textContent = `(${WORDS.comingSoon})`;
  link.after(' ', soon);
}

// Completes every <a data-lesson="2-2"> and <a data-page="glossary"> inside `root`.
export function fillLinks(root = document) {
  for (const link of root.querySelectorAll('a[data-lesson]:not([href])')) {
    const [id, piece] = link.dataset.lesson.split('#');
    complete(link, LESSONS.find((l) => l.id === id).built, lessonAddress(id, piece));
  }
  for (const link of root.querySelectorAll('a[data-page]:not([href])')) {
    const [id, place] = link.dataset.page.split('#');
    complete(link, PAGES.find((p) => p.id === id).built, pageAddress(id, place));
  }
}
