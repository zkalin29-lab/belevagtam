import { V as f } from "./dog-3m6hTLCM.mjs";
function i(t) {
  const s = [], r = new f(), l = 0.05, n = 0.02, p = t.legs.map((e) => ({ leg: e, low: e.base[1] - 0.63, up: !1, front: e.front, side: e.base[0] > 0 ? "L" : "R", at: new f() }));
  return {
    as: { real: { life: { onStep(e) {
      s.push(e);
    } } } },
    // what place-steps.js asks a dog for
    // After her matrices are up to date. off: in the air, or lying down.
    update(e) {
      for (const o of p) {
        o.leg.lower.localToWorld(o.at.set(0, -0.31, 0.035));
        const a = t.root.worldToLocal(r.copy(o.at)).y - o.low;
        if (e) {
          o.up = !1;
          continue;
        }
        if (a > l) o.up = !0;
        else if (o.up && a < n) {
          o.up = !1;
          for (const c of s) c(o);
        }
      }
    }
  };
}
export {
  i as footfalls
};
