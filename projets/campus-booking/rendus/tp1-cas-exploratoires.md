# TP1 — Exploration : 15 cas (entrées, attendu, observé)

Consigne 1 de `pedagogie/consignes.md` : explorer l'application et rédiger 15 cas avec entrées, attendu, observé. **Aucun défaut n'est corrigé dans ce TP** : les écarts ci-dessous sont les défauts à reproduire par des tests dans le TP2 (cycle Red-Green-Refactor).

## Méthode

Cas exécutés directement contre le service (`createService`) avec un repository SQLite en mémoire (`createRepository()` sans chemin) et une **horloge fixe au 2030-01-01T00:00Z**, pour que « passé », « dans 1 h » etc. soient déterministes. Salle 1 = « Ada Lovelace », capacité 8. Les horaires sont en UTC, au format `YYYY-MM-DDTHH:mm`.

## Les 15 cas

| # | Entrée | Attendu (consignes) | Observé | Verdict |
| --- | --- | --- | --- | --- |
| 01 | `alice`, salle 1, 02-janv. 09:00→10:00, 2 participants | Réservation créée | Créée (`id 1`, `cancelled 0`) | ✅ conforme |
| 02 | `alice`, salle 1, 31-déc. 2029 09:00→10:00 (passé), 2 part. | Refus 400 (créneau passé) | `400 Créneau invalide ou passé` | ✅ conforme |
| 03 | `alice`, 09:00→09:29 (29 min), 2 part. | Refus 400 (durée < 30) | `400 Durée ou horaires invalides` | ✅ conforme |
| 04 | `alice`, 09:00→09:30 (borne basse, 30 min), 2 part. | Réservation créée | Créée | ✅ conforme |
| 05 | `alice`, 09:00→12:00 (borne haute, **180 min**) | Réservation créée (30–180 **incluses**) | `400 Durée ou horaires invalides` | ❌ **défaut** : `isValidDuration` utilise `< 180` au lieu de `<= 180` |
| 06 | `alice`, 09:00→12:01 (181 min), 2 part. | Refus 400 | `400 Durée ou horaires invalides` | ✅ conforme |
| 07 | `alice`, salle 1 (cap. 8), **8 participants**, 09:00→10:00 | Réservation créée (« au plus égaux à la capacité ») | `400 Capacité invalide` | ❌ **défaut** : `canBook` utilise `< capacity` au lieu de `<= capacity` |
| 08 | `alice`, salle 1 (cap. 8), 9 participants | Refus 400 | `400 Capacité invalide` | ✅ conforme |
| 09 | `alice`, salle 1, **0 participant** | Refus 400 | `400 Capacité invalide` | ✅ conforme |
| 10 | `bob`, salle 1, **10:00→11:00**, alors que `alice` occupe 09:00→10:00 dans la même salle | Réservation créée (créneaux **adjacents autorisés**, semi-ouverts) | `409 Créneau occupé` | ❌ **défaut** : `overlaps` compare avec `<=` des deux côtés au lieu de `<` (intervalle semi-ouvert) |
| 11 | `bob`, salle 1, 09:30→10:30 (chevauchement réel avec 09:00→10:00) | Refus 409 | `409 Créneau occupé` | ✅ conforme |
| 12 | Annulation d'une réservation du 02-janv. 10:00, horloge réglée **exactement 1 h avant** le début | Annulation acceptée (« au moins une heure avant ») | `409 Annulation trop tardive` | ❌ **défaut** : `canCancel` utilise `> 3600000` au lieu de `>= 3600000` |
| 13 | Même réservation, annulation à **1 h + 1 ms** avant le début | Annulation acceptée | Acceptée (`204` côté API) | ✅ conforme |
| 14 | Même réservation, annulation **30 min** avant le début | Refus 409 | `409 Annulation trop tardive` | ✅ conforme |
| 15 | `alice` crée 3 réservations actives (09:00, 10:00, 11:00, salle 1), puis une 4ᵉ à 12:00 | Refus 409 (3 actives maximum) | `409 Limite de réservations atteinte` | ✅ conforme |

## Synthèse

- **11 cas conformes**, **4 défauts de bornes** reproduits : cas 05 (durée 180), 07 (participants == capacité), 10 (créneaux adjacents), 12 (annulation à exactement 1 h). Tous les quatre sont des comparaisons strictes (`<` / `>`) appliquées à des bornes que les consignes déclarent incluses — le motif est homogène et se corrige dans `src/validators.js`.
- Le TP2 transforme ces cas en tests unitaires (rouge), corrige `validators.js`, puis relance (vert). Voir le compte rendu du TP2.
