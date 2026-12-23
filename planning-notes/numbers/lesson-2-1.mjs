// Numbers for the model lesson 2.1 (derivative). s = t^2 metres after t seconds.
const f = x => x * x;
const secant = (f, x, h) => (f(x + h) - f(x)) / h;
const show = (label, v) => console.log(label.padEnd(46), v, '  ->', Number(v.toFixed(6)));
for (const h of [1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.001]) show(`secant x=3 h=${h}`, secant(f, 3, h));
for (const h of [-1, -0.1, -0.01]) show(`secant x=3 h=${h}`, secant(f, 3, h));
for (const x of [0, 1, 2, 3, 4, 5]) show(`secant x=${x} h=0.01`, secant(f, x, 0.01));
show('practice x=5 h=0.1', secant(f, 5, 0.1));
show('practice x=5 h=0.01', secant(f, 5, 0.01));
show('f(3.1)', f(3.1)); show('f(3.01)', f(3.01)); show('f(5.1)', f(5.1)); show('f(5.01)', f(5.01));
show('quiz x=2 h=0.1', secant(f, 2, 0.1)); show('f(2.1)', f(2.1));
// central difference, used for the "true" slope readout
const central = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
for (const x of [1, 3, 5]) show(`central x=${x}`, central(f, x));
show('6 m/s in km/h', 6 * 3.6);
show('average speed 0..3 (9/3)', 9 / 3);
// distance table for the reminder
console.log([0,1,2,3,4,5].map(t => `${t}s:${f(t)}m`).join('  '));
// compound interest numbers for a possible new lesson on e
for (const n of [1, 2, 4, 12, 52, 365, 8760, 525600, 1e9]) show(`(1+1/n)^n n=${n}`, Math.pow(1 + 1 / n, n));
show('e', Math.E);
