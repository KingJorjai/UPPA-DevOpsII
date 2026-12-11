# TP6 — Couverture et mutation temporaire

Consigne 6 de `pedagogie/consignes.md` : générer la couverture, repérer des branches non couvertes, ajouter des tests avec assertions pertinentes et introduire une mutation temporaire pour vérifier leur efficacité.

## Couverture avant ajouts (après TP4)

```text
All files      |   91.83 |    94.52 |   96.42 |   91.83 |
 app.js        |   69.23 |    85.71 |     100 |   69.23 | 16-23
 repository.js |     100 |      100 |   91.66 |     100 |
 service.js    |     100 |    91.66 |     100 |     100 | 10,16,18
 validators.js |     100 |      100 |     100 |     100 |
```

Branches/lignes non couvertes identifiées :

- `app.js:16-23` — tout le handler d'erreurs au-delà de `DomainError` : **413** (corps trop volumineux), **400** JSON invalide, **500** erreur interne (`console.error`).
- `repository.js` — la fonction `reset()` jamais appelée par les tests (91,66 % de fonctions).
- `service.js:10,16,18` — branches partielles : entrée non objet (`book(null)`/chaîne), `roomId` non entier, capacité refusée au niveau service unitaire.

## Tests ajoutés (assertions pertinentes, pas de simples appels)

| Test ajouté | Branche visée | Assertion clé |
| --- | --- | --- |
| API : JSON invalide (`send('{')`) | `err.status === 400` du handler | statut 400 **et** `body.error === 'JSON invalide'` |
| API : corps > 16 kb (`user` de 20 000 caractères) | `entity.too.large` | statut **413** |
| API : service qui lève une erreur non métier (stub) | branche 500 + `console.error` | statut 500 **et** corps `{ error: 'Erreur interne' }` (la trace dans la sortie du test est le log attendu du handler) |
| API : `GET /api/bookings?user=a b` | `validateUser` dans `list` | statut 400 |
| Intégration : `repo.reset()` après une réservation | fonction `reset` | 3 salles restantes, 0 réservation relue |
| Unitaire service : entrée `null`/`'x'`, `roomId: '1'`, 99 participants | branches des lignes 10, 16, 18 | 400 « Données invalides », 404 « Salle introuvable », 400 « Capacité invalide » |

## Couverture après ajouts

```text
All files      |     100 |      100 |     100 |     100 |
 app.js        |     100 |      100 |     100 |     100 |
 repository.js |     100 |      100 |     100 |     100 |
 service.js    |     100 |      100 |     100 |     100 |
 validators.js |     100 |      100 |     100 |     100 |
Tests  25 passed (25)
```

Rapport HTML régénérable avec `npm run test:coverage` → `coverage/index.html` (non versionné).

## Mutation temporaire (vérification de l'efficacité)

Mutation **relationnelle** sur `src/validators.js`, uniquement dans l'arbre de travail local puis **annulée** :

```diff
-export const overlaps = (aStart, aEnd, bStart, bEnd) => aStart < bEnd && bStart < aEnd;
+export const overlaps = (aStart, aEnd, bStart, bEnd) => aStart <= bEnd && bStart <= aEnd;
```

Résultat observé : `npm run test:unit` → `Tests 1 failed | 14 passed (15)`. Le seul échec est le test d'adjacence du TP2 (`overlaps(0, h, h, 2h)` attendu `false`, reçu `true`) : le mutant est **tué**, et par exactement le test écrit pour cette borne. La mutation est ensuite réverted (`git diff` sur `validators.js` vide, suite complète 25/25 verte) : elle ne fait pas partie du commit.

## Limite honnête

100 % de lignes/branches sur les 4 fichiers instrumentés ne prouve pas l'absence de défauts : la couverture mesure le code *exercé*, pas la qualité des assertions. C'est précisément pour cela que chaque test ajouté ci-dessus vérifie un statut **et** un corps/message, et que la mutation a été nécessaire pour démontrer que la borne d'adjacence est réellement verrouillée.
