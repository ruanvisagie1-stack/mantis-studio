// Pure routing for the page cable system (no DOM, no React).
//
// The page is rasterised into a coarse cost grid: open space is cheap,
// text is very expensive (cables may pass behind it only as a last
// resort), cards/images are mildly expensive (cables happily slip behind
// them). Each cable then finds its own way from the top of the page to a
// socket on the machine with A*, over that grid plus:
//   - a per-cable low-frequency noise field, so no two cables take the
//     same line and routes look like they are "searching";
//   - a desire-path bonus on cells earlier cables used, so cables drift
//     into loose bundles and split apart again, like real runs;
//   - a heavy penalty on moving upward, so cables flow down the page;
//   - a soft cost on the outer margins, so cables wander through the
//     middle of the page instead of running down its sides (they still
//     take a margin when the middle is walled off by text).
// The staircase grid path is then smoothed into a flowing curve.

export type Point = { x: number; y: number };
export type Rect = { x: number; y: number; width: number; height: number };

export type Obstacle = Rect & { cost: number };

export type RouteRequest = {
  start: Point;
  /** Socket position and which way the cable must arrive from. */
  end: Point;
  approach: "left" | "right" | "top";
  /** Exact heading (unit vector) the cable travels as it reaches `end`,
   *  overriding `approach`'s axis: for joining a render's own cable that
   *  runs at an angle, so the two meet in one straight line. */
  endDir?: Point;
  seed: number;
  /** Straight drop (px) straight down from `start` before the cable is
   *  free to wander, for cables leaving a port or joining a vertical tail:
   *  the curve then leaves `start` exactly downward with no hook. */
  depart?: number;
  /** Heading the cable starts on (default straight down). A cable entering
   *  from a page edge starts along the edge's inward direction. */
  startDir?: Point;
};

export type GridSpec = {
  width: number;
  height: number;
  cell: number;
  obstacles: Obstacle[];
  /** Cost added by the per-cable noise field at its peak. */
  noise: number;
  /** Multiplier applied to cells an earlier cable used (<1 = bundle more). */
  desire: number;
};

const UP_PENALTY = 5;
/** Flat sideways runs look mechanical; nudge cables to keep falling. */
const SIDEWAYS_PENALTY = 1.35;
const DIAGONAL = Math.SQRT2;
/** Lattice spacing of the noise field, in cells. */
const NOISE_SCALE = 9;
/** Straight run into a socket so the cable arrives square-on. */
const APPROACH = 56;
/** The straight run into a socket, for callers drawing their own cables. */
export const APPROACH_PX = APPROACH;
const SMOOTH_STRIDE = 8;
/** Outer margin band (fraction of page width per side) and its peak cost. */
const EDGE_BAND = 0.14;
const EDGE_COST = 7;
const SMOOTH_STEPS = 10;
/** Key points closer than this share of a stride to a straight end are
 *  dropped, so the curve has room to turn smoothly into it. */
const KEY_CLEARANCE = 0.75;
export const DOWN: Point = { x: 0, y: 1 };
const MIN_DESIRE = 0.3;

/** Small deterministic PRNG so routes are stable across renders. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth value noise in [0, 1] over the grid, seeded per cable. */
function noiseField(cols: number, rows: number, seed: number): Float32Array {
  const rng = mulberry32(seed);
  const lc = Math.ceil(cols / NOISE_SCALE) + 2;
  const lr = Math.ceil(rows / NOISE_SCALE) + 2;
  const lattice = Float32Array.from({ length: lc * lr }, rng);
  const field = new Float32Array(cols * rows);
  const ease = (t: number) => t * t * (3 - 2 * t);
  for (let r = 0; r < rows; r++) {
    const gy = r / NOISE_SCALE;
    const y0 = Math.floor(gy);
    const ty = ease(gy - y0);
    for (let c = 0; c < cols; c++) {
      const gx = c / NOISE_SCALE;
      const x0 = Math.floor(gx);
      const tx = ease(gx - x0);
      const v = (i: number, j: number) => lattice[j * lc + i];
      const top = v(x0, y0) * (1 - tx) + v(x0 + 1, y0) * tx;
      const bottom = v(x0, y0 + 1) * (1 - tx) + v(x0 + 1, y0 + 1) * tx;
      field[r * cols + c] = top * (1 - ty) + bottom * ty;
    }
  }
  return field;
}

