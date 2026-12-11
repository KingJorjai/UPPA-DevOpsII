# Architecture CampusBooking

Source : fiche S1 « CampusBooking — Architecture et arborescence » et code du dépôt `projets/campus-booking/`.

[:material-file-pdf-box: Fiche S1 originale (PDF)](../assets/pdf/fiche-s1-architecture-campusbooking.pdf){ .md-button }

## Du navigateur à SQLite

```mermaid
flowchart LR
    Nav["Navigateur<br/>public/"] --> API["API Express<br/>src/app.js"]
    API --> Svc["Service métier<br/>src/service.js"]
    Svc --> Repo["Dépôt SQLite<br/>src/repository.js"]
    Svc --> Val["Validateurs purs<br/>src/validators.js"]
    Repo --> DB[("SQLite")]
```

| Composant | Responsabilité |
| --- | --- |
| `public/index.html`, `style.css` | Le formulaire, les zones d'affichage et leur présentation |
| `public/app.js` | Filtre les salles selon l'effectif saisi, envoie les requêtes, affiche le résultat |
| `src/app.js` | Sert les fichiers publics, expose les routes HTTP, traduit les erreurs métier en réponses HTTP (dont 413 pour un corps > 16 kb) |
| `src/service.js` | Orchestre création, consultation et annulation ; vérifie les règles dépendant de l'heure et de l'état des réservations ; `DomainError` porte le statut HTTP |
| `src/validators.js` | Fonctions pures : durée, capacité, chevauchement, horaires, annulation, parsing des créneaux |
| `src/repository.js` | Crée les tables `rooms`/`bookings`, initialise les 3 salles, encapsule SQL et transactions (`BEGIN IMMEDIATE`) |

`src/server.js` assemble le tout (`DB_PATH` ou `data/campus.sqlite`, port `PORT` ou 3000) ; `src/reset.js` efface les réservations et conserve les salles. L'[arborescence complète est détaillée page 2 de la fiche S1](../assets/pdf/fiche-s1-architecture-campusbooking.pdf#page=2).

![Page 1 de la fiche S1 originale : du navigateur à SQLite, tableau des composants et création d'une réservation](../assets/img/slides/fiche-s1-architecture.png){ width=90% }

*Page originale — [fiche S1, p. 1](../assets/pdf/fiche-s1-architecture-campusbooking.pdf#page=1). Cliquer pour agrandir.*

## Suivre une création de réservation

1. Le navigateur envoie `POST /api/bookings` (salle, identifiant, effectif, dates en UTC).
2. La route appelle le service, qui vérifie le créneau, consulte la salle et les réservations existantes, puis demande l'insertion si les règles sont satisfaites.
3. Le dépôt écrit dans SQLite ; l'API renvoie **201**. Le navigateur recharge la liste avec `GET /api/bookings?user=…`.

## Routes

| Route | Rôle |
| --- | --- |
| `GET /api/rooms` | Lire les salles et leurs capacités |
| `GET /api/bookings?user=…` | Lire les réservations de l'identifiant fourni |
| `POST /api/bookings` | Demander une création — 201 en cas de succès |
| `DELETE /api/bookings/:id?user=…` | Demander une annulation — 204 ; la ligne est conservée et marquée annulée |

Les routes et la correspondance « quel fichier ouvrir pour quel test » sont sur la [page 3 de la fiche S1](../assets/pdf/fiche-s1-architecture-campusbooking.pdf#page=3).
