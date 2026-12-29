const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],diak=$$('.dia'),vonal='BroadcastChannel'in window?new BroadcastChannel('eloadas'):null
let itt=0
const hir=()=>vonal?.postMessage({itt,elo:$('#elo').classList.contains('on')})
function dia(n,frissit=true){itt=Math.max(0,Math.min(diak.length-1,n));diak.forEach((d,i)=>{d.classList.toggle('most',i===itt);d.inert=i!==itt&&innerWidth>820});if(frissit)history.replaceState(null,'','#'+(itt+1));if(innerWidth>820)scrollTo(0,0);hir()}
// A dián belüli lépések (a napok az idővonalon) előbb jönnek, mint a következő dia.
function lep(d){if($('#elo').classList.contains('on'))return zar();if(diak[itt].id==='ido'&&d>0&&nap<NAPOK.length-1)return napra(nap+1);if(diak[itt].id==='ido'&&d<0&&nap>0)return napra(nap-1);const n=itt+d;if(diak[n]?.id==='ido')napra(d>0?0:NAPOK.length-1);dia(n)}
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
NAPOK.forEach(([d,c],i)=>{const k=new Image();k.src=`kepek/ido-${i}.webp`;k.alt=`A séta kezdőpontja, ${d}`;$('#idokep').append(k);const b=document.createElement('button');b.textContent=['dec. 12.','este','13.','21.','23.','26.','29.'][i];b.onclick=()=>napra(i);$('#napok').append(b)})
function napra(n){nap=n;$$('#idokep img').forEach((k,i)=>k.classList.toggle('on',i===n));$$('#napok button').forEach((b,i)=>{b.classList.toggle('volt',i<=n);b.setAttribute('aria-pressed',i===n)});const s=document.createElement('strong');s.textContent=NAPOK[n][1];$('#idoszoveg').replaceChildren(s,NAPOK[n][2])}
napra(0)
// Számoló
const ft=n=>n.toLocaleString('hu-HU')+' Ft',szamol=()=>{const a=+$('#ar').value,d=+$('#db').value;$('#arki').textContent=ft(a);$('#dbki').textContent=d+' db';$('#ossz').textContent='havi '+ft(a*d)}
$('#ar').oninput=$('#db').oninput=szamol;szamol()
// Térkép
const HELY=[['Egedesign',5.5,3,'Klauzál tér 9. Innen indul a séta. Bent alá lehet írni a nagy lapot.',1],['Kádár Étkezde',-3,-9.5,'Klauzál tér 9. Meg lehet kóstolni a sóletet.',-1],['Vásárcsarnok',-23,-40,'Klauzál tér 11. Mérleg, és öt elgurult pénz.',1],['Il Mulino',-60.6,-96,'A Dob utca sarkán. Jár egy pizzahéj.',1],['A tér',-59,5,'Játszótér, kutyafuttató, kürtőskalácsos kocsi és egy óriási kőoroszlán.',1]]
HELY.forEach(([n,x,z,t,o],i)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','hely');g.setAttribute('tabindex',0);g.setAttribute('role','button');g.innerHTML=`<circle cx="${x}" cy="${z}" r="3.6"/><text x="${x+(o<0?-6:6)}" y="${z+2.2}"${o<0?' text-anchor="end"':''}>${n}</text>`;const v=()=>{$$('.hely').forEach(h=>h.classList.toggle('on',h===g));const s=document.createElement('strong');s.textContent=n+'. ';$('#helyrol').replaceChildren(s,t)};g.onclick=v;g.onkeydown=e=>{if(e.key==='Enter'){v()}};$('#helyek').append(g);if(!i)v()})
// Záró QR
{const c=qrcode(0,'M');c.addData(new URL('seta/muhely.html',location.href.split('#')[0]).href);c.make();$('#zaroqr').innerHTML=c.createSvgTag({cellSize:8,margin:24,scalable:true})}
let x0=null;addEventListener('touchstart',e=>{x0=e.target.closest('input,svg,#elo')?null:e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(x0==null||innerWidth<=820)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>60)lep(d<0?1:-1)})
dia((parseInt(location.hash.slice(1))||1)-1,false)
