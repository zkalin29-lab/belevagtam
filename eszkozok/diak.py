#!/usr/bin/env python3
"""A diák szövege egy helyen. Ebből készül a docs/index.html:  python3 eszkozok/diak.py
elr: nyito, zaro, kep (szöveg balra, kép jobbra), szeles (cím felül, széles kép), ketto, negyes (képek), lista, szamok, nagy (egy mondat), oszlop (ábra), csapat, qr."""
import json, pathlib
from html import escape as e
DEMO = 'https://zkalin29-lab.github.io/dachshund-park-demo/'
CUKI = 'https://zkalin29-lab.github.io/cuki-adyliget/?lang=hu'
T = 'Tutu, Újpest'
JU = 'https://juatlas.org/hu/'
ORAK = [186, 186, 326, 172, 72, 28, 7, 2, 8, 7, 123, 40, 51, 35, 42, 53, 68, 81, 80, 158, 109, 119, 110, 129]  # a játék 2192 mentése december 30-ig, budapesti idő szerint
DIAK = [
 dict(elr='nyito', perc=.5, cim='Mit rak össze egy amatőr két hónap alatt?', szoveg=['Belevágtam', 'Zoli · 2026. december 30.'],
  jegyzet='Bemutatkozás. Két hónappal ezelőtt még semmi, aztán belenézegettem.'),
 dict(elr='kep', perc=.25, cim='Honnan jön a ju jitsu?', szoveg=['Régi japán hagyomány. Ebből nőtt ki a judo.', 'Sokféle iskolából gyúrták össze.'],
  kep='miyake-tani-1906-fig08.jpg', alt='Két ju jitsus fogásban, fénykép egy 1906-os könyvből', alairas='Miyake és Tani, 1906', jegyzet='A kérdés: mi honnan ered?'),
 dict(elr='szeles', perc=.25, cim='Minden technika egy helyen', szoveg=['Ez volt a kérés: egy nagy adatbázis, amiben böngészni lehet.'], kep='ju-waza.webp', alt='Az Ō-soto-gari dobás oldala a Jū Atlasban', gomb=[('Technikák', JU + 'waza/', 1)],
  jegyzet='Minden technika, minden leírás. A gomb a technikák listáját nyitja, külön lapon.'),
 dict(elr='szeles', perc=.75, cim='Az első nap és ami lett belőle', szoveg=['Nem kötődik egyik klubhoz sem.'], spec='csuszka', kep='ju-most.webp', kep2='ju-regi.webp', alt='A Jū Atlas magyar kezdőlapja most', felirat=['Október 30.', 'Most'], gomb=[('Jū Atlas', JU, 1)],
  jegyzet='Húzd el a csúszkát. Utána élőben a Jū Atlas, külön lapon.'),
 dict(elr='szeles', perc=.5, cim='Mindig odaírja, honnan tudja', szoveg=['Könyvek és archív források, 1898-tól máig.'], kep='ju-forrasok.webp', alt='A Jū Atlas forrásoldala: 379 forrás, köztük 90 könyv', gomb=[('Források', JU + 'sources/', 1)],
  jegyzet='A forrásoldal számai élők: 379 forrás, 90 könyv.'),
 dict(elr='szamok', perc=.5, cim='Másfél hónap favágómunka', szamok=[('790', 'javítás nagyjából, szinte mind külön chatben'), ('90', 'könyv a források között, a legrégebbi 1898‑as'), ('7000', 'könyvoldal nagyjából, amire hivatkozik')],
  jegyzet='Még nem tudtam, hogy léteznek projektek: minden javításnak új chat, külön pull request, aztán várakozás és kattintás.'),
 dict(elr='szeles', perc=.25, cim='Saját arculat: mozgó tinta', szoveg=['Négy szín, egy ecsetvonás, és semmi nem ugrál.'], kep='ju-arculat.webp', alt='A Jū Atlas arculati kézikönyvének nyitóoldala', gomb=[('Kézikönyv', 'arculat.html', 0)], elonev='Arculati kézikönyv',
  jegyzet='Élőben fél perc görgetés elég. Vissza a felső gombbal.'),
 dict(elr='szamok', perc=.5, cim='A módszer bármire ráhúzható', szamok=[('27 perc', 'Forma–1: Apex Atlas'), ('33 perc', 'akvarisztika: AquaScape Atlas'), ('3 óra', 'kosárlabda: Hoop Atlas')], lab='Az első mentéstől az utolsóig. Mindhárom vázlat, egy-egy este alatt.',
  jegyzet='Mutasd meg a három vázlatot az előre megnyitott lapokon.'),
 dict(elr='lista', perc=1.25, cim='Mi értelme van a Google és az AI korában?', szoveg=['Kikeressük az alapelveket.', 'Összeírjuk a kulcsszavakat.', 'Megnézzük, mi használható fel szabadon.', 'Elolvassuk azt a háromszáz oldalt.', 'És abból felépítünk egy oldalt.'],
  jegyzet='Kérj egy témát a közönségtől, és azon mutasd be az öt lépést. Az oldal fent van a neten, de a keresőkben még nem jelenik meg.'),
 dict(elr='szeles', perc=.5, cim='A böngésző rajzolja a 3D-t', szoveg=['three.js: ingyenes könyvtár.', 'Telepíteni semmit nem kell.'], kep='ujpest-felulrol.webp', alt='A játékbeli Újpest a levegőből', gomb=[('three.js', 'https://threejs.org/', 1)],
  jegyzet='Hogyan indult: egy kicsi 3D-s animáció a böngészőben.'),
 dict(elr='szeles', perc=.25, cim='Sétáltassuk ki a tacskót!', szoveg=['Ő Tutu.', 'Újpesten lakik, a lakótelepen.'], kep='tutu.webp', alt='Tutu, a vörös tacskó közelről, piros nyakörvvel',
  jegyzet='Budapest egyik legnagyobb parkja: egy összefüggő zöld udvar a házak között.'),
 dict(elr='ketto', perc=.25, cim='Nyílt térképből lett mini Újpest', kepek=[('terkep-ujpest.webp', 'A térkép: © OpenStreetMap közreműködők', 'A játék térképe a Semsey park körül'), ('domb.webp', 'A játékban: a kedvenc dombunk', 'Tutu a Gurulódombon, vadvirágok között')], gomb=[('OpenStreetMap', 'https://www.openstreetmap.org/#map=15/47.565/19.095', 1)],
  jegyzet='A Google térképét nem lehet csak úgy felhasználni. Utcák, házak, sétautak az OpenStreetMapből.'),
 dict(elr='szeles', perc=.5, cim='Ugyanaz a hely, tizenhét nap', spec='ido', kep='ido-6.webp', alt='A séta kezdőpontja',
  jegyzet='A Tovább gomb a napokon lép végig. Egy sor kódot sem írtam: az AI csinálta, én terelgettem.'),
 dict(elr='negyes', perc=.25, cim='„Legyenek évszakok!”', szoveg=['Kértem, és lettek.'], kepek=[('ev-tavasz.webp', 'Tavasz'), ('ev-nyar.webp', 'Nyár'), ('ev-osz.webp', 'Ősz'), ('ev-tel.webp', 'Tél')], alt='Ugyanaz az utca',
  gomb=[('Tél élőben', DEMO + '?season=winter&lang=hu', 0)], elonev='Tutu, télen', jegyzet='Ugyanaz a sarok négyszer.'),
 dict(elr='szeles', perc=.5, cim='Tutu élőben', kep='tutu-to.webp', szoveg=['Nyilak: séta', 'Szóköz: futás', 'B: ugatás', 'X: repülés'], alt='Tutu a tóban gázol, körülötte gyűrűzik a víz', gomb=[('Indul a séta', DEMO + '?lang=hu', 0)], elonev=T,
  jegyzet='Indítsd el, betöltés közben beszélj tovább. Tó, víz lerázása, szaglászás. Vissza: a felső gomb.'),
 dict(elr='csapat', perc=.5, cim='Van benne üzlet?', szoveg=['„Csivavám van, Los Angelesben lakom.”', 'A cél: pár prompt után ott sétáljon vele.'],
  jegyzet='Óriásit most nem látok. De aki szereti a kutyáját, fizetne valamiért, ami róla szól.'),
 dict(elr='szeles', perc=.25, cim='Elképesztően olvas képet', szoveg=['Lefotózok egy teret, és perceken belül tudja, mi hol van.'], kep='kicsi-start.webp', alt='A Kádár Étkezde és az utca a játékban',
  jegyzet='Utak, házak, bokrok. Ha a fájlban benne van, azt is kiolvassa, hol és mikor készült a kép.'),
 dict(elr='oszlop', perc=.25, cim='Addiktív', szoveg=['Tíz mentésből négy éjfél és hajnali négy között.'], lab='A kutyás játék 2192 mentése, a nap órái szerint',
  jegyzet='Van egy partnered, aki mindig ott van. Az ábra a játék összes mentése, az AI-é is.'),
 dict(elr='szeles', perc=.75, cim='De egészséges is', szoveg=['„Legyen itt egy cukrászda!”', 'És lett.'], kep='cukraszda.webp', alt='Tutu a játékbeli cukrászdában, tortákkal és fagylalttal',
  jegyzet='Kifejezni magát mindenki szeretné. Rossz emlékből és szép dologból is lehet valamit csinálni. Nem terápia.'),
 dict(elr='nagy', perc=.5, cim='Ne írd, mondd!', szoveg=['A promptod nem számít annyit, mint hinnéd.'],
  jegyzet='Amit leírsz, már messze van attól, ami a fejedben volt. Ezt a beszédet én is diktáltam.'),
 dict(elr='nagy', perc=.5, cim='Egyetlen ablak lesz', szoveg=['A sok külön chatnek szerintem vége. Ez jóslat, nem\u00a0tény.'],
  jegyzet='Bediktálod, mit akarsz, és tudja, melyik projekthez tartozik.'),
 dict(elr='szeles', perc=.75, cim='Egyszer okos akartam lenni', szoveg=['Megkerültem a koordinátort.', 'Ez jött vissza.'], kep='kicsi-elso.webp', alt='Az első Kicsi: fehér bábu egy téren, körben üres házak',
  jegyzet='December 28., 17:12. Három promptból akartam új kutyát, új térképet, új játékot. Aztán visszamentem a koordinátorhoz.'),
 dict(elr='szeles', perc=.5, cim='Ő itt Kicsi, a komondor', kep='kicsi.webp', szoveg=['Két napja született.', 'A 9-es szám alól indul, ahol ülünk.'], alt='Kicsi, a fehér komondor és egy tacskó a Klauzál téren', gomb=[('Kicsi élőben', DEMO + 'kicsi/', 0), ('Tartalék', 'seta/?nev=Kicsi&fajta=komondor&szin=white-cords&cm=75&lang=hu', 0)], elonev='Kicsi, Klauzál tér',
  jegyzet='Add át a billentyűzetet a házigazdának. Ha a net gyenge, a Tartalék gomb ugyanez a tér, egyszerűbb változatban.'),
 dict(elr='negyes', perc=.5, cim='Be is lehet menni', szoveg=['Négy hely itt, a tér körül.'], kepek=[('hely-kadar.webp', 'Kádár Étkezde'), ('hely-csarnok.webp', 'Vásárcsarnok'), ('hely-mulino.webp', 'Il Mulino'), ('hely-studio.webp', 'A stúdió, ahol ülünk')], alt='Kicsi a játékban',
  jegyzet='Ha élőben már bementetek valahová, ezt gyorsan lapozd át.'),
 dict(elr='nyito', perc=.25, cim='Sweet mistakes', szoveg=['Az édes hibák, amelyek bennmaradtak'], jegyzet='A végére a kedvenceim.'),
 dict(elr='szeles', perc=.25, cim='Az óriás tacskó', kep='oriastacsko-ut.webp', szoveg=['Labradornak készült, de tacskótestet kapott.'], alt='Tutu egy nála sokkal nagyobb tacskó mellett',
  jegyzet='Méretezési hiba volt, és bennmaradt.'),
 dict(elr='szeles', perc=.25, cim='„És rá lehetne ülni?”', kep='oriastacsko.webp', szoveg=['Mindent lehet.'], alt='Tutu egy óriás tacskó hátán lovagol', jegyzet='Ma a játék egyik kedvenc funkciója.'),
 dict(elr='ketto', perc=.25, cim='„Ne már, ez nem madár!”', kepek=[('szarny-toll.webp', 'Az első szárny', 'Tutu madárszárnnyal repül'), ('szarny-denever.webp', 'Mint Batmannek', 'Tutu denevérszárnnyal repül')],
  jegyzet='Volt séta, volt futás, akkor már repüljön is.'),
 dict(elr='szeles', perc=.75, cim='Tud ugrani. Akkor miért repül fel rá?', kep='felrepul.webp', szoveg=['Figyeljétek a szárnyát!'], alt='Tutu kinyitott szárnnyal száll fel egy óriás tacskó hátára', gomb=[('Tutu élőben', DEMO + '?lang=hu', 0)], elonev=T,
  jegyzet='Élőben: állj egy óriás tacskó mellé, és szállj fel rá. Várd meg a tippeket, a válasz a következő dia.'),
 dict(elr='szamok', perc=.25, cim='Mert repülni hamarabb tudott', szamok=[('Dec. 26.', 'repülés'), ('Dec. 27.', 'lovaglás'), ('Dec. 28.', 'ugrás')],
  jegyzet='Hát felrepült. Azóta tud ugrani, de ez így maradt.'),
 dict(elr='szeles', perc=.75, cim='Mitől lett élő? A drótoktól.', kep='vezetek.webp', szoveg=['Volt már fény, árnyék, évszak, eső.'], alt='Adyligeti utca a játékban, villanyoszloppal és vezetékekkel az ég előtt', gomb=[('Cuki élőben', CUKI, 0)], elonev='Cuki, Adyliget',
  jegyzet='Cuki utcáin, fotók alapján, egy este alatt kerültek be. Élőben: menj ki az utcára, és nézz fel.'),
 dict(elr='szeles', perc=.5, cim='Nem kell félni tőle', kep='szilveszter.webp', szoveg=['Csináljatok ajándékot, zászlót, tűzijátékot!'], alt='Tutu a szilveszteri műsorban, az égen fényekből 2027', gomb=[('Szilveszter', DEMO + '?eve=1&lang=hu', 0)], elonev='Szilveszteri műsor',
  jegyzet='Anyák napi ajándék, március 15-i zászló, újévi tűzijáték. A szilveszteri műsor élőben is megnézhető.'),
 dict(elr='zaro', perc=.25, cim='Játsszatok vele!', szoveg=['Mondd el, mit szeretnél.', 'Nézd meg, mi jön vissza.', 'És ha jó a hiba, tartsd meg.'], jegyzet='Köszönet a házigazdának és mindenkinek.'),
 dict(elr='qr', perc=2, cim='Kinek van kutyája?', szoveg=['Tacskó, amstaff vagy komondor.', 'Név, bunda, méret, és már sétál is.'], gomb=[('Kutyaműhely', 'seta/muhely.html', 0)],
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
        t = '<dl class="szamsor' + (" hosszu" if max(len(a) for a, _ in d["szamok"]) > 7 else "") + '">' + ''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a, b in d['szamok']) + '</dl>' + (f'<p class="lab">{e(d["lab"])}</p>' if d.get('lab') else '')
    elif elr == 'lista': t = '<ol class="pontok">' + ''.join(f'<li{" data-lep" if d.get("lepes") else ""}>{e(s)}</li>' for s in sz) + '</ol>'
    elif elr == 'csapat': t = f'<div class="szoveg">{p}</div><div class="csapat">' + kep('kutya-tacsko.webp', 'Vörös tacskó') + kep('kutya-amstaff.webp', 'Homokszínű amstaff') + kep('kutya-komondor.webp', 'Komondor') + '</div>'
    elif elr == 'ketto': t = '<div class="par">' + ''.join(f'<figure>{kep(k, a)}<figcaption>{e(f)}</figcaption></figure>' for k, f, a in d['kepek']) + f'</div>{gombok(d)}'
    elif elr == 'negyes': t = f'<div class="szoveg">{p}</div><div class="racs">' + ''.join(f'<figure>{kep(k, d["alt"] + ": " + f)}<figcaption>{e(f)}</figcaption></figure>' for k, f in d['kepek']) + f'</div>{gombok(d)}'
    elif elr == 'nagy': t = f'<div class="szoveg">{p}</div>'
    elif elr == 'oszlop': t = f'<div class="szoveg">{p}</div><div class="abra" role="img" aria-label="{e(d["lab"])}. A csúcs hajnali kettő és három között van: {max(ORAK)} mentés."><p class="lab">{e(d["lab"])}</p><div class="oszlopok">' + ''.join(f'<i style="height:{n / max(ORAK) * 100:.1f}%"{" class=ej" if h < 4 else ""}><b>{h if h % 4 == 0 else ""}</b></i>' for h, n in enumerate(ORAK)) + '</div></div>'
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
