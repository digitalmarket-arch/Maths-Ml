import { circleData, makeNet, lossAndSlopes, trainStep, shrink, flatten } from './maths/tinynet.js';
import { roundTo as r } from './maths/numbers.js';
const data = circleData(7, 60, 0.6);
for (const seed of [1, 3, 4, 7, 8, 9]) for (const steps of [300, 1000]) {
  let net = makeNet(seed, 4, 1);
  for (let k = 0; k < steps; k++) net = trainStep(net, data, 1, 'relu');
  const base = lossAndSlopes(net, data, 'relu');
  const flat = flatten(net).map(v => r(v, 3));
  const out = [];
  for (const bits of [16, 8, 6, 5, 4, 3, 2]) for (const grouping of ['one', 'layer']) {
    const s = lossAndSlopes(shrink(net, bits, grouping), data, 'relu');
    out.push(`${bits}b/${grouping}: ${r(s.accuracy * 100, 0)}% loss ${r(s.loss, 3)}`);
  }
  console.log(`seed ${seed} steps ${steps}: acc ${r(base.accuracy * 100, 0)}% loss ${r(base.loss, 3)} maxAbs ${Math.max(...flat.map(Math.abs))}`);
  console.log('   ' + out.join(' | '));
  if (seed === 3 && steps === 300) console.log('   weights', JSON.stringify(flat));
}
