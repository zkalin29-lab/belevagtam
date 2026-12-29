import { D as m, R as h, L as w, g, V as d, w as M, n as x } from "./dog-3m6hTLCM.mjs";
const u = /* @__PURE__ */ new Map();
function b(t, e, r) {
  if (u.has(t)) return u.get(t);
  const o = new Uint8Array(e * e * 4);
  let l = 7;
  const s = () => (l = Math.imul(l, 1664525) + 1013904223 >>> 0) / 4294967296, i = new Float32Array(e * e).fill(0.5);
  r(i, e, s);
  for (let n = 0; n < i.length; n++) {
    const p = Math.max(0, Math.min(255, i[n] * 255));
    o.set([p, p, p, 255], n * 4);
  }
  const a = new m(o, e, e);
  return a.wrapS = a.wrapT = h, a.generateMipmaps = !0, a.minFilter = w, a.magFilter = g, a.anisotropy = 4, a.needsUpdate = !0, u.set(t, a), a;
}
const v = (t, e, r) => (r % t + t) % t * t + (e % t + t) % t, F = () => b("fur", 128, (t, e, r) => {
  for (let o = 0; o < 2600; o++) {
    const l = Math.floor(r() * e), s = Math.floor(r() * e), i = 3 + Math.floor(r() * 6), a = (r() - 0.5) * 0.5;
    for (let n = 0; n < i; n++) t[v(e, l, s + n)] += a * (1 - n / i);
  }
}), c = [
  "asphalt",
  "slabs",
  "gravel",
  "soil",
  "grass",
  "concrete",
  "plaster",
  "rooftiles",
  "bitumen",
  // Spec 052: masonry and setts, and what the props are made of (models/surface.js).
  "brick",
  "rubble",
  "setts",
  "wood",
  "paint",
  "metal",
  "rock",
  "rubber",
  // Spec 053: sports rubber, sand, woodland floor, woodchips, slate roofs and clothes.
  "court",
  "sand",
  "litter",
  "chips",
  "slate",
  "cloth",
  // Spec 054: small animals and birds, car paint, the far trees and meadow.
  "fur",
  "grime",
  "canopy",
  // Spec 058, winter only: a summer page neither downloads nor holds these. Layers 26, 27 and 28.
  ...M ? ["snow", "trodden", "ice"] : []
], f = (t, e, r) => {
  const o = new Uint8Array(c.length * 4);
  for (let s = 0; s < c.length; s++) o.set([t, e, r, 255], s * 4);
  const l = new x(o, 1, 1, c.length);
  return l.needsUpdate = !0, l;
};
f(255, 255, 255), f(128, 128, 200), c.map(() => new d(1, 1, 1));
export {
  F as f
};
