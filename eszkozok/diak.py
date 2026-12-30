#!/usr/bin/env python3
"""A diák szövege egy helyen. Ebből készül a docs/index.html:  python3 eszkozok/diak.py
elr: nyito, zaro, kep (szöveg balra, kép jobbra), szeles (cím felül, széles kép), lista, szamok, valaszto."""
import json, pathlib
from html import escape as e
DEMO = 'https://zkalin29-lab.github.io/dachshund-park-demo/'
CUKI = 'https://zkalin29-lab.github.io/cuki-adyliget/?lang=hu'
T = 'Tutu, Újpest'
DIAK = [
 dict(elr='nyito', perc=0.5, cim='Mit rak össze egy amatőr két hónap alatt?', szoveg=['Belevágtam', 'Zoli · 2026. december 30.'],
  jegyzet='Bemutatkozás. Két hónappal ezelőtt még semmi, aztán belenézegettem.'),
 dict(elr='kep', perc=0.5, nev='Jū Atlas', cim='Honnan jön a ju jitsu?', szoveg=['Az egyik legrégebbi japán harcművészeti hagyomány. Ebből nőtt ki a judo.', 'Sokféle iskolából áll össze, és nehéz kideríteni, mi honnan ered.'],
  kep='miyake-tani-1906-fig08.jpg', alt='Két ju jitsus fogásban, fénykép egy 1906-os könyvből', alairas='Miyake és Tani, 1906', tart=True,
  jegyzet='A kérdés: mi honnan ered? Az ötlet: egy nagy adatbázis, minden technikával.'),
 dict(elr='szeles', perc=1.25, nev='Jū Atlas', cim='Az első nap és ami lett belőle', szoveg=['Nem kötődik egyik klubhoz sem.', 'Mindenhol odaírja, honnan van az adat.'], spec='csuszka', kep='ju-most.webp', kep2='ju-regi.webp', alt='A Jū Atlas magyar kezdőlapja most', felirat=['Október 30.', 'Most'],
  gomb=[('Jū Atlas', 'https://juatlas.org/hu/', 1), ('Arculati kézikönyv', 'arculat.html', 0)],
  jegyzet='Húzd el a csúszkát. Utána élőben: Jū Atlas (külön lapon nyílik, a lap bezárásával jössz vissza), majd az arculati kézikönyv (Esc vagy a felső gomb a vissza).'),
 dict(elr='szamok', perc=0.75, nev='Jū Atlas', cim='Másfél hónap favágómunka', szamok=[('790', 'javítás nagyjából, szinte mind külön chatben'), ('83', 'könyv a források között, a legrégebbi 1898‑as'), ('7000', 'könyvoldal nagyjából, amire hivatkozik')],
  jegyzet='Még nem tudtam, hogy léteznek projektek: minden javításnak új chat, külön pull request, aztán várakozás és kattintás.'),
 dict(elr='szamok', perc=0.5, nev='Jū Atlas', cim='A módszer bármire ráhúzható', szamok=[('27 perc', 'Forma–1: Apex Atlas'), ('33 perc', 'akvarisztika: AquaScape Atlas'), ('3 óra', 'kosárlabda: Hoop Atlas')], lab='Az első mentéstől az utolsóig. Mindhárom vázlat, egy-egy este alatt.',
  jegyzet='Mutasd meg a három vázlatot, ha nyitva vannak a lapok. Vázlatok, nem kész oldalak.'),
 dict(elr='lista', perc=1.25, nev='Jū Atlas', cim='Mi értelme van a Google és az AI korában?', szoveg=['Kikeressük az alapelveket.', 'Összeírjuk a kulcsszavakat.', 'Megnézzük, mi használható fel szabadon.', 'Elolvassuk azt a háromszáz oldalt.', 'És abból felépítünk egy oldalt.'], szamozott=True,
  jegyzet='Kérj egy témát a közönségtől, és azon mutasd be az öt lépést. Az oldal fent van a neten, de a keresőkben még nem jelenik meg.'),
 dict(elr='szeles', perc=1.25, nev='Dachshund Park', cim='Sétáltassuk ki a tacskót!', szoveg=['Újpest nyílt térképből, az Open\u00adStreetMap adataiból.', 'A böngésző rajzolja, telepíteni semmit nem kell.'], kep='ujpest-felulrol.webp', alt='A játékbeli Újpest a levegőből: házak, fák, óvodaudvar',
  jegyzet='Hogyan indult: egy kicsi 3D-s animáció a böngészőben. A three.js ingyenes könyvtár. Utcák, házak, sétautak az OpenStreetMapből.'),
 dict(elr='szeles', perc=0.5, nev='Dachshund Park', cim='Ugyanaz a hely, tizenhét nap', spec='ido', kep='ido-6.webp', kepek=['ido-0.webp', 'ido-6.webp'], alt='A séta kezdőpontja', szoveg=['December 12.: felülnézet, papírfák.', 'December 29.: a 102. kiadás.'],
  jegyzet='A Tovább gomb a napokon lép végig. Egy sor kódot sem írtam: az AI csinálta, én terelgettem.'),
 dict(elr='szeles', perc=0.75, nev='Dachshund Park', cim='Tutu élőben', kep='ido-6.webp', szoveg=['Nyilak: séta', 'Szóköz: futás', 'B: ugatás', 'X: repülés'], alt='Tutu, a tacskó Újpesten', gomb=[('Indul a séta', DEMO + '?lang=hu', 0)], elonev=T,
  jegyzet='Indítsd el, betöltés közben beszélj tovább. Tó, víz lerázása, szaglászás, évszakok. Vissza: a felső gomb.'),
 dict(elr='csapat', perc=0.5, nev='Dachshund Park', cim='Van benne üzlet?', szoveg=['„Csivavám van, Los Angelesben lakom.”', 'A cél: pár prompt után ott sétáljon vele.'],
  jegyzet='Óriásit most nem látok. De aki szereti a kutyáját, fizetne valamiért, ami róla szól.'),
 dict(elr='lista', perc=2.25, nev='Amit közben megtanultam', cim='Öt dolog, amit közben megtanultam', szoveg=['Az új modellek elképesztően olvasnak képet.', 'Addiktív.', 'De egészséges is: ki lehet fejezni vele, ami bennünk van.', 'A promptod nem számít annyit, mint hinnéd. Ne írd, mondd!', 'A sok külön chatnek szerintem vége.'], lepes=True,
  jegyzet='Pontonként jönnek elő, minden lapozás egy pont. Az utolsó jóslat, nem tény.'),
 dict(elr='ketto', perc=0.75, nev='Klauzál tér', cim='Egyszer okos akartam lenni', kepek=[('kicsi-elso.webp', 'December 28., 17:12', 'Az első Kicsi: fehér bábu, üres házak'), ('kicsi-start.webp', 'Másnap', 'Kicsi, a komondor a Kádár Étkezde előtt')], lab='Megkerültem a koordinátort. Először Lego-figura jött, utána Kicsi.',
  jegyzet='Három promptból akartam új kutyát, új térképet, új játékot. Mintha az első napon lettünk volna. Aztán visszamentem a koordinátorhoz.'),
 dict(elr='szeles', perc=1, nev='Klauzál tér', cim='Itt vagyunk: Kicsi élőben', kep='kicsi-ter.webp', szoveg=['Két napja született.', 'A 9-es szám alól indul.', 'Az étkezdébe és a vásárcsarnokba is bemehet.'], alt='A játékbeli Klauzál tér a levegőből', gomb=[('Indul a séta', DEMO + 'kicsi/', 0), ('Tartalék', 'seta/?nev=Kicsi&fajta=komondor&szin=white-cords&cm=75&lang=hu', 0)], elonev='Kicsi, Klauzál tér',
  jegyzet='Add át a billentyűzetet a házigazdának. Ha a net gyenge, a Tartalék gomb ugyanez a tér, egyszerűbb változatban.'),
 dict(elr='nyito', perc=0.25, nev='Sweet mistakes', cim='Sweet mistakes', szoveg=['Az édes hibák, amelyek bennmaradtak'],
  jegyzet='A végére a kedvenceim.'),
 dict(elr='szeles', perc=0.5, nev='Sweet mistakes', cim='Az óriás tacskó', kep='oriastacsko.webp', szoveg=['Labradornak készült, de tacskótestet kapott.', 'A hibából funkció lett: rá lehet ülni.'], alt='Tutu egy nála sokkal nagyobb tacskó hátán lovagol',
  jegyzet='Méretezési hiba volt. Ma a játék egyik kedvenc funkciója.'),
 dict(elr='szeles', perc=1.25, nev='Sweet mistakes', cim='Tud ugrani. Akkor miért repül fel rá?', kep='szarny.webp', szoveg=['Dec. 26.: repülés', 'Dec. 27.: lovaglás', 'Dec. 28.: ugrás'], rejtett='Mert repülni hamarabb tudott, mint ugrani.', alt='Tutu denevérszárnnyal repül Újpest fölött', gomb=[('Tutu élőben', DEMO + '?lang=hu', 0)], elonev=T,
  jegyzet='Előbb élőben: állj egy óriás tacskó mellé, és szállj fel rá. Várd meg a tippeket. A következő lapozás mutatja a választ, a dátumokkal.'),
 dict(elr='szeles', perc=0.75, nev='Sweet mistakes', cim='Mitől lett élő? A drótoktól.', kep='vezetek.webp', szoveg=['Volt már fény, árnyék, évszak, eső.', 'Egy reggel vezetékek futottak az utca fölött.'], alt='Adyligeti utca a játékban, villanyoszloppal és vezetékekkel az ég előtt', gomb=[('Cuki élőben', CUKI, 0)], elonev='Cuki, Adyliget',
  jegyzet='Cuki utcáin, fotók alapján, egy este alatt kerültek be. Élőben: menj ki az utcára, és nézz fel.'),
 dict(elr='zaro', perc=0.75, nev='Zárás', cim='Nem kell félni tőle. Játsszatok vele!', szoveg=['Mondd el, mit szeretnél.', 'Nézd meg, mi jön vissza.', 'És ha jó a hiba, tartsd meg.'],
  jegyzet='Anyák napi ajándék, március 15-i zászló, újévi tűzijáték. Köszönet a házigazdának és mindenkinek.'),
 dict(elr='qr', perc=2, nev='Kutyaműhely', cim='Kinek van kutyája?', szoveg=['Tacskó, amstaff vagy komondor.', 'Név, bunda, méret, és már sétál is.'], gomb=[('Kutyaműhely', 'seta/muhely.html', 0)],
  jegyzet='Válassz valakit. Név, fajta, bunda, méret. A műhelyben megjelenő QR-kódot a séta indítása előtt olvastasd be vele. A dián lévő kóddal bárki készíthet sajátot.'),
]
QR = 'https://zkalin29-lab.github.io/belevagtam/seta/muhely.html'

