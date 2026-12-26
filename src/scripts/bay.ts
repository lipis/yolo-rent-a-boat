import { width, height, mask } from '../data/bay.json';

type Point = [number, number];

// One unit of the map is 14.62 metres. The mask is a grid that starts at
// `left` and `top`, with one bit for each cell that touches land.
const km = 0.01462;
const left = 60;
const top = 200;
const size = 4;
const bits = atob(mask);
const isSea = (cell: number) =>
  !((bits.charCodeAt(cell >> 3) >> (7 - (cell % 8))) & 1);

const text = JSON.parse(document.getElementById('text')!.textContent!);
const map = document.getElementById('map')!;
const boat = document.getElementById('boat')!;
const wake = document.getElementById('wake')!;
const target = document.getElementById('target')!;
const hint = document.getElementById('hint')!;
const say = document.querySelector<HTMLElement>('.say')!;
const stops = [...document.querySelectorAll<HTMLElement>('.stop')];
const place = (stop: HTMLElement): Point => [
  Number(stop.dataset.x),
  Number(stop.dataset.y),
];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const base = place(document.querySelector<HTMLElement>('.stop[data-base]')!);
let position: Point = [...base];
let angle = -1.2;
let route: Point[] = [];
let trail: Point[] = [];
let frame = 0;
let before = 0;
let view = [0, 0, 1, 1];

const clamp = (value: number, max: number) =>
  Math.max(0, Math.min(max, Math.floor(value)));
const cellAt = ([x, y]: Point) =>
  clamp((y - top) / size, height - 1) * width +
  clamp((x - left) / size, width - 1);
const centre = (cell: number): Point => [
  left + ((cell % width) + 0.5) * size,
  top + (Math.floor(cell / width) + 0.5) * size,
];
const distance = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** Whether the straight line between two points stays in the sea. */
function isClear(a: Point, b: Point) {
  const steps = Math.ceil(distance(a, b) / 1.5);
  for (let i = 1; i < steps; i++) {
    const x = a[0] + ((b[0] - a[0]) * i) / steps;
    const y = a[1] + ((b[1] - a[1]) * i) / steps;
    if (!isSea(cellAt([x, y]))) return false;
  }
  return true;
}

/** The shortest way over the sea, or to the nearest shore if `to` is land. */
function findRoute(from: Point, to: Point) {
  const start = cellAt(from);
  const previous = new Int32Array(width * height).fill(-1);
  const queue = [start];
  previous[start] = start;
  for (const cell of queue) {
    const x = cell % width;
    const y = Math.floor(cell / width);
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      const u = x + dx;
      const v = y + dy;
      if (u < 0 || v < 0 || u >= width || v >= height) continue;
      const next = v * width + u;
      if (previous[next] >= 0 || !isSea(next)) continue;
      if (!isSea(y * width + u) || !isSea(v * width + x)) continue;
      previous[next] = cell;
      queue.push(next);
    }
  }

  let cell = cellAt(to);
  if (previous[cell] < 0) {
    cell = queue.reduce((best, other) =>
      distance(centre(other), to) < distance(centre(best), to) ? other : best,
    );
    to = centre(cell);
  }
  const points = [to];
  while (previous[cell] !== cell) {
    cell = previous[cell];
    points.push(centre(cell));
  }
  points.push(from);
  points.reverse();

  // Skip every turn that a straight line can skip.
  const turns: Point[] = [];
  for (let i = 0; i < points.length - 1;) {
    let j = points.length - 1;
    while (j > i + 1 && !isClear(points[i], points[j])) j--;
    turns.push(points[j]);
    i = j;
  }
  return turns;
}

function draw() {
  boat.setAttribute(
    'transform',
    `translate(${position}) rotate(${(angle * 180) / Math.PI})`,
  );
  wake.setAttribute(
    'points',
    trail.map((point) => point.map((n) => n.toFixed(1))).join(' '),
  );
}

function arrive() {
  target.setAttribute('visibility', 'hidden');
  draw();
  let length = 0;
  let from = base;
  for (const point of findRoute(base, position)) {
    length += distance(from, point);
    from = point;
  }
  hint.textContent =
    length * km < 0.3
      ? text.map.hint
      : text.map.distance.replace(
          '{km}',
          (length * km).toLocaleString(text.boats.lang, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
        );
}

function sail(to: Point) {
  route = findRoute(position, to);
  const end = route.at(-1)!;
  for (const stop of stops)
    stop.ariaPressed = String(distance(place(stop), end) < 6);
  target.setAttribute('transform', `translate(${end})`);
  target.setAttribute('visibility', 'visible');
  trail = [[...position]];
  if (calm) {
    trail.push(...route);
    const [a, b] = trail.slice(-2);
    angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    position = [...end];
    route = [];
    arrive();
  } else if (!frame) {
    before = 0;
    frame = requestAnimationFrame(move);
  }
}

function move(now: number) {
  const seconds = before ? Math.min(0.05, (now - before) / 1000) : 0.016;
  before = now;
  let left = 95 * seconds;
  while (route.length && left > 0) {
    const [next] = route;
    const dx = next[0] - position[0];
    const dy = next[1] - position[1];
    const far = Math.hypot(dx, dy);
    if (far > 0.01) {
      const turn = Math.atan2(dy, dx) - angle;
      angle +=
        Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, seconds * 9);
    }
    if (far <= left) {
      position = [...next];
      trail.push([...next]);
      left -= far;
      route.shift();
    } else {
      position[0] += (dx / far) * left;
      position[1] += (dy / far) * left;
      left = 0;
    }
  }
  if (distance(trail.at(-1)!, position) > 3) trail.push([...position]);
  draw();
  frame = route.length ? requestAnimationFrame(move) : 0;
  if (!frame) arrive();
}

/** Frame the bay in the space that the headline leaves free. */
function fit() {
  const box = map.getBoundingClientRect();
  const shape = box.width / box.height;
  const [lagoon] = place(stops[0]);
  // The name of the lagoon hangs to the right of it, and has to fit too.
  const label = stops[0].offsetWidth + 28;
  let x, y, w, h;
  if (innerWidth >= 896) {
    h = 480;
    w = h * shape;
    if (w > 1000) {
      w = 1000;
      h = w / shape;
    }
    x = lagoon - ((say.offsetLeft - label - 12) / box.width) * w;
    x = Math.min(Math.max(150, x), 1150 - w);
    y = 770 - h;
  } else {
    const free = box.height - say.offsetTop - say.offsetHeight - 12;
    const scale = Math.min(box.width / 300, (free - 68) / 327);
    w = box.width / scale;
    h = box.height / scale;
    x = Math.max(425 - w / 2, lagoon + label / scale - w);
    // Room under the base for its name and the line of text below it.
    y = base[1] + 68 / scale - h;
  }
  view = [x, y, w, h];
  map.setAttribute('viewBox', view.join(' '));
  for (const stop of stops) {
    const [stopX, stopY] = place(stop);
    stop.style.left = `${((stopX - x) / w) * box.width}px`;
    stop.style.top = `${((stopY - y) / h) * box.height}px`;
  }
}

map.addEventListener('click', ({ clientX, clientY }) => {
  const box = map.getBoundingClientRect();
  sail([
    view[0] + ((clientX - box.left) / box.width) * view[2],
    view[1] + ((clientY - box.top) / box.height) * view[3],
  ]);
});
for (const stop of stops)
  stop.addEventListener('click', () => sail(place(stop)));

addEventListener('resize', fit);
document.fonts.ready.then(fit);
fit();
draw();
setTimeout(() => frame || trail.length || sail(place(stops[0])), 900);
