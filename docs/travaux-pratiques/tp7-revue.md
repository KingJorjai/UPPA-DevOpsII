# TP7 — Revue en binôme, amélioration et pipeline

**Consigne 7** : réaliser une revue en binôme et proposer une amélioration qui préserve le comportement ; exécuter ESLint et le pipeline.

## Revue

La grille de revue (compte rendu complet dans `projets/campus-booking/rendus/tp7-revue-binome.md`) a vérifié : les 4 bornes des consignes explicites et testées, absence de `it.todo`/`test.fixme`, assertions sur les corps de réponse et pas seulement les statuts, chaque périmètre de test au bon niveau, aucune mutation temporaire commitée. Le nom du binôme reste **à compléter** dans le compte rendu — aucun avis n'est attribué à un partenaire sans son nom.

Point principal relevé en revue : les fichiers `src/` livrés en style une-ligne rendaient les comparaisons de bornes — le cœur des défauts TP1/TP2 — difficiles à relire.

## Amélioration implémentée (comportement préservé)

`src/validators.js` est réécrit en format lisible (une comparaison par ligne, bornes commentées au regard des consignes), exports et expressions inchangés. Mesures identiques avant/après :

```text
avant : lint OK · 25 passed (25) · couverture 100 %
après : lint OK · 25 passed (25) · couverture 100 %
```

Proposition suivante, non appliquée pour garder le diff limité à un fichier : appliquer le même dépliage à `service.js` puis `repository.js`, tests verts à chaque pas.

## Pipeline

```bash
cd projets/campus-booking
npm ci && npm run lint && npm run test:coverage
npx playwright install --with-deps chromium && npm run test:e2e
```

Le workflow **Qualité CampusBooking** (racine du dépôt) rejoue cette chaîne sur `ubuntu-24.04` — épinglé parce que Playwright 1.55.1 refuse `ubuntu-26.04` (`latest`) — et il est rejoué sur ce commit du TP7.
