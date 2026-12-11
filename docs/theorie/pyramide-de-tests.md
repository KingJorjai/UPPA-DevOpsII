# Pyramide de tests et périmètres

Source : chapitre 1 (pyramide de Martin Fowler) et fiche S1 de CampusBooking.

[:material-file-pdf-box: Support original : chapitre 1 (PDF)](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf){ .md-button }
[:material-file-pdf-box: Fiche S1 : architecture et périmètres (PDF)](../assets/pdf/fiche-s1-architecture-campusbooking.pdf#page=3){ .md-button }

## L'idée

La pyramide de tests de Martin Fowler répartit les tests en couches : beaucoup de tests unitaires rapides en base, moins de tests d'intégration, peu de tests de bout en bout coûteux au sommet. Chaque niveau observe le système sous un angle différent, pour une même réservation, le calcul de durée, l'écriture en base, le statut HTTP et l'affichage sont quatre observations distinctes.

![Diapositive originale : la pyramide des tests de Martin Fowler (Unit Tests en base, Service Tests au milieu, UI Tests au sommet)](../assets/img/slides/pyramide-de-tests.png){ width=80% }

*Diapositive originale : [chapitre 1, p. 13 : « La pyramide des tests : From: Martin Fowler »](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=13). Les « Service Tests » de la figure correspondent ici aux niveaux intégration et API.*

## Les quatre périmètres dans CampusBooking

| Périmètre | Point d'entrée et preuve attendue | Emplacement |
| --- | --- | --- |
| Unitaire | Appeler une fonction de `src/validators.js` et vérifier son retour. Pour le service isolé : dépôt simulé et horloge fixe | `tests/unit/` |
| Intégration | Appeler le service avec le dépôt SQLite en mémoire ; après une création, relire la réservation | `tests/integration/` |
| API | Appeler une route Express avec Supertest ; vérifier statut HTTP et corps de réponse | `tests/api/` |
| Bout en bout | Playwright remplit le formulaire dans un navigateur et vérifie l'affichage après actualisation | `tests/e2e/` |

## Choisir le bon périmètre

Repère d'abord **le fichier responsable du comportement**, puis choisis le niveau de test adapté :

- un calcul de bornes (durée, capacité, chevauchement) se teste en unitaire, sans base ni HTTP ;
- une règle dépendant de l'heure et de l'état des réservations se teste sur le service, avec `clock` injectée ;
- une persistance ou un conflit se vérifie contre SQLite en mémoire ;
- un code HTTP se vérifie à l'API ; un parcours utilisateur, en bout en bout.

## Ce que les TP demandent concrètement

Les consignes (`projets/campus-booking/pedagogie/consignes.md`) montent la pyramide dans l'ordre : cas exploratoires, tests unitaires des bornes, service isolé en Red-Green-Refactor, tests sur base en mémoire et codes HTTP, automatisation Playwright, puis couverture et mutation temporaire. Voir [Travaux pratiques](../travaux-pratiques/index.md).

Le support se termine par un exercice d'analyse de code « legacy » ([p. 14](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=14)) : identifier les 5 obstacles qui empêchent de tester une fonction en isolation. C'est le réflexe « quel fichier, quel périmètre » demandé par la fiche S1 ([p. 3](../assets/pdf/fiche-s1-architecture-campusbooking.pdf#page=3)).