def gombok(d):
    if not d.get('gomb'): return ''
    o = []
    for i, (n, u, ki) in enumerate(d['gomb']):
        c = 'gomb' + (' halk' if i else '')
        o.append(f'<a class="{c}" href="{e(u)}" target="_blank" rel="noopener">{e(n)}</a>' if ki else f'<button class="{c}" data-elo="{e(u)}" data-nev="{e(d.get("elonev", n))}">{e(n)}</button>')
    return '<div class="gombok">' + ''.join(o) + '</div>'
kep = lambda n, alt, c='': f'<img src="kepek/{n}" alt="{e(alt)}"{c}>'
def dia(d):
    elr, sz = d['elr'], d.get('szoveg', [])
    p = ''.join(f'<p>{e(s)}</p>' for s in sz)
    if elr in ('nyito', 'zaro'): t = f'<div class="szoveg">{p}</div>'
    elif elr == 'kep': t = f'<div class="szoveg">{p}</div><figure>{kep(d["kep"], d["alt"])}<figcaption>{e(d["alairas"])}</figcaption></figure>'
    elif elr == 'szamok':
        t = '<dl class="szamsor">' + ''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a, b in d['szamok']) + '</dl>' + (f'<p class="lab">{e(d["lab"])}</p>' if d.get('lab') else '')
    elif elr == 'lista': t = '<ol class="pontok">' + ''.join(f'<li{" data-lep" if d.get("lepes") else ""}>{e(s)}</li>' for s in sz) + '</ol>'
    elif elr == 'csapat': t = f'<div class="szoveg">{p}</div><div class="csapat">' + kep('kutya-tacsko.webp', 'Vörös tacskó') + kep('kutya-amstaff.webp', 'Homokszínű amstaff') + kep('kutya-komondor.webp', 'Komondor') + '</div>'
    elif elr == 'ketto': t = '<div class="par">' + ''.join(f'<figure>{kep(k, a)}<figcaption>{e(f)}</figcaption></figure>' for k, f, a in d['kepek']) + f'</div><p class="lab">{e(d["lab"])}</p>'
    elif elr == 'qr': t = f'<div class="szoveg">{p}{gombok(d)}</div><div class="qr" id="zaroqr"></div>'
    elif d.get('spec') == 'csuszka':
        a, b = d['felirat']
        t = f'<div class="szoveg">{p}{gombok(d)}</div><div class="kep" style="--x:55%">{kep(d["kep"], d["alt"])}{kep(d["kep2"], "Az oldal első napja: fehér lap két linkkel", " class=elo")}<div class="fogo"></div><b class="b">{a}</b><b class="j">{b}</b><input type="range" min="0" max="100" value="55" step=".1" aria-label="Az első nap és a mai állapot összehasonlítása"></div>'
    elif d.get('spec') == 'ido': t = '<div class="szoveg"><p id="idoszoveg" aria-live="polite"></p><div id="napok" role="group" aria-label="Napok"></div></div><div class="kep" id="idokep"></div>'
    else:
        if d.get('rejtett'): p = f'<div data-lep><p class="valasz">{e(d["rejtett"])}</p>{p}</div>'
        t = f'<div class="szoveg">{p}{gombok(d)}</div><div class="kep">{kep(d["kep"], d["alt"])}</div>'
    i = ' id="ido"' if d.get('spec') == 'ido' else ''
    h = 'h1' if d is DIAK[0] else 'h2'
    return f'<section class="dia {elr}"{i} data-perc="{d["perc"]}" data-cim="{e(d["cim"])}">\n<{h}>{e(d["cim"])}</{h}>\n{t}\n<aside>{e(d["jegyzet"])}</aside></section>\n'
if __name__ == '__main__':
    fej = '''<!doctype html>
<html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex">
<title>Belevágtam</title><meta name="description" content="Mit rak össze egy amatőr két hónap alatt? Jū Atlas, Dachshund Park, Kicsi és egy kutyaműhely, élőben.">
<link rel="icon" href="kepek/ril-jel.png"><link rel="stylesheet" href="diak.css"><script src="qr.js"></script></head><body>
<main id="szinpad">
'''
    lab = '''</main>
<div id="elo" role="dialog" aria-modal="true" aria-label="Élő bemutató"><nav><span id="elonev"></span><span><a id="eloki" target="_blank" rel="noopener">Külön lapon</a><button id="elozar">Vissza a diákhoz</button></span></nav></div>
<div id="lapozo"><button data-l="-1" aria-label="Előző">‹</button><button data-l="1" aria-label="Tovább">›</button><button id="teljes">Teljes képernyő</button><button id="eloado">Előadói nézet</button></div>
<script src="diak.js"></script></body></html>
'''
    (pathlib.Path(__file__).parent.parent / 'docs/index.html').write_text(fej + ''.join(map(dia, DIAK)) + lab)
    print(len(DIAK), 'dia,', sum(d['perc'] for d in DIAK), 'perc')
