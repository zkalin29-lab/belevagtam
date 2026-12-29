import { G as ht, M as Ct, S as Ft, C as Gt, V as it, s as Rt, a as J, b as Bt, c as Dt, R as dt, d as Lt, B as It, F as xt, r as Tt, e as S, f as Ut, D as Mt, L as Pt, g as Ht, h as jt, N as Et } from "./dog-3m6hTLCM.mjs";
import { f as Nt } from "./detail-CdK56hJL.mjs";
function Q(s, p = 0) {
  const g = [], i = [], z = [];
  for (let f = 0; f < s.length; f++) {
    const [b, v, E, D, Z = 0] = s[f];
    for (let m = 0; m <= 24; m++) {
      const N = m * Math.PI * 2 / 24, K = p * Math.cos(N), W = K > 0 ? p * E * 0.42 * K ** 12 : 0;
      if (g.push(Z + E * Math.cos(N) - W, v + D * Math.sin(N), b), z.push(m / 24, b), f && m < 24) {
        const L = (f - 1) * 25 + m, I = L + 1;
        i.push(L, I, L + 24 + 1, I, I + 24 + 1, L + 24 + 1);
      }
    }
  }
  const d = new It();
  d.setAttribute("position", new xt(g, 3)), d.setAttribute("uv", new xt(z, 2)), d.setIndex(i), d.computeVertexNormals();
  const e = d.attributes.normal;
  for (let f = 0; f < e.count; f += 25) {
    const b = new it().fromBufferAttribute(e, f).add(new it().fromBufferAttribute(e, f + 24)).normalize();
    e.setXYZ(f, b.x, b.y, b.z), e.setXYZ(f + 24, b.x, b.y, b.z);
  }
  return d;
}
function Vt() {
  const s = new Uint8Array(24576);
  let p = 37;
  for (let i = 0; i < s.length; i += 4)
    p = Math.imul(1664525, p) + 1013904223 | 0, s[i] = s[i + 1] = s[i + 2] = 197 + (p >>> 27) * 1.8, s[i + 3] = 255;
  const g = new Mt(s, 128, 48);
  return g.wrapS = g.wrapT = dt, g.generateMipmaps = !0, g.minFilter = Pt, g.magFilter = Ht, g.needsUpdate = !0, g;
}
const Ot = Vt();
let R;
function Xt() {
  if (R) return R;
  const s = document.createElement("canvas");
  s.width = 256, s.height = 128;
  const p = s.getContext("2d");
  p.fillStyle = "#4b2c1b", p.fillRect(0, 0, 256, 128);
  let g = 91;
  const i = () => (g = Math.imul(1664525, g) + 1013904223 >>> 0) / 4294967296;
  for (let z = 0; z < 5200; z++)
    p.fillStyle = i() < 0.5 ? "rgba(52,30,18,.4)" : "rgba(98,62,40,.32)", p.fillRect(i() * 256, i() * 128, 1, 2 + i() * 4);
  for (let z = 0; z < 22; z++) {
    const k = i() * 256, d = i() * 128, e = 7 + i() * 13;
    for (const f of [-256, 0, 256]) for (const b of [-128, 0, 128]) {
      const v = p.createRadialGradient(k + f, d + b, 0, k + f, d + b, e);
      v.addColorStop(0, "rgba(184,128,74,.95)"), v.addColorStop(0.65, "rgba(170,114,64,.8)"), v.addColorStop(1, "rgba(150,96,52,0)"), p.fillStyle = v, p.beginPath(), p.ellipse(k + f, d + b, e * 1.3, e * 0.8, i() * 3, 0, 6.3), p.fill();
    }
  }
  for (let z = 0; z < 1800; z++)
    p.fillStyle = i() < 0.5 ? "rgba(40,22,12,.35)" : "rgba(150,104,64,.25)", p.fillRect(i() * 256, i() * 128, 1, 2 + i() * 3);
  return R = new Bt(s), R.anisotropy = 4, R.colorSpace = Dt, R.wrapS = R.wrapT = dt, R;
}
const st = /* @__PURE__ */ new Map();
function Yt() {
  const s = new Mt(new Uint8Array([0, 0, 0, 255, 255, 255, 255, 255]), 2, 1);
  return s.magFilter = s.minFilter = Et, s.needsUpdate = !0, s;
}
function rt(s, p) {
  return st.has(s) || st.set(s, Tt(p(), 0.38)), st.get(s);
}
function Wt(s = !1, { spotted: p = !1, coat: g, ear: i, kind: z = "smooth" } = {}) {
  const k = new ht();
  k.userData.dog = !0;
  const d = (t, o = 0.68, a = 0) => new J({ color: t, roughness: o, metalness: a }), e = d(s ? 12211748 : 2368297, 0.46), f = d(13135156), b = d(15834197), v = d(s ? 9320220 : 2958117, 0.52), E = d(1051918, 0.22);
  e.map = v.map = Ot, g != null && e.color.setHex(g), i != null && v.color.setHex(i), p && (e.color.setHex(16777215), e.map = Xt(), v.color.setHex(3875350), v.map = null);
  const D = z === "long", Z = z === "wire", m = p, N = new Ct({ color: 16775647 }), K = d(s ? 1271403 : 10490683), W = d(16168525, 0.35, 0.55), L = new Ft(1, 16, 12);
  function I(t, o, a = 0, c = 0, n = 0) {
    return t.add(o), o.position.set(a, c, n), o;
  }
  const C = (t, ...o) => I(t, new ht(), ...o);
  function T(t, o, a, ...c) {
    const n = I(t, new Lt(o, a), ...c);
    return n.castShadow = !0, n;
  }
  function u(t, o, a, c, n, r, h, x) {
    const w = T(t, L, o, a, c, n);
    return w.scale.set(r, h, x), w;
  }
  const M = C(k);
  T(M, Q([
    [-0.73, 0.46, 0, 0],
    [-0.71, 0.47, 0.088, 0.11],
    [-0.65, 0.47, 0.16, 0.17],
    [-0.54, 0.48, 0.186, 0.19],
    [-0.39, 0.49, 0.173, 0.176],
    [-0.23, 0.498, 0.164, 0.16],
    [-0.08, 0.484, 0.17, 0.174],
    [0.17, 0.46, 0.188, 0.207],
    [0.34, 0.455, 0.196, 0.222],
    [0.46, 0.46, 0.181, 0.215],
    [0.55, 0.47, 0.143, 0.18],
    [0.61, 0.49, 0.077, 0.116],
    [0.63, 0.5, 0, 0]
  ]), e), u(M, f, 0, 0.393, 0.52, 0.112, 0.12, 0.099), m && (u(M, e, 0, 0.47, 0.53, 0.135, 0.15, 0.12), u(M, f, 0, 0.41, 0.585, 0.085, 0.1, 0.07)), D && (u(M, e, 0, 0.33, 0.47, 0.13, 0.1, 0.14), u(M, e, 0, 0.33, -0.05, 0.15, 0.07, 0.4));
  const U = C(M, 0, 0.495, 0.4);
  U.rotation.x = -0.87, u(U, e, 0, 0, 0.14, 0.155, 0.171, 0.312), T(U, new Gt(0.162, 0.18, 0.12, 32), K, 0, 0, 0.264).rotation.x = Math.PI / 2, u(U, W, 0, -0.193, 0.275, 0.04, 0.055, 0.016);
  const l = C(M, 0, 0.79, 0.653);
  l.scale.set(1.23, 1.22, 1.045), T(l, Q([
    [-0.178, 0.045, 0, 0],
    [-0.15, 0.048, 0.095, 0.102],
    [-0.089, 0.055, 0.15, 0.148],
    [0, 0.054, 0.17, 0.166],
    [0.094, 0.045, 0.155, 0.148],
    [0.155, 0.035, 0.13, 0.117],
    [0.212, 0.013, 0.105, 0.09],
    [0.31, 3e-3, m ? 0.079 : 0.084, m ? 0.074 : 0.078],
    [0.41, -4e-3, m ? 0.064 : 0.073, m ? 0.058 : 0.064],
    [0.461, -6e-3, m ? 0.046 : 0.052, m ? 0.041 : 0.045],
    [0.485, -0.01, 0, 0]
  ]), e);
  const V = C(l, 0, -0.04, 0.14);
  if (u(V, f, 0, -0.028, 0.16, m ? 0.082 : 0.09, 0.058, 0.166), u(V, d(9056310, 0.6), 0, -4e-3, 0.13, 0.05, 0.02, 0.1), u(l, E, 0, 3e-3, 0.47, 0.081, 0.065, 0.057), Z) {
    u(l, e, 0, -0.085, 0.37, 0.075, 0.06, 0.12);
    for (const t of [-1, 1]) u(l, e, 0.1 * t, 0.13, 0.2, 0.06, 0.025, 0.04).rotation.z = 0.3 * t;
  }
  const P = [], O = [], _ = [];
  for (const t of [-1, 1]) {
    u(U, W, 0.163 * t, 0, 0.253, 0.011, 0.021, 0.021), u(l, f, 0.085 * t, -0.027, 0.158, 0.065, 0.069, 0.094), u(l, f, 0.065 * t, -0.037, 0.31, 0.033, 0.031, 0.13).rotation.y = -0.1 * t;
    const o = C(l, 0.121 * t, 0.062, 0.16);
    u(o, E, 0, 0, 0, 0.05, 0.056, 0.052), u(o, N, 0.017 * t - 0.01, 0.025, 0.039, 0.012, 0.013, 0.012).userData.uv = [1, 0.5], _.push(o), u(l, b, 0.111 * t, 0.139, 0.122, 0.046, 0.026, 0.043).rotation.z = -0.35 * t;
    const a = C(l, t * 0.13, 0.134, -8e-3);
    T(a, Q([
      [-0.042, 0, 0, 0],
      [0, 0, 0.05, 0.08],
      [0.058, -0.014, 0.055, 0.111, 0.038 * t],
      [0.15, -0.043, 0.049, 0.139, 0.069 * t],
      [0.245, -0.076, 0.042, 0.131, 0.082 * t],
      [0.314, -0.092, 0.034, 0.101, 0.08 * t],
      [0.347, -0.1, 0.022, 0.069, 0.074 * t],
      [0.37, -0.104, 0, 0, 0.068 * t]
    ], m ? t : 0), v).rotation.x = Math.PI / 2, D && a.scale.set(1.25, 1.25, 1.15), Z && a.scale.set(0.9, 0.78, 0.9), P.push(a);
    for (const c of [!0, !1]) {
      const n = C(k, 0.121 * t, 0.447, c ? 0.36 : -0.516);
      u(n, e, 0, -0.065, 0, 0.092, 0.166, c ? 0.092 : 0.134), u(n, e, -0.02 * t, -5e-3, c ? 0.01 : -0.01, 0.088, 0.085, c ? 0.105 : 0.14), D && u(n, e, 0, -0.13, -0.035, 0.07, 0.1, 0.05);
      const r = C(n, 0, -0.205, 0);
      u(r, f, 0, -0.079, 0, 0.054, 0.137, 0.06), u(r, f, 0, -0.181, 0.037, m && c ? 0.084 : 0.075, 0.061, m ? 0.109 : 0.102), O.push({ upper: n, lower: r, phase: t * (c ? 1 : -1) });
    }
  }
  const F = C(M, 0, 0.545, -0.632), $ = C(F);
  if ($.rotation.y = Math.PI, T($, Q([
    [0, 0, 0.052, 0.054],
    [0.11, 0.011, 0.047, 0.049],
    [0.21, 0.025, 0.039, 0.04],
    [0.34, 0.064, 0.028, 0.031],
    [0.45, 0.117, 0.023, 0.025],
    [0.54, 0.185, 0.017, 0.021],
    [0.606, 0.25, 0.012, 0.014],
    [0.66, 0.324, 0, 0]
  ]), e), D) for (let t = 0; t < 6; t++) {
    const o = 0.08 + t * 0.085;
    u($, e, 0, -0.03 + 0.42 * o * o, o, 0.04 - 4e-3 * t, 0.06 - 6e-3 * t, 0.075);
  }
  let G = 0, y = 0, B = 0, X = 0, q = 0, tt = 0, ot = 0;
  const A = { dt: 0, speed: 0, time: 0, greeting: 0, sprinting: !1, glance: 0, lie: 0, wag: 0, acts: null }, at = new it();
  function mt(t) {
    if (!t) {
      q = 0;
      return;
    }
    k.worldToLocal(at.copy(t)), q = S.clamp(Math.atan2(at.x, at.z), -0.21, 0.21);
  }
  function wt(t, o, a, c = 0, n = !1) {
    A.dt = t, A.speed = o, A.time = a, A.greeting = c, A.sprinting = n, A.lie = 0, B = S.damp(B, n ? 1 : 0, 10, t), y = S.damp(y, Math.min(o / 1.35, 1), 16, t), G += t * Math.min(o * 7.2 / Math.max(0.45, y), 22 + 5 * B);
    const r = S.smoothstep(o, 2.7, 3.44), h = Math.sin(G) ** 2 * y;
    M.position.y = (0.022 + 0.048 * r + 0.026 * B) * h + 6e-3 * Math.sin(a * 3), M.rotation.z = 0.03 * Math.sin(G) * y;
    for (const { upper: j, lower: At, phase: pt } of O) {
      const nt = pt * Math.cos(G) * y, et = Math.max(0, -pt * Math.sin(G)) * y;
      j.rotation.x = -(0.51 + 0.16 * r + 0.13 * B) * nt - 0.39 * et, At.rotation.x = 0.84 * et, j.position.y = 0.447 - 0.047 * nt * nt + 0.032 * et;
    }
    l.rotation.x = 0.065 * Math.sin(G * 2) * y + 0.12 * Math.sin(a * 2.9) * (1 - y);
    const x = o < 0.05;
    X = S.damp(X, x ? q : 0, x && q ? 15 : 12, t), l.rotation.y = 0.19 * Math.sin(a * 1.6) * (1 - y) * (1 - Math.min(1, Math.abs(X) * 6)) + X, A.glance = X, ot = S.damp(ot, (0.3 + 0.25 * r + 0.18 * B + 0.22 * Math.sin(2 * G - 0.65)) * y, 14, t);
    for (const j of P) j.rotation.x = ot;
    const w = (1 - y) * (1 - c) * Math.max(0, Math.sin(a * 1.35 - 1)) ** 6;
    l.rotation.x += 0.66 * w + 0.28 * c * Math.sin(a * 8), l.position.y = 0.79 - 0.15 * w, l.rotation.z = 0.16 * c + 0.06 * (1 - y) * Math.sin(a * 1.6);
    const kt = 1 - 0.94 * Math.max(0, 1 - Math.abs(a % 4.3 - 3.1) * 12);
    for (const j of _) j.scale.y = kt;
    tt = S.damp(tt, w, 10, t), M.rotation.x = (0.08 * r + 0.044 * B) * Math.sin(G * 2) + 0.1 * tt + 0.13 * c, F.rotation.y = (0.29 + 0.27 * y + 0.58 * c) * Math.sin(a * 7.5 + G * 0.14), F.rotation.x = -0.23 - h + 0.19 * y + 0.09 * Math.sin(a * 4), bt(t, a, y);
  }
  const H = /* @__PURE__ */ new Map(), lt = { bow: 1.8, tilt: 1.3, shake: jt ? Ut : 1.1, yawn: 1.7 };
  let ct = 0, Y = 0;
  function gt(t, o = {}) {
    if (t === "wag") {
      ct = S.clamp(o.tier ?? 2, 0, 3);
      return;
    }
    lt[t] && H.set(t, { t: 0, dur: lt[t], side: o.side ?? (Math.random() < 0.5 ? -1 : 1) });
  }
  const yt = () => H.keys().next().value ?? null, ft = (t, o, a = 0.25, c = 0.3) => S.smoothstep(t, 0, a) * (1 - S.smoothstep(t, o - c, o));
  function bt(t, o, a) {
    const c = 1 - a;
    if (Y = S.damp(Y, ct, 5, t), A.wag = Y, A.acts = H, Y > 0.01) {
      const n = Math.min(Y, 3), r = 5 + 4.5 * Math.min(n, 2);
      F.rotation.y += (0.18 + 0.16 * n) * Math.min(1, n) * Math.sin(o * r * 2), F.rotation.x += -0.12 * Math.min(1, n), M.rotation.y = 0.07 * Math.max(0, n - 2) * Math.sin(o * r * 2 + 1);
    } else M.rotation.y = 0;
    for (const [n, r] of H) {
      if (r.t += t, r.t >= r.dur) {
        H.delete(n);
        continue;
      }
      const h = ft(r.t, r.dur) * (n === "shake" ? 1 : c);
      if (n === "bow") {
        M.rotation.x += 0.22 * h, M.position.y -= 0.07 * h;
        for (const { upper: x, lower: w } of O) x.position.z > 0 && (x.rotation.x = S.lerp(x.rotation.x, -1.05, h), w.rotation.x = S.lerp(w.rotation.x, -0.35, h), x.position.y -= 0.14 * h);
        l.rotation.x -= 0.25 * h, l.position.y -= 0.1 * h, F.rotation.x -= 0.45 * h, F.rotation.y += 0.5 * h * Math.sin(o * 22);
      } else if (n === "tilt")
        l.rotation.z += 0.38 * r.side * h, l.rotation.x -= 0.08 * h, P.forEach((x, w) => {
          x.rotation.x += (w ? 1 : -1) * r.side * 0.25 * h;
        });
      else if (n === "shake") {
        const x = Math.sin(r.t * 2 * Math.PI * 6.5) * h * (1 - r.t / r.dur);
        M.rotation.z += 0.32 * x, l.rotation.z -= 0.5 * x, l.rotation.y += 0.3 * x;
        for (const w of P) w.rotation.x += 0.9 * Math.abs(x);
        F.rotation.y += 0.6 * x;
      } else if (n === "yawn") {
        const x = ft(r.t, r.dur, 0.5, 0.45);
        l.rotation.x -= 0.35 * h, V.rotation.x = 0.55 * x * c;
        for (const w of _) w.scale.y *= 1 - 0.9 * x;
        for (const w of P) w.rotation.x -= 0.15 * h;
      }
    }
    H.has("yawn") || (V.rotation.x = 0);
  }
  function St(t) {
    if (t) {
      A.lie = t;
      for (const { upper: o, lower: a, phase: c } of O) {
        const n = o.position.z > 0;
        o.rotation.x = S.lerp(o.rotation.x, n ? -1.4 : 1.4, t), a.rotation.x = S.lerp(a.rotation.x, n ? 0.2 : -0.2, t);
      }
      l.rotation.x += 0.3 * t, M.position.y -= 0.02 * t;
    }
  }
  const ut = e.map, zt = {
    // Spec 031: fur grain bump running along the spine (u goes around the body, v along it).
    coat: rt(ut.uuid, () => {
      const t = Nt().clone();
      return t.repeat.set(3, 5), t.needsUpdate = !0, new J({ vertexColors: !0, map: ut, roughness: 0.5, bumpMap: t, bumpScale: 0.4 });
    }),
    matte: rt("matte", () => new J({ vertexColors: !0, roughness: 0.68 })),
    gloss: rt("gloss", () => new J({ vertexColors: !0, roughness: 0.24, metalness: 0.15, emissive: 16774108, emissiveIntensity: 0.55, emissiveMap: Yt() }))
  }, vt = Rt(k, zt, (t) => {
    var o;
    return t.material.map ? "coat" : !t.material.isMeshBasicMaterial && t.material.roughness >= 0.4 ? "matte" : ((o = t.userData).uv ?? (o.uv = [0, 0.5]), "gloss");
  });
  return { root: k, update: wt, lie: St, look: mt, express: gt, expressing: yt, coat: e, ear: v, head: l, neck: U, ears: P, tail: F, torso: M, legs: O, jaw: V, skin: vt, state: A };
}
export {
  Wt as createDog
};
