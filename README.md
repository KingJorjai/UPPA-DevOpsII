<p align="center">
  <a href="https://kingjorjai.github.io/UPPA-DevOpsII/"><img alt="Documentation en ligne" src="https://img.shields.io/badge/Docs-en_ligne-3949ab?style=for-the-badge&logo=githubpages&logoColor=white"></a>
  <a href="https://github.com/KingJorjai/UPPA-DevOpsII/actions/workflows/qualite.yml"><img alt="Workflow qualité CampusBooking" src="https://img.shields.io/github/actions/workflow/status/KingJorjai/UPPA-DevOpsII/qualite.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white"></a>
  <a href="https://squidfunk.github.io/mkdocs-material/"><img alt="MkDocs Material" src="https://img.shields.io/badge/MkDocs-Material-526CFE?style=for-the-badge&logo=materialformkdocs&logoColor=white"></a>
  <a href="LICENSE"><img alt="Licence CC BY-NC-SA 4.0" src="https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey?style=for-the-badge&logo=creativecommons&logoColor=white"></a>
</p>

<h1 align="center">UPPA — DevOps II</h1>

<p align="center">
  Théorie, travaux pratiques résolus et documentation en ligne du cours
  <strong>DevOps II — Tests et qualité logicielle</strong>
  (Master 1 SIGLIS, Université de Pau et des Pays de l'Adour).
</p>

## Accès rapide

- **[Documentation en ligne](https://kingjorjai.github.io/UPPA-DevOpsII/)** : théorie, TP résolus et aide-mémoire, avec recherche.
- **[Projet CampusBooking](projets/campus-booking/)** : l'application des TP (Express + SQLite intégré à Node 22), ses tests et son déploiement Docker.
- **[Théorie](theorie/)** : les supports originaux du cours, archivés sans réécriture.
- **[Travaux pratiques](projets/campus-booking/pedagogie/consignes.md)** : les 7 TP des consignes, résolus dans l'ordre dans `docs/travaux-pratiques/` et `projets/campus-booking/rendus/`.

## Contenu du dépôt

- `theorie/` — supports originaux de l'UPPA (source de vérité).
- `projets/campus-booking/` — le projet des TP : code, tests, consignes, comptes rendus (`rendus/`), déploiement VM.
- `docs/` — source du site MkDocs publié (documentation dérivée).
- `latex/` — modèle de rapport LaTeX UPPA (classe `artuppa` vendorizada de texUPPA, adaptée à pandoc) et exemple compilé ; chaîne `informe.md → informe.pdf` comme en SRDSI.
- `mkdocs.yml`, `requirements.txt` — construction du site ; `.github/workflows/` — CI qualité et publication GitHub Pages.

## Développement local

Application :

```bash
cd projets/campus-booking
npm ci
npm start            # http://localhost:3000
npm run test:unit    # puis test:integration, test:api, test:coverage, test:e2e
```

Documentation :

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
bash scripts/prepare_docs_assets.sh   # PDFs et diapositives rendues dans docs/assets/ (généré, ignoré par git)
.venv/bin/mkdocs serve
.venv/bin/mkdocs build --strict
```

Le site est publié automatiquement sur GitHub Pages à chaque push sur `main` qui touche `docs/`.

## Licence et attribution

Le contenu propre de ce dépôt (documentation, comptes rendus, tests et corrections ajoutés) est distribué sous **CC BY-NC-SA 4.0** ; voir [LICENSE](LICENSE). Le code CampusBooking fourni par l'UPPA (dépôt d'origine `git.univ-pau.fr:clouber1/campus-booking.git`) et les supports de cours sont des matériaux tiers exclus de cette licence : voir [NOTICE](NOTICE).

CampusBooking fonctionne avec des identifiants fictifs et sans authentification réelle : n'utilise que des données fictives et n'expose pas le service sur Internet.

Réalisé par **Jorge Arévalo Fernández** (M1 SIGLIS, UPPA).
