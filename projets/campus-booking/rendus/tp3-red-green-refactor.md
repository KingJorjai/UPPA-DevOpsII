# TP3 — Service isolé (repository simulé, horloge fixe) et Red-Green-Refactor

Consigne 3 de `pedagogie/consignes.md` : tester un service isolé par un repository simulé et une horloge fixe ; démontrer le cycle Red-Green-Refactor sur la limite de trois réservations en retirant temporairement la règle dans une copie.

## Le test isolé

`tests/unit/service.test.js` (anciennement un seul `it.todo`) contient 6 tests. Le repository est un faux objet en mémoire qui implémente exactement l'interface utilisée par le service (`rooms`, `room`, `transaction`, `activeForUser`, `activeForRoom`, `insert`, `list`, `get`, `cancel`) — aucune base SQLite, aucun HTTP. L'horloge est injectée (`createService(repo, () => now)`) avec `now` mutable dans le test, ce qui permet de placer l'annulation exactement à 1 h avant le début.

Tests : création valide via le faux repository, salle inconnue (404), identifiant invalide (400), **limite de 3 réservations actives (409)**, conflit dans la même salle (409), annulation trop tardive puis acceptée à exactement 1 h, annulation par un autre utilisateur (404).

Résultat sur le code du dépôt : `Tests 14 passed (14)` pour `npm run test:unit` (validators + service).

## Démonstration Red-Green-Refactor sur la limite de 3 (copie temporaire)

Dans une **copie temporaire** du projet (hors dépôt, supprimée après l'exercice), la ligne de la règle est retirée de `src/service.js` :

```diff
-        if(repo.activeForUser(user,now).length>=3) fail(409,'Limite de réservations atteinte');
```

- **Red** — `npm run test:unit` sur la copie : `Tests 1 failed | 13 passed (14)`. Seul le test de la limite échoue : `expected undefined to be an instance of DomainError` (la 4ᵉ réservation passe au lieu de lever 409). Le test cible donc bien la règle, et rien d'autre ne dépend d'elle dans le périmètre unitaire.
- **Green** — la ligne est remise dans la copie : `Tests 14 passed (14)`.
- **Refactor** — aucun changement de comportement nécessaire : la correction est d'une ligne, lisible telle quelle, et le test qui la verrouille est déjà écrit. Le code du dépôt n'a jamais été touché par l'expérience : seule la copie temporaire a été mutée, puis supprimée.

## À retenir

Isoler le service derrière son repository et son horloge rend la règle « trois actives maximum » testable en quelques millisecondes, sans base ni serveur — exactement le rôle du niveau unitaire dans la pyramide de tests (fiche S1).
