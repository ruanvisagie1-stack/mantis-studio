/**
 * Drafting: a sheet pinned to a drawing board, ruled with construction lines
 * and a first sketch of a plan, with a parallel rule across it and a set square
 * riding its near edge. The pointer, put on the sheet, slides the rule there on
 * a spring; the ruled line along its edge takes the bright stroke, the one
 * being drawn. At rest the rule sits a third of the way down. The slider is
 * the spacing of the construction lines, in world units.
 *
 * The pattern: a field read as one position (Terrain's plane hit). One spring
 * for the rule, a hit on the sheet's plane, which never moves, and the lit line
 * read from the rule's target, not its position (rule 01).
 */
import { HL } from "../kernel";

const {
  Cam, clamp, facing, fillet, fit, open, poly, prism, proj, rings, rrect, seg, spring, stepS, unproj,
  disposer, mk, pointer, put, register, solid,
} = HL;

const W = 150, D = 110, M = 13, ZS = 1.2, RW = 9, RH = 3.4, REST = 38;
const SX0 = M, SX1 = W - M, SY0 = M, SY1 = D - M;

/** A closed polygon of [u, v] points as a ring of samples with outward normals, for prism. */
function ringOf(pts) {
  const cu = pts.reduce((s, p) => s + p[0], 0) / pts.length, cv = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return pts.map((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    let nu = b[1] - a[1], nv = a[0] - b[0];
    const l = Math.hypot(nu, nv) || 1;
    nu /= l; nv /= l;
    if (nu * (p[0] - cu) + nv * (p[1] - cv) < 0) { nu = -nu; nv = -nv; }
    return { u: p[0], v: p[1], nu, nv };
  });
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gapV = value;

  const C = Cam(45, 0.5, 1.68);
  fit(C, [[-4, -4, -6], [W + 4, D + 4, -6], [W + 4, -4, -6], [-4, D + 4, -6], [0, 0, RH + 2], [W, D, RH + 2]], 200, 170);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [br, bi] = rings(-4, -4, W + 4, D + 4, 8, 2);
  put(solid(g), prism(P, front, br, bi, -6, 0));
  const [sr, si] = rings(SX0, SY0, SX1, SY1, 2, 0.8);
  put(solid(g), prism(P, front, sr, si, 0, ZS));

  // the sketch: a plan of two rooms and a door swing, drawn on the sheet
  const on = (x, y) => P(x, y, ZS);
  const sketch = poly(rrect(36, 50, 104, 86, 1.5, 3).map((q) => on(q.u, q.v))) + seg(on(72, 50), on(72, 72));
  const arc = [];
  for (let k = 0; k <= 8; k++) { const t = (k / 8) * (Math.PI / 2); arc.push(on(72 + 12 * Math.sin(t), 72 + 12 * Math.cos(t) - 12 + 12)); }
  mk("path", { d: sketch + open(arc), class: "nf lo" }, g);

  // the construction lines, across the sheet; one is lit at a time
  const lines = mk("path", { class: "nf lo" }, g), lit = mk("path", { class: "nf hi" }, g);
  let ys = [];
  const rule = (y) => seg(on(SX0 + 4, y), on(SX1 - 4, y));
  function buildLines() {
    ys = [];
    for (let y = SY0 + 6; y <= SY1 - 4; y += gapV) ys.push(y);
    lines.setAttribute("d", ys.map(rule).join(""));
  }
  buildLines();

  // the rule and the set square that rides its near edge
  const ruleEl = solid(g), sq = solid(g);
  const sqPts = fillet([[0, 0], [30, 0], [0, 26]], [1.2, 1.2, 1.2], 3), sqIn = [[5, 4], [19, 4], [5, 16]];

  const y = spring(REST);
  let drawn = NaN, litY = NaN;

  function draw(ry) {
    if (ry === drawn) return;
    drawn = ry;
    const e = ry + RW / 2;
    const [rr, ri] = rings(-2, ry - RW / 2, W + 2, e, 2.5, 1);
    put(ruleEl, prism(P, front, rr, ri, ZS, ZS + RH));
    const at = (pts) => pts.map(([u, v]) => [u + 96, v + e + 0.5]);
    const ring = ringOf(at(sqPts));
    put(sq, { sil: prism(P, front, ring, ring, ZS, ZS + 1.4).sil, crease: poly(at(sqIn).map(([u, v]) => P(u, v, ZS + 1.4))) });
  }

  /** The construction line nearest the edge the rule is heading for: the one being drawn. */
  function pick(target) {
    // the first line clear of the edge: one under the rule would be hidden by it
    const e = target + RW / 2 + 1.5;
    let best = ys[ys.length - 1];
    for (const v of ys) if (v >= e && v < best) best = v;
    if (best !== litY) { litY = best; lit.setAttribute("d", rule(best)); }
  }
  pick(REST);

  const B = register(stage, (dt) => { const m = stepS(y, dt); draw(y.x); return m; });
  bag.add(B.unregister);

  const lo = SY0 + RW / 2, hi = SY1 - 30;
  bag.add(pointer(stage, {
    move: ([sx, sy]) => {
      const [, wy] = unproj(C, sx, sy, ZS);
      y.t = clamp(wy, lo, hi);
      pick(y.t);
      read.textContent = "rule " + String(Math.round(y.t - SY0)).padStart(2, "0");
      B.wake();
    },
    leave: () => { y.t = REST; pick(REST); read.textContent = "rest"; B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { gapV = v; buildLines(); litY = NaN; pick(y.t); },
    destroy: bag.dispose,
  };
}

const figure = {
  name: "drafting",
  means: "A parallel rule slides across a drawing to where you point, and the line along its edge is the one being drawn.",
  rules: [1, 3, 4, 5],
  range: [7, 10, 13],
  tour: [[200, 120], [200, 220], [200, 170], null],
  mount,
};

export default figure;
