# Commandes

Toutes les commandes sont à lancer depuis `projets/campus-booking/`, sauf mention contraire.

## Application

```bash
npm ci            # installer les dépendances depuis le lockfile (Node 22.13+)
npm start         # http://localhost:3000 — 3 salles créées automatiquement, 0 réservation
npm run reset     # effacer les réservations (arrêter le serveur au préalable)
```

## Tests et qualité

```bash
npm run lint              # ESLint 9 (flat config)
npm run test:unit         # tests/unit/
npm run test:integration  # tests/integration/
npm run test:api          # tests/api/
npm run test:coverage     # Vitest + couverture v8 → coverage/index.html
npm test                  # unit + integration + api (e2e exclus, voir vitest.config.js)
npx playwright install chromium
npm run test:e2e          # serveur Playwright dédié sur le port 3110
```

Un seul fichier de test :

```bash
npx vitest run --configLoader native tests/unit/validators.test.js
```

!!! warning "Détails qui trompent"
    Les scripts Vitest portent toujours `--configLoader native` : ne pas le retirer. Les tests n'utilisent jamais le port 3000 ni la base locale : intégration/API tournent sur SQLite `:memory:`, Playwright démarre son propre serveur sur le port **3110**.

## Docker / VM

```bash
cp .env.example .env      # BIND_IP=127.0.0.1, HOST_PORT=3000 par défaut (local uniquement)
bash deploy.sh            # docker compose up -d --build --wait
docker compose ps
docker compose logs -f
docker compose down       # -v supprime définitivement le volume SQLite
```

Reset sous Docker : arrêter le service, `docker compose run --rm --no-deps campusbooking npm run reset`, puis `docker compose up -d --wait`.

## Documentation (racine du dépôt)

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
bash scripts/prepare_docs_assets.sh   # copies des PDFs et rendus des diapositives dans docs/assets/
.venv/bin/mkdocs serve
.venv/bin/mkdocs build --strict
```

`docs/assets/` est généré et ignoré par git (comme SRDSI) : ne jamais l'éditer à la main, régénérer avec le script. Sans cette étape, les liens vers les PDFs et les images de diapositives cassent le build strict.

## Rapports LaTeX (pandoc + pdflatex requis)

```bash
cd latex/exemples/rapport-campusbooking
make informe        # informe.md → informe.pdf (classe artuppa, dossier latex/ central)
make clean          # auxiliaires LaTeX (jamais commités)
```

Chaque rapport est un dossier `informe.md` + `img/` + `Makefile`, comme en SRDSI. Voir [Modèle de rapport](../guide/modele-rapport.md).
