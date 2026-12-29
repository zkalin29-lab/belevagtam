import { G as vt, M as Ct, S as Ht, T as At, V as ft, s as Nt, a as Q, D as Ft, R as Ot, L as Vt, g as Et, d as Xt, B as Yt, F as St, r as ct, e as h, f as Zt, N as qt, h as Kt } from "./dog-3m6hTLCM.mjs";
import { f as Wt } from "./detail-CdK56hJL.mjs";
const Jt = {
  cuki: { coat: 9391915, shade: 6961184, white: 16051940, nose: 7223859, iris: 12879402 }
};
function lt(l, u = 24) {
  const d = [], M = [], f = [];
  for (let y = 0; y < l.length; y++) {
    const [$, tt, ot, nt, X = 0] = l[y];
    for (let T = 0; T <= u; T++) {
      const Y = T * Math.PI * 2 / u;
      if (d.push(X + ot * Math.cos(Y), tt + nt * Math.sin(Y), $), f.push(T / u, y / (l.length - 1)), y && T < u) {
        const P = (y - 1) * (u + 1) + T, N = P + 1;
        M.push(P, N, P + u + 1, N, N + u + 1, P + u + 1);
      }
    }
  }
  const A = new Yt();
  A.setAttribute("position", new St(d, 3)), A.setAttribute("uv", new St(f, 2)), A.setIndex(M), A.computeVertexNormals();
  const x = A.attributes.normal, D = new ft(), _ = new ft();
  for (let y = 0; y < x.count; y += u + 1)
    D.fromBufferAttribute(x, y).add(_.fromBufferAttribute(x, y + u)).normalize(), x.setXYZ(y, D.x, D.y, D.z), x.setXYZ(y + u, D.x, D.y, D.z);
  return A;
}
let F;
function Dt() {
  if (F) return F;
  const l = new Uint8Array(4096 * 4);
  let u = 53;
  for (let d = 0; d < l.length; d += 4)
    u = Math.imul(1664525, u) + 1013904223 | 0, l[d] = l[d + 1] = l[d + 2] = 226 + (u >>> 27) * 0.9, l[d + 3] = 255;
  return F = new Ft(l, 64, 64), F.wrapS = F.wrapT = Ot, F.generateMipmaps = !0, F.minFilter = Vt, F.magFilter = Et, F.needsUpdate = !0, F;
}
function Qt() {
  const l = new Ft(new Uint8Array([0, 0, 0, 255, 255, 255, 255, 255]), 2, 1);
  return l.magFilter = l.minFilter = qt, l.needsUpdate = !0, l;
}
const H = {};
function _t() {
  if (H.coat) return H;
  const l = Wt().clone();
  return l.repeat.set(2, 4), l.needsUpdate = !0, H.coat = ct(new Q({ vertexColors: !0, map: Dt(), roughness: 0.42, bumpMap: l, bumpScale: 0.18 }), 0.42), H.matte = ct(new Q({ vertexColors: !0, roughness: 0.62 }), 0.38), H.gloss = ct(new Q({ vertexColors: !0, roughness: 0.22, metalness: 0.2, emissive: 16774108, emissiveIntensity: 0.55, emissiveMap: Qt() }), 0.3), H;
}
function o0(l = {}) {
  const u = { ...Jt.cuki, ...l }, d = new vt();
  d.userData.dog = !0;
  const M = (t, o = 0.62, a = 0) => new Q({ color: t, roughness: o, metalness: a }), f = M(u.coat, 0.42), A = M(u.shade, 0.42), x = M(u.white, 0.42);
  f.map = A.map = x.map = Dt();
  const D = M(u.nose, 0.35), _ = M(3809824, 0.5), y = M(4856864, 0.6), $ = M(14446460, 0.45), tt = M(u.iris, 0.2), ot = M(1182730, 0.2), nt = new Ct({ color: 16775647 }), X = M(10396586, 0.3, 0.85), T = M(7106934, 0.7), Y = M(10133670, 0.3, 0.7), P = M(3813420, 0.4), N = new Ht(1, 18, 14), pt = (t, o, a = 0, s = 0, e = 0) => (t.add(o), o.position.set(a, s, e), o), m = (t, ...o) => pt(t, new vt(), ...o), j = (t, o, a, ...s) => {
    const e = pt(t, new Xt(o, a), ...s);
    return e.castShadow = !0, e;
  }, n = (t, o, a, s, e, b, i, p) => {
    const c = j(t, N, o, a, s, e);
    return c.scale.set(b, i, p), c;
  }, I = m(d), B = [0, 0.74, 0.28], z = m(I, ...B), S = m(z, -0, -0.74, -0.28);
  j(S, lt([
    [-0.5, 0.8, 0, 0],
    [-0.485, 0.8, 0.1, 0.11],
    [-0.44, 0.795, 0.17, 0.18],
    [-0.35, 0.79, 0.2, 0.21],
    [-0.22, 0.78, 0.195, 0.2],
    [-0.08, 0.765, 0.205, 0.23],
    [0.06, 0.75, 0.22, 0.27],
    [0.18, 0.745, 0.23, 0.29],
    [0.29, 0.755, 0.225, 0.28],
    [0.38, 0.78, 0.2, 0.25],
    [0.45, 0.815, 0.15, 0.19],
    [0.49, 0.845, 0.07, 0.1],
    [0.505, 0.855, 0, 0]
  ]), f);
  for (const t of [-1, 1])
    n(S, f, 0.125 * t, 0.82, 0.27, 0.1, 0.17, 0.15), n(S, f, 0.125 * t, 0.79, -0.35, 0.095, 0.19, 0.17);
  n(S, x, 0, 0.66, 0.4, 0.15, 0.21, 0.1), n(S, x, 0, 0.5, 0.25, 0.12, 0.07, 0.17), n(S, x, 0, 0.83, 0.46, 0.1, 0.12, 0.07);
  const O = m(S, 0, 0.93, 0.38);
  O.rotation.x = -0.85, n(O, f, 0, 0, 0.12, 0.155, 0.165, 0.27), n(O, x, 0, -0.1, 0.15, 0.095, 0.07, 0.19);
  const ut = m(O, 0, 0, 0.2), Tt = new At(0.012, 45e-4, 5, 8);
  for (let t = 0; t < 30; t++) {
    const o = t / 30 * Math.PI * 2;
    j(ut, Tt, X, Math.cos(o) * 0.158, Math.sin(o) * 0.167, 0).rotation.set(0, t % 2 ? Math.PI / 2 : 0, o);
  }
  n(ut, X, 0, -0.185, 0.02, 0.018, 0.018, 0.018);
  const ht = [0, 1.14, 0.58], r = m(S, ...ht);
  r.scale.setScalar(1.12), j(r, lt([
    [-0.16, 0.06, 0, 0],
    [-0.14, 0.06, 0.11, 0.1],
    [-0.08, 0.065, 0.18, 0.15],
    [0, 0.06, 0.205, 0.165],
    [0.07, 0.045, 0.195, 0.15],
    [0.12, 0.02, 0.165, 0.13],
    [0.16, -5e-3, 0.14, 0.118],
    [0.21, -0.015, 0.132, 0.108],
    [0.255, -0.02, 0.12, 0.092],
    [0.28, -0.022, 0.088, 0.066],
    [0.295, -0.024, 0, 0]
  ]), f);
  for (const t of [-1, 1])
    n(r, f, 0.12 * t, -0.035, 0.03, 0.075, 0.085, 0.1), n(r, f, 0.075 * t, 0.125, 0.105, 0.045, 0.018, 0.04).rotation.z = 0.15 * t, n(r, f, 0.078 * t, -0.07, 0.2, 0.05, 0.052, 0.075);
  n(r, A, 0, 0.2, -0.02, 0.03, 0.012, 0.1), n(r, x, 0, 0.082, 0.19, 0.012, 8e-3, 0.07).rotation.x = 0.25, n(r, D, 0, 0.018, 0.283, 0.047, 0.036, 0.03);
  const k = m(r, 0, -0.075, 0.08);
  n(k, x, 0, -0.02, 0.1, 0.092, 0.052, 0.12), n(k, y, 0, 0.02, 0.11, 0.08, 0.02, 0.1);
  const at = m(k, 0, 0.02, 0.12);
  at.scale.z = 0.4, n(at, $, 0, 0, 0.06, 0.055, 0.016, 0.1);
  for (const t of [-1, 1]) n(k, _, 0.075 * t, 0.025, 0.13, 0.012, 0.012, 0.07);
  const et = [], xt = [];
  for (const t of [-1, 1]) {
    const o = m(r, 0.112 * t, 0.072, 0.142);
    n(o, tt, 0, 0, 0, 0.033, 0.034, 0.026), n(o, ot, 0, 0, 0.015, 0.017, 0.018, 0.014), n(o, nt, -7e-3 * t, 0.013, 0.022, 7e-3, 8e-3, 6e-3).userData.uv = [1, 0.5], et.push(o);
    const a = m(r, 0.145 * t, 0.12, -0.07);
    n(a, f, 0, 0.045, 0, 0.02, 0.06, 0.065), a.rotation.set(-0.55, 0.25 * t, -0.8 * t);
    const s = m(a, 0, 0.09, 0);
    s.rotation.x = -1.7, n(s, A, 0, 0.025, 0, 0.018, 0.035, 0.05), xt.push({ ear: a });
  }
  const L = [];
  for (const t of [-1, 1]) for (const o of [!0, !1]) {
    const a = [0.125 * t, o ? 0.7 : 0.72, o ? 0.28 : -0.35], s = m(I, ...a);
    o ? (n(s, f, 0, -0.15, 0, 0.078, 0.22, 0.088), n(s, f, -0.01 * t, 0, 0.01, 0.09, 0.14, 0.11)) : (n(s, f, 0, -0.1, -0.03, 0.1, 0.24, 0.15), n(s, f, -0.01 * t, 0.03, -0.01, 0.1, 0.15, 0.16));
    const e = m(s, 0, -0.34, o ? 0 : -0.06);
    o ? (n(e, f, 0, 0.02, 0, 0.066, 0.11, 0.07), n(e, x, 0, -0.17, 5e-3, 0.062, 0.14, 0.066), n(e, x, 0, -0.335, 0.04, 0.068, 0.035, 0.085)) : (n(e, f, 0, -0.12, 0.035, 0.06, 0.22, 0.068), n(e, f, 0, -0.335, 0.05, 0.062, 0.035, 0.08), n(e, x, 0, -0.34, 0.105, 0.05, 0.025, 0.034));
    for (const b of [-1, 0, 1]) n(e, P, 0.022 * b, -0.355, o ? 0.12 : 0.135, 8e-3, 8e-3, 0.012);
    L.push({ upper: s, lower: e, phase: t * (o ? 1 : -1), front: o, base: a });
  }
  const v = m(S, 0, 0.83, -0.49), st = m(v);
  st.rotation.y = Math.PI, j(st, lt([
    [0, 0, 0.045, 0.045],
    [0.1, -0.03, 0.038, 0.038],
    [0.2, -0.075, 0.03, 0.03],
    [0.3, -0.13, 0.022, 0.022],
    [0.38, -0.19, 0.015, 0.015],
    [0.43, -0.235, 8e-3, 8e-3],
    [0.45, -0.25, 0, 0]
  ], 12), f), n(st, x, 0, -0.235, 0.425, 0.012, 0.012, 0.025);
  const Z = m(S);
  if (l.harness) {
    for (const t of [0.28, 0.02])
      j(Z, new At(1, 0.03, 6, 28), T, 0, t === 0.28 ? 0.76 : 0.765, t).scale.set(0.245, t === 0.28 ? 0.3 : 0.28, 1);
    n(Z, T, 0, 1.04, 0.15, 0.05, 0.02, 0.17), n(Z, Y, 0, 1.065, 0.08, 0.025, 0.015, 0.02);
  }
  let G = 0, g = 0, R = 0, q = 0, K = 0, rt = 0;
  const it = new ft();
  function Bt(t) {
    if (!t) {
      K = 0;
      return;
    }
    d.worldToLocal(it.copy(t)), K = h.clamp(Math.atan2(it.x, it.z), -0.25, 0.25);
  }
  const U = { dt: 0, speed: 0, time: 0, greeting: 0, sprinting: !1, glance: 0, lie: 0, sit: 0, wag: 0, acts: null };
  function Gt(t, o, a, s = 0, e = !1) {
    Object.assign(U, { dt: t, speed: o, time: a, greeting: s, sprinting: e, lie: 0, sit: 0 }), R = h.damp(R, e ? 1 : 0, 10, t), g = h.damp(g, Math.min(o / 1.2, 1), 16, t), G += t * Math.min(o * 5.6 / Math.max(0.45, g), 18 + 4 * R);
    const b = h.smoothstep(o, 2.6, 3.4), i = Math.sin(G) ** 2 * g;
    z.position.set(B[0], B[1] + (0.02 + 0.04 * b + 0.03 * R) * i + 5e-3 * Math.sin(a * 2.4), B[2]), z.rotation.z = 0.025 * Math.sin(G) * g;
    for (const { upper: E, lower: kt, phase: bt, front: Rt, base: zt } of L) {
      const W = bt * Math.cos(G) * g, J = Math.max(0, -bt * Math.sin(G)) * g;
      E.position.set(...zt), E.rotation.set(-(0.42 + 0.16 * b + 0.14 * R) * W - 0.3 * J, 0, 0), kt.rotation.set(Rt ? 0.7 * J : -0.2 * W + 0.55 * J, 0, 0), E.position.y = zt[1] - 0.04 * W * W + 0.025 * J;
    }
    r.rotation.x = 0.05 * Math.sin(G * 2) * g + 0.1 * Math.sin(a * 2.3) * (1 - g), r.position.set(...ht);
    const p = o < 0.05;
    q = h.damp(q, p ? K : 0, p && K ? 15 : 12, t), r.rotation.y = 0.16 * Math.sin(a * 1.3) * (1 - g) * (1 - Math.min(1, Math.abs(q) * 6)) + q;
    const c = (1 - g) * (1 - s) * Math.max(0, Math.sin(a * 1.2 - 1)) ** 6;
    r.rotation.x += 0.55 * c + 0.22 * s * Math.sin(a * 7), r.position.y -= 0.12 * c, r.rotation.z = 0.12 * s + 0.04 * (1 - g) * Math.sin(a * 1.3);
    const w = 1 - 0.94 * Math.max(0, 1 - Math.abs(a % 4.7 - 3.3) * 12);
    for (const E of et) E.scale.y = w;
    rt = h.damp(rt, c, 10, t), z.rotation.x = (0.05 * b + 0.04 * R) * Math.sin(G * 2) + 0.06 * rt + 0.08 * s, v.rotation.y = (0.22 + 0.2 * g + 0.7 * s) * Math.sin(a * 8 + G * 0.14), v.rotation.x = 0.15 - 0.25 * g - 0.35 * s + 0.05 * Math.sin(a * 3.5), I.rotation.set(0, 0, 0), I.position.set(0, 0, 0), Pt(t, a, g);
  }
  const C = /* @__PURE__ */ new Map(), Mt = { bow: 1.8, tilt: 1.3, shake: Kt ? Zt : 1.1, yawn: 1.7, grin: 2.5, sit: 4, flop: 6 };
  let mt = 0, V = 0;
  function It(t, o = {}) {
    if (t === "wag") {
      mt = h.clamp(o.tier ?? 2, 0, 3);
      return;
    }
    Mt[t] && C.set(t, { t: 0, dur: Mt[t], hold: !!o.hold, side: o.side ?? (Math.random() < 0.5 ? -1 : 1) });
  }
  function Lt(t) {
    const o = C.get(t);
    o && (o.hold = !1, o.t = Math.max(o.t, o.dur - 0.4));
  }
  const Ut = () => C.keys().next().value ?? null, wt = (t, o, a = 0.25, s = 0.3) => h.smoothstep(t, 0, a) * (1 - h.smoothstep(t, o - s, o));
  function Pt(t, o, a) {
    const s = 1 - a;
    if (V = h.damp(V, mt, 5, t), U.wag = V, U.acts = C, V > 0.01) {
      const i = Math.min(V, 3), p = 5 + 4 * Math.min(i, 2);
      v.rotation.y += (0.2 + 0.18 * i) * Math.min(1, i) * Math.sin(o * p * 2), v.rotation.x -= 0.25 * Math.min(1, i), z.rotation.y = 0.06 * Math.max(0, i - 2) * Math.sin(o * p * 2 + 1);
    } else z.rotation.y = 0;
    let e = 0, b = 0;
    for (const [i, p] of C) {
      if (p.hold && p.t > p.dur * 0.5 || (p.t += t), p.t >= p.dur) {
        C.delete(i);
        continue;
      }
      const c = wt(p.t, p.dur, 0.4, 0.5) * (i === "shake" || i === "grin" ? 1 : s);
      if (i === "grin")
        e = Math.max(e, 0.42 * c), b = 0.35 * c, r.rotation.x -= 0.18 * c;
      else if (i === "bow") {
        z.rotation.x += 0.26 * c, z.position.y -= 0.12 * c;
        for (const w of L) w.front && (w.upper.rotation.x = h.lerp(w.upper.rotation.x, -1.15, c), w.lower.rotation.x = h.lerp(w.lower.rotation.x, -0.4, c), w.upper.position.y -= 0.2 * c);
        r.rotation.x -= 0.2 * c, v.rotation.x -= 0.6 * c, v.rotation.y += 0.5 * c * Math.sin(o * 20);
      } else if (i === "tilt")
        r.rotation.z += 0.35 * p.side * c, r.rotation.x -= 0.08 * c;
      else if (i === "shake") {
        const w = Math.sin(p.t * 2 * Math.PI * 6) * c * (1 - p.t / p.dur);
        z.rotation.z += 0.28 * w, r.rotation.z -= 0.45 * w, r.rotation.y += 0.3 * w, v.rotation.y += 0.6 * w;
      } else if (i === "yawn") {
        const w = wt(p.t, p.dur, 0.5, 0.45);
        r.rotation.x -= 0.35 * c, e = Math.max(e, 0.6 * w * s), b = Math.max(b, 0.9 * w);
      } else i === "sit" ? dt(c) : i === "flop" && gt(c);
    }
    k.rotation.x = e;
    for (const i of et) i.scale.y *= 1 - b;
  }
  function dt(t) {
    if (U.sit = t || 0, !t) return;
    const o = -0.62 * t;
    z.rotation.x += o, r.rotation.x -= o * 0.9;
    const a = Math.cos(o), s = Math.sin(o);
    for (const e of L) if (!e.front) {
      const b = e.base[1] - B[1], i = e.base[2] - B[2];
      e.upper.position.set(e.base[0], B[1] + b * a - i * s, B[2] + b * s + i * a), e.upper.rotation.x = h.lerp(e.upper.rotation.x, -1.25, t), e.lower.rotation.x = h.lerp(e.lower.rotation.x, 1.45, t);
    }
    v.rotation.x -= 0.5 * t;
  }
  function yt(t) {
    if (U.lie = Math.max(U.lie, t || 0), !!t) {
      z.position.y -= 0.4 * t;
      for (const o of L)
        o.upper.position.y -= 0.4 * t, o.upper.rotation.x = h.lerp(o.upper.rotation.x, o.front ? -1.45 : 1.3, t), o.lower.rotation.x = h.lerp(o.lower.rotation.x, o.front ? 0.15 : -2.4, t);
      r.position.y -= 0.25 * t;
    }
  }
  function gt(t) {
    if (t) {
      yt(t * 0.6), I.rotation.z = 1.38 * t, I.position.set(0.55 * t, 0.06 * t, 0);
      for (const o of L)
        o.upper.rotation.x = h.lerp(o.upper.rotation.x, o.front ? -0.45 : 0.35, t), o.lower.rotation.x = h.lerp(o.lower.rotation.x, o.front ? 0.25 : -0.2, t);
      r.rotation.z -= 0.5 * t, r.rotation.x += 0.1 * t, v.rotation.x += 0.4 * t;
    }
  }
  const jt = Nt(d, _t(), (t) => {
    var o;
    return t.material.map ? "coat" : !t.material.isMeshBasicMaterial && t.material.roughness >= 0.4 ? "matte" : ((o = t.userData).uv ?? (o.uv = [0, 0.5]), "gloss");
  });
  return { root: d, body: I, update: Gt, lie: yt, sit: dt, flop: gt, look: Bt, express: It, release: Lt, expressing: Ut, coat: f, head: r, neck: O, ears: xt.map((t) => t.ear), tail: v, torso: z, legs: L, jaw: k, tongue: at, harness: Z, skin: jt, state: U };
}
export {
  Jt as AMSTAFF,
  o0 as createAmstaff
};
