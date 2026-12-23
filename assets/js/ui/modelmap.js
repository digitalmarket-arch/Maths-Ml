// The model map of «AI में कहाँ»: the way of a text through a model, the way of learning,
// and the memory that holds all its numbers. One station is lit: the place of this lesson's idea.
import { lessonById } from '../../data/lessons.js';
import { make } from './html.js';
import { lessonAddress } from './link.js';
import { icon } from './svg.js';

// id: [name, its word in the glossary, the lesson about it]
const STATIONS = {
  text: ['पाठ', 'text', null],
  tokens: ['टोकन', 'token', null],
  vectors: ['सदिश', 'vector', '3-1'],
  attention: ['अवधान', 'attention', '8-1'],
  network: ['छोटा नेटवर्क', 'network', '8-2'],
  scores: ['स्कोर', 'score', '3-2'],
  softmax: ['सॉफ़्टमैक्स', 'softmax', '6-1'],
  next: ['अगला टोकन', 'token', '4-1'],
  loss: ['हानि', 'loss', '6-3'],
  slopes: ['ढालें पीछे की ओर', 'derivative', '2-1'],
  step: ['छोटा कदम', 'walk-step', '2-5'],
  memory: ['स्मृति', 'memory', '7-3'],
};

// Draws the map into `element` and lights one station.
export function drawModelMap(element, { lit }) {
  // One station: a link when its lesson is built, otherwise a word that opens its meaning.
  function station(id) {
    const [name, term, lesson] = STATIONS[id];
    const isLink = lesson && id !== lit && lessonById(lesson).built;
    const box = make(isLink ? 'a' : 'span', 'station', name);
    if (isLink) box.href = lessonAddress(lesson);
    else if (term !== 'text') box.dataset.term = term;
    if (id === lit) {
      box.classList.add('is-lit');
      box.setAttribute('aria-current', 'true');
    }
    return box;
  }
  const arrow = () => icon('arrow');
  const item = (...parts) => make('li', '', ...parts);
  const layers = make('span', 'station-group', station('attention'), '+', station('network'), '× कई परतें');

  element.classList.add('model-map');
  element.append(
    make('p', 'small', 'उत्तर देते समय'),
    make('ol', 'model-row', item(station('text')), item(arrow(), station('tokens')), item(arrow(), station('vectors')),
      item(arrow(), layers), item(arrow(), station('scores')), item(arrow(), station('softmax')), item(arrow(), station('next'))),
    make('p', 'small', 'सीखते समय'),
    make('ol', 'model-row', item(station('loss')), item(arrow(), station('slopes')), item(arrow(), station('step')),
      item(arrow(), 'दोहराइए')),
    make('p', 'model-base', station('memory')),
  );
}
