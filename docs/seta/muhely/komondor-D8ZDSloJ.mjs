import { G as So, S as Jo, V as O, r as no, a as _t, i as te, j as oe, s as ee, k as ne, l as Mo, d as Ao, e as se, B as ae, F as Ro, m as re } from "./dog-3m6hTLCM.mjs";
const { sin: y, cos: $, sqrt: bt, max: I, min: q, abs: J, atan2: pt, PI: F } = Math, { damp: N, clamp: m, smoothstep: P, lerp: b } = se, so = 15525331, Do = [16447471, 15854556, 14932417, 16184039, 13813160, 15591124], ie = [16447988, 15921385, 15065817, 16250351, 14144456, 15658213], le = { at: [0.15, 0.985, 0.2], long: 2.05, hip: 0.62, beat: 1.12, coat: 16051936, skin: 15984338, cords: !0, plain: !0 }, ce = 0.6, Io = 0.88;
function de() {
  var go;
  const Nt = new URLSearchParams(((go = globalThis.location) == null ? void 0 : go.search) || ""), g = Nt.get("komondorlife") !== "off" && !Nt.has("xmas"), L = g && Nt.get("plume") !== "off";
  let ao = 7;
  const C = () => (ao = Math.imul(ao, 1664525) + 1013904223 >>> 0) / 4294967296, Y = new So();
  Y.userData.dog = !0;
  const ct = (t, o = 0.8) => new _t({ color: t, roughness: o }), G = ct(so, 0.92), ro = ct(so, 0.93), Co = ct(1380368, 0.3), Oo = ct(1707786, 0.2), To = ct(4856864, 0.6), Eo = ct(15039116, 0.5), Wo = new Jo(1, 14, 10), Pt = (t, o, e = 0, r = 0, l = 0) => (t.add(o), o.position.set(e, r, l), o), j = (t, o = 0, e = 0, r = 0) => Pt(t, new So(), o, e, r), T = (t, o, e, r, l, a, d, n) => {
    const u = Pt(t, new Ao(Wo, o), e, r, l);
    return u.scale.set(a, d, n), u.castShadow = !0, u;
  }, io = g ? [[1, 0.1], [0, -0.66], [-1, 0.1]] : [[1, 0], [0, 0.62], [-1, 0], [0, -0.62]], U = io.length, _o = g ? 0.6 : 1, No = g ? 1.4 : 1;
  let ht = !1;
  function kt(t, o, e) {
    e *= No;
    const r = [], l = [], a = [], d = o.length, n = new O(), u = new O(), s = new O(), i = g ? m((o[0].y - o[d - 1].y) / 0.64, 0.12, 1) : 0.5;
    for (let f = 0; f < d; f++) {
      s.subVectors(o[q(d - 1, f + 1)], o[I(0, f - 1)]).normalize(), n.set(-o[f].z, 0, o[f].x), n.lengthSq() < 1e-6 && n.set(1, 0, 0), n.addScaledVector(s, -n.dot(s)).normalize(), u.crossVectors(s, n);
      const v = e * (f === d - 1 ? 0.7 : f ? 1 + 0.38 * y(f * 2.6 + e * 900) : 0.9);
      for (const [x, k] of io)
        r.push(o[f].x + (n.x * x + u.x * k) * v, o[f].y + (n.y * x + u.y * k) * v, o[f].z + (n.z * x + u.z * k) * v), l.push(i, f / (d - 1));
      if (f) for (let x = 0; x < U; x++) {
        const k = (f - 1) * U + x, D = (f - 1) * U + (x + 1) % U;
        a.push(k, D, k + U, D, D + U, k + U);
      }
    }
    const p = (d - 1) * U;
    a.push(p, p + 1, p + 2), U > 3 && a.push(p, p + 2, p + 3);
    const h = new ae();
    h.setAttribute("position", new Ro(r, 3)), h.setAttribute("uv", new Ro(l, 2)), h.setIndex(a), h.computeVertexNormals();
    const c = Pt(t, new Ao(h, ro));
    c.userData.tint = new Mo((g && !ht ? ie : Do)[C() * Do.length | 0]), c.castShadow = !0;
  }
  function V(t, o, e, r, l, a, { thick: d = 0.0125, keep: n = null, lift: u = 0.012, span: s = 1.55 } = {}) {
    r = Math.round(r * _o);
    for (let i = 0; i < r; i++) {
      const p = 1 - (i + 0.5) / r * s, h = i * 2.39996 + C() * 0.3, c = bt(I(0, 1 - p * p)), f = $(h) * c, v = y(h) * c, x = o[0] + f * e[0], k = o[1] + p * e[1], D = o[2] + v * e[2];
      if (n && !n(x, k, D)) continue;
      const Z = l * (0.75 + C() * 0.45), lt = I(a + C() * 0.06, k - Z), wo = [], mo = C() * 6, Qo = bt(I(1e-6, 1 - p * p));
      for (let st = 0; st <= 5; st++) {
        const eo = b(k, lt, (st / 5) ** 1.35), vo = m((eo - o[1]) / e[1], -1, 1), qo = eo > o[1] ? bt(1 - vo * vo) : 1, bo = st ? I(c, qo) / Qo : 1, ko = 1 + u / I(e[0], e[1]) + 0.018 * st, zo = st ? 0.013 : 0;
        wo.push(new O(o[0] + f * e[0] * bo * ko + y(mo + st * 2.3) * zo, eo, o[2] + v * e[2] * bo * ko + $(mo + st * 1.9) * zo));
      }
      kt(t, wo, d * (0.85 + C() * 0.35));
    }
  }
  const tt = j(Y), ft = (t) => (g && (t.userData.tint = new Mo(so).multiplyScalar(0.6)), t), et = [0, 0.72, 0.3], S = j(tt, ...et), nt = j(S, -0, -0.72, -0.3);
  for (const [t, o, e, r, l] of [[0.26, 0.72, 0.23, 0.27, 0.27], [-0.04, 0.72, 0.225, 0.25, 0.32], [-0.34, 0.73, 0.215, 0.245, 0.26]]) ft(T(nt, G, 0, o, t, e, r, l));
  const lo = g ? 23 : 30, co = g ? 13 : 16;
  for (let t = 0; t < lo; t++) for (let o = 0; o < co; o++) {
    const e = b(-0.55, 0.42, (t + C() * 0.8) / lo), r = P(e, -0.58, -0.4) * (1 - 0.35 * P(e, 0.28, 0.46)), l = 0.2 + 0.065 * r, a = 0.2 + 0.085 * r, d = 0.725, n = ((o + 0.2 + C() * 0.7) / co - 0.5) * 3.5 + t % 2 * 0.05, u = n < 0 ? -1 : 1, s = q(J(n), F / 2), i = d + a * $(s), p = (g ? 0.15 : 0.07) + C() * 0.1, h = 0.5 + C() * 0.4, c = I(p, i - h), f = [], v = C() * 6;
    for (let x = 0; x <= 5; x++) {
      const k = b(i, c, (x / 5) ** 1.25), D = m((k - d) / a, 0, 1), Z = k > d ? bt(1 - D * D) : 1, lt = u * I(y(s), Z) * (l + 0.012 + 6e-3 * x);
      f.push(new O((x ? lt : u * y(s) * (l + 6e-3)) + y(v + x * 2.2) * 7e-3 * (x ? 1 : 0), k, e + $(v + x * 1.8) * 0.012 * (x ? 1 : 0) - 4e-3 * x));
    }
    kt(nt, f, 0.0125 * (0.85 + C() * 0.35));
  }
  V(nt, [0, 0.73, -0.36], [0.232, 0.27, 0.27], g ? 340 : 200, 0.62, 0.08, { thick: g ? 0.0145 : 0.0125, keep: (t, o, e) => e < -0.47 }), V(nt, [0, 0.66, 0.42], [0.17, 0.2, 0.13], 70, 0.46, 0.14, { keep: (t, o, e) => e > 0.44 });
  const ot = j(nt, 0, 0.9, 0.4);
  ft(T(ot, G, 0, 0.05, 0.07, 0.155, 0.2, 0.18)), V(ot, [0, 0.06, 0.06], [0.17, 0.2, 0.19], 130, 0.36, -0.42);
  const fo = [0, 1.13, 0.6], z = j(nt, ...fo);
  ft(T(z, G, 0, 0.01, 0, 0.16, 0.15, 0.16)), T(z, G, 0, -0.045, 0.15, 0.09, 0.072, 0.11), T(z, Co, 0, -0.01, 0.262, 0.055, 0.043, 0.036);
  const uo = [];
  for (const t of [-1, 1]) {
    const o = j(z, 0.068 * t, 0.045, 0.15);
    T(o, Oo, 0, 0, 0, 0.022, 0.02, 0.014), uo.push(o);
  }
  V(z, [0, 0.015, -0.01], [0.175, 0.165, 0.175], 170, 0.3, -0.3, { thick: 0.01, keep: (t, o, e) => e < 0.08 || J(t) > 0.11 });
  for (let t = 0; t < 26; t++) {
    const o = (t / 25 - 0.5) * 0.29, e = o * (1.25 + C() * 0.2), r = J(o) < 0.06 ? (g ? -0.025 : 0) + C() * 0.03 : -0.13 - C() * 0.08;
    kt(z, [new O(o * 0.6, 0.15, 0.045), new O(o * 0.9, 0.125, 0.15 - J(o) * 0.2), new O(e, 0.06, 0.205 - J(o) * 0.45), new O(e * 1.06, (0.06 + r) / 2, 0.215 - J(o) * 0.6), new O(e * 1.1, r, 0.21 - J(o) * 0.7)], 0.012);
  }
  const ut = j(z, 0, -0.09, 0.07);
  T(ut, G, 0, -0.015, 0.09, 0.062, 0.032, 0.09), T(ut, To, 0, 0.012, 0.1, 0.05, 0.012, 0.072);
  const Yt = j(ut, 0, 0.018, 0.12);
  T(Yt, Eo, 0, 0, 0.045, 0.034, 0.011, 0.072);
  for (let t = 0; t < 24; t++) {
    const o = (C() - 0.5) * 0.11, e = 0.03 + C() * 0.11, r = (l) => new O(o * (1 + l * 0.7), -0.035 - l * 0.16, e - l * 0.02);
    kt(ut, [r(0), r(0.33), r(0.66), r(1)], 0.011);
  }
  const Bt = [];
  for (const t of [-1, 1]) {
    const o = j(z, (L ? 0.165 : 0.15) * t, 0.075, -0.03);
    T(o, G, 0.012 * t, -0.075, 0, 0.035, 0.11, 0.072), ht = L, L ? V(o, [0.03 * t, -0.04, 0], [0.055, 0.09, 0.095], 40, 0.27, -0.4, { thick: 0.0135, keep: (e) => e * t > 0 }) : V(o, [0.02 * t, -0.04, 0], [0.042, 0.085, 0.08], 24, 0.2, -0.3, { thick: 0.013, keep: (e) => e * t > 0 }), ht = !1, Bt.push(o);
  }
  const E = [];
  for (const t of [-1, 1]) for (const o of [!0, !1]) {
    const e = [0.14 * t, o ? 0.66 : 0.68, o ? 0.27 : -0.37], r = j(tt, ...e);
    ft(T(r, G, 0, -0.13, o ? 0 : -0.02, o ? 0.085 : 0.105, 0.22, o ? 0.095 : 0.14)), V(r, [0, -0.1, 0], [o ? 0.09 : 0.11, 0.17, o ? 0.1 : 0.14], 46, 0.28, -0.4, { keep: (a) => a * t > -0.03 });
    const l = j(r, 0, -0.32, o ? 0 : -0.05);
    T(l, G, 0, -0.14, o ? 5e-3 : 0.025, 0.072, 0.19, 0.078), T(l, G, 0, -0.31, 0.035, 0.07, 0.032, 0.082), V(l, [0, -0.2, 0.03], [0.082, 0.07, 0.098], 26, 0.16, -0.33, { thick: 0.012 }), V(l, [0, -0.04, 0.01], [0.078, 0.14, 0.086], 52, 0.25, -0.325, { thick: 0.012 }), E.push({ upper: r, lower: l, phase: t * (o ? 1 : -1), front: o, base: e });
  }
  const K = j(nt, 0, 0.84, -0.56);
  ft(T(K, G, 0, -0.14, -0.08, 0.065, 0.2, 0.075)), ht = L, V(K, [0, -0.08, -0.07], [0.085, 0.17, 0.095], 60, 0.42, -0.7);
  let yt = null;
  L && (yt = j(K, 0, -0.29, -0.12), ft(T(yt, G, 0, -0.12, -0.02, 0.034, 0.13, 0.036)), V(yt, [0, -0.13, -0.02], [0.055, 0.165, 0.06], 95, 0.3, -0.7, { span: 1.97 })), ht = !1;
  const A = { phase: { value: 0 }, amount: { value: 0 }, drag: { value: 0 }, side: { value: 0 }, lift: { value: 0 }, bend: { value: 0 }, floor: { value: 0.02 } }, po = { cordPhase: A.phase, cordAmount: A.amount, cordDrag: A.drag, cordSide: A.side, cordLift: A.lift, cordBend: A.bend, cordFloor: A.floor }, at = no(new _t({ vertexColors: !0, roughness: 0.93, side: te }), 0.5), Lt = at.onBeforeCompile;
  at.onBeforeCompile = (t, o) => {
    Lt == null || Lt.call(at, t, o), Object.assign(t.uniforms, po);
    const e = g ? "#include <skinning_vertex>" : "#include <begin_vertex>";
    L && (t.fragmentShader.includes("#include <emissivemap_fragment>") || console.warn("komondor night coat did not apply"), t.fragmentShader = t.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
totalEmissiveRadiance*=vColor*vColor;`)), t.vertexShader.includes(e) || console.warn("komondor sway did not apply"), t.vertexShader = `uniform float ${Object.keys(po).join(",")};
${g ? `attribute vec3 cordRoot;
` : ""}` + t.vertexShader.replace(e, e + (g ? `
      #ifdef USE_SKINNING
      {
        // A cord is held only at its root. The root goes with its bone; the rest hangs straight down from there, whatever the
        // leg, the head or the trunk under it does, and the free end is moved by what the whole coat does (coatMotion).
        vec3 held=(bindMatrixInverse*(boneMatX*(bindMatrix*vec4(cordRoot,1.)))).xyz;
        transformed=held+mix(transformed-held,position-cordRoot,.8*smoothstep(0.,.55,uv.y));
        float own=fract(sin(dot(cordRoot,vec3(127.1,311.7,74.7)))*43758.5),free=uv.y*uv.y*mix(.3,1.,uv.x)*(.8+.4*own);
        float beat=cordPhase+cordRoot.z*3.2-uv.y*.9+own*.9;
        vec3 off=normalize(vec3(held.x,0.,held.z*.3)+vec3(1e-4,0.,0.));
        transformed.x+=(cordSide+off.x*abs(cos(beat))*cordAmount*.6)*free+cordBend*held.z*min(held.z,0.);
        transformed.z+=(sin(beat)*cordAmount-cordDrag)*free;
        transformed.y+=(abs(cordDrag)*.45+abs(cordSide)*.3)*free;
        transformed+=(off*.75+vec3(0.,.9,0.))*max(cordLift,0.)*free+off*min(cordLift,0.)*.3*free;
        // On the ground the ends lie down and spread, they do not go through it.
        float under=max(0.,cordFloor+own*.02-transformed.y);transformed.y+=under;transformed+=off*under*.55;
      }
      #endif` : `
      float tip=uv.y*uv.y;
      transformed.x+=sin(cordPhase+position.z*9.+position.y*4.)*cordAmount*tip;
      transformed.z+=(cos(cordPhase*1.3+position.x*11.)*cordAmount*.6-cordDrag)*tip;`));
  };
  const jt = (t, o) => ({ x: 0, v: 0, k: t, d: o }), Po = jt(70, 6), Yo = jt(60, 5.5), Bo = jt(95, 7), Ft = (t, o, e) => {
    const r = Math.ceil(e * 120), l = e / r;
    for (let a = 0; a < r; a++)
      t.v += ((o - t.x) * t.k - t.v * t.d) * l, t.x += t.v * l;
    return t.x;
  };
  let zt = null, Ht = 0, Gt = 0;
  function Lo(t, o, e, r) {
    const l = Y.position.y / (Y.scale.y || 1) + S.position.y, a = zt === null || J(l - zt) > 1.2 ? 0 : (l - zt) / t;
    zt = l, Ht = N(Ht, m(a, -6, 6), 30, t), A.lift.value = m(Ft(Bo, m(-Ht * 0.085, -0.12, 0.4), t), -0.14, 0.5);
    const d = P(o, 0.6, 5.5), n = M.fly || 0;
    A.drag.value = Ft(Po, 0.07 * d + 0.1 * e + 0.26 * n + m(Dt * 8e-3, -0.13, 0.13), t), A.side.value = Ft(Yo, m(-X * 0.045, -0.2, 0.2) + 0.02 * y(R) * w, t), Gt = (Gt + t * (1.1 + F * 2 * Ut * b(2, 1, B) + 5 * n + 31 * Q)) % (F * 200), A.phase.value = Gt, A.amount.value = N(A.amount.value, 6e-3 + 0.05 * d + 0.05 * e + 0.03 * n + 0.1 * Q, 7, t), A.bend.value = N(A.bend.value, m(X * 0.16, -0.5, 0.5), 6, t), A.floor.value = r ? -9 : 0.02;
  }
  const jo = at.customProgramCacheKey.bind(at);
  at.customProgramCacheKey = () => jo() + (g ? "|komondor-cords-hang" + (L ? "-night" : "") : "|komondor-cords");
  const xt = {
    wool: no(new _t({ vertexColors: !0, roughness: 0.92 }), 0.4),
    cord: at,
    gloss: no(new _t({ vertexColors: !0, roughness: 0.28 }), 0.3)
  };
  if (L) for (const t of [xt.wool, xt.cord])
    t.emissive.set(15327962), t.emissiveIntensity = 0;
  const Fo = [-0.25, 0.5, 0.25, 0], Ho = [0, 0.5, 0.5, 0], Go = [-0.2, 0.3, 0.68, 0.18], dt = E.map((t) => ({
    at: new O(),
    swing: !1,
    ready: !1,
    u: 0,
    u0: 0,
    sx: 0,
    sy: 0,
    sz: 0,
    lift: 0,
    z: t.base[2] + (t.front ? 0.035 : -0.015),
    y: t.base[1] - 0.63
  })), St = new oe(), gt = new O(), W = new O(), ho = (t) => t - Math.floor(t);
  let wt = 0, Ut = 0, rt = 1, B = 0, Mt = 0, mt = !1;
  function Vt(t, o, e, r, l, a = 0) {
    const d = t.front ? 1 : -1, n = Math.hypot(0.32, t.front ? 0 : 0.05), u = Math.hypot(0.31, 0.035), s = m(r - t.base[2], -0.42, 0.42), i = n + u - 4e-3, p = q(t.base[1] + (t.dy || 0) - 0.025 * l - a, e + bt(I(0.01, i * i - s * s)));
    t.upper.position.set(m(o, t.base[0] - 0.105, t.base[0] + 0.105), p, t.base[2]);
    const h = p - e, c = m(Math.hypot(h, s), 0.12, i), f = pt(s, h), v = Math.acos(m((n * n + c * c - u * u) / (2 * n * c), -1, 1)), x = Math.acos(m((c * c - n * n - u * u) / (2 * n * u), -1, 1)), k = pt(t.front ? 0 : -0.05, 0.32), D = pt(0.035, 0.31);
    t.upper.rotation.set(k - f - d * v, 0, 0), t.lower.rotation.set(D - k + d * x, 0, 0);
  }
  function Uo(t, o, e) {
    const r = o > 0.05 && !e;
    r ? (rt = N(rt, P(o, 1.3, 2.3), 5, t), B = N(B, P(o, 6.2, 8.2), 6, t), Mt = N(Mt, o, 9, t)) : (Mt = 0, e || (rt = 1, B = 0));
    const l = 0.7 + 0.3 * Mt, a = b(b(0.52, 0.64, rt), 0.76, B), d = q(0.7, a / l);
    r && !mt && (wt = d), mt = r, Ut = r ? o / l : 0, wt = ho(wt + t * Ut), R = wt * F * 2, At.travel = a, At.duty = d;
  }
  const At = { travel: 0, duty: 0.5 };
  function yo(t, o, e) {
    t.swing = !0, t.u = 0, t.u0 = e, t.sx = W.x, t.sy = W.y - t.y, t.sz = W.z;
  }
  function Vo(t, o) {
    const { travel: e, duty: r } = At;
    Y.updateWorldMatrix(!0, !1), St.copy(Y.matrixWorld).invert();
    let l = -1;
    for (let a = 0; a < dt.length; a++) dt[a].swing && (l = a);
    for (let a = 0; a < E.length; a++) {
      const d = E[a], n = dt[a], u = ho(wt - b(b(Fo[a], Ho[a], rt), Go[a], B));
      gt.set(d.base[0], n.y, n.z).applyMatrix4(Y.matrixWorld), (!n.ready || o || n.at.distanceToSquared(gt) > 2.25) && (n.at.copy(gt), n.ready = !0, n.swing = !1, n.lift = 0), W.copy(n.at).applyMatrix4(St);
      const s = (u - r) / (1 - r);
      if (mt ? s >= 0 ? (n.swing || yo(n, d, q(s, 0.7)), n.u = I(n.u, m((s - n.u0) / (1 - n.u0), 0, 1))) : n.swing && (n.swing = !1, n.lift = 0, n.at.copy(gt.set(d.base[0], n.y, n.z + e * 0.5 - u / r * e).applyMatrix4(Y.matrixWorld)), W.copy(n.at).applyMatrix4(St)) : n.swing ? (n.u += t / 0.24) >= 1 && (n.swing = !1, n.lift = 0, n.at.copy(gt), W.copy(n.at).applyMatrix4(St)) : (l < 0 || l === 3 - a) && Math.hypot(W.x - d.base[0], W.z - n.z) > 0.1 && (yo(n, d, 0), l = a), n.swing) {
        const i = n.u * n.u * (3 - 2 * n.u), p = n.z + (mt ? e * 0.5 : 0);
        W.x = b(n.sx, d.base[0], i), W.z = b(n.sz, p, i), n.lift = n.sy * (1 - i) + y(F * n.u ** 0.85) * (mt ? b(b(0.08, 0.13, rt), 0.17, B) : 0.07), n.at.set(W.x, n.y, W.z).applyMatrix4(Y.matrixWorld);
      } else Math.abs(W.z - n.z) > 0.5 && (n.ready = !1);
      Vt(d, W.x, n.y + n.lift, W.z, 0);
    }
  }
  let Rt = null, Kt = !1, Xt = 0;
  const Zt = 0.8;
  function Ko(t) {
    const o = (Rt == null ? void 0 : Rt.update(t, M.fly || 0)) ?? null, e = P(M.fly || 0, 0.15, 1);
    if (e > 0) {
      Xt += t;
      const r = o ? o.beat * o.power : 0, l = m(X * 0.16, -0.35, 0.35);
      for (let a = 0; a < E.length; a++) {
        const d = E[a], n = y(Xt * 3.1 + a * 1.7);
        d.upper.position.set(...d.base), d.upper.rotation.set(b(d.upper.rotation.x, (d.front ? -0.5 : 0.8) + 0.17 * n + 0.12 * r, e), 0, e * -l * 0.5), d.lower.rotation.set(b(d.lower.rotation.x, (d.front ? 0.85 : 0.28) + 0.2 * y(Xt * 3.1 + a * 1.7 - 1), e), 0, 0);
      }
      for (const a of dt) a.ready = !1;
      S.rotation.x += e * 0.07 * r, S.rotation.y -= e * l * 0.4;
    }
    o ? (tt.rotation.set(o.nose, 0, o.roll * 0.8), tt.position.set(o.side * 1.9 + y(tt.rotation.z) * Zt, o.up * 1.9 + Zt * (1 - $(o.nose)), -y(o.nose) * Zt), Kt = !0) : Kt && (tt.position.set(0, 0, 0), tt.rotation.set(0, 0, 0), Kt = !1);
  }
  let $t = 0, Dt = 0, It = null, X = 0;
  const Qt = new O();
  let Ct = 0, Ot = 0, R = 0, w = 0, Tt = 0, Et = 0;
  const qt = new O(), H = /* @__PURE__ */ new Map(), Wt = { sniff: 2.6, bark: 0.8, sit: 4.8, shake: 1.3 };
  let it = 0, _ = 0, Q = 0, vt = 0, Jt = 0, to = 0;
  const M = { dt: 0, speed: 0, time: 0, sit: 0, lie: 0, leap: null };
  function Xo(t) {
    if (!t) {
      Et = 0;
      return;
    }
    Y.worldToLocal(qt.copy(t)), Et = m(pt(qt.x, qt.z), -0.3, 0.3);
  }
  function Zo(t) {
    var o;
    !Wt[t] || !g && (t === "sit" || t === "shake") || (t === "bark" && H.delete("sniff"), t === "shake" && (H.delete("sniff"), H.delete("sit")), H.set(t, ((o = H.get(t)) == null ? void 0 : o.t) > 0.4 && t === "sniff" ? { t: 0.4 } : { t: 0 }));
  }
  const xo = (t, o) => P(t, 0, Math.min(0.35, o / 4)) * (1 - P(t, o - Math.min(0.45, o / 3), o));
  function $o(t, o, e) {
    var n, u;
    if (!Number.isFinite(t) || t <= 0) return;
    t = q(t, 0.085), o = Number.isFinite(o) ? I(0, o) : 0;
    const r = g ? P(o, 5.8, 8.5) : P(o, 2.4, 3.6);
    if (w = N(w, q(o / 1.1, 1), g ? o > $t ? 8 : 10 : 14, t), g) {
      const s = (M.fly || 0) > 0.02 || !!M.leap && (M.leap.k > 4e-3 || M.leap.low > 4e-3);
      Uo(t, o, s), Qt.set(0, 0, 1).applyQuaternion(Y.quaternion);
      const i = pt(Qt.x, Qt.z);
      Dt = N(Dt, m((o - $t) / t, -18, 18), 9, t);
      const p = It === null ? 0 : pt(y(i - It), $(i - It)) / t;
      X = N(X, m(p, -8, 8), 11, t), It = i, $t = o;
      const h = y(R), c = m(-X * 0.05 * w, -0.2, 0.2), f = B * w, v = (1 - B) * w, x = m(-Dt * 7e-3, -0.11, 0.13) + f * 0.13 * $(R - 0.83 * F * 2), k = f * 0.045 * $(R * 2 - 0.08 * F * 4) - v * b(0.012, 0.032, rt) * $(R * 2 - At.duty * F * 2), D = L ? 2.4 : 1;
      S.position.set(et[0] + 0.014 * D * h * v, et[1] - 0.03 * w + k, et[2]), S.rotation.set(x, 0.03 * D * h * v, 0.035 * (L ? 1.5 : 1) * h * v + c);
      for (const Z of E) Z.dy = -0.03 * w + k - y(x) * (Z.base[2] - et[2]) * 0.9 + Z.base[0] * y(c) * 0.7;
      Vo(t, s), Ko(t);
    } else {
      R += t * q(o * 4.4 / I(0.45, w), 15);
      const s = y(R) ** 2 * w;
      S.position.set(et[0], et[1] + (0.022 + 0.05 * r) * s + 4e-3 * y(e * 2.2), et[2]), S.rotation.set(0.06 * r * y(R * 2), 0, 0.02 * y(R) * w);
      for (const { upper: i, lower: p, phase: h, front: c, base: f } of E) {
        const v = h * $(R) * w, x = I(0, -h * y(R)) * w, k = (c ? 1 : -1) * $(R) * w;
        i.position.set(f[0], f[1] - 0.035 * v * v + 0.03 * x, f[2]), i.rotation.set(-(0.45 + 0.1 * r) * b(v, k, r) - 0.28 * x, 0, 0), p.rotation.set(c ? 0.7 * x : -0.2 * v + 0.55 * x, 0, 0);
      }
    }
    if (g) {
      const s = o < 0.045 && !(((n = M.leap) == null ? void 0 : n.k) > 4e-3 || ((u = M.leap) == null ? void 0 : u.low) > 4e-3);
      it = s ? (it + t) % 17 : 0;
      const i = s && !H.has("sniff") && !H.has("bark"), p = H.get("sit"), h = H.get("shake"), c = i && !M.busy && it > 2.8 && it < 6.1, f = s && !h && (M.sit > 0.45 || i && (p || c)) ? 1 : 0;
      _ = N(_, f, f > _ ? 2.5 : 6, t);
      const v = i && !M.busy && it > 11.4 && it < 12.7;
      vt = (h == null ? void 0 : h.t) ?? (v ? it - 11.4 : 0), Q = i && (h || v) ? xo(vt, Wt.shake) * (1 - _) : 0;
      const x = y(e * (2.1 + 1.6 * w)) * (0.011 + 8e-3 * w);
      if (S.scale.set(1 + x, 1 + 0.35 * x, 1 + 0.35 * x), _ > 1e-3) {
        S.rotation.x -= 0.46 * _, S.position.y -= 0.035 * _;
        for (let D = 0; D < E.length; D++) {
          const Z = E[D], lt = dt[D];
          !Z.front && s && (Vt(Z, Z.base[0], lt.y, lt.z + 0.16 * _, w, 0.31 * _), lt.ready = !1);
        }
      }
      const k = i && J(Et) < 0.02 ? 0.23 * y(e * 0.63) + 0.09 * y(e * 1.17) : 0;
      to = N(to, k, 2.4, t), Jt = N(Jt, 0.18 * y(e * 2.7) * (1 - 0.55 * _) - 0.035 * X, 7, t);
    }
    if (Tt = N(Tt, o < 0.05 ? Et : 0, 10, t), ot.rotation.set(0, Tt * 0.4, 0), z.position.set(...fo), z.rotation.set((g ? 0.03 * (1 - B) : 0.05) * y(R * 2) * w + 0.03 * y(e * 1.9) * (1 - w), Tt + 0.08 * y(e * 0.7) * (1 - w), 0), g && (z.rotation.x -= S.rotation.x * 0.65, z.rotation.y += m(X * 0.09, -0.34, 0.34), z.rotation.z = -S.rotation.z * 0.55, ot.rotation.y += m(X * 0.07, -0.26, 0.26), z.rotation.y += to, z.rotation.x += 0.12 * _, ot.rotation.x += 0.07 * _, Q > 0)) {
      const s = vt * F * 2 * 6;
      z.rotation.z += 0.36 * y(s) * Q, z.rotation.y += 0.21 * y(s + 0.4) * Q, ot.rotation.z += 0.15 * y(s - 0.5) * Q, S.rotation.z += 0.12 * y(s - 1.6) * Q;
    }
    if (K.rotation.set(0.1 - 0.5 * w, 0.18 * y(e * 3 + R * 0.3), 0), g && (K.rotation.y = Jt - m(X * 0.08, -0.3, 0.3) + 0.1 * y(R * 2 - 1) * w + 0.32 * Q * y(vt * F * 12 - 2.5), K.rotation.x += 0.23 * _), L) {
      const s = M.fly || 0, i = I(b(1.75, 1.25, B) * P(o, 0.5, 3.5), 1.1 * s);
      Ct = N(Ct, i, i > Ct ? 4.5 : 2.6, t);
      const p = m(Ct, 0, 1.8), h = y(R) * w * b(0.42, 0.16, B);
      K.rotation.x = 0.1 + p + 0.07 * y(R * 2) * w + 0.23 * _, K.rotation.y = 0.5 * K.rotation.y, K.rotation.z = -h * P(p, 0, 1) + m(X * 0.09, -0.35, 0.35) * p * 0.5, yt.rotation.set(0.12 + 0.5 * p * (1 - 0.6 * B), 0, 0), yt.rotation.z = -0.6 * b(0.42, 0.2, B) * y(R - 0.9) * w + 0.16 * y(e * 2.1) * (1 - w);
    }
    let l = 0.1 + 0.08 * r + 0.025 * y(e * (5 + 6 * w));
    for (const [s, i] of H) {
      if (i.t += t, i.t >= Wt[s]) {
        H.delete(s);
        continue;
      }
      if (s === "sit" || s === "shake") {
        o > 0.045 && H.delete(s);
        continue;
      }
      const p = xo(i.t, Wt[s]);
      if (s === "sniff") {
        const h = 1 - w * 0.8, c = p * h * (g ? 1 - _ : 1);
        S.rotation.x += 0.2 * c, S.position.y -= 0.07 * c;
        for (const f of E) f.front && (f.upper.position.y -= 0.1 * c, f.upper.rotation.x -= 0.35 * c, f.lower.rotation.x -= 0.1 * c);
        ot.rotation.x += 0.75 * c, z.position.y -= 0.5 * c, z.position.z += 0.08 * c, z.rotation.x += 0.55 * c + 0.07 * c * y(i.t * 19), z.rotation.y += 0.28 * c * y(i.t * 3.4), l *= 1 - c;
      } else {
        const h = I(0, y(i.t * F * 2 / 0.4));
        z.rotation.x -= 0.25 * p + 0.12 * h, ot.rotation.x -= 0.15 * p, l = 0.1 + 0.5 * h, S.position.y += 0.02 * h;
      }
    }
    const a = M.leap;
    if (a) {
      if (g) {
        const s = m(a.k || 0, 0, 1), i = P(a.u || 0, -0.2, 1), p = m(a.low || 0, 0, 1), h = m(a.dip || 0, 0, 1);
        S.position.y -= 0.13 * p, S.rotation.x += 0.07 * h;
        for (let c = 0; c < E.length; c++) {
          const f = E[c], v = dt[c];
          if (s > 4e-3) {
            const x = f.front ? b(-0.36, -0.43, i) : b(0.55, 0.82, i), k = f.front ? b(1.05, 0.06, i) : b(-0.48, -0.92, i);
            f.upper.rotation.x = b(f.upper.rotation.x, x, s), f.lower.rotation.x = b(f.lower.rotation.x, k, s);
          } else if (p > 4e-3) {
            const x = f.front ? 0 : 0.1 * h;
            Vt(f, f.base[0], v.y + x, v.z + (f.front ? 0.08 : -0.025) * h, w + p * 3);
          }
          (s > 4e-3 || p > 4e-3) && (v.ready = !1);
        }
        z.rotation.x += 0.12 * h - 0.08 * s * (1 - i);
      } else {
        S.position.y -= 0.2 * a.low;
        for (const s of E)
          s.upper.position.y -= 0.2 * a.low * 0.5, s.upper.rotation.x = b(s.upper.rotation.x, s.front ? -0.9 : 0.9, a.k) + (s.front ? -0.5 : 0.5) * a.low, s.lower.rotation.x = b(s.lower.rotation.x, s.front ? 0.9 - 0.7 * I(0, a.u) : -0.5, a.k) + (s.front ? 0.5 : -0.8) * a.low;
        z.rotation.x += 0.2 * a.dip;
      }
      M.leap = null;
    }
    ut.rotation.x = l, Yt.scale.z = 0.5 + q(0.6, l);
    const d = 1 - 0.9 * I(0, 1 - J(e % 4.7 - 3.3) * 12);
    for (const s of uo) s.scale.y = d;
    for (let s = 0; s < Bt.length; s++) Bt[s].rotation.z = (s ? 1 : -1) * (0.05 + 0.2 * r * (0.5 + 0.5 * y(R * 2))) + (g ? 0.22 * Q * y(vt * F * 12 - 0.7) : 0);
    L && (Ot = N(Ot, M.night || 0, 4, t), xt.cord.emissiveIntensity = 0.2 * Ot, xt.wool.emissiveIntensity = 0.07 * Ot), g ? Lo(t, o, r, (M.fly || 0) > 0.02 || !!a && a.k > 0.05) : (A.phase.value = (A.phase.value + t * (2 + 7 * w)) % (F * 20), A.amount.value = 4e-3 + 0.022 * w, A.drag.value = 0.07 * r + 0.02 * w), M.dt = t, M.speed = o, M.time = e;
  }
  const oo = ee(Y, xt, (t) => t.material === ro ? "cord" : t.material.roughness < 0.7 ? "gloss" : "wool");
  if (g) {
    const t = oo.geometry, o = t.groups.find((e) => e.materialIndex === 1);
    if (o) {
      let e = 1 / 0, r = -1;
      for (let u = o.start; u < o.start + o.count; u++) {
        const s = t.index.getX(u);
        e = q(e, s), r = I(r, s);
      }
      const l = t.attributes.color, a = t.attributes.uv, d = t.attributes.position, n = new Float32Array(d.count * 3);
      for (let u = e, s = e; u <= r; u++) {
        a.getY(u) === 0 && (u === e || a.getY(u - 1) > 0) && (s = u);
        for (let i = 0; i < 3; i++) {
          let p = 0;
          for (let h = 0; h < U; h++) p += d.array[(s + h) * 3 + i];
          n[u * 3 + i] = p / U;
        }
      }
      if (t.setAttribute("cordRoot", new ne(n, 3)), L) {
        const u = [], s = [], i = t.index.array, p = new Int32Array(d.count);
        for (let c = e, f = -1; c <= r; c++)
          a.getY(c) === 0 && (c === e || a.getY(c - 1) > 0) && f++, p[c] = f;
        for (let c = o.start; c < o.start + o.count; c += 3) (p[i[c]] % 3 ? s : u).push(i[c], i[c + 1], i[c + 2]);
        t.index.set([...u, ...s], o.start);
        const h = o.start + u.length;
        oo.onBeforeShadow = () => t.setDrawRange(0, h), oo.onAfterShadow = () => t.setDrawRange(0, 1 / 0);
      }
      for (let u = e; u <= r; u++) {
        const s = a.getY(u), i = b(ce, Io, P(s, 0, 0.45)) + (1 - Io) * P(s, 0.35, 1);
        l.setXYZ(u, l.getX(u) * i, l.getY(u) * i, l.getZ(u) * i);
      }
      l.needsUpdate = !0;
    }
  }
  return { root: Y, body: tt, update: $o, wear: () => {
    g && (Rt ?? (Rt = re({ root: Y }, tt, /* @__PURE__ */ new Map([["chest", nt]]), le)));
  }, look: Xo, express: Zo, does: new Set(g ? ["sit", "shake", "fly"] : []), head: z, neck: ot, tail: K, torso: S, legs: E, jaw: ut, tongue: Yt, state: M };
}
export {
  de as createKomondor
};
