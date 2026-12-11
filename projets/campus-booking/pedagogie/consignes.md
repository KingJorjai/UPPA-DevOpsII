# Travaux pratiques — CampusBooking
Règles : pas de réservation passée ; durée 30 à 180 minutes incluses ; pas de chevauchement (créneaux adjacents autorisés) ; participants entiers positifs au plus égaux à la capacité ; horaires 08:00–20:00 UTC dans la même journée ; annulation au moins une heure avant ; trois réservations actives maximum par utilisateur.

1. Explorer l'application et rédiger 15 cas avec entrées, attendu, observé. Ne pas corriger avant d'avoir reproduit le défaut.
2. Compléter les tests unitaires avec les bornes, valeurs invalides et créneaux adjacents. Corriger les défauts révélés et relancer.
3. Tester un service isolé par un repository simulé et une horloge fixe. Démontrer le cycle Red-Green-Refactor sur la limite de trois réservations en retirant temporairement la règle dans une copie.
4. Écrire des tests sur une base en mémoire, vérifier la persistance et le conflit, puis tester les codes HTTP 201/400/404/409/204.
5. Automatiser les scénarios de réservation, conflit et annulation. Utiliser les sélecteurs accessibles et éviter les attentes fixes.
6. Générer la couverture, repérer des branches non couvertes, ajouter des tests avec assertions pertinentes et introduire une mutation temporaire pour vérifier leur efficacité.
7. Réaliser une revue en binôme et proposer une amélioration qui préserve le comportement. Exécuter ESLint et le pipeline.
