const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],diak=$$('.dia'),vonal='BroadcastChannel'in window?new BroadcastChannel('eloadas'):null
let itt=0
const allo=()=>matchMedia('(max-width:820px) and (orientation:portrait)').matches,mutat=(i,mind)=>diak[i].querySelectorAll('[data-lep]').forEach(l=>l.classList.toggle('be',mind))
const hir=()=>vonal?.postMessage({itt,elo:$('#elo').classList.contains('on')})
function dia(n,frissit=true){itt=Math.max(0,Math.min(diak.length-1,n));diak.forEach((d,i)=>{d.classList.toggle('most',i===itt);d.inert=i!==itt&&!allo()});if(frissit)history.replaceState(null,'','#'+(itt+1));if(!allo())scrollTo(0,0);hir()}
// A dián belüli lépések (a napok az idővonalon) előbb jönnek, mint a következő dia.
function lep(d){if($('#elo').classList.contains('on'))return zar();if(diak[itt].id==='ido'&&d>0&&nap<NAPOK.length-1)return napra(nap+1);if(diak[itt].id==='ido'&&d<0&&nap>0)return napra(nap-1);const L=[...diak[itt].querySelectorAll('[data-lep]')],k=L.filter(l=>l.classList.contains('be')).length;if(d>0&&k<L.length)return L[k].classList.add('be');if(d<0&&k)return L[k-1].classList.remove('be');const n=itt+d;if(diak[n])mutat(n,d<0);if(diak[n]?.id==='ido')napra(d>0?0:NAPOK.length-1);dia(n)}
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const cs=e.target.type==='range';if(e.key==='Escape'&&$('#elo').classList.contains('on'))return zar()
 if(['PageDown'].includes(e.key)||!cs&&e.key==='ArrowRight'||e.key===' '&&!/BUTTON|A/.test(e.target.tagName)){e.preventDefault();lep(1)}
 else if(e.key==='PageUp'||!cs&&e.key==='ArrowLeft'){e.preventDefault();lep(-1)}
 else if(e.key==='Home')dia(0);else if(e.key==='End')dia(diak.length-1);else if(e.key==='f')teljes();else if(e.key==='p')eloado()})
$$('[data-l]').forEach(b=>b.onclick=()=>lep(+b.dataset.l))
const teljes=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.(),eloado=()=>open('eloado.html','eloado','width=1100,height=760')
$('#teljes').onclick=teljes;$('#eloado').onclick=eloado
// Élő ablak
function nyit(cim,nev){let f=$('#elo iframe');f?.remove();f=document.createElement('iframe');f.src=cim;f.title=nev;f.allow='autoplay; fullscreen; gamepad';$('#elo').append(f);$('#elonev').textContent=nev;$('#eloki').href=cim;$('#elo').classList.add('on');f.onload=()=>f.contentWindow?.focus();hir()}
function zar(){$('#elo').classList.remove('on');$('#elo iframe')?.remove();focus();hir()}
$$('[data-elo]').forEach(b=>b.onclick=()=>nyit(b.dataset.elo,b.dataset.nev));$('#elozar').onclick=zar
vonal&&(vonal.onmessage=({data})=>{if(data.lep)lep(data.lep);else if(data.dia!=null)dia(data.dia);else if(data.zar)zar();else if(data.ki)hir()})
// Csúszka
$$('.kep input').forEach(i=>i.oninput=()=>i.parentNode.style.setProperty('--x',i.value+'%'))
// Idővonal: ugyanaz a ház, ugyanaz a járda, hét időpontban
const NAPOK=[['dec. 12. 17:23','Az első mentett változat','Felülnézet, színes fák, sehol egy ember.'],['dec. 12. 20:48','Három és fél óra múlva','Árnyékok, fű, felhők és az első járókelők.'],['dec. 13.','Másnap','A ház eltakarta a kutyát, hát lyukat kapott.'],['dec. 21.','Leszállt a kamera','A világ egy tacskó magasságából.'],['dec. 23.','Karácsony előtt','Két nap alatt közel ötszáz mentés.'],['dec. 26.','Az utca megtelik','Kék ég, tömött parkoló, igazibb emberek.'],['dec. 29.','Most','A 102. kiadás. Végre lombok a fejünk fölött.']]
let nap=0
NAPOK.forEach(([d,c],i)=>{const k=new Image();k.src=`kepek/ido-${i}.webp`;k.alt=`A séta kezdőpontja, ${d}`;$('#idokep').append(k);const b=document.createElement('button');b.textContent=['12.','este','13.','21.','23.','26.','29.'][i];b.onclick=()=>napra(i);$('#napok').append(b)})
function napra(n){nap=n;$$('#idokep img').forEach((k,i)=>k.classList.toggle('on',i===n));$$('#napok button').forEach((b,i)=>{b.classList.toggle('volt',i<=n);b.setAttribute('aria-pressed',i===n)});const s=document.createElement('strong');s.textContent=NAPOK[n][0];$('#idoszoveg').replaceChildren(s,NAPOK[n][1]+'. '+NAPOK[n][2])}
napra(0)
// Záró QR
{const c=qrcode(0,'M');c.addData('https://zkalin29-lab.github.io/belevagtam/seta/muhely.html');c.make();$('#zaroqr').innerHTML=c.createSvgTag({cellSize:8,margin:24,scalable:true})}
let x0=null;addEventListener('touchstart',e=>{x0=e.target.closest('input,svg,#elo')?null:e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(x0==null||allo())return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>60)lep(d<0?1:-1)})
dia((parseInt(location.hash.slice(1))||1)-1,false)

let ora;addEventListener('pointermove',()=>{document.body.classList.add('mozog');clearTimeout(ora);ora=setTimeout(()=>document.body.classList.remove('mozog'),1800)})
