#!/usr/bin/env python3
"""python3 tools/build.py: проверяет data-src/*.json, собирает data/*.js и обновляет версию кэша в sw.js."""
import hashlib, json, pathlib, re, sys

R = pathlib.Path(__file__).resolve().parent.parent

def fmt(v, pad=''):
    """одна запись на строке, чтобы файлы было удобно править"""
    one = json.dumps(v, ensure_ascii=False)
    if len(one) <= 400 or not isinstance(v, (list, dict)):
        return one
    p = pad + ' '
    if isinstance(v, list):
        return '[\n' + ',\n'.join(p + fmt(x, p) for x in v) + '\n' + pad + ']'
    return '{\n' + ',\n'.join(p + json.dumps(k, ensure_ascii=False) + ': ' + fmt(x, p) for k, x in v.items()) + '\n' + pad + '}'

def check(name, d):
    bad = []
    if name.endswith('vocab') or name == 'level-1':
        bad += [f'запись {i + 1}: нет word или translation' for i, w in enumerate(d) if not (w.get('word') and w.get('translation'))]
    if name in ('grammar', 'phonetics'):
        for n, ch in enumerate(d):
            for i, x in enumerate(ch['x']):
                where = f'тема {n + 1}, задание {i + 1} «{x[0]}»'
                if x[2] and x[1].split('|')[0] not in x[2]:
                    bad.append(where + ': ответа нет среди вариантов')
                if name == 'phonetics' and not (len(x) > 7 and 0 <= x[7] < len(ch['r'])):
                    bad.append(where + ': неверный номер блока')
    return [f'{name}.json, {b}' for b in bad]

def main():
    errors, out = [], {}
    for f in sorted((R / 'data-src').glob('*.json')):
        try:
            d = json.loads(f.read_text(encoding='utf-8'))
            errors += check(f.stem, d)
        except json.JSONDecodeError as e:
            errors.append(f'{f.name}: строка {e.lineno}, позиция {e.colno}: {e.msg}')
            continue
        except (KeyError, IndexError, TypeError, AttributeError) as e:
            errors.append(f'{f.name}: нарушена структура записи ({e!r})')
            continue
        out[f.stem] = 'window.FY=window.FY||{};FY.data=FY.data||{};FY.data[%s]=%s;\n' % (
            json.dumps(f.stem), json.dumps(d, ensure_ascii=False, separators=(',', ':')))
    if not errors:
        load = lambda n: json.loads((R / 'data-src' / f'{n}.json').read_text(encoding='utf-8'))
        b = load('builder')
        for key, name, n in (('d', 'dialogues', len(load('dialogues'))), ('m', 'monologues', len(load('monologues')['topics']))):
            if len(b[key]) != n or len(b['cat'][key]) != n:
                errors.append(f'{name}.json: тем {n}, а в builder.json наборов «{key}» {len(b[key])} и букв «cat.{key}» {len(b["cat"][key])}: должно быть поровну')
    if errors:
        sys.exit('ОШИБКИ, сборка остановлена:\n' + '\n'.join(errors[:30]))
    for name, js in out.items():
        (R / 'data' / f'{name}.js').write_text(js, encoding='utf-8')
    files = sorted(p for d in ('assets', 'css', 'data', 'js') for p in (R / d).rglob('*') if p.is_file())
    files += [R / 'index.html', R / 'manifest.webmanifest']
    ver = hashlib.md5(b''.join(p.read_bytes() for p in files)).hexdigest()[:10]
    cache = json.dumps(['./'] + ['./' + p.relative_to(R).as_posix() for p in files])
    sw = (R / 'sw.js').read_text(encoding='utf-8')
    head = f"const V='fy-{ver}';const A={cache};"
    sw, n = re.subn(r"const V='fy-[0-9a-f]+';\s*const A=\[.*?\];", lambda m: head, sw, count=1, flags=re.S)
    if not n:
        sys.exit('sw.js: не найдена строка с версией')
    (R / 'sw.js').write_text(sw, encoding='utf-8')
    print('Готово, версия', ver)

if __name__ == '__main__':
    main()
