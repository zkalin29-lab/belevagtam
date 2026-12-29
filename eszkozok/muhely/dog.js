// Forgó kutya a műhelyhez: ugyanaz a kutya, ugyanaz a bunda, mint a sétában.
import * as T from 'three'
import {bodyOf} from 'park/play/bodies.js'
import {toScale, BODIES} from 'park/play/catalogue.mjs'
import {attach} from 'park/real/dog.js'
export {BODIES}
// A kis kutyához közelebb megy a kamera, de nem egészen: a méret így is látszik.
const zoom = cm => .42 * Math.pow(cm / 23, .5)
export function stage(canvas) {
  const renderer = new T.WebGLRenderer({canvas, antialias: true, alpha: true, preserveDrawingBuffer: true})
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05
  renderer.setPixelRatio(Math.min(2, devicePixelRatio))
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(28, 1, .1, 100)
  scene.add(new T.HemisphereLight(0xfff4e6, 0x9a5a40, 1.7))
  const sun = new T.DirectionalLight(0xfff1dc, 3.1); sun.position.set(4, 7, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, {left: -4, right: 4, top: 4, bottom: -4, far: 30}); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(sun)
  const rim = new T.DirectionalLight(0xbfd0ff, 1.4); rim.position.set(-5, 4, -5); scene.add(rim)
  const floor = new T.Mesh(new T.CircleGeometry(12, 48), new T.ShadowMaterial({opacity: .3})); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor)
  const spin = new T.Group(); scene.add(spin)
  let dog = null, dress = null, mine = null, order = 0, t = 0, last = 0, turn = .7, drag = null, vel = .35, failed = false, want = .6, near = .6
  canvas.addEventListener('pointerdown', e => { drag = e.clientX; canvas.setPointerCapture(e.pointerId) })
  canvas.addEventListener('pointermove', e => { if (drag != null) { turn += (e.clientX - drag) * .01; drag = e.clientX } })
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { drag = null })
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; t += dt
    if (drag == null && !calm) turn += vel * dt
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (w && h && (canvas.width !== Math.round(w * renderer.getPixelRatio()) || canvas.height !== Math.round(h * renderer.getPixelRatio()))) { renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix() }
    if (dog && !failed) try { mine?.pose?.(dt); dog.update(dt, 0, t, 0, false); dress?.update(dt) } catch (e) { failed = true; console.error('kutya', e) }
    spin.rotation.y = turn
    const far = Math.max(1, 1.15 / camera.aspect); near += (want - near) * Math.min(1, dt * 5); camera.position.set(0, 2.1 * far * near, 9 * far * near); camera.lookAt(0, .98 * near, 0)
    renderer.render(scene, camera)
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
  return {
    async show({body, coat, cm}) {
      const n = ++order, kind = bodyOf(body), made = await kind.load(); if (n !== order) return
      const next = made.make(coat); next.wear?.(); next.root.scale.setScalar(toScale(body, cm)); next.root.userData.allShadows = true
      const holder = new T.Group(); holder.add(next.root); holder.visible = false; spin.add(holder)
      let d = null; if (kind.dress) d = await attach(next, {rig: {camera}, scene}, {...kind.dress(coat), player: true, scarf: {look: kind.scarf}})
      if (n !== order) { spin.remove(holder); return }
      for (const o of [...spin.children]) if (o !== holder) spin.remove(o)
      want = zoom(cm); dog = next; dress = d; mine = null; failed = false; holder.visible = true; canvas.dataset.kesz = body + coat
    },
    size(body, cm) { want = zoom(cm); dog?.root.scale.setScalar(toScale(body, cm)) },
    bark() { dog?.express?.('bark') },
    set turn(v) { turn = v; vel = 0 },
  }
}
