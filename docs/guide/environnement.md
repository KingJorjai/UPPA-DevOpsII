# Environnement

## Poste de développement (TP)

- **Node.js 22.13+** (`engines` de `package.json`) et npm, avec accès au registre npm.
- SQLite est fourni par Node 22 lui-même (`node:sqlite`) : aucune base externe à installer.

```bash
cd projets/campus-booking
npm ci
npm start          # http://localhost:3000
```

Voir [Commandes](../aide-memoire/commandes.md) pour les tests, le reset et les cas particuliers.

## VM Linux (déploiement)

- Docker Engine + plugin Compose v2 récent (support de `up --wait`), `unzip`, accès à Docker Hub et au registre npm.
- **Aucun Node.js à installer sur la VM** : l'image part de `node:22-bookworm-slim`.
- Procédure complète : `projets/campus-booking/DEPLOIEMENT.md` (`cp .env.example .env` puis `bash deploy.sh`).

## Documentation (ce site)

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve
.venv/bin/mkdocs build --strict
```
