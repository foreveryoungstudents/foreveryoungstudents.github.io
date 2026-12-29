#!/usr/bin/env python3
"""python3 tools/merge_edits.py grammar-edits.json: переносит правки из редактора грамматики в общую базу."""
import json, sys
import build

if len(sys.argv) < 2:
    sys.exit(__doc__)
e = json.load(open(sys.argv[1], encoding='utf-8'))
if not isinstance(e.get('over'), dict) or not isinstance(e.get('extra'), list):
    sys.exit('Это не файл правок грамматики.')
G = build.R / 'data-src' / 'grammar.json'
d = json.loads(G.read_text(encoding='utf-8'))
for k, v in e['over'].items():
    if 0 <= int(k) < len(d):
        d[int(k)] = v
d += [{a: b for a, b in c.items() if a != 'custom'} for c in e['extra']]
G.write_text(build.fmt(d) + '\n', encoding='utf-8')
build.main()
