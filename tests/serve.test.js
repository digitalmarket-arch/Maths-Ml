// The small web server must behave like the published site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { get } from 'node:http';
import { startServer } from '../tools/serve.mjs';

// Asks the server for one address and gives { status, type, place, body }.
function ask(port, path) {
  return new Promise((resolve, reject) => {
    get({ port, path, host: 'localhost' }, (answer) => {
      let body = '';
      answer.setEncoding('utf8');
      answer.on('data', (part) => { body += part; });
      answer.on('end', () => resolve({ status: answer.statusCode, type: answer.headers['content-type'], place: answer.headers.location, cache: answer.headers['cache-control'], body }));
    }).on('error', reject);
  });
}

test('the server answers like the published site', async () => {
  const server = await startServer(0);
  const { port } = server.address();
  try {
    const css = await ask(port, '/ganit-marg/assets/css/site.css?v=1');
    assert.equal(css.status, 200);
    assert.equal(css.type, 'text/css; charset=utf-8');
    assert.equal(css.cache, 'no-store');

    assert.equal((await ask(port, '/')).place, '/ganit-marg/');
    assert.equal((await ask(port, '/ganit-marg/plan')).place, '/ganit-marg/plan/');

    assert.equal((await ask(port, '/ganit-marg/assets/CSS/site.css')).status, 404, 'names must match exactly');
    assert.equal((await ask(port, '/assets/css/site.css')).status, 404, 'a path that starts with / is wrong');
    assert.equal((await ask(port, '/ganit-marg/no-such-file.js')).status, 404);
    assert.equal((await ask(port, '/ganit-marg/%2e%2e/%2e%2e/etc/passwd')).status, 404, 'nothing outside the folder');
    assert.equal((await ask(port, '/ganit-marg/.git/config')).status, 404, 'nothing hidden');
    assert.equal((await ask(port, '/ganit-marg/%E0%A4%A')).status, 404, 'a broken address');
  } finally {
    server.close();
  }
});
