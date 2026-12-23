// A row of pill buttons of which exactly one is chosen. Used where a finger cannot set an exact value.
import { make } from './html.js';
import { setInBoth } from './language.js';

let rows = 0; // every row needs its own name

// Fills `element` with one chip for each option { value, text }. A text is the same in both languages, or a pair.
export function makeChips(element, { label, options, value, onPick }) {
  const name = `chips-${rows += 1}`;
  element.classList.add('chips');
  element.setAttribute('role', 'radiogroup');
  setInBoth(element, 'aria-label', label);
  const inputs = options.map((option) => {
    const input = make('input');
    Object.assign(input, { type: 'radio', name, checked: option.value === value });
    input.addEventListener('change', () => onPick(option.value));
    element.append(make('label', 'chip', input, option.text));
    return input;
  });
  return {
    // Shows another choice, without calling onPick.
    set(chosen) { options.forEach((option, i) => { inputs[i].checked = option.value === chosen; }); },
  };
}
