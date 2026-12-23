// A tiny web server for this folder. Start it with:  node tools/serve.mjs
// Then open http://localhost:8000/ganit-marg/
//
// It behaves like the published site: the made-up folder name in the address copies the shape of
// the real address, and names must match exactly, capital letters included.
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
export const BASE = '/ganit-marg/';

// Lets a page of the browser start in a language, as if the reader had chosen it on an earlier visit.
export function startIn(language, context) {
  return context.addInitScript((choice) => {
    try {
      localStorage.getItem('ganit-marg:language') ?? localStorage.setItem('ganit-marg:language', choice);
    } catch { /* an empty page has no storage */ }
  }, language);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

// Finds the file for an address below BASE. Gives null when there is none.
async function findFile(address) {
  let path = ROOT;
  for (const name of address.split('/').filter(Boolean)) {
    if (name.startsWith('.') || !(await readdir(path).catch(() => [])).includes(name)) return null;
    path = join(path, name);
  }
  if ((await stat(path)).isDirectory()) {
    path = join(path, 'index.html');
    return stat(path).then(() => path, () => null);
  }
  return path;
}

// Turns %E0%A4… back into letters. A broken address gives null.
function decode(address) {
  try {
    return decodeURIComponent(address);
  } catch {
    return null;
  }
}

// Answers one request.
async function answer(request, response) {
  const address = decode(new URL(request.url, 'http://localhost').pathname);
  const send = (status, headers, body = '') => {
    response.writeHead(status, { 'Cache-Control': 'no-store', ...headers });
    response.end(body);
  };
  if (address === '/' || address === BASE.slice(0, -1)) {
    send(302, { Location: BASE });
    return;
  }
  if (address?.startsWith(BASE)) {
    const inside = address.slice(BASE.length);
    const isFolder = inside && !inside.endsWith('/')
      && await stat(join(ROOT, inside)).then((s) => s.isDirectory(), () => false);
    if (isFolder && !inside.includes('..')) {
      send(301, { Location: `${encodeURI(address)}/` });
      return;
    }
    const file = await findFile(inside);
    if (file) {
      send(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' }, await readFile(file));
      return;
    }
  }
  const missing = await readFile(join(ROOT, '404.html')).catch(() => 'Not found');
  send(404, { 'Content-Type': TYPES['.html'] }, missing);
}

// Starts the server. Port 0 means: any free port.
export function startServer(port = 8000) {
  const server = createServer(answer);
  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(port, 'localhost', () => resolve(server));
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const server = await startServer(Number(process.argv[2] ?? 8000));
  console.log(`Open http://localhost:${server.address().port}${BASE}   (stop with Ctrl + C)`);
}
