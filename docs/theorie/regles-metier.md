# Règles métier de CampusBooking

Source : [`pedagogie/consignes.md`](https://github.com/KingJorjai/UPPA-DevOpsII/blob/main/projets/campus-booking/pedagogie/consignes.md) et [`README.md`](https://github.com/KingJorjai/UPPA-DevOpsII/blob/main/projets/campus-booking/README.md) du projet.

## Les règles des consignes

- Pas de réservation passée.
- Durée de **30 à 180 minutes incluses**.
- Pas de chevauchement ; les créneaux **adjacents sont autorisés** (créneaux semi-ouverts `[début, fin[`).
- Participants entiers strictement positifs et **au plus égaux à la capacité** de la salle.
- Horaires **08:00–20:00 UTC** dans la même journée.
- Annulation **au moins une heure avant** le début.
- **Trois réservations actives maximum** par utilisateur.

## Définitions à ne pas confondre

- Une réservation **active** est non annulée et non terminée (`end > now`).
- Annuler ne supprime pas la ligne : le dépôt la marque `cancelled=1` et la conserve ; elle réapparaît dans la liste de l'utilisateur avec le statut « annulée », sans bouton d'annulation.
- Les dates échangées avec l'API suivent exactement le format `YYYY-MM-DDTHH:mm` en UTC (simplification pédagogique assumée) ; `parseSlot` rejette les secondes, les zones explicites et les dates impossibles.

## Codes HTTP attendus

`201` création, `204` annulation, `400` données invalides, `404` salle ou réservation introuvable (y compris réservation d'un autre utilisateur), `409` conflit ou règle métier (limite de 3, créneau occupé, annulation trop tardive), `413` corps de requête trop volumineux.
