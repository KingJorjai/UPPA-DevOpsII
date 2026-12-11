# UPPA DevOps II — Documentation

Documentation du cours **DevOps II : Tests et qualité logicielle** (Master 1 SIGLIS, Université de Pau et des Pays de l'Adour). Elle réunit la théorie du chapitre 1, les travaux pratiques résolus sur l'application CampusBooking et les commandes utiles.

<div class="grid cards" markdown>

- :material-console: **Aide-mémoire des commandes**

    Toutes les commandes du cours (npm, Docker, MkDocs) et tests, regroupées par tâche.

    [:octicons-arrow-right-24: Aller à l'aide-mémoire](aide-memoire/commandes.md)

- :material-flask-outline: **Théorie — qualité logicielle**

    Pourquoi tester, le coût des défaillances, la dette technique et la pyramide de tests.

    [:octicons-arrow-right-24: Théorie](theorie/index.md)

- :material-lan: **Architecture CampusBooking**

    Du navigateur à SQLite : `public/` → `src/app.js` → `src/service.js` → `src/repository.js`.

    [:octicons-arrow-right-24: Architecture](theorie/architecture-campusbooking.md)

- :material-clipboard-check: **Travaux pratiques**

    Les sept TP des consignes, résolus dans l'ordre, avec les résultats réellement observés.

    [:octicons-arrow-right-24: Travaux pratiques](travaux-pratiques/index.md)

- :material-server: **Projet CampusBooking**

    Le code source versionné dans `projets/campus-booking/` : Express, SQLite intégré à Node 22, tests Vitest et Playwright, Docker.

    [:octicons-arrow-right-24: Code](ressources/code.md)

- :material-file-pdf-box: **PDF originaux**

    Supports de cours et fiches de TP de l'UPPA, archivés dans le dépôt.

    [:octicons-arrow-right-24: PDFs](ressources/pdfs.md)

</div>

## Comment utiliser cette documentation

- Utilise la **recherche** (`/` ou la loupe) pour retrouver un concept, un fichier ou un code HTTP.
- Chaque TP indique le **résultat réellement observé** lors de son exécution : les sorties ne sont pas simulées.
- Les pages de commandes incluent le **contexte minimal**, la syntaxe et un exemple copiable.

!!! info "Données fictives"
    CampusBooking n'a aucune authentification réelle : les identifiants sont fictifs. N'expose pas le service sur Internet et n'utilise que des données fictives.
