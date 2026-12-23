// Small helpers for drawing pictures with SVG.

const SVG = 'http://www.w3.org/2000/svg';

// Makes one SVG element: el('circle', { cx: 5, cy: 5, r: 3 }).
export function el(name, attributes = {}, ...children) {
  const element = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) {
    if (value !== null && value !== undefined) element.setAttribute(key, value);
  }
  element.append(...children);
  return element;
}

// Writes a label as one <text>. role colours it (input, param, output, slope, error);
// hand: true writes it like a note by hand. anchor: start, middle or end.
export function label(layer, text, x, y, { role = '', hand = false, anchor = 'start' } = {}) {
  const names = ['label', role && `is-${role}`, hand && 'by-hand'].filter(Boolean).join(' ');
  const element = el('text', { x, y, class: names, 'text-anchor': anchor }, text);
  layer.append(element);
  return element;
}

// The marker shape of each role, drawn around the point (x, y).
// Every role has its own shape, so that colour is never the only cue.
export function marker(role, x = 0, y = 0) {
  if (role === 'input') return el('circle', { cx: x, cy: y, r: 7, class: 'mark mark-input' });
  if (role === 'param') {
    return el('g', { class: 'mark mark-param' },
      el('path', { d: `M${x} ${y - 11}L${x + 11} ${y}L${x} ${y + 11}L${x - 11} ${y}Z` }),
      el('circle', { cx: x, cy: y, r: 2.5 }));
  }
  if (role === 'output') return el('rect', { x: x - 6, y: y - 6, width: 12, height: 12, class: 'mark mark-output' });
  if (role === 'slope') return el('circle', { cx: x, cy: y, r: 5, class: 'mark mark-slope' });
  if (role === 'class-a') return el('circle', { cx: x, cy: y, r: 6, class: 'mark mark-class-a' });
  if (role === 'class-b') return el('path', { d: `M${x} ${y - 7}L${x + 7} ${y + 6}L${x - 7} ${y + 6}Z`, class: 'mark mark-class-b' });
  return el('circle', { cx: x, cy: y, r: 5, class: 'mark mark-data' });
}

// The red bar of an error: a dotted line with a cap at both ends.
export function errorBar(x, y1, y2) {
  return el('g', { class: 'error-bar' },
    el('line', { x1: x, y1, x2: x, y2 }),
    el('path', { d: `M${x - 5} ${y1}h10M${x - 5} ${y2}h10` }));
}

// The step of a slope: along, then up (or down), with an arrowhead at the end.
export function stair(x1, y1, x2, y2) {
  const step = el('g', { class: 'stair' }, el('path', { d: `M${x1} ${y1}H${x2}V${y2}` }));
  if (Math.abs(y2 - y1) > 12) {
    const back = y2 < y1 ? 8 : -8;
    step.append(el('path', { d: `M${x2 - 4.5} ${y2 + back}L${x2} ${y2}L${x2 + 4.5} ${y2 + back}`, class: 'head' }));
  }
  return step;
}

// Hides each note that would lie over something more important. Call it after drawing.
export function hideCovered(notes, others) {
  const boxes = others.filter((o) => o && o.isConnected).map((o) => o.getBBox());
  for (const note of notes) {
    const a = note.getBBox();
    const covered = boxes.some((b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height);
    note.style.visibility = covered ? 'hidden' : '';
  }
}

const ICONS = {
  tick: 'M4 10.5l4 4 8-9',
  again: 'M15.5 7A6 6 0 1 0 16 11M16 3.5V7.5H12',
  arrow: 'M3 10h13M11 5l5 5-5 5',
  outside: 'M7 4H4v12h12v-3M10 3h7v7M17 3l-8 8',
  menu: 'M3 5h14M3 10h14M3 15h14',
  open: 'M5 8l5 5 5-5',
};

// A small line picture for a button or a chip. The words beside it carry the meaning.
export function icon(name) {
  const picture = el('svg', { viewBox: '0 0 20 20', class: `icon icon-${name}`, 'aria-hidden': 'true' });
  if (name === 'play') picture.append(el('path', { d: 'M6 4l10 6-10 6z', class: 'full' }));
  else if (name === 'theme') {
    picture.append(el('circle', { cx: 10, cy: 10, r: 7 }), el('path', { d: 'M10 3a7 7 0 0 1 0 14z', class: 'full' }));
  } else if (name === 'gear') {
    picture.append(el('circle', { cx: 10, cy: 10, r: 3 }), el('path', {
      d: 'M10 2.5v3M10 14.5v3M2.5 10h3M14.5 10h3M4.7 4.7l2.1 2.1M13.2 13.2l2.1 2.1M4.7 15.3l2.1-2.1M13.2 6.8l2.1-2.1',
    }));
  } else picture.append(el('path', { d: ICONS[name] }));
  return picture;
}
