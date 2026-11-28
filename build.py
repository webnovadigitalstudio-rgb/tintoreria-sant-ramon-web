"""Genera index.html (català) i es/index.html (castellà) a partir de src/pagina.html.

Marques de la plantilla:
  [[text en català||texto en castellano]]   (pot ocupar diverses línies)
  {{R}}     prefix de ruta cap a l'arrel ('' a la pàgina CA, '../' a la ES)
  {{LANG}}  'ca' o 'es'
  {{ALT}}   enllaç a l'altra llengua
Ús: python build.py   (des de la carpeta de la web)
"""
import re
from pathlib import Path

ARREL = Path(__file__).resolve().parent
src = (ARREL / 'src' / 'pagina.html').read_text(encoding='utf-8')
PAR = re.compile(r'\[\[(.*?)\|\|(.*?)\]\]', re.S)

for lang, desti, r, alt in (('ca', ARREL / 'index.html', '', 'es/'), ('es', ARREL / 'es' / 'index.html', '../', '../')):
    html = PAR.sub(lambda m: m.group(1) if lang == 'ca' else m.group(2), src)
    html = html.replace('{{R}}', r).replace('{{LANG}}', lang).replace('{{ALT}}', alt)
    if '[[' in html or '||]]' in html:
        raise SystemExit(f'Marca sense tancar a la versió {lang}')
    desti.parent.mkdir(exist_ok=True)
    desti.write_text(html, encoding='utf-8', newline='\n')
    print('ok', desti.relative_to(ARREL))
