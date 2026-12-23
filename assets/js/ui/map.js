// The map of lessons: one road through all 36 lessons, part by part.
// The style sheet draws the road: solid for the main road, dotted for a side path.
import { LESSONS, PARTS } from '../../data/lessons.js';
import { make } from './html.js';
import { pair } from './language.js';
import { lessonAddress } from './link.js';
import { tickRow } from './page.js';
import { icon } from './svg.js';
import { WORDS, aboutMinutes } from './words.js';

// The name of a part: «भाग 1 · नींव», "Part 1 · Foundations"
export function partName(number) {
  return pair((l) => `${WORDS.part[l]} ${number} · ${PARTS[number - 1].name[l]}`);
}

// The id of a part on the map, for links: #bhag-1
export function partPlace(number) {
  return `bhag-${number}`;
}

// One lesson on the road: its number and title, its time, and its three ticks.
function stop(lesson, ticks) {
  const name = make(lesson.built ? 'a' : 'span', 'stop-name', make('span', 'number', lesson.number), ' ', lesson.plain);
  if (lesson.built) name.href = lessonAddress(lesson.id);

  const notes = make('div', 'stop-notes', make('span', '', aboutMinutes(60 * (lesson.minutes.doing + lesson.minutes.watching))));
  if (lesson.road === 'side') notes.append(make('span', '', WORDS.sidePath));
  notes.append(lesson.built ? tickRow(ticks) : make('span', 'soon', WORDS.comingSoon));

  const looks = ['stop', lesson.road === 'side' && 'is-side', lesson.built && 'is-built', ticks.complete && 'is-done'];
  return make('li', looks.filter(Boolean).join(' '), name, notes);
}

// Draws the whole map. ticks: what progress.js tells about every lesson.
export function drawMap(element, ticks) {
  element.replaceChildren(...PARTS.map(({ number, note }) => {
    const stops = LESSONS.filter((lesson) => lesson.part === number).map((lesson) => stop(lesson, ticks[lesson.id]));
    const part = make('div', 'map-part', make('h3', '', partName(number)));
    if (note) part.append(make('p', 'root-word small', note));
    part.append(make('ol', 'road', ...stops));
    part.id = partPlace(number);
    return part;
  }));
}

// The short road to the memory lessons, as a row: 1.1 → 1.3 → 7.1 → 7.2 → 7.3
export function drawShortRoad(element) {
  LESSONS.filter((lesson) => lesson.short).forEach(({ id, number, built }, i) => {
    if (i > 0) element.append(icon('arrow'));
    const stop = make(built ? 'a' : 'span', 'number', number);
    if (built) stop.href = lessonAddress(id);
    element.append(stop);
  });
}
