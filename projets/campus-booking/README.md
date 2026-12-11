# CampusBooking — version étudiant
Application pédagogique M1 : réservation de salles, JavaScript vanilla, Express et SQLite intégré à Node 22.

## Démarrage local
Prérequis Node.js 22.13+ et npm, accès au registre npm.
```sh
npm ci
npm start
```
Ouvrir http://localhost:3000. Les trois salles sont créées automatiquement. Les réservations sont initialement vides. `npm run reset` efface les réservations (arrêter le serveur au préalable). Les dates sont en UTC, par simplification pédagogique. Les identifiants sont fictifs : aucune authentification, aucun contrôle d'accès réel. Ne pas exposer sur Internet ni utiliser de données personnelles.

## VM Linux
Voir [DEPLOIEMENT.md](DEPLOIEMENT.md). Lancer `bash deploy.sh` depuis ce dossier. Port par défaut : 3000. Accès local uniquement par défaut ; configurer `.env` pour le réseau pédagogique.

## Tests et qualité
```sh
npm run test:unit
npm run test:integration
npm run test:api
npm run test:coverage
npx playwright install chromium
npm run test:e2e
npm run lint
```
Le rapport HTML de couverture est dans `coverage/index.html`. Les tests d'intégration/API utilisent SQLite en mémoire ; Playwright lance un serveur indépendant au port 3110. Sur Linux, `npx playwright install --with-deps chromium` peut nécessiter des droits supplémentaires. CI GitHub Actions fournie, à adapter aux outils de l'établissement.

## API
GET /api/rooms ; GET /api/bookings?user=alice ; POST /api/bookings (JSON roomId entier, user, start/end YYYY-MM-DDTHH:mm UTC, participants entier) ; DELETE /api/bookings/:id?user=alice. Codes 201, 204, 400, 404, 409 et 413. Les créneaux sont semi-ouverts [début, fin[. Une réservation active est non annulée et non terminée. Les réservations sont conservées après annulation.

Voir `pedagogie/consignes.md` pour les exercices. Les tests fournis sont des amorces, avec des TODO à compléter. Des défauts métier intentionnels sont à rechercher.
