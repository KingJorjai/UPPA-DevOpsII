# Déploiement VM — CampusBooking etudiant

## Prérequis
VM Linux, Docker Engine et plugin Docker Compose v2 récent (support de `up --wait`), unzip, accès à Docker Hub et au registre npm. Un utilisateur autorisé à utiliser Docker. Aucun Node.js à installer sur la VM.

## Démarrage
Depuis le dossier extrait :
```sh
cp .env.example .env
# Modifier .env si nécessaire
bash deploy.sh
```
Port par défaut : 3000. Accès local : http://127.0.0.1:3000.
Pour un accès distant sans exposer le service : depuis votre poste, `ssh -L 3000:127.0.0.1:3000 utilisateur@IP_VM`, puis ouvrir l’adresse locale ci-dessus.
Pour un accès direct depuis le réseau pédagogique, renseigner l’adresse IP privée de la VM dans BIND_IP et autoriser uniquement le réseau pédagogique dans le pare-feu. Ne pas publier sur Internet : aucune authentification réelle.

## Exploitation
```sh
docker compose ps
docker compose logs -f
docker compose down
```
Relancer avec `bash deploy.sh`. Les réservations persistent dans le volume nommé du projet Compose. Les deux dossiers ont des noms de projet distincts et des ports différents : ils peuvent cohabiter. Ne pas leur donner le même nom de projet Compose.

## Réinitialisation (efface toutes les réservations)
```sh
docker compose stop campusbooking
docker compose run --rm --no-deps campusbooking npm run reset
docker compose up -d --wait
```
`docker compose down -v` supprime définitivement le volume SQLite.

## Tests et développement
Les sources et tests figurent dans l’archive, mais l’image Docker de déploiement ne contient que les dépendances d’exécution et le code applicatif. Pour les TP, utiliser Node.js 22.13+ sur le poste étudiant et suivre README.md. Ne pas tester sur la base de démonstration partagée.

## Limites
Le premier build nécessite Internet. Les dépendances npm sont installées avec npm ci à partir du fichier package-lock.json. Les horaires sont en UTC. Utiliser uniquement des données fictives.
