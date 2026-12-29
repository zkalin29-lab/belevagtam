// A „Klauzál téri séta” saját kutyával: a Dachshund Park közös motorja, a kutya adatai a címből jönnek.
//   PARK=../dachshund-park npx vite build --configLoader native --config eszkozok/vite.config.js
// ?nev=Buksi&fajta=dachshund|amstaff|komondor&szin=<bunda>&cm=23
import path from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), park = path.resolve(process.env.PARK ?? '../dachshund-park')
const {game} = await import(pathToFileURL(path.join(park, 'play/vite.mjs')))
const base = game({here: path.join(here, 'vendeg'), file: path.join(here, 'vendeg.game.json'), port: 5192})
const FILE = `import data from './this-game.json'
import {BODIES, toScale} from './catalogue.mjs'
const q = new URLSearchParams(location.search), name = (q.get('nev') || '').replace(/[<>&"]/g, '').trim().slice(0, 14)
const body = Object.hasOwn(BODIES, q.get('fajta') ?? '') ? q.get('fajta') : 'dachshund', b = BODIES[body]
const coat = Object.hasOwn(b.coats, q.get('szin') ?? '') ? q.get('szin') : Object.keys(b.coats)[0]
const cm = Math.min(120, Math.max(12, Number(q.get('cm')) || b.usual))
const dog = name || data.player.name.hu
export const file = {...data, name: {en: dog + ' / Klauzál tér', hu: dog + ' / Klauzál tér'}, player: {...data.player, name: {en: dog, hu: dog}, body, coat, scale: toScale(body, cm)}}
export const without = id => Object.hasOwn(file.off ?? {}, id)
`
base.plugins.unshift({
  name: 'vendegkutya', enforce: 'pre',
  load(id) { return id.replaceAll('\\\\', '/').split('?')[0].endsWith('/play/file.js') ? FILE : null },
})
base.plugins.push({name: 'vendeg-cim', transformIndexHtml: {order: 'post', handler: html => html
  .replace(/ var P=(\{.*?\}),root=/, (m, p) => ` var P=${p};var nev=(new URLSearchParams(location.search).get('nev')||'').trim().slice(0,14);if(nev){P.name=nev;P.hu=[nev,P.hu[1]];document.title=nev+' / '+P.place}var root=`)
  .replace(/<a id="park-link"[^>]*>.*?<\/a>/, '<a id="park-link" href="muhely.html">Új kutya</a>')
  .replace('or click', 'vagy kattints').replace('<span>Sprint<', '<span>Futás<').replace('<span>Turn<', '<span>Fordulás<').replace('Let her lead', 'Vezessen a kutya').replace('<span>Map<', '<span>Térkép<').replace('<span>Journal<', '<span>Napló<').replace('<span>Photo<', '<span>Fotó<').replace('<span>Night<', '<span>Éjszaka<')
}})
base.server.fs.allow.push(here)
export default base
