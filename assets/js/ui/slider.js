// A slider with its name and its live value above it: «दर: 0.1», "rate: 0.1".
import { make } from './html.js';

// Fills `element` with a slider. `format` writes the value, `onInput` hears every change.
export function makeSlider(element, { label, min, max, step, value, format = String, onInput }) {
  const input = make('input');
  Object.assign(input, { type: 'range', min, max, step, value });
  const shown = make('strong', 'num');
  const show = () => {
    shown.textContent = format(Number(input.value));
    input.setAttribute('aria-valuetext', shown.textContent);
  };
  input.addEventListener('input', () => {
    show();
    onInput(Number(input.value));
  });
  element.classList.add('slider');
  element.append(make('label', '', make('span', '', label, ': ', shown), input));
  show();
  return {
    // Shows another value, without calling onInput.
    set(next) {
      input.value = next;
      show();
    },
  };
}
