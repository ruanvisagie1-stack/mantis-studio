/**
 * Monitor: a desktop monitor on a neck and foot, its screen a matrix of dots
 * with a heartbeat trace sweeping across it: a live site, still being watched.
 * The sweep lights each dot of the trace as it passes and the glow decays. The
 * pointer, put on the screen's own plane, lights a brush of dots under it,
 * held while it stays and decaying once it moves on; the trace runs on
 * underneath. The slider is the afterglow, in seconds.
 *
 * The pattern: paint and decay (Phosphor). A decay per dot, three dot classes
 * for its level, an ambient sweep, and a hit on the screen's plane, which never
 * moves (rule 01).
 */
import { HL } from "../kernel";

const {
  Cam, clamp, facing, fit, poly, prism, proj, rings,
  disposer, mk, place, pointer, put, register, solid,
} = HL;

const W = 124, DEP = 8, ZB = 26, ZT = 104, COLS = 13, ROWS = 7, SWEEP = 9;
const TRACE = [3, 3, 3, 3, 2, 3, 0, 6, 3, 3, 2, 3, 3];   // a heartbeat across the columns: row per column
const MX = 14, MZ = 13;                                  // the screen's margin inside the bezel

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let glow = value;

  const C = Cam(45, 0.5, 1.92);
  fit(C, [[W / 2 - 34, -16, 0], [W / 2 + 34, DEP + 16, 0], [0, 0, ZT], [W, DEP, ZT], [W, 0, ZB], [0, DEP, ZB]], 200, 160);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // foot, neck, then the body standing on it
  const [fr, fi] = rings(W / 2 - 34, -16, W / 2 + 34, DEP + 16, 10, 1.8);
  put(solid(g), prism(P, front, fr, fi, 0, 5));
  const [nr, ni] = rings(W / 2 - 7, 1, W / 2 + 7, DEP - 1, 3, 1);
  put(solid(g), prism(P, front, nr, ni, 5, ZB));
  const [br, bi] = rings(0, 0, W, DEP, 3, 1.2);
  put(solid(g), prism(P, front, br, bi, ZB, ZT));
  // the screen: an inset on the front face, and its dots
  const face = (x, z) => P(x, DEP, z);
  mk("path", { d: poly([face(7, ZB + 6), face(W - 7, ZB + 6), face(W - 7, ZT - 6), face(7, ZT - 6)]), class: "nf lo" }, g);

  const cx = (c) => MX + (c * (W - 2 * MX)) / (COLS - 1), cz = (r) => ZT - MZ - (r * (ZT - ZB - 2 * MZ)) / (ROWS - 1);
  const dots = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const el = mk("circle", { r: 2.1, class: "dot off" }, g);
    place(el, face(cx(c), cz(r)));
    dots.push({ el, e: 0, lvl: 0 });
  }
  const dot = (c, r) => dots[r * COLS + c];

  /** The screen's plane, inverted: which column and row a screen point falls on. */
  const o = face(0, 0), ex = face(1, 0), ez = face(0, 1);
  const a = [ex[0] - o[0], ex[1] - o[1]], b = [ez[0] - o[0], ez[1] - o[1]], det = a[0] * b[1] - a[1] * b[0];
  function cell([sx, sy]) {
    const dx = sx - o[0], dy = sy - o[1];
    const x = (dx * b[1] - dy * b[0]) / det, z = (a[0] * dy - a[1] * dx) / det;
    if (x < 7 || x > W - 7 || z < ZB + 6 || z > ZT - 6) return null;
    return [clamp(Math.round(((x - MX) / (W - 2 * MX)) * (COLS - 1)), 0, COLS - 1), clamp(Math.round(((ZT - MZ - z) / (ZT - ZB - 2 * MZ)) * (ROWS - 1)), 0, ROWS - 1)];
  }

  let sweep = 0, over = null;
  const LEVELS = ["dot off", "dot m", "dot"];
  // ambient: the sweep never stops, and every lit dot decays
  const B = register(stage, (dt) => {
    const before = Math.floor(sweep);
    sweep = (sweep + dt * SWEEP) % COLS;
    if (Math.floor(sweep) !== before) { const c = Math.floor(sweep); dot(c, TRACE[c]).e = 1; }
    // the brush: the dot under the pointer and the eight round it, held lit while the pointer stays
    if (over) for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) {
      const c = over[0] + dc, r = over[1] + dr;
      if (c >= 0 && c < COLS && r >= 0 && r < ROWS) dot(c, r).e = Math.max(dot(c, r).e, dc || dr ? 0.75 : 1);
    }
    for (const d of dots) {
      d.e = Math.max(0, d.e - dt / glow);
      const lvl = d.e > 0.6 ? 2 : d.e > 0.25 ? 1 : 0;
      if (lvl !== d.lvl) { d.lvl = lvl; d.el.setAttribute("class", LEVELS[lvl]); }
    }
    return true;
  });
  bag.add(B.unregister);

  bag.add(pointer(stage, {
    move: (p) => {
      over = cell(p);
      read.textContent = over ? `ch ${over[1] + 1}` : "rest";
      B.wake();
    },
    leave: () => { over = null; read.textContent = "rest"; },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { glow = v; },
    destroy: bag.dispose,
  };
}

const figure = {
  name: "monitor",
  means: "A screen of dots shows a heartbeat being watched; the pointer lights the dots it passes, and they fade back.",
  rules: [1, 4, 5, 7],
  range: [0.5, 1, 2],
  tour: [[165, 105], [250, 195], [205, 150], null],
  mount,
};

export default figure;
