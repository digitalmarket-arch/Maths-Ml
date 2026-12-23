// A field for a typed number with its button «जाँचिए».
// It is a text field: people may write 30.5, ३०.५ or 1,005. The phone still shows its number keys.
import { parseNumber } from '../maths/numbers.js';
import { announce, make, makeButton } from './html.js';
import { WORDS } from './words.js';

let fields = 0; // every field needs its own id

// Puts a number field into `element`. onAnswer hears the number that was typed.
export function makeNumberField(element, { label = WORDS.yourAnswer, onAnswer }) {
  const input = make('input');
  Object.assign(input, { type: 'text', inputMode: 'decimal', autocomplete: 'off', id: `field-${fields += 1}` });
  const name = make('label', '', `${label}:`);
  name.htmlFor = input.id;
  const problem = make('p', 'small', WORDS.typeNumber);
  problem.id = `${input.id}-problem`;

  // Shows or hides the line «यहाँ संख्या लिखिए।» and tells screen readers that it belongs to the field.
  function setProblem(isThere) {
    problem.hidden = !isThere;
    if (isThere) input.setAttribute('aria-describedby', problem.id);
    else input.removeAttribute('aria-describedby');
  }
  function read() {
    const value = parseNumber(input.value);
    setProblem(Number.isNaN(value));
    if (!Number.isNaN(value)) {
      onAnswer(value);
      return;
    }
    input.focus();
    announce(problem);
  }
  input.addEventListener('keydown', (event) => { if (event.key === 'Enter') read(); });
  const check = makeButton('button primary', WORDS.check, read);
  // The field keeps the focus. Without this line the picture above would jump back into view at the first
  // touch, the button would move away from under the finger, and nothing would happen.
  check.addEventListener('mousedown', (event) => event.preventDefault());

  setProblem(false);
  element.append(make('div', 'field', name, input, check), problem);
  return {
    clear() {
      input.value = '';
      setProblem(false);
    },
  };
}
