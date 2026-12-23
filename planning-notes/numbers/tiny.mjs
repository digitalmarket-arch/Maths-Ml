import { circleData, makeNet, lossAndSlopes, trainStep, shrink, flatten } from './maths/tinynet.js';
import { roundTo as r } from './maths/numbers.js';
const data = circleData(7, 60, 0.6);
console.log('inside count', data.filter(d => d.colour).length, 'of', data.length);
for (const bend of ['relu', 'tanh']) for (const rate of [0.3, 1]) for (const spread of [1]) {
  const rows = [];
  for (let seed = 1; seed <= 12; seed++) {
    let net = makeNet(seed, 4, spread), first90 = null, a = [];
    for (let k = 1; k <= 3000; k++) { net = trainStep(net, data, rate, bend); if ([100, 300, 1000, 3000].includes(k)) { const s = lossAndSlopes(net, data, bend); a.push(r(s.accuracy, 2) + '/' + r(s.loss, 3)); }
      if (first90 === null && k % 10 === 0 && lossAndSlopes(net, data, bend).accuracy >= 0.9) first90 = k; }
    rows.push(`s${seed}: ${a.join(' ')} first90@${first90}`);
  }
  console.log(`\n${bend} rate=${rate} spread=${spread} (acc/loss at 100,300,1000,3000 steps)\n ` + rows.join('\n '));
}
