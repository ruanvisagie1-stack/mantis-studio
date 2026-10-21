/**
 * Dials: four knobs in a row on a rounded panel, each with a skirt and a
 * pointer bar across its top that runs out past its rim, all pointing different
 * ways: settings nobody has agreed.
 * The knob nearest the pointer takes the bright edge and the others turn to
 * match its angle, the short way round, staggered outwards from it on the
 * 700ms curve. At rest a calibration dot on the panel is lit. The slider is
 * the stagger, in ms.
 *
 * The pattern: discrete items (Riffle). Tweens, a stagger by distance, and a
 * pick by each knob's resting centre on screen, which never moves (rule 01).
 */
import { HL } from "../kernel";

const {
  Cam, circ, facing, fit, prism, proj, rad, rings, rrect, tdone, tset, tval, tween,
  disposer, flatDot, mk, place, pointer, put, register, solid,
} = HL;

const N = 4, GAP = 40, R = 13, SK = 16.5, ZS = 3, ZK = 11, BH = 4, BL = 17, BW = 3.2;
const REST = [rad(35), rad(160), rad(85), rad(255)];   // out of agreement: no two alike
const X0 = -24, X1 = (N - 1) * GAP + 24, Y0 = -24, Y1 = 24, PH = 6;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.86);
  fit(C, [[X0, Y0, -PH], [X1, Y1, -PH], [X1, Y0, -PH], [X0, Y1, -PH], [0, 0, ZK + BH], [X1, Y0, ZK + BH]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [pr, pi] = rings(X0, Y0, X1, Y1, 10, 2);
  put(solid(g), prism(P, front, pr, pi, -PH, 0));
  // the calibration mark: a dot at the panel's near edge, under the first knob
  const cal = flatDot(g, C, 1.3, "dot");
  place(cal, P(0, Y1 - 6, 0));

  // knobs back to front (ascending x): skirt, body, then the pointer bar on its top
  const knobs = [];
  for (let i = 0; i < N; i++) {
    const cx = i * GAP;
    const at = (ring) => ring.map((q) => ({ ...q, u: q.u + cx, v: q.v }));
    put(solid(g), prism(P, front, at(circ(SK, 32)), at(circ(SK - 1.2, 32)), 0, ZS));
    const body = solid(g);
    put(body, prism(P, front, at(circ(R, 32)), at(circ(R - 1.4, 32)), ZS, ZK));
    const bar = solid(g);
    knobs.push({ cx, body, bar, a: tween(REST[i]), drawn: NaN, sx: P(cx, 0, ZK / 2)[0] });
  }

  // the pointer bar: a rounded bar lying along +u, turned by a about the knob's axis
  const barRing = rrect(-BL * 0.45, -BW, BL, BW, BW, 4), barIn = rrect(-BL * 0.45 + 1, -BW + 1, BL - 1, BW - 1, BW - 1, 4);
  const turn = (ring, a, cx) => ring.map((q) => ({
    u: cx + q.u * Math.cos(a) - q.v * Math.sin(a), v: q.u * Math.sin(a) + q.v * Math.cos(a),
    nu: q.nu * Math.cos(a) - q.nv * Math.sin(a), nv: q.nu * Math.sin(a) + q.nv * Math.cos(a),
  }));
  const draw = (k, a) => {
    if (a === k.drawn) return;
    k.drawn = a;
    put(k.bar, prism(P, front, turn(barRing, a, k.cx), turn(barIn, a, k.cx), ZK, ZK + BH));
  };

  const B = register(stage, (_dt, now) => {
    let moving = false;
    knobs.forEach((k) => { draw(k, tval(k.a, now)); if (!tdone(k.a, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  // the panel's span on screen: off it, the knobs rest
  const xs = [P(X0, Y1, 0)[0], P(X1, Y0, 0)[0]];
  const hit = ([x]) => {
    if (x < Math.min(...xs) || x > Math.max(...xs)) return -1;
    let best = 0;
    knobs.forEach((k, i) => { if (Math.abs(k.sx - x) < Math.abs(knobs[best].sx - x)) best = i; });
    return best;
  };

  let act = -1;
  /** Turns every knob to knob a's resting angle (-1: back to their own), the short way, staggered out from a. */
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    knobs.forEach((k, i) => {
      const cur = tval(k.a, now), want = a < 0 ? REST[i] : REST[a];
      const to = cur + Math.atan2(Math.sin(want - cur), Math.cos(want - cur));
      tset(k.a, to, now, Math.abs(i - from) * stag);
      k.body.sil.classList.toggle("hi", i === a);
      k.bar.sil.classList.toggle("hi", i === a);
    });
    cal.classList.toggle("m", a >= 0);
    read.textContent = a < 0 ? "rest" : `dial ${a + 1}`;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

const figure = {
  name: "dials",
  means: "Four knobs point four ways: touch one and the others turn to match it, one after another.",
  rules: [1, 2, 4, 5],
  range: [0, 70, 140],
  tour: [[121, 97], [279, 176], [174, 123], null],
  mount,
};

export default figure;
