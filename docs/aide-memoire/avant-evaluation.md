# Avant l'évaluation : checklist

## Pipeline CampusBooking (dans cet ordre, comme la CI)

```bash
cd projets/campus-booking
npm ci
npm run lint
npm run test:coverage
npx playwright install --with-deps chromium   # CI uniquement ; en local : install chromium
npm run test:e2e
```

- [ ] ESLint sans erreur, tests unitaires/intégration/API verts, couverture générée.
- [ ] Playwright : réservation, conflit et annulation automatisés avec des sélecteurs accessibles.
- [ ] Aucun `it.todo`/`test.fixme` restant dans les périmètres demandés.
- [ ] Les défauts trouvés en TP1 ont été reproduits par un test avant correction.

## Documentation

- [ ] `mkdocs build --strict` passe depuis la racine du dépôt.
- [ ] Chaque page créée est ajoutée à `nav` dans `mkdocs.yml`.
- [ ] Les résultats documentés sont ceux réellement observés (pas de sorties simulées).

## Hygiène du dépôt

- [ ] Aucun `.env`, `node_modules/`, `data/`, `coverage/` ou artefact de test commité.
- [ ] Données fictives uniquement ; service jamais exposé sur Internet (aucune authentification réelle).
- [ ] Les PDF de cours restent dans `theorie/` et `pedagogie/`, hors licence du dépôt (voir `NOTICE`).
