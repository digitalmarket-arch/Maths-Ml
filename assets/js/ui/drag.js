// A handle: a point in a picture that the reader can move with a finger, the mouse or the arrow keys.
import { clamp, snapTo } from '../maths/numbers.js';
import { make } from './html.js';
import { inLanguage, pair, setInBoth } from './language.js';
import { el, marker } from './svg.js';

// Puts a handle on a stage.
//   role     its look: 'input' (ring), 'param' (diamond) …          label   its name for screen readers, as a pair
//   at       () => [x, y]: where it is now                           move    (x, y) => …: the reader moved it
//   limits   { x: [0, 7] }: it moves only in the directions named here (they may change: they are read every time)
//   snap     { x: 0.1 }: the smallest step                           keys    { step: 0.1, big: 1 }
//   say      () => 't = 3' or a pair: its value in words            onStart () => …: a movement begins
export function makeHandle(st, { role, label, at, move, limits, snap = {}, keys, say, onStart = () => {} }) {
  const ways = Object.keys(limits); // ['x'], ['y'] or ['x', 'y']
  const main = ways[0];
  const handle = el('g', { class: 'handle', tabindex: 0, role: 'slider' },
    el('circle', { r: 22, class: 'hit' }), el('circle', { r: 17, class: 'focus-ring' }), el('g', { class: 'ways' }), marker(role));
  setInBoth(handle, 'aria-label', label);
  handle.setAttribute('aria-orientation', main === 'y' ? 'vertical' : 'horizontal');
  st.layer('handles').append(handle);

  const valueOf = (way) => at()[way === 'x' ? 0 : 1];

  // Brings a wanted place onto the allowed steps and tells the page.
  function goTo(wanted) {
    const next = { x: at()[0], y: at()[1] };
    for (const way of ways) {
      if (wanted[way] === undefined) continue;
      const value = snap[way] ? snapTo(wanted[way], snap[way]) : wanted[way];
      next[way] = clamp(value, ...limits[way]);
    }
    handle.querySelector('.ways')?.remove(); // the small arrows have done their work
    move(next.x, next.y);
  }

  /* ---------- finger and mouse ---------- */

  let grip = null; // the distance between the finger and the middle of the handle

  function placeOf(event) {
    const matrix = st.svg.getScreenCTM().inverse();
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix);
  }

  handle.addEventListener('touchstart', (event) => event.preventDefault(), { passive: false }); // the page must not scroll now
  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const place = placeOf(event);
    const [x, y] = at();
    grip = { x: st.X(x) - place.x, y: st.Y(y) - place.y };
    handle.setPointerCapture(event.pointerId);
    handle.classList.add('is-held');
    handle.focus({ preventScroll: true });
    onStart();
  });
  handle.addEventListener('pointermove', (event) => {
    if (!grip) return;
    const place = placeOf(event);
    goTo({ x: st.fromX(place.x + grip.x), y: st.fromY(place.y + grip.y) });
  });
  const letGo = () => {
    grip = null;
    handle.classList.remove('is-held');
  };
  handle.addEventListener('pointerup', letGo);
  handle.addEventListener('pointercancel', letGo);

  /* ---------- keys ---------- */

  handle.addEventListener('keydown', (event) => {
    const size = event.shiftKey ? keys.big : keys.step;
    const change = {
      ArrowRight: ['x', size], ArrowLeft: ['x', -size], ArrowUp: ['y', size], ArrowDown: ['y', -size],
      PageUp: [main, keys.big], PageDown: [main, -keys.big],
    }[event.key];
    const end = { Home: limits[main][0], End: limits[main][1] }[event.key];
    if (!change && end === undefined) return;
    event.preventDefault();
    if (!event.repeat) onStart();
    if (end !== undefined) goTo({ [main]: end });
    else {
      const way = limits[change[0]] ? change[0] : main; // a handle that only moves sideways also listens to ↑ and ↓
      goTo({ [way]: valueOf(way) + change[1] });
    }
  });

  // A handle with two directions also gets two sliders that only screen readers and keys can see.
  const helpers = ways.length < 2 ? [] : ways.map((way) => {
    const slider = make('input', 'only-read');
    Object.assign(slider, { type: 'range', min: limits[way][0], max: limits[way][1], step: snap[way] ?? keys.step });
    setInBoth(slider, 'aria-label', pair((l) => `${label[l] ?? label}: ${way}`));
    slider.addEventListener('input', () => goTo({ [way]: Number(slider.value) }));
    st.svg.after(slider);
    return { way, slider };
  });

  // Puts the handle where at() says, or at the edge when that place is outside the graph. Call it after every change.
  function update() {
    const [x, y] = at();
    const { left, top, right, bottom } = st.box;
    const [px, py] = [clamp(st.X(x), left, right), clamp(st.Y(y), top, bottom)];
    handle.setAttribute('transform', `translate(${px} ${py})`);
    const room = { left: ways.includes('x') && px - left, right: ways.includes('x') && right - px,
      up: ways.includes('y') && py - top, down: ways.includes('y') && bottom - py };
    handle.querySelector('.ways')?.replaceChildren(...arrows(room));
    handle.setAttribute('aria-valuemin', limits[main][0]);
    handle.setAttribute('aria-valuemax', limits[main][1]);
    handle.setAttribute('aria-valuenow', valueOf(main));
    handle.setAttribute('aria-valuetext', inLanguage(say()));
    for (const { way, slider } of helpers) slider.value = valueOf(way);
  }
  st.onResize(update);
  return { element: handle, update };
}

// Small arrows beside a new handle: they show where it can move. Beside the edge of the graph there is none.
function arrows(room) {
  const paths = { left: 'M-15 -5l-5 5l5 5', right: 'M15 -5l5 5l-5 5', up: 'M-5 -15l5 -5l5 5', down: 'M-5 15l5 5l5 -5' };
  return Object.entries(paths).filter(([side]) => room[side] >= 20).map(([, d]) => el('path', { d }));
}
