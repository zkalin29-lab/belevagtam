#!/usr/bin/env python3
"""Az index.html összerakása: a térkép és a pecsét a fájlokból kerül bele.  python3 eszkozok/diak.py"""
import json, pathlib, re
here = pathlib.Path(__file__).parent
m = json.loads((here / 'terkep.json').read_text())
html = (here / 'diak.html').read_text()
svg = f'<path class="zp" d="{m["park"]}"/><path class="ut" d="{m["ut"]}"/><path class="jarda" d="{m["jarda"]}"/><path class="ep" d="{m["epulet"]}"/>'
(here.parent / 'docs/index.html').write_text(html.replace('<!--TERKEP-->', svg))
