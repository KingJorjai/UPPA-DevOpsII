#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
command -v docker >/dev/null || { echo 'Docker est requis.' >&2; exit 1; }
docker compose version >/dev/null
if [[ ! -f .env ]]; then cp .env.example .env; fi
docker compose config --quiet
docker compose up -d --build --wait --wait-timeout 120
docker compose ps
echo 'CampusBooking est démarré. Vérifiez le port et l’adresse dans .env.'
