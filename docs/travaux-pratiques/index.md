# Travaux pratiques

Les sept travaux pratiques des consignes (`projets/campus-booking/pedagogie/consignes.md`), résolus dans l'ordre sur CampusBooking. Chaque page indique la consigne, la procédure suivie et le **résultat réellement observé** ; les comptes rendus écrits sont aussi archivés dans `projets/campus-booking/rendus/`.

## Règles rappelées par les consignes

Pas de réservation passée ; durée 30 à 180 minutes incluses ; pas de chevauchement (créneaux adjacents autorisés) ; participants entiers positifs au plus égaux à la capacité ; horaires 08:00–20:00 UTC dans la même journée ; annulation au moins une heure avant ; trois réservations actives maximum par utilisateur.

## Les TP

1. Explorer l'application et rédiger 15 cas (entrées, attendu, observé) — **ne pas corriger avant d'avoir reproduit le défaut**. → [TP1 — Exploration](tp1-exploration.md)
2. Compléter les tests unitaires (bornes, valeurs invalides, créneaux adjacents) et corriger les défauts révélés. → [TP2 — Tests unitaires](tp2-tests-unitaires.md)
3. Tester le service isolé (repository simulé, horloge fixe) et démontrer le cycle Red-Green-Refactor sur la limite de trois réservations, en retirant temporairement la règle dans une copie. → [TP3 — Service isolé](tp3-service-isole.md)
4. Tester sur base en mémoire (persistance, conflit) et les codes HTTP 201/400/404/409/204. → [TP4 — Intégration et API](tp4-integration-api.md)
5. Automatiser les scénarios de réservation, de conflit et d'annulation en Playwright (sélecteurs accessibles, pas d'attentes fixes). → [TP5 — Playwright](tp5-playwright.md)
6. Générer la couverture, repérer les branches non couvertes, ajouter des tests et introduire une mutation temporaire pour vérifier leur efficacité. → [TP6 — Couverture et mutation](tp6-couverture-mutation.md)
7. Revue en binôme, amélioration préservant le comportement, ESLint et pipeline. → [TP7 — Revue et pipeline](tp7-revue.md)

Les sept TP sont résolus et documentés dans les pages liées ci-dessus, dans l'ordre des consignes.