/** Min-heap of cell indexes keyed by f-score. */
class Heap {
  private items: number[] = [];
  constructor(private readonly score: Float32Array) {}
  get size() {
    return this.items.length;
  }
  push(i: number) {
    const a = this.items;
    a.push(i);
    let n = a.length - 1;
    while (n > 0) {
      const p = (n - 1) >> 1;
      if (this.score[a[p]] <= this.score[a[n]]) break;
      [a[p], a[n]] = [a[n], a[p]];
      n = p;
    }
  }
  pop(): number {
    const a = this.items;
    const top = a[0];
    const last = a.pop() as number;
    if (a.length) {
      a[0] = last;
      let n = 0;
      for (;;) {
        const l = 2 * n + 1;
        const r = l + 1;
        let m = n;
        if (l < a.length && this.score[a[l]] < this.score[a[m]]) m = l;
        if (r < a.length && this.score[a[r]] < this.score[a[m]]) m = r;
        if (m === n) break;
        [a[m], a[n]] = [a[n], a[m]];
        n = m;
      }
    }
    return top;
  }
}

function buildBaseCost(
  spec: GridSpec,
  cols: number,
  rows: number,
): Float32Array {
  const base = new Float32Array(cols * rows).fill(1);
  // Margin cost ramps from 1 at the band's inner edge to EDGE_COST at the
  // page edge; obstacles below still win where they are more expensive.
  const band = Math.max(1, Math.round(cols * EDGE_BAND));
  for (let c = 0; c < cols; c++) {
    const depth = Math.max(0, band - Math.min(c, cols - 1 - c)) / band;
    if (!depth) continue;
    const edge = 1 + (EDGE_COST - 1) * depth * depth;
    for (let r = 0; r < rows; r++) base[r * cols + c] = edge;
  }
  for (const o of spec.obstacles) {
    const c0 = Math.max(0, Math.floor(o.x / spec.cell));
    const c1 = Math.min(cols - 1, Math.floor((o.x + o.width) / spec.cell));
    const r0 = Math.max(0, Math.floor(o.y / spec.cell));
    const r1 = Math.min(rows - 1, Math.floor((o.y + o.height) / spec.cell));
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const i = r * cols + c;
        base[i] = Math.max(base[i], o.cost);
      }
    }
  }
  return base;
}

function aStar(
  cost: Float32Array,
  cols: number,
  rows: number,
  from: number,
  to: number,
): number[] {
  const n = cols * rows;
  const g = new Float32Array(n).fill(Infinity);
  const f = new Float32Array(n).fill(Infinity);
  const came = new Int32Array(n).fill(-1);
  const closed = new Uint8Array(n);
  const heap = new Heap(f);
  const tc = to % cols;
  const tr = Math.floor(to / cols);
  const h = (i: number) => {
    const dx = Math.abs((i % cols) - tc);
    const dy = Math.abs(Math.floor(i / cols) - tr);
    return (Math.max(dx, dy) + (DIAGONAL - 1) * Math.min(dx, dy)) * MIN_DESIRE;
  };

  g[from] = 0;
  f[from] = h(from);
  heap.push(from);
  while (heap.size) {
    const cur = heap.pop();
    if (cur === to) break;
    if (closed[cur]) continue;
    closed[cur] = 1;
    const cc = cur % cols;
    const cr = Math.floor(cur / cols);
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nc = cc + dc;
        const nr = cr + dr;
        if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) continue;
        const ni = nr * cols + nc;
        if (closed[ni]) continue;
        const step =
          (dr && dc ? DIAGONAL : 1) *
          (dr < 0 ? UP_PENALTY : dr === 0 ? SIDEWAYS_PENALTY : 1);
        const tentative = g[cur] + step * cost[ni];
        if (tentative < g[ni]) {
          g[ni] = tentative;
          f[ni] = tentative + h(ni);
          came[ni] = cur;
          heap.push(ni);
        }
      }
    }
  }

  const path: number[] = [];
  for (let i = to; i !== -1; i = came[i]) path.push(i);
  return path.reverse();
}

/** Catmull-Rom through the points, sampled into a dense smooth polyline.
 *  Optional unit directions pin the curve's heading at its first and last
 *  point, so it meets a straight lead-in or lead-out without a corner. */
