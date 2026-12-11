# TP1 : Exploration et 15 cas

**Consigne 1** (`pedagogie/consignes.md`) : explorer l'application et rédiger 15 cas avec entrées, attendu, observé. Ne pas corriger avant d'avoir reproduit le défaut.

## Procédure

Cas exécutés contre le service avec un repository SQLite **en mémoire** et une **horloge fixe** (`2030-01-01T00:00Z`), salle 1 (capacité 8) : ainsi « passé », « à exactement 1 h » et les bornes de durée sont déterministes.

## Résultats observés (réels)

- **11 cas conformes** aux consignes : nominal, créneau passé refusé, durées 29 et 181 min refusées, borne basse 30 min acceptée, capacités 0 et 9 refusées, chevauchement réel refusé (409), annulation à 1 h + 1 ms acceptée et à 30 min refusée (409), 4ᵉ réservation active refusée (409).
- **4 défauts de bornes reproduits**, tous dans `src/validators.js` :
  - durée **180 min refusée** alors que les consignes demandent 30–180 *incluses* (`< 180` au lieu de `<= 180`) ;
  - **participants == capacité refusés** alors que « au plus égaux à la capacité » (`< capacity` au lieu de `<=`) ;
  - créneau **adjacent refusé** alors que les slots sont semi-ouverts `[début, fin[` (`<=` des deux côtés dans `overlaps`) ;
  - annulation **à exactement 1 h refusée** alors que « au moins une heure avant » (`> 3600000` au lieu de `>=`).

## Compte rendu

Le tableau complet des 15 cas (entrée, attendu, observé, verdict) est archivé dans le dépôt : [`projets/campus-booking/rendus/tp1-cas-exploratoires.md`](https://github.com/KingJorjai/UPPA-DevOpsII/blob/main/projets/campus-booking/rendus/tp1-cas-exploratoires.md).

Aucune correction dans ce TP : le TP2 transforme ces cas en tests unitaires (rouge), corrige `validators.js`, puis relance (vert).
