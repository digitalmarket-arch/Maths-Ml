// The model map of «AI में कहाँ»: the way of a text through a model, the way of learning,
// and the memory that holds all its numbers. One station is lit: the place of this lesson's idea.
import { lessonById } from '../../data/lessons.js';
import { make } from './html.js';
import { lessonAddress } from './link.js';
import { icon } from './svg.js';

// id: [name, its word in the glossary, the lesson about it]
const STATIONS = {
  text: [{ hi: 'पाठ', en: 'text' }, 'text', null],
  tokens: [{ hi: 'टोकन', en: 'tokens' }, 'token', null],
  vectors: [{ hi: 'सदिश', en: 'vectors' }, 'vector', '3-1'],
  attention: [{ hi: 'अवधान', en: 'attention' }, 'attention', '8-1'],
  network: [{ hi: 'छोटा नेटवर्क', en: 'small network' }, 'network', '8-2'],
  scores: [{ hi: 'स्कोर', en: 'scores' }, 'score', '3-2'],
  softmax: [{ hi: 'सॉफ़्टमैक्स', en: 'softmax' }, 'softmax', '6-1'],
  next: [{ hi: 'अगला टोकन', en: 'next token' }, 'token', '4-1'],
  loss: [{ hi: 'हानि', en: 'loss' }, 'loss', '6-3'],
  slopes: [{ hi: 'ढालें पीछे की ओर', en: 'slopes backwards' }, 'derivative', '2-1'],
  step: [{ hi: 'छोटा कदम', en: 'small step' }, 'walk-step', '2-5'],
  memory: [{ hi: 'स्मृति', en: 'memory' }, 'memory', '7-3'],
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
  const layers = make('span', 'station-group', station('attention'), '+', station('network'), { hi: '× कई परतें', en: '× many layers' });

  element.classList.add('model-map');
  element.append(
    make('p', 'small', { hi: 'उत्तर देते समय', en: 'While answering' }),
    make('ol', 'model-row', item(station('text')), item(arrow(), station('tokens')), item(arrow(), station('vectors')),
      item(arrow(), layers), item(arrow(), station('scores')), item(arrow(), station('softmax')), item(arrow(), station('next'))),
    make('p', 'small', { hi: 'सीखते समय', en: 'While learning' }),
    make('ol', 'model-row', item(station('loss')), item(arrow(), station('slopes')), item(arrow(), station('step')),
      item(arrow(), { hi: 'दोहराइए', en: 'repeat' })),
    make('p', 'model-base', station('memory')),
  );
}
