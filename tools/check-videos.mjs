// Asks YouTube about every video in assets/data/videos.js:
//   node tools/check-videos.mjs              all videos
//   node tools/check-videos.mjs --stage 3    only the lessons of stage 3
//
// OK          YouTube answers with the stored title and maker (today's date is written into videos.js)
// WRONG       the id belongs to another video
// NOT USABLE  the video is gone, private, or may not be shown on other sites
// Exit code: 0 all good, 1 something is wrong, 3 this machine cannot reach YouTube.
import { execFile } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { LESSONS } from '../assets/data/lessons.js';
import { VIDEOS } from '../assets/data/videos.js';

const OEMBED = 'https://www.youtube.com/oembed';
const FILE = new URL('../assets/data/videos.js', import.meta.url);
const run = promisify(execFile);

// Asks about one id. Gives { status, title, maker }, or { status: 0 } when no answer came at all.
// curl is used because, unlike Node's own fetch, it follows the proxy settings of the machine.
async function askYouTube(id, address) {
  const url = `${address}?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`;
  try {
    const { stdout } = await run('curl', ['--silent', '--max-time', '20', '--write-out', '\n%{http_code}', url]);
    const cut = stdout.lastIndexOf('\n');
    const status = Number(stdout.slice(cut + 1));
    if (status !== 200) return { status };
    const { title, author_name: maker } = JSON.parse(stdout.slice(0, cut));
    return { status, title, maker };
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error('This tool needs the program curl. Please install it first.');
    return { status: 0 };
  }
}

// Checks the rows one after the other. Gives { reached, good, lines, exitCode }.
export async function checkVideos(rows, address = OEMBED) {
  if ((await askYouTube(rows[0].id, address)).status === 0) {
    const names = rows.map((row) => `             ${row.id}  ${row.title}`);
    return { reached: false, good: [], exitCode: 3, lines: ['NOT CHECKED: this machine cannot reach youtube.com. Ids not checked:', ...names] };
  }
  const good = [];
  const lines = [];
  for (const row of rows) {
    const { status, title, maker } = await askYouTube(row.id, address);
    if (status !== 200) lines.push(`NOT USABLE   ${row.id}  status ${status}  ${row.title}`);
    else if (title !== row.title || maker !== row.maker) lines.push(`WRONG        ${row.id}  YouTube says: ${title} (${maker})`);
    else {
      good.push(row.id);
      lines.push(`OK           ${row.id}  ${title}`);
    }
  }
  return { reached: true, good, lines, exitCode: good.length === rows.length ? 0 : 1 };
}

// Writes today's date into the rows that passed.
async function writeDates(ids) {
  const today = new Date().toISOString().slice(0, 10);
  let text = await readFile(FILE, 'utf8');
  for (const id of ids) {
    const start = text.indexOf(`id: '${id}'`);
    const place = text.indexOf("oembed: '", start) + "oembed: '".length;
    text = text.slice(0, place) + today + text.slice(place + 10);
  }
  await writeFile(FILE, text);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const at = process.argv.indexOf('--stage');
  const stage = at === -1 ? null : Number(process.argv[at + 1]);
  const rows = VIDEOS.filter((row) => stage === null || LESSONS.find((l) => l.id === row.lesson).stage === stage);
  const result = await checkVideos(rows);
  console.log(result.lines.join('\n'));
  if (result.good.length) await writeDates(result.good);
  process.exitCode = result.exitCode;
}
