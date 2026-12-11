# Code

## Application principale : CampusBooking

Code source dans [`projets/campus-booking/`](https://github.com/KingJorjai/UPPA-DevOpsII/tree/main/projets/campus-booking) : JavaScript vanilla, Express 5, SQLite intégré à Node 22 (`node:sqlite`), Vitest + Supertest + Playwright, ESLint 9, Docker Compose.

| Zone | Contenu |
| --- | --- |
| `projets/campus-booking/src/` | `server.js` (assemblage), `app.js` (routes HTTP), `service.js` (règles métier), `validators.js` (fonctions pures), `repository.js` (SQLite), `reset.js` |
| `projets/campus-booking/public/` | Formulaire et affichage servis par Express |
| `projets/campus-booking/tests/` | `unit/` · `integration/` · `api/` · `e2e/` |
| `projets/campus-booking/rendus/` | Comptes rendus écrits des TP (15 cas, Red-Green-Refactor, couverture/mutation, revue) |
| `projets/campus-booking/Dockerfile`, `compose.yml`, `deploy.sh`, `DEPLOIEMENT.md` | Déploiement VM |

Origine du code fourni : dépôt `git.univ-pau.fr:clouber1/campus-booking.git`, intégré au commit `dd67f900f0a22adfbcf515392aa01c370a3221f2` — voir `NOTICE` à la racine du dépôt pour l'attribution et la licence.

## Ce dépôt

- `theorie/` — supports originaux du cours (source de vérité, non réécrits).
- `projets/` — travaux et projets de l'unité d'enseignement (CampusBooking et futurs projets).
- `docs/` — source de ce site MkDocs (documentation dérivée et publiée).
