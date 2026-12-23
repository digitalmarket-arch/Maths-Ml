import { lineError, lineSlopes, lineStepPlain, lineStepScaled } from './maths/learn.js';
import { bestLine, correlation, mean, standardDeviation } from './maths/statistics.js';
import { roundTo as r } from './maths/numbers.js';
const xs = [1, 2, 3, 4, 5, 6, 7, 8];
const ys = [6, 6, 8, 12, 14, 14, 16, 20];
const pts = xs.map((x, i) => [x, ys[i]]);
console.log('best line', bestLine(xs, ys), 'r', r(correlation(xs, ys), 4), 'best error', lineError(pts, 2, 3));
console.log('mean x', mean(xs), 'sd x', standardDeviation(xs));
function run(name, stepFn, w, b, rate, n, show) {
  console.log(`\n${name}: start w=${w} b=${b} rate=${rate} error=${r(lineError(pts, w, b), 3)}`);
  for (let k = 1; k <= n; k++) {
    ({ w, b } = stepFn(pts, w, b, rate));
    if (show.includes(k)) console.log(`  step ${String(k).padStart(3)}: w=${r(w, 4)} b=${r(b, 4)} error=${r(lineError(pts, w, b), 4)}`);
  }
}
const show = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 50, 100, 200];
run('PLAIN', lineStepPlain, 0, 0, 0.02, 200, show);
run('PLAIN', lineStepPlain, 0, 0, 0.03, 200, show);
run('SCALED', lineStepScaled, 0, 0, 0.1, 30, show);
run('SCALED', lineStepScaled, -1, 16, 0.1, 30, show);
run('SCALED', lineStepScaled, 0, 8, 0.1, 30, show);
run('SCALED', lineStepScaled, 0, 0, 0.15, 30, show);
console.log('\nslopes at start (plain units) w=0,b=0:', lineSlopes(pts, 0, 0));
