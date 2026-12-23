// One place that knows whether the reader wants motion.

// True when the system or the switch «कम हलचल» asks for less motion.
export function lessMotion() {
  return document.documentElement.dataset.motion === 'less' || matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Runs draw(part) with part going smoothly from 0 to 1 in `ms` milliseconds.
// With less motion, or with 0 milliseconds, it calls draw(1) at once.
// The result is a function that stops the movement.
export function tween(ms, draw, done = () => {}) {
  if (ms === 0 || lessMotion()) {
    draw(1);
    done();
    return () => {};
  }
  let frame = 0;
  const start = performance.now();
  function next(now) {
    const part = Math.min(1, (now - start) / ms);
    draw(part * (2 - part)); // quick at first, then slower
    if (part < 1) frame = requestAnimationFrame(next);
    else done();
  }
  frame = requestAnimationFrame(next);
  return () => cancelAnimationFrame(frame);
}

// Calls step() again and again, every `ms` milliseconds, until step() gives false or stop() is called.
export function ticker(ms, step) {
  const timer = setInterval(() => { if (step() === false) clearInterval(timer); }, ms);
  return { stop: () => clearInterval(timer) };
}
