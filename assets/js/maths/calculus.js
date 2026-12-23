// Slopes and areas, worked out from the numbers themselves.

// Average slope of f between x and x + h.
export function secantSlope(f, x, h) {
  return (f(x + h) - f(x)) / h;
}

// Slope of f at x: looks a tiny step ahead and a tiny step behind.
export function derivative(f, x, h = 1e-5) {
  return (f(x + h) - f(x - h)) / (2 * h);
}

// One slope for each input: moves one input at a time and keeps the others still.
export function gradient(f, point, h = 1e-5) {
  return point.map((value, i) => {
    const ahead = [...point], behind = [...point];
    ahead[i] = value + h;
    behind[i] = value - h;
    return (f(ahead) - f(behind)) / (2 * h);
  });
}

// One small step against the slope.
export function descentStep(point, grad, rate) {
  return point.map((value, i) => value - rate * grad[i]);
}

// Every place visited when walking downhill, the start included.
export function descentPath(gradFn, start, rate, steps) {
  const path = [start];
  for (let i = 0; i < steps; i++) {
    const here = path[path.length - 1];
    path.push(descentStep(here, gradFn(here), rate));
  }
  return path;
}

// Area under f from a to b with n thin rectangles.
// `mode` says where each rectangle takes its height: at its left side, its right side or its middle.
export function riemannSum(f, a, b, n, mode = 'mid') {
  const width = (b - a) / n;
  const shift = { left: 0, mid: 0.5, right: 1 }[mode];
  let total = 0;
  for (let i = 0; i < n; i++) total += f(a + (i + shift) * width) * width;
  return total;
}
