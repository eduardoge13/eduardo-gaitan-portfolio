#!/usr/bin/env python3
"""Resume visitas y descargas del CV por enlace compartido (?r=<clave>).

Uso:
  ssh vps-n8n "docker exec eduardo-portfolio cat /var/log/track/track.log" | python3 scripts/visitas.py [enlaces.csv]

enlaces.csv (opcional) tiene columnas slug,persona,institucion,enlace para mostrar nombres.
Filtra bots por agente de usuario; una visita sin descarga de CV puede ser curiosidad o un escáner.
"""
import csv
import re
import sys
from collections import defaultdict

BOT = re.compile(r"bot|crawl|spider|preview|scan|proxy|headless|curl|python|go-http|monitor", re.I)
LINE = re.compile(r'^(\S+) e=(\S*) r=(\S*) c=(\S*) ua="(.*)"$')

nombres = {}
if len(sys.argv) > 1:
    with open(sys.argv[1], encoding="utf-8") as f:
        for row in csv.DictReader(f):
            nombres[row["slug"]] = f'{row["persona"]} ({row["institucion"]})'

datos = defaultdict(lambda: defaultdict(list))
for raw in sys.stdin:
    m = LINE.match(raw.strip())
    if not m:
        continue
    ts, e, r, c, ua = m.groups()
    if BOT.search(ua):
        continue
    datos[r or "directo"][e].append(ts)

if not datos:
    print("Sin visitas registradas todavía.")
    sys.exit(0)

print(f'{"enlace":18} {"persona":52} {"visitas":>7} {"CV":>4} {"mail":>5} {"último"}')
for r in sorted(datos, key=lambda k: -len(datos[k].get("view", []))):
    ev = datos[r]
    todos = sorted(t for lst in ev.values() for t in lst)
    print(f'{r[:18]:18} {nombres.get(r, "—")[:52]:52} {len(ev.get("view", [])):>7} {len(ev.get("cv", [])):>4} '
          f'{len(ev.get("mail", [])):>5} {todos[-1][:16]}')
