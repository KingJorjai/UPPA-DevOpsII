# TP2 — Tests unitaires et correction des défauts

**Consigne 2** : compléter les tests unitaires avec les bornes, valeurs invalides et créneaux adjacents ; corriger les défauts révélés et relancer.

## Procédure (TDD)

1. **Rouge** — `tests/unit/validators.test.js` complété (bornes de durée, capacité, chevauchement/adjacence, horaires, annulation, `parseSlot`) *avant* toute correction. Résultat observé :

```text
Tests  4 failed | 4 passed | 1 todo (9)
```

Les 4 échecs sont exactement les 4 défauts reproduits au TP1 : durée 180, participants == capacité, créneaux adjacents, annulation à exactement 1 h.

2. **Vert** — correction minimale de `src/validators.js` : `< 180` → `<= 180`, `< capacity` → `<= capacity`, `overlaps` en intervalles semi-ouverts (`<` des deux côtés), `> 3600000` → `>= 3600000` dans `canCancel`.

3. **Vérification** — relance complète :

```text
npm run lint   → OK
npm test       → Tests 10 passed | 5 todo (15)
```

Les 15 cas du TP1, réexécutés contre le service corrigé, donnent désormais tous le résultat attendu (180 min acceptées, 8 participants acceptés, créneau adjacent accepté, annulation à exactement 1 h acceptée ; les refus légitimes restent refusés).

## Fichiers

- `projets/campus-booking/tests/unit/validators.test.js` — les `it.todo` d'origine remplacés par 7 tests réels (le test « accepte 60 minutes » fourni est conservé).
- `projets/campus-booking/src/validators.js` — les 4 comparaisons de bornes corrigées, rien d'autre.

Le `it.todo` du service isolé reste pour le TP3.
