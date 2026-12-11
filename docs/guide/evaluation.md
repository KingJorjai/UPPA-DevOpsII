# Évaluation

Source : support du chapitre 1 — « Évaluation : QCM et TP notés ».

- **QCM** sur la théorie (qualité logicielle, pyramide de tests, stratégie de tests).
- **TP notés** sur les consignes CampusBooking : exploration, tests unitaires, d'intégration, d'API et de bout en bout, couverture et revue.

## Le pipeline qui doit rester vert

Le workflow [Qualité CampusBooking](https://github.com/KingJorjai/UPPA-DevOpsII/blob/main/.github/workflows/qualite.yml) rejoue exactement la chaîne attendue, dans cet ordre :

```bash
npm ci
npm run lint
npm run test:coverage
npx playwright install --with-deps chromium
npm run test:e2e
```

Le détail des commandes et la checklist avant-rendu sont dans [Aide-mémoire](../aide-memoire/avant-evaluation.md).
