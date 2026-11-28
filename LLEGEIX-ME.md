# Tintoreria Sant Ramon · web de proposta

Web d'una pàgina en català (`/`) i castellà (`/es/`), feta el 28/11/2026 per ensenyar-la al negoci. Publicada amb GitHub Pages: https://webnovadigitalstudio-rgb.github.io/tintoreria-sant-ramon-web/

## Dades del negoci
Av. de Sant Ramon Nonat, 20, 08028. Tel. 93 269 25 57 (Google Maps); al Gremi surt el 93 449 33 83. lescorts.tintoreria@gmail.com. 4,8 a Google. Membre del Gremi de Tintorers i Bugaders de Barcelona (gtib.es). Empresa: Anadirca SL (la seva antiga web de Google, anadirca-sl.negocio.site, ja no existeix).

## D'on surt cada cosa
- Gremi: gtib.es/agremiados/160
- Google Maps: telèfon i horari de dissabte (9:00–13:30)
- Transport (metro, bus i Bicing): parades d'OpenStreetMap; els minuts a peu són aproximats (80 m per minut)

No s'ha inventat res: ni preus, ni horaris, ni opinions. El que falta surt a la web com a espai pendent o amb un enllaç per trucar.

## Pendent de confirmar amb el client
- [ ] Horari de dilluns a divendres (ara surt «Consulta-ho» amb enllaç al telèfon)
- [ ] Quin dels dos telèfons és el bo
- [ ] Llista de preus per peça: el formulari ja hi està preparat
- [ ] Confirmar la llista de peces que treballen (camises, abrics, edredons, cortines…)
- [ ] Fotos de la botiga (ara la web va sense fotos, amb il·lustració)
- [ ] Avís legal i privacitat
- [ ] La guia de símbols de l'etiqueta, els consells i el calendari per temporades són informació general: revisar-los amb la tintoreria

## Com editar-la
- El text és a `src/pagina.html`, amb les dues llengües juntes: `[[text en català||texto en castellano]]`.
- Després d'editar: `python build.py` genera `index.html` (català) i `es/index.html` (castellà).
- Commit + push a `main` i GitHub Pages la torna a publicar sola en un minut.
- `assets/base.css` i `assets/base.js` són la base comuna (menú, horari amb «obert ara», galeria, formularis).
- Té `noindex` fins que el client l'aprovi: treure `<meta name="robots" content="noindex">` de `src/pagina.html`.
