/**
 * Gate: a belt carries slices out of a feed housing, through a checking gate
 * of two posts and a crossbar, and into an output housing, always moving: work
 * shipped in slices, each one checked on its way. Hovering slows the belt on a
 * spring so one slice can be followed; the slice inside the gate takes the
 * bright edge. The slider is how slow the belt goes under the pointer.
 *
 * The pattern: dilate time (Slow). The world keeps moving; the pointer only
 * changes its rate, so there is nothing to pick and nothing to flicker. Depth
 * is resolved each frame by moving groups in paint order (rule 06).
 */
import { HL } from "../kernel";

const {
  Cam, fit, facing, prism, proj, rings, spring, stepS,
  disposer, mk, pointer, put, register, solid,
} = HL;

const L = 200, BW = 34, BT = 6, N = 5, SW = 16, SD = 24, SH = 15, SPEED = 18;
const GX = 100, PW = 7, PH = 34, HX0 = 30, HX1 = L - 30, HH = 26;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let slow = value;

  const C = Cam(45, 0.5, 1.4);
  fit(C, [[-4, -BW / 2 - 6, -BT], [L + 4, BW / 2 + 6, -BT], [L + 4, -BW / 2 - 6, -BT], [-4, BW / 2 + 6, -BT], [GX, 0, PH + 4], [0, 0, HH], [L, 0, HH]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the belt: a long rounded slab, with its rollers' seams at both ends
  const [br, bi] = rings(-4, -BW / 2, L + 4, BW / 2, 6, 1.6);
  put(solid(g), prism(P, front, br, bi, -BT, 0));

  const box = (x0, y0, x1, y1, z0, z1, r = 2.6) => { const [a, b] = rings(x0, y0, x1, y1, r, 1.2); return prism(P, front, a, b, z0, z1); };
  // everything that stands on the belt, each with a depth key (its centre's x + y): painted in key order every frame
  const items = [];
  const add = (key, paths) => { const el = solid(g); put(el, paths); items.push({ key, el }); return el; };
  add(HX0 / 2 - 2, box(-2, -BW / 2 - 3, HX0, BW / 2 + 3, 0, HH, 5));                 // feed housing
  add(GX - BW / 2 - 4, box(GX - PW / 2, -BW / 2 - 6, GX + PW / 2, -BW / 2 - 1, 0, PH)); // far post
  add(GX + 0.5, box(GX - PW / 2, -BW / 2 - 6, GX + PW / 2, BW / 2 + 6, PH - 5, PH));
  add(GX + BW / 2 + 4, box(GX - PW / 2, BW / 2 + 1, GX + PW / 2, BW / 2 + 6, 0, PH));  // near post
  add((HX1 + L) / 2 + 2, box(HX1, -BW / 2 - 3, L + 2, BW / 2 + 3, 0, HH, 5));       // output housing

  const slices = [];
  for (let i = 0; i < N; i++) slices.push({ el: solid(g), n: i + 1, key: 0, drawn: NaN });

  let pos = 12, lit = -1, order = "", hovering = false;
  read.textContent = "rest";
  const caption = () => { read.textContent = !hovering ? "rest" : lit < 0 ? "gate clear" : "slice " + String(slices[lit].n).padStart(2, "0"); };
  const rate = spring(1);
  /** Slice i's x on the belt: spaced evenly, wrapping from the output housing back into the feed. */
  const xOf = (i) => HX0 - SW + (((pos + (i * (HX1 - HX0 + SW)) / N) % (HX1 - HX0 + SW)) + (HX1 - HX0 + SW)) % (HX1 - HX0 + SW);

  function frame() {
    let inGate = -1;
    slices.forEach((s, i) => {
      const x = xOf(i);
      s.key = x + SW / 2;
      if (Math.abs(x + SW / 2 - GX) < SW / 2 + PW / 2) inGate = i;
      if (x !== s.drawn) { s.drawn = x; put(s.el, box(x, -SD / 2, x + SW, SD / 2, 0, SH, 2.2)); }
    });
    if (inGate !== lit) {
      slices.forEach((s, i) => s.el.sil.classList.toggle("hi", i === inGate));
      lit = inGate;
      caption();
    }
    // depth: re-append in key order only when it changed
    const all = items.concat(slices).sort((a, b) => a.key - b.key);
    const sig = all.map((o) => (o.n ? "s" + o.n : o.key)).join(",");
    if (sig !== order) { order = sig; all.forEach((o) => g.append(o.el.g)); }
  }

  // ambient: the belt always runs; only its rate answers the pointer
  const B = register(stage, (dt) => { stepS(rate, dt); pos += dt * SPEED * rate.x; frame(); return true; });
  bag.add(B.unregister);
  frame();

  bag.add(pointer(stage, {
    move: () => { rate.t = slow; if (!hovering) { hovering = true; caption(); } B.wake(); },
    leave: () => { rate.t = 1; hovering = false; caption(); B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { slow = v; if (hovering) rate.t = v; },
    destroy: bag.dispose,
  };
}

const figure = {
  name: "gate",
  means: "Slices ride a belt through a checking gate; hover to slow the belt and follow the one being checked.",
  rules: [4, 5, 6, 7],
  range: [0.5, 0.25, 0.08],
  tour: [[150, 200], [250, 140], null],
  mount,
};

export default figure;
