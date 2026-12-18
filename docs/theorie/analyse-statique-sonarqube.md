# Analyse statique et dette technique : SonarQube

Source : page Moodle « SonarQube : outil de référence SAST » du cours DevOps II, résumée ici.

## Clean code et dette technique

Le clean code est un code compréhensible par n'importe quel développeur, même des mois après sa rédaction. Le code est lu environ dix fois plus souvent qu'il n'est écrit. Un code complexe ou désordonné crée de la **dette technique** : plus elle s'accumule, plus ajouter une fonctionnalité devient lent et coûteux. Un code confus cache aussi souvent des failles : la rigueur de structure (nommage, taille des fonctions) aide à repérer les anomalies logiques exploitables.

## Analyse statique contre analyse dynamique

- **Analyse dynamique** : il faut exécuter le programme (tests unitaires, tests d'intrusion). On observe le comportement en mémoire.
- **Analyse statique** : on analyse le code source sans l'exécuter. C'est ce que propose SonarQube. Il fonctionne comme un correcteur orthographique et grammatical du code : il scanne le texte à la recherche de motifs d'erreur, de violations de règles de codage ou de vulnérabilités potentielles, avant même la compilation.

## Quality Gate

La *Quality Gate* est le visa de sortie du logiciel. Objectif : garantir qu'aucun nouveau code ne dégrade la qualité globale. La règle du Go/No-Go est un ensemble de critères (pas de nouvelle vulnérabilité, couverture de tests > 80 %, pas de bug critique…) que le projet doit respecter. Dans une chaîne de tests automatisée : *Passed* (vert) autorise la fusion ou la mise en production, *Failed* (rouge) bloque le déploiement jusqu'à correction.

## SonarQube en pratique

1. **Niveau 1 : SonarLint ou SonarQube for IDE.** Un plugin d'IDE qui analyse le code en temps réel, comme un correcteur orthographique pendant l'écriture.
2. **Niveau 2 : analyse approfondie SAST** (*Static Application Security Testing*), via le serveur SonarQube.

Le serveur traque notamment :

| Indicateur | Signification |
| --- | --- |
| Bugs | Erreurs de logique qui vont causer un crash |
| Vulnérabilités | Failles de sécurité potentielles (ex. injection SQL) |
| Code Smells | Problèmes de maintenabilité : complexité, duplication, violations SOLID |
| Dette technique | Estimation du temps nécessaire pour corriger les défauts |
| Couverture | Pourcentage du code exercé par les tests |

Il produit des rapports avec l'emplacement des problèmes et des recommandations de correction.

## Dans ce dépôt

- Le projet CampusBooking est en JavaScript : l'outil d'analyse statique réellement branché sur le pipeline est **ESLint 9** (`npm run lint`, règles `no-unused-vars`, `no-undef`, `no-unreachable`), plus `mkdocs build --strict` pour la documentation.
- La couverture est mesurée par Vitest (v8), actuellement 100 % des quatre fichiers source instrumentés. Une Quality Gate SonarQube pourrait par exemple exiger couverture > 80 % et zéro vulnérabilité nouvelle : notre couverture la satisferait, mais l'analyse SAST complète (SonarLint ou serveur SonarQube avec jeton) n'a pas été exécutée ici : elle demande un serveur et des identifiants non fournis dans le cadre du dépôt.
- La dette technique est aussi traitée autrement dans le projet : les Nice-to-have (formats une-ligne) ont été nettoyés au TP7 sans changer le comportement.

## Références

- Blog du ministère de l'Education nationale, [article SonarQube](https://blog.apps.education.fr/articles/sonarqube-un-thermometre-pour-controler-la-qualite-du-code2025-01-16t161922228z) (cité par la page du cours).
- [SonarQube, documentation officielle](https://docs.sonarsource.com/sonarqube-server/) et [présentation du produit](https://www.sonarsource.com/products/sonarqube/).
