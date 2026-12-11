# DevOps II : M1 SIGLIS (UPPA)

Repo de la asignatura DevOps II (Tests et qualité logicielle), organizado en tres pilares: `theorie/` (materiales originales UPPA, no reescribir), `projets/` (trabajos/proyectos, código real) y `docs/` (fuente MkDocs publicada, documentación derivada). Estilo inspirado en `~/Documents/SRDSI`. Nombres de carpeta propios en francés (slugs sin acentos); estándares `src`, `tests`, `public`, `docs`, `scripts` en inglés.

## Mapa

- `projets/campus-booking/` (único proyecto ejecutable): app CampusBooking (JS vanilla + Express 5 + SQLite integrado Node 22), tests, Docker. **Todos los comandos npm/docker desde ahí.** Su `.github/workflows/ci.yml` upstream se migró a la raíz: `.github/workflows/qualite.yml` (con `working-directory: projets/campus-booking`); no recrear CI anidada.
- `theorie/chapitre-1-tests-et-qualite-logicielle/` : PDF del capítulo 1. `projets/campus-booking/pedagogie/` : consignes TP + ficha S1.
- `docs/` : sitio MkDocs Material (`mkdocs.yml` raíz, `requirements.txt`): toda página nueva debe entrar en `nav` o `--strict` falla.
- Origen upstream del código: `git.univ-pau.fr:clouber1/campus-booking.git` commit `dd67f900f0a22adfbcf515392aa01c370a3221f2` (ver `NOTICE`; rama, licencia y PDFs del curso excluidos de la CC BY-NC-SA 4.0 propia en `LICENSE`).

## Proyecto CampusBooking

Sin build ni TypeScript: ESM, Node `>=22.13`. Flujo: `public/` → `src/app.js` (rutas/estáticos/errores HTTP) → `src/service.js` (`DomainError`, `clock` inyectable) → `src/repository.js` (SQL, transacciones, 3 salas) → SQLite; `src/validators.js` funciones puras. `src/server.js` ensambla (`DB_PATH||data/campus.sqlite`, `PORT||3000`), `src/reset.js` borra solo reservas.

Rutas: `GET /api/rooms`, `GET /api/bookings?user=…`, `POST /api/bookings` (201), `DELETE /api/bookings/:id?user=…` (204); 400/404/409/413 (JSON ≤16 kb).

## Defectos intencionales: reproducidos TP1, corregidos TP2

`pedagogie/consignes.md` exige: **no corregir antes de reproducir** y Red-Green-Refactor. Los tests upstream eran amorces (`it.todo`/`test.fixme`), no fallos. Los 4 defectos de bornes de `src/validators.js` (180 excluida, `participants == capacity` excluido, `overlaps` con `<=` rechazando adyacentes, `canCancel > 3600000` excluyendo exactamente 1 h) quedaron reproducidos en TP1 (`rendus/tp1-cas-exploratoires.md`, 15 cas) y **corregidos en TP2** con tests unitarios en rojo→verde: no reintroducir comparaciones estrictas en esas bornes. Las mutaciones/retiradas temporales de TP3 y TP6 se documentan pero **no se commitean**.

Reglas: sin pasado; 08:00–20:00 UTC mismo día; formato exacto `YYYY-MM-DDTHH:mm` UTC; máx. 3 activas/usuario («activa» = no cancelada y `end > now`); cancelar marca `cancelled=1`, conserva la fila. Sin auth real: solo datos ficticios, nunca exponer a Internet ni testear sobre la BD compartida.

## Comandos

Desde `projets/campus-booking/`:

```sh
npm ci && npm start        # localhost:3000, 3 salas auto, 0 reservas
npm run reset              # parar servidor antes; borra reservas, conserva salas
npm run lint
npm run test:unit          # tests/unit/
npm run test:integration   # SQLite :memory:
npm run test:api           # supertest + :memory:
npm run test:coverage      # v8, solo src/{validators,service,repository,app}.js → coverage/index.html
npm test                   # solo unit+integration+api (NO e2e)
npx vitest run --configLoader native tests/unit/validators.test.js   # un fichero
npx playwright install chromium && npm run test:e2e   # servidor propio puerto 3110, workers 1
```

CI raíz (orden): `npm ci → lint → test:coverage → playwright install --with-deps chromium → test:e2e`. Los scripts vitest llevan siempre `--configLoader native`. En tests nunca puerto 3000.

Docker/VM (en el proyecto): `cp .env.example .env` (`BIND_IP=127.0.0.1` por defecto) + `bash deploy.sh`; volumen `campus-data` persiste `/app/data/campus.sqlite`; reset = stop + `run --rm --no-deps … npm run reset` + up; `down -v` borra el volumen. Ver `DEPLOIEMENT.md`.

Docs (raíz): `python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && bash scripts/prepare_docs_assets.sh && .venv/bin/mkdocs serve` · verificación `.venv/bin/mkdocs build --strict`. Nunca editar `docs/assets/` (generado e ignorado, estilo SRDSI): el script copia los PDF de `theorie/`/`pedagogie/` a `docs/assets/pdf/` y renderiza las diapositivas con `pdftoppm` a `docs/assets/img/slides/`; las páginas de teoría enlazan con `#page=N` y botones `{ .md-button }`. Pages vía Actions (`.github/workflows/docs.yml` corre el script antes de construir; source debe ser GitHub Actions).

Informes LaTeX: plantilla vendorizada en `latex/` (texUPPA adaptada a pandoc: `artuppa.cls`+`UPPAheader`/`UPPAstyle`/`Ucolors`, logo couleur; ver `latex/README.md`, `thesuppa` descartada por incompatible con TeX Live 2026). Cada informe = carpeta con `informe.md` (YAML title/subtitle/author/date/lang, títulos numerados a mano como en SRDSI) + `img/` + `Makefile` (`TEXINPUTS` absoluto entrecomillado → `pandoc --pdf-engine=pdflatex -V documentclass=artuppa --toc`, sin `--number-sections`); se commitea el `informe.pdf`, nunca los auxiliares ni el `.tex` intermedio. Ejemplo compilado: `latex/exemples/rapport-campusbooking/`.

## Convenciones

Código, mensajes, tests y docs del curso en **francés**; mantenerlo. Sección Evaluation de Moodle vacía (confirmado 2026-12-11): no hay entrega formal de informe, los TP se evalúan sobre el trabajo en sesión; no hay binôme constituido, no inventar un nombre en el TP7. No commitear `.env`, `node_modules/`, `data/`, `coverage/`, `playwright-report/`, `.venv/`, `site/`. Orden de lectura: `projets/campus-booking/README.md` → `pedagogie/consignes.md` → `package.json` → el `src/*` responsable (ficha S1: qué capa testear). GitHub: repo público `KingJorjai/UPPA-DevOpsII`, rama `main`.
