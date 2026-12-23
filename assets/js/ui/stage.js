// Graph paper: a grid, two axes, and layers to draw on.
// One unit of the picture is one pixel of the screen, so a text of 16 is really 16 pixels high.
import { formatShort } from '../maths/numbers.js';
import { onLanguage } from './language.js';
import { el, label } from './svg.js';

let clips = 0; // every graph needs its own name for its cutting frame

// Makes graph paper inside an <svg>.
//   x, y     the range of each axis: [0, 8]
//   grid     distance between two grid lines: { x: 1, y: 5 }
//   names    the names of the axes: { x: { hi: 'समय t (सेकंड)', en: 'time t (seconds)' }, y: … }
//   format   how to write the numbers beside the grid lines: { x: (v) => '₹…' }
//   area     where the graph lies inside the svg: (width, height) => ({ left, top, right, bottom })
export function makeStage(svg, { x, y, grid, names = {}, format = {}, area = wholeArea }) {
  const clipId = `clip-${clips += 1}`;
  const frame = el('rect');
  const paper = el('g', { class: 'paper', 'aria-hidden': 'true' }); // screen readers hear the live numbers instead
  const layers = el('g', { class: 'layers' });
  const axisNames = el('g', { class: 'axis-names', 'aria-hidden': 'true' }); // on top, so that no line runs through them
  svg.append(el('clipPath', { id: clipId }, frame), paper, layers, axisNames);

  const named = new Map();
  const redraws = [];
  let box = { left: 0, top: 0, right: 1, bottom: 1 };

  // From a number on an axis to a place in the picture, and back.
  const X = (value) => box.left + ((value - x[0]) / (x[1] - x[0])) * (box.right - box.left);
  const Y = (value) => box.bottom - ((value - y[0]) / (y[1] - y[0])) * (box.bottom - box.top);
  const fromX = (place) => x[0] + ((place - box.left) / (box.right - box.left)) * (x[1] - x[0]);
  const fromY = (place) => y[0] + ((box.bottom - place) / (box.bottom - box.top)) * (y[1] - y[0]);

  // A layer is a group with a name. Later layers lie on top of earlier ones.
  // clip: true cuts everything that leaves the graph.
  function layer(name, { clip = false } = {}) {
    if (!named.has(name)) {
      const group = el('g', { class: 'layer', 'data-layer': name, 'clip-path': clip ? `url(#${clipId})` : null });
      if (name !== 'handles') group.setAttribute('aria-hidden', 'true');
      layers.append(group);
      named.set(name, group);
    }
    return named.get(name);
  }

  // The path of a function f between two x values, with one point every two pixels.
  function curve(f, from = x[0], to = x[1]) {
    const parts = Math.max(1, Math.ceil(Math.abs(X(to) - X(from)) / 2));
    let path = '';
    for (let i = 0; i <= parts; i++) {
      const at = from + ((to - from) * i) / parts;
      path += `${i ? 'L' : 'M'}${X(at).toFixed(1)} ${Y(f(at)).toFixed(1)}`;
    }
    return path;
  }

  // Draws the grid, the axes and the numbers beside them.
  function drawPaper() {
    paper.replaceChildren();
    axisNames.replaceChildren();
    const xs = marks(x, grid.x);
    const ys = marks(y, grid.y);
    for (const v of xs) line(X(v), box.top, X(v), box.bottom, v === 0 ? 'axis upright' : 'grid-line');
    for (const v of ys) line(box.left, Y(v), box.right, Y(v), v === 0 ? 'axis' : 'grid-line strong');
    if (x[0] > 0) line(box.left, box.top, box.left, box.bottom, 'axis');

    const write = (axis, v) => (format[axis] ?? formatShort)(v);
    if (format.x !== null) {
      const every = thinOut(xs.map((v) => write('x', v)), X(xs[1]) - X(xs[0]), 9);
      xs.forEach((v, i) => { if (i % every === 0) tick(write('x', v), X(v), box.bottom + 18, 'middle'); });
    }
    const every = Math.max(1, Math.ceil(19 / (Y(ys[0]) - Y(ys[1]))));
    ys.forEach((v, i) => { if (i % every === 0) tick(write('y', v), box.left - 6, Y(v) + 5, 'end'); });

    if (names.x) label(axisNames, names.x, box.right - 2, box.bottom - 7, { anchor: 'end' }).classList.add('axis-name');
    const above = box.top >= 22; // the upright axis has its name above the graph, if there is room
    if (names.y) label(axisNames, names.y, box.left + (above ? 0 : 7), box.top + (above ? -8 : 16)).classList.add('axis-name');
  }

  function line(x1, y1, x2, y2, name) {
    paper.append(el('line', { x1, y1, x2, y2, class: name }));
  }

  function tick(text, atX, atY, anchor) {
    paper.append(el('text', { x: atX, y: atY, class: 'tick-label', 'text-anchor': anchor }, text));
  }

  // Measures the picture again and draws everything anew.
  function layout() {
    const { width, height } = svg.getBoundingClientRect();
    if (width === 0) return;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    box = area(width, height);
    const cut = { x: box.left, y: box.top - 4, width: box.right - box.left, height: box.bottom - box.top + 8 };
    for (const [key, value] of Object.entries(cut)) frame.setAttribute(key, Math.max(0, value));
    drawPaper();
    for (const draw of redraws) draw();
  }

  // Lights the named layers and dims the others. Without names everything is lit.
  function light(wanted) {
    layers.classList.toggle('dims', Boolean(wanted));
    for (const [name, group] of named) group.classList.toggle('is-dim', Boolean(wanted) && !wanted.includes(name));
  }

  layout();
  new ResizeObserver(layout).observe(svg);
  onLanguage(layout); // the words of the picture change
  svg.parentElement.querySelector('.stage-wait')?.remove(); // the picture works, so the help line can go

  return {
    svg, X, Y, fromX, fromY, layer, curve, layout, light,
    onResize: (draw) => { redraws.push(draw); draw(); },
    get box() { return box; },
  };
}

// The usual place of a graph: room for numbers on the left and below.
export function wholeArea(width, height) {
  return { left: 34, top: 10, right: width - 12, bottom: height - 26 };
}

// The values at which grid lines stand: from 0 to 8 in steps of 1 gives 0, 1, 2 … 8.
function marks([from, to], step) {
  const first = Math.ceil(from / step - 1e-9);
  const last = Math.floor(to / step + 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

// Says that only every 2nd (3rd, …) number fits, when they would touch each other.
function thinOut(texts, distance, letterWidth) {
  const widest = Math.max(...texts.map((text) => text.length)) * letterWidth + 8;
  return Math.max(1, Math.ceil(widest / distance));
}