export function smooth(
  points: Point[],
  startDir?: Point,
  endDir?: Point,
): Point[] {
  if (points.length < 2) return points;
  const n = points.length;
  // Reason: plain Catmull-Rom reuses the end point as its own neighbour,
  // which aims the curve's end at the next key point instead of along the
  // straight segment it joins. Its tangent at a point is half the vector
  // between that point's two neighbours, so a phantom neighbour placed off
  // the *far* neighbour, two segment-lengths along the pinned direction,
  // makes the end tangent exactly that direction (at chord length).
  const phantom = (
    far: Point,
    at: Point,
    dir: Point | undefined,
    sign: 1 | -1,
  ): Point => {
    if (!dir) return at;
    const reach = 2 * Math.hypot(far.x - at.x, far.y - at.y);
    return { x: far.x + sign * dir.x * reach, y: far.y + sign * dir.y * reach };
  };
  const before = phantom(points[1], points[0], startDir, -1);
  const after = phantom(points[n - 2], points[n - 1], endDir, 1);
  const at = (i: number) => (i < 0 ? before : i >= n ? after : points[i]);
  const out: Point[] = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    for (let s = 0; s < SMOOTH_STEPS; s++) {
      const t = s / SMOOTH_STEPS;
      const t2 = t * t;
      const t3 = t2 * t;
      const blend = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b +
          (-a + c) * t +
          (2 * a - 5 * b + 4 * c - d) * t2 +
          (-a + 3 * b - 3 * c + d) * t3);
      out.push({
        x: blend(p0.x, p1.x, p2.x, p3.x),
        y: blend(p0.y, p1.y, p2.y, p3.y),
      });
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

/** Heading a cable travels as it arrives from `approach`'s side. */
export function approachDir(approach: RouteRequest["approach"]): Point {
  if (approach === "top") return DOWN;
  return { x: approach === "left" ? 1 : -1, y: 0 };
}

/** Route every cable in order; later cables are drawn toward earlier ones. */
export function routeAll(spec: GridSpec, requests: RouteRequest[]): Point[][] {
  const cols = Math.max(2, Math.ceil(spec.width / spec.cell));
  const rows = Math.max(2, Math.ceil(spec.height / spec.cell));
  const base = buildBaseCost(spec, cols, rows);
  const desire = new Float32Array(cols * rows).fill(1);
  const toCell = (p: Point) => {
    const c = Math.min(cols - 1, Math.max(0, Math.floor(p.x / spec.cell)));
    const r = Math.min(rows - 1, Math.max(0, Math.floor(p.y / spec.cell)));
    return r * cols + c;
  };
  const center = (i: number): Point => ({
    x: ((i % cols) + 0.5) * spec.cell,
    y: (Math.floor(i / cols) + 0.5) * spec.cell,
  });

  return requests.map((req) => {
    const noise = noiseField(cols, rows, req.seed);
    const cost = new Float32Array(cols * rows);
    for (let i = 0; i < cost.length; i++)
      cost[i] = base[i] * desire[i] + noise[i] * spec.noise;

    const endDir = req.endDir ?? approachDir(req.approach);
    const approach = {
      x: req.end.x - endDir.x * APPROACH,
      y: req.end.y - endDir.y * APPROACH,
    };
    const lead = req.depart
      ? { x: req.start.x, y: req.start.y + req.depart }
      : null;
    const cells = aStar(
      cost,
      cols,
      rows,
      toCell(lead ?? req.start),
      toCell(approach),
    );

    // Mark this route (and its immediate neighbours) as a desire path.
    for (const i of cells) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nc = c + dc;
          const nr = r + dr;
          if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) continue;
          const ni = nr * cols + nc;
          desire[ni] = Math.max(MIN_DESIRE, desire[ni] * spec.desire);
        }
      }
    }

    // Reason: grid cell centres near either straight end can sit above or
    // beside it; fed to the spline they bend it into a hook or a kink.
    // Only points clearly below the departure and clear of the approach
    // may steer the curve.
    const from = lead ?? req.start;
    const startDir = req.startDir ?? DOWN;
    const clearance = spec.cell * SMOOTH_STRIDE * KEY_CLEARANCE;
    const key = cells
      .filter((_, i) => i % SMOOTH_STRIDE === 0)
      .map(center)
      // Only points ahead of the start (along its heading) may steer.
      .filter(
        (p) =>
          (p.x - from.x) * startDir.x + (p.y - from.y) * startDir.y > spec.cell,
      )
      .filter((p) => Math.hypot(p.x - from.x, p.y - from.y) > clearance)
      .filter(
        (p) => Math.hypot(p.x - approach.x, p.y - approach.y) > clearance,
      );
    // Cables leave along their start heading (down off a port or the page
    // top, inward off a page edge) and arrive along the socket's own axis,
    // so the curve is pinned to both straight ends.
    const curve = smooth([from, ...key, approach], startDir, endDir);
    return [...(lead ? [req.start] : []), ...curve, req.end];
  });
}

/** Dense polyline to an SVG path string. */
export function toPath(points: Point[]): string {
  return points
    .map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
}

/** Evenly spaced positions (with tangent angle) along a polyline. */
export function along(
  points: Point[],
  spacing: number,
  offset: number,
): { x: number; y: number; angle: number }[] {
  const out: { x: number; y: number; angle: number }[] = [];
  let next = offset;
  let travelled = 0;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    while (len > 0 && next <= travelled + len) {
      const t = (next - travelled) / len;
      out.push({
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI,
      });
      next += spacing;
    }
    travelled += len;
  }
  return out;
}
