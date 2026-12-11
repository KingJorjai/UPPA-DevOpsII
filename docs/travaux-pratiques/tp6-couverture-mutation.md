# TP6 — Couverture et mutation

**Consigne 6** : générer la couverture, repérer les branches non couvertes, ajouter des tests avec assertions pertinentes et introduire une mutation temporaire pour vérifier leur efficacité.

## Avant : 91,83 % de lignes

Branches non couvertes repérées dans `npm run test:coverage` : le handler d'erreurs de `app.js` au-delà des erreurs métier (413, JSON invalide 400, 500), `repository.reset()` jamais appelé, et trois branches partielles de `service.js` (entrée non objet, `roomId` non entier, capacité refusée en unitaire). `validators.js` était déjà à 100 % depuis le TP2.

## Tests ajoutés

Chacun vérifie un statut **et** le corps/message, pas juste l'absence de crash : JSON invalide → 400 « JSON invalide » ; corps > 16 kb → 413 ; service qui lève une erreur non métier (stub) → 500 « Erreur interne » ; identifiant invalide en `GET` → 400 ; `reset()` conserve les 3 salles et vide les réservations ; entrée `null`/chaîne, `roomId` chaîne et 99 participants au service isolé.

## Après : 100 %

```text
All files | 100 % stmts · 100 % branch · 100 % funcs · 100 % lines
Tests 25 passed (25)
```

## Mutation temporaire

Mutation relationnelle sur `overlaps` (`<` → `<=`, l'ancien défaut du TP1) appliquée localement puis annulée : `npm run test:unit` → **1 failed | 14 passed**, seul le test d'adjacence du TP2 échoue — le mutant est tué par le test écrit pour cette borne. Après revert, la suite complète est verte et `git diff` sur `validators.js` est vide : la mutation n'est pas committée.

Compte rendu complet : [`projets/campus-booking/rendus/tp6-couverture-et-mutation.md`](https://github.com/KingJorjai/UPPA-DevOpsII/blob/main/projets/campus-booking/rendus/tp6-couverture-et-mutation.md). La couverture mesure le code exercé, pas l'absence de défauts : d'où les assertions sur les corps de réponse et la mutation de vérification.
