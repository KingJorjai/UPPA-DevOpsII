# TP3 — Service isolé et Red-Green-Refactor

**Consigne 3** : tester un service isolé par un repository simulé et une horloge fixe ; démontrer le cycle Red-Green-Refactor sur la limite de trois réservations en retirant temporairement la règle dans une copie.

## Procédure

`tests/unit/service.test.js` remplace l'ancien `it.todo` par 6 tests : un **faux repository** en mémoire implémente l'interface exacte de `src/repository.js` (aucune base, aucun HTTP), et l'horloge est injectée avec un `now` mutable — ce qui permet de tester l'annulation à exactement 1 h avant le début.

Couverture du périmètre : création valide, salle inconnue (404), identifiant invalide (400), limite de 3 actives (409), conflit même salle (409), annulation trop tardive puis acceptée à 1 h pile, annulation par un autre utilisateur (404).

## Red-Green-Refactor démontré sur la limite de 3

Dans une **copie temporaire** du projet (supprimée après coup, jamais committée), la règle `activeForUser(...).length >= 3 → 409` est retirée de `src/service.js` :

- **Red** : `Tests 1 failed | 13 passed (14)` — seul le test de la limite échoue (`expected undefined to be an instance of DomainError`) : la 4ᵉ réservation passe au lieu de lever 409.
- **Green** : la ligne est remise → `Tests 14 passed (14)`.
- **Refactor** : aucun — la règle tient en une ligne lisible, verrouillée par le test.

## Résultats

```text
npm run test:unit → Tests 14 passed (14)   (validators + service isolé)
```

Compte rendu complet : [`projets/campus-booking/rendus/tp3-red-green-refactor.md`](https://github.com/KingJorjai/UPPA-DevOpsII/blob/main/projets/campus-booking/rendus/tp3-red-green-refactor.md). Le code du dépôt n'a pas été modifié par l'expérience : seule la copie temporaire a été mutée.
