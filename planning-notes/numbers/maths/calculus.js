// Slopes, small steps and areas.
export function secantSlope(f, x, h) { return (f(x + h) - f(x)) / h; }
export function derivative(f, x, h = 1e-5) { return (f(x + h) - f(x - h)) / (2 * h); }
export function gradient(f, point, h = 1e-5) {
  return point.map((_, i) => {
    const up = point.slice(), down = point.slice();
    up[i] += h; down[i] -= h;
    return (f(up) - f(down)) / (2 * h);
  });
}
// One step downhill: new point = point - rate * gradient
export function descentStep(point, grad, rate) { return point.map((v, i) => v - rate * grad[i]); }
// Path of gradient descent; gradFn gives the gradient at a point. Returns all points, start included.
export function descentPath(gradFn, start, rate, steps) {
  const path = [start.slice()];
  let p = start.slice();
  for (let k = 0; k < steps; k++) { p = descentStep(p, gradFn(p), rate); path.push(p); }
  return path;
}
// Area by rectangles. mode: 'left' | 'right' | 'mid'
export function riemannSum(f, a, b, n, mode = 'mid') {
  const dx = (b - a) / n; let s = 0;
  for (let i = 0; i < n; i++) {
    const x = mode === 'left' ? a + i * dx : mode === 'right' ? a + (i + 1) * dx : a + (i + 0.5) * dx;
    s += f(x) * dx;
  }
  return s;
}
