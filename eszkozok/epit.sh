#!/usr/bin/env bash
# A séta újraépítése a dachshund-park tárolóból:  PARK=/ut/dachshund-park eszkozok/epit.sh
set -euo pipefail
cd "$(dirname "$0")"; HERE=$PWD; : "${PARK:?hol van a dachshund-park?}"; export PARK
(cd "$PARK" && npx vite build --configLoader native --config "$HERE/vite.config.js")
rm -rf ../docs/seta; mv vendeg/dist ../docs/seta
(cd "$PARK" && npx vite build --configLoader native --config "$HERE/muhely.config.js")
mv muhely/dist ../docs/seta/muhely; cp muhely/muhely.html ../docs/seta/muhely.html
