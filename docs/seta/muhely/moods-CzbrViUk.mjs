import { e as D } from "./dog-3m6hTLCM.mjs";
const { damp: B, lerp: C, clamp: F, smoothstep: P } = D, { sin: l, max: R, min: H, PI: U } = Math, E = { bow: 1.7, shake: 1.5, tilt: 1.6, grin: 1.4, wag: 2.2, yawn: 1.6 };
function K(r) {
  const { body: c, torso: I, neck: v, head: f, tail: u, legs: e, jaw: W, state: a } = r, G = r.does ?? /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Map(), X = c.position.clone(), m = e.filter((t) => t.front), j = e.filter((t) => !t.front), Y = r.express;
  let k = 0, x = 0, p = 0, z = 0, M = 0, L = 1, w = 0;
  a.acts ?? (a.acts = b), r.ears ?? (r.ears = []), r.release ?? (r.release = () => {
  }), G.has("lie") || (r.lie = (t) => {
    x = t;
  }), r.express = (t, i = {}) => {
    if (G.has(t) || !E[t]) return Y(t, i);
    if (t === "wag" && i.tier === 0) {
      b.delete("wag");
      return;
    }
    t === "tilt" && (L = i.side ?? 1), b.set(t, { t: 0 });
  };
  const N = /* @__PURE__ */ new Set();
  r.root.traverse((t) => {
    for (const i of [].concat(t.material || [])) i.vertexColors && N.add(i);
  });
  const q = (t, i) => P(t, 0, 0.3) * (1 - P(t, i - 0.35, i)), h = (t, i, Z, o) => {
    t.upper.rotation.x = C(t.upper.rotation.x, i, o), t.lower.rotation.x = C(t.lower.rotation.x, Z, o);
  }, S = e.map(() => [0, 0]);
  let O = 0;
  function A(t) {
    r.root.translateY(0.05 * t), r.root.translateZ(0.36), r.root.rotateX(0.5 * t), r.root.translateZ(-0.36);
    for (let i = 0; i < e.length; i++)
      e[i].upper.rotation.x = S[i][0], e[i].lower.rotation.x = S[i][1];
    f.rotation.x += 0.25 * t, u.rotation.x = O;
  }
  return {
    // Between the body's own movement and dog-quirks.js.
    mark() {
      for (let t = 0; t < e.length; t++)
        S[t][0] = e[t].upper.rotation.x, S[t][1] = e[t].lower.rotation.x;
      O = u.rotation.x;
    },
    before() {
      c.position.copy(X), c.rotation.set(0, 0, 0), x = 0;
    },
    pose(t) {
      if (w += t, G.has("sit") && a.sit > 1e-3 && A(a.sit), x > 1e-3) {
        c.position.y -= 0.2 * x;
        for (const o of m) h(o, -1.5, 0.1, x);
        for (const o of j) h(o, -1.45, 2.5, x);
        f.rotation.x += 0.1 * x;
      }
      k = B(k, R(b.has("wag") ? 1 : 0, a.greet || 0), 6, t);
      for (const [o, s] of b) {
        if ((s.t += t) >= E[o]) {
          b.delete(o);
          continue;
        }
        const n = q(s.t, E[o]);
        if (o === "bow") {
          c.rotation.x += 0.38 * n, c.position.y -= 0.1 * n, c.position.z -= 0.1 * n;
          for (const y of m) h(y, -1.55, 0.15, n);
          for (const y of j) y.upper.rotation.x -= 0.38 * n;
          v.rotation.x -= 0.3 * n, f.rotation.x -= 0.25 * n, k = R(k, n);
        } else if (o === "shake") {
          const y = l(s.t * 30) * n;
          I.rotation.z += 0.16 * y, v.rotation.z -= 0.1 * y, f.rotation.z += 0.3 * l(s.t * 30 - 0.8) * n, u.rotation.z += 0.4 * y;
        } else o === "tilt" ? f.rotation.z += 0.38 * L * n : (o === "grin" || o === "yawn") && (W.rotation.x += (o === "yawn" ? 0.5 : 0.22) * n, o === "yawn" && (f.rotation.x -= 0.3 * n));
      }
      if (k > 0.01 && (u.rotation.y += 0.55 * k * l(w * 13)), p = B(p, a.dig ? 1 : 0, 8, t), z = B(z, a.give || 0, 7, t), p > 0.01 && (I.rotation.x += 0.16 * p, v.rotation.x += 0.5 * p, f.position.y -= 0.22 * p, m.forEach((o, s) => h(o, -0.7 + 0.6 * l(w * 15 + s * U), 0.5 + 0.5 * l(w * 15 + s * U + 0.9), p))), z) {
        const o = m.find((s) => s.base[0] * z > 0);
        o && h(o, -1.25 + 0.06 * l(w * 8), -0.15, H(1, Math.abs(z)));
      }
      const i = a.fly || 0;
      if (i > 1e-3 && !G.has("fly")) {
        for (const o of m) h(o, -1.45 + 0.07 * l(w * 3 + o.base[0]), -0.05, i);
        for (const o of j) h(o, 1.3 + 0.07 * l(w * 3 + o.base[0]), 0.15, i);
        v.rotation.x += 0.25 * i, f.rotation.x -= 0.2 * i, u.rotation.x = C(u.rotation.x, 0.9, i);
      }
      const Z = F(a.soaked || 0, 0, 1);
      if (Math.abs(Z - M) > 0.01) {
        M = Z;
        for (const o of N) o.color.setRGB(1 - 0.34 * M, 1 - 0.37 * M, 1 - 0.42 * M);
      }
    }
  };
}
export {
  K as moods
};
