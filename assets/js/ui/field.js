// A field for a typed number with its button «जाँचिए».
// It is a text field: people may write 30.5, ३०.५ or 1,005. The phone still shows its number keys.
import { parseNumber } from '../maths/numbers.js';
import { make, makeButton } from './html.js';
import { WORDS } from './words.js';

let fields = 0; // every field needs its own id

// Puts a number field into `element`. onAnswer hears the number that was typed.
export function makeNumberField(element, { label = WORDS.yourAnswer, onAnswer }) {
  const input = make('input');
  Object.assign(input, { type: 'text', inputMode: 'decimal', autocomplete: 'off', id: `field-${fields += 1}` });
  const name = make('label', '', `${label}:`);
  name.htmlFor = input.id;
  const problem = make('p', 'small', WORDS.typeNumber);
  problem.hidden = true;

  function read() {
    const value = parseNumber(input.value);
    problem.hidden = !Number.isNaN(value);
    if (Number.isNaN(value)) input.focus();
    else onAnswer(value);
  }
  input.addEventListener('keydown', (event) => { if (event.key === 'Enter') read(); });

  element.append(make('div', 'field', name, input, makeButton('button primary', WORDS.check, read)), problem);
  return {
    clear() {
      input.value = '';
      problem.hidden = true;
    },
  };
}
