// A műhely 3D-s előnézete: egyetlen modul, a séta mellé kerül (docs/seta/muhely/dog.js), így közös modelleket tölt.
import path from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), park = path.resolve(process.env.PARK ?? '../dachshund-park')
const {assetStamps} = await import(pathToFileURL(path.join(park, 'tools/asset-stamps.mjs')))
const stamps = assetStamps(), emit = stamps.load
stamps.load = function (id) { return emit.call({...this, emitFile() {}}, id) } // a csomagolt modellek már ott vannak a séta mappájában
export default {
  root: here, base: './', publicDir: false, plugins: [stamps], define: {__BUILT__: '""'},
  resolve: {alias: {three: path.join(park, 'vendor/build/three.module.js'), park}},
  build: {outDir: path.join(here, 'muhely/dist'), emptyOutDir: true, chunkSizeWarningLimit: 2000, lib: {entry: path.join(here, 'muhely/dog.js'), formats: ['es'], fileName: 'dog'}},
}
