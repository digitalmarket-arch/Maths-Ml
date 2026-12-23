// The small machine on the home page: a line that learns from eight days of data.

// Eight days: advertising spend in thousand rupees, and the leads that came. (Invented numbers.)
export const HOME_RAW = [[2, 7], [3, 10], [3, 13], [4, 14], [4, 15], [5, 16], [5, 17], [6, 20]];

const AVERAGE_SPEND = 4;

// The same days with x = spend minus the average spend.
export const HOME = HOME_RAW.map(([spend, leads]) => [spend - AVERAGE_SPEND, leads]);

// Average squared gap between the line w·x + b and the points [x, y].
export function lineError(points, w, b) {
  return average(points.map(([x, y]) => (w * x + b - y) ** 2));
}

// How fast the error grows when w grows, and when b grows.
export function lineSlopes(points, w, b) {
  return {
    w: average(points.map(([x, y]) => 2 * (w * x + b - y) * x)),
    b: average(points.map(([x, y]) => 2 * (w * x + b - y))),
  };
}

// One small step against both slopes. Both slopes are taken before either number changes.
export function lineStep(points, w, b, rate) {
  const slopes = lineSlopes(points, w, b);
  return { w: w - rate * slopes.w, b: b - rate * slopes.b };
}

// The total shared out equally.
function average(values) {
  return values.reduce((total, value) => total + value, 0) / values.length;
}
