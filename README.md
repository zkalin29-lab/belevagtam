# Belevágtam: Jū Atlas, Dachshund Park, Kicsi

Interaktív, 15 perces bemutató élő játékkal, arculati kézikönyvvel és kutyaműhellyel.

| Mi | Hol |
|---|---|
| Diák | `docs/index.html` |
| Előadói nézet: jegyzet, óra | `docs/eloado.html`, vagy P a diákon |
| A Jū Atlas arculati kézikönyve | `docs/arculat.html` |
| Kutyaműhely | `docs/seta/muhely.html` |
| A vendégkutya sétája | `docs/seta/` |
| Forgatókönyv | [FORGATOKONYV.md](FORGATOKONYV.md) |

Billentyűk: nyilak vagy szóköz lapoz, F teljes képernyő, P előadói nézet, Esc bezárja az élő ablakot (ha épp nem a játékban van a kurzor).

## Helyben, internet nélkül

`npx http-server docs`, majd http://127.0.0.1:8080/. A diák, a kézikönyv, a műhely és a Klauzál téri séta így is megy. Tutu sétájához, Kicsi eredeti sétájához és a juatlas.org-hoz net kell. A QR-kódok csak az élő címről működnek más telefonján.

## Módosítás

A diák és a jegyzetek szövege: `eszkozok/diak.py`, utána `python3 eszkozok/diak.py`. A diák a Read It Later Club arculatát követik (sötét rendszer). Az előző kinézet a `regi-arculat` címkén van: `git checkout regi-arculat -- docs eszkozok`. A séta és a műhely újraépítése: `PARK=/ut/a/dachshund-park eszkozok/epit.sh`, ahol a dachshund-park a `claude/shared-start-1229` ágon áll.

## Források

Térkép: © OpenStreetMap contributors, ODbL. Betűk: Newsreader, IBM Plex, Archivo, Noto Serif JP (SIL OFL). three.js: MIT. QR: qrcode-generator, MIT. A harcművészeti rajzok: Miyake és Tani, The Game of Ju-jitsu, 1906. A játék többi forrása: `docs/seta/assets/CREDITS.md`.
