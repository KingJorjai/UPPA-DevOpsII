---
title: "Tests et qualité logicielle — synthèse des travaux pratiques CampusBooking"
subtitle: "UE DevOps II · Master 1 SIGLIS · Université de Pau et des Pays de l'Adour"
author:
  - Jorge Arévalo Fernández
date: "Décembre 2026"
lang: fr
header-includes: |
  \usepackage{float}
  \floatplacement{figure}{H}
---

# 1. Introduction

Ce rapport synthétise les sept travaux pratiques de l'unité d'enseignement **DevOps II — Tests et qualité logicielle** (Master 1 SIGLIS, UPPA), réalisés sur l'application pédagogique CampusBooking : réservation de salles en JavaScript vanilla, Express 5 et SQLite intégré à Node.js 22.

La démarche suit le cycle imposé par les consignes : explorer et reproduire avant de corriger, tester par périmètres (unitaires, intégration, API, bout en bout), vérifier l'efficacité des tests par la couverture et une mutation temporaire, puis relire en binôme. L'objectif du cours — comprendre les enjeux de la qualité logicielle et savoir mettre en œuvre les différents niveaux de tests — structure chaque étape.

# 2. Architecture et stratégie de tests

Le flux d'une réservation traverse quatre composants : le navigateur (`public/`) envoie `POST /api/bookings`, la route Express (`src/app.js`) délègue au service métier (`src/service.js`), qui vérifie les règles puis demande l'insertion au dépôt SQLite (`src/repository.js`) ; les fonctions pures de calcul vivent dans `src/validators.js`.

La stratégie de test épouse cette architecture, selon la pyramide de Martin Fowler rappelée au chapitre 1 du cours :

![Diapositive originale : la pyramide des tests (chapitre 1, p. 13)](img/pyramide-de-tests.png){ width=80% }

| Périmètre | Ce qui est observé | Emplacement |
| --- | --- | --- |
| Unitaire | Fonctions pures et service isolé (repository simulé, horloge fixe) | `tests/unit/` |
| Intégration | Service + SQLite en mémoire : persistance relue en base, conflits | `tests/integration/` |
| API | Routes Express via Supertest : statuts HTTP et corps de réponse | `tests/api/` |
| Bout en bout | Parcours navigateur Playwright : réservation, conflit, annulation | `tests/e2e/` |

# 3. Méthodologie

## 3.1. Explorer avant de corriger (TP1)

Quinze cas ont été exécutés contre le service avec une horloge fixe et une base en mémoire, donc déterministes. Onze cas étaient conformes aux consignes ; quatre défauts de bornes ont été reproduits : durée de 180 minutes refusée, participants égaux à la capacité refusés, créneaux adjacents refusés et annulation à exactement une heure refusée.

## 3.2. Rouge, vert, refactor (TP2 et TP3)

Chaque défaut a d'abord été transformé en test unitaire en échec — exactement quatre échecs, correspondant aux quatre défauts — puis corrigé par le changement minimal d'une comparaison dans `src/validators.js`. Le service a ensuite été testé isolément derrière un repository simulé ; retirer temporairement la règle « trois réservations actives maximum » dans une copie a fait échouer uniquement le test de cette règle, démontrant le cycle Red-Green-Refactor sans toucher au dépôt.

## 3.3. Persistance, HTTP et bout en bout (TP4 et TP5)

Les tests d'intégration relisent les réservations en base après écriture et vérifient que l'annulation conserve la ligne marquée annulée. Les tests API vérifient les codes 201, 400, 404, 409, 204 ainsi que les erreurs de transport 413 et 500. Les scénarios Playwright utilisent exclusivement des sélecteurs accessibles (libellés, rôles) et des assertions auto-attendantes, sans attente fixe.

# 4. Résultats

## 4.1. Défauts corrigés

| Borne (consignes) | Avant (TP1) | Après (TP2) |
| --- | --- | --- |
| Durée 30–180 minutes incluses | 180 refusée (`< 180`) | 180 acceptée (`<= 180`) |
| Participants au plus égaux à la capacité | `== capacité` refusé (`<`) | Accepté (`<=`) |
| Créneaux adjacents autorisés | Refusés (`<=` des deux côtés) | Acceptés (semi-ouvert `<`) |
| Annulation au moins 1 h avant | Exactement 1 h refusée (`>`) | Acceptée (`>=`) |

## 4.2. Couverture et mutation (TP6)

Après ajout de tests dirigés sur les branches non couvertes (handler d'erreurs 400/413/500, `reset()`, entrées invalides du service), la couverture des quatre fichiers instrumentés atteint 100 % de lignes et de branches, avec 25 tests Vitest verts. Une mutation temporaire de `overlaps` (retour à `<=`) a ensuite été tuée par le seul test d'adjacence écrit au TP2 — preuve que ce test verrouille réellement la borne — avant d'être annulée.

## 4.3. Revue et pipeline (TP7)

Une grille de revue a été établie (bornes explicites, assertions sur les corps de réponse, périmètres respectés, aucune mutation commitée) et une amélioration préservant le comportement a été appliquée : la réécriture lisible de `src/validators.js`, à mesures identiques (lint vert, 25 tests verts, couverture 100 %). Le pipeline complet — lint, couverture, installation Chromium, tests de bout en bout — est rejoué par la CI du dépôt à chaque commit.

# 5. Conclusion et limites

Les travaux pratiques montrent qu'une stratégie de tests par périmètres, construite sur des défauts d'abord reproduits puis verrouillés par des tests, transforme des règles métier floues à la lecture en bornes précises et vérifiées. Les limites restantes sont connues : la revue en binôme reste à signer par le partenaire (nom à compléter dans le compte rendu du TP7), les scénarios Playwright sont validés par le pipeline continu plutôt que sur le poste de développement, et la couverture à 100 % mesure le code exercé — pas l'absence de défauts, comme la mutation l'a rappelé.

# Références

- Université de Pau et des Pays de l'Adour, *Tests et qualité logicielle — Chapitre 1* (défaillances célèbres, pyramide de tests de Martin Fowler, modalités du cours).
- Université de Pau et des Pays de l'Adour, *Fiche S1 — CampusBooking : architecture et arborescence*.
- Consignes des travaux pratiques, `projets/campus-booking/pedagogie/consignes.md`, et comptes rendus `projets/campus-booking/rendus/`.
