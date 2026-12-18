# TP2 : Tests unitaires et correction des défauts

**Consigne 2** : compléter les tests unitaires avec les bornes, valeurs invalides et créneaux adjacents ; corriger les défauts révélés et relancer.

## Procédure (TDD)

1. **Rouge** : `tests/unit/validators.test.js` complété (bornes de durée, capacité, chevauchement/adjacence, horaires, annulation, `parseSlot`) *avant* toute correction. Résultat observé :

```text
Tests  4 failed | 4 passed | 1 todo (9)
```

Les 4 échecs correspondent aux 4 défauts reproduits au TP1 : durée 180, participants == capacité, créneaux adjacents, annulation à exactement 1 h.

2. **Vert** : correction minimale de `src/validators.js` : `< 180` → `<= 180`, `< capacity` → `<= capacity`, `overlaps` en intervalles semi-ouverts (`<` des deux côtés), `> 3600000` → `>= 3600000` dans `canCancel`.

3. **Vérification** : relance complète :

```text
npm run lint   → OK
npm test       → Tests 10 passed | 5 todo (15)
```

Les 15 cas du TP1, réexécutés contre le service corrigé, donnent désormais tous le résultat attendu (180 min acceptées, 8 participants acceptés, créneau adjacent accepté, annulation à exactement 1 h acceptée ; les refus légitimes restent refusés).

## Structure des tests (describe, it.each)

Les supports du cours insistent sur la lisibilité (C1.2 backend, chapitre 3 frontend, archivés dans `theorie/`) : `describe()` regroupe les tests d'une même unité, `it()` énonce le comportement attendu, `expect()` vérifie le résultat, `beforeEach()` remet l'environnement à zéro et `vi.fn()` remplace une dépendance. Les cas de bord et les cas d'erreur font partie du minimum attendu.

Les quatre niveaux de test de CampusBooking suivent désormais cette structure, et les tables de cas utilisent `it.each` de Vitest, qui rend chaque ligne visible séparément dans le rapport :

```js
it.each([
  [29, false],
  [30, true],
  [180, true],
  [181, false],
])('pour %i minutes, renvoie %s (bornes 30 et 180 incluses)', (minutes, attendu) => {
  expect(isValidDuration(minutes)).toBe(attendu);
});
```

Résultat observé après restructuration : `61 passed (61)`, soit 34 tests de validateurs, 11 du service isolé, 5 d'intégration et 11 d'API. Aucun comportement n'a changé, seules la structure et la lisibilité.

## Exercice de chevauchement (créneau 10:00–12:00 réservé)

Avec une réservation existante de 10:00 à 12:00, les créneaux demandés donnent, avec la règle semi-ouverte `[début, fin[` (`overlaps = aStart < bEnd && bStart < aEnd`) exécutée sur `src/validators.js` :

| Créneau demandé | Verdict | Raison |
| --- | --- | --- |
| 08:00–09:00 | accepté | entièrement avant |
| 09:00–10:00 | accepté | adjacent (fin == début) |
| 09:00–11:00 | refusé | commence avant, finit pendant |
| 10:00–12:00 | refusé | identique |
| 10:30–11:30 | refusé | inclus dans la réservation |
| 11:00–13:00 | refusé | commence pendant, finit après |
| 12:00–13:00 | accepté | adjacent (début == fin) |
| 13:00–14:00 | accepté | entièrement après |
| 09:00–13:00 | refusé | englobe la réservation |

Le cas 09:00–13:00 est celui qui illustre la règle : un simple test « le début demandé est dans la réservation » aurait laissé passer 09:00–11:00 et 11:00–13:00 ; la double inégalité compare les deux bornes dans les deux sens.

## Fichiers

- `projets/campus-booking/tests/unit/validators.test.js` : les `it.todo` d'origine remplacés par 7 tests réels (le test « accepte 60 minutes » fourni est conservé).
- `projets/campus-booking/src/validators.js` : les 4 comparaisons de bornes corrigées, rien d'autre.

Le `it.todo` du service isolé reste pour le TP3.
