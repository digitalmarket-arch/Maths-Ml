// The video check itself, tried against a pretend YouTube that runs on this machine.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { checkVideos } from '../tools/check-videos.mjs';

const ROWS = [
  { id: 'goodvideo01', title: 'Slope', maker: 'A Teacher' },
  { id: 'othername02', title: 'Slope', maker: 'A Teacher' },
  { id: 'goneforever', title: 'Slope', maker: 'A Teacher' },
];

// Runs `work` while a pretend YouTube answers with `reply(id)`: { status, body }.
async function withPretendYouTube(reply, work) {
  const server = createServer((request, response) => {
    const id = decodeURIComponent(request.url).match(/watch\?v=([\w-]+)/)[1];
    const { status, body } = reply(id);
    response.writeHead(status, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(body ?? {}));
  });
  await new Promise((resolve) => server.listen(0, 'localhost', resolve));
  try {
    return await work(`http://localhost:${server.address().port}/oembed`);
  } finally {
    server.close();
  }
}

test('names a good, a wrong and a missing video', async () => {
  const reply = (id) => ({
    goodvideo01: { status: 200, body: { title: 'Slope', author_name: 'A Teacher' } },
    othername02: { status: 200, body: { title: 'Cats', author_name: 'Someone' } },
    goneforever: { status: 404 },
  }[id]);
  const result = await withPretendYouTube(reply, (address) => checkVideos(ROWS, address));
  assert.equal(result.reached, true);
  assert.deepEqual(result.good, ['goodvideo01']);
  assert.equal(result.lines.length, 3);
  assert.match(result.lines[0], /^OK +goodvideo01/);
  assert.match(result.lines[1], /^WRONG +othername02.*Cats/);
  assert.match(result.lines[2], /^NOT USABLE +goneforever.*404/);
  assert.equal(result.exitCode, 1);
});

test('all good gives exit code 0', async () => {
  const reply = () => ({ status: 200, body: { title: 'Slope', author_name: 'A Teacher' } });
  const result = await withPretendYouTube(reply, (address) => checkVideos(ROWS, address));
  assert.equal(result.exitCode, 0);
  assert.equal(result.good.length, 3);
});

test('says so when YouTube cannot be reached', async () => {
  const result = await checkVideos(ROWS, 'http://localhost:1/oembed');
  assert.equal(result.reached, false);
  assert.equal(result.exitCode, 3);
  assert.match(result.lines[0], /^NOT CHECKED: this machine cannot reach youtube\.com/);
  assert.ok(result.lines.some((line) => line.includes('goneforever')));
});
