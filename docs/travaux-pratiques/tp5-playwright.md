# TP5 — Scénarios Playwright (réservation, conflit, annulation)

**Consigne 5** : automatiser les scénarios de réservation, de conflit et d'annulation, avec les sélecteurs accessibles et en évitant les attentes fixes.

## Procédure

Les trois `test.fixme` de `tests/e2e/booking.spec.js` sont remplacés par des scénarios réels (le test « affiche le formulaire » fourni est conservé). Le serveur de test est celui de `tests/e2e/server.js` (SQLite en mémoire, port **3110**, `workers: 1`) démarré par `playwright.config.js` — jamais le serveur de développement sur 3000.

- **Sélecteurs accessibles uniquement** : `getByLabel` sur les libellés du formulaire (« Identifiant », « Début (UTC) », « Fin (UTC) », « Participants », « Salle »), `getByRole('button', { name: 'Réserver' })`, `getByRole('status')` pour le message de résultat, et le bouton « Annuler » dans la ligne de la réservation.
- **Aucune attente fixe** : pas de `waitForTimeout` ; toutes les vérifications sont des assertions Playwright auto-attendantes (`toHaveText`, `toContainText`, `toHaveCount`) sur le statut ou la liste.
- **Dates dynamiques** : chaque scénario calcule son propre créneau futur (lendemain, +2 j, +3 j à 10:00 UTC, 60 min) pour rester indépendant de la date d'exécution et des autres scénarios.

## Scénarios

| Scénario | Étapes | Vérification |
| --- | --- | --- |
| Réserver une salle | Remplir le formulaire (salle Ada Lovelace, 2 participants), cliquer « Réserver » | Statut « Réservation confirmée » ; la ligne du créneau apparaît « active » dans « Mes réservations » |
| Refuser un conflit | Créer un créneau, puis soumettre le même créneau avec un autre identifiant | Statut « Créneau occupé » ; une seule ligne pour ce créneau |
| Annuler une réservation | Créer, cliquer « Annuler » dans sa ligne | Statut « Réservation annulée » ; la ligne passe en « annulée » et le bouton disparaît |

## Résultat observé

- **En local** : l'installation du navigateur (`npx playwright install chromium`) a été interrompue après environ 15 minutes de téléchargement sans progression (réseau local lent) ; elle n'a donc pas pu être rejouée sur ce poste.
- **Dans le pipeline** (GitHub Actions, `ubuntu-24.04`, run `48810770510`) : `npm run test:e2e` **succès**, dans un job complet de 35 s (`npm ci` → lint → couverture → installation Chromium `--with-deps` → e2e). C'est la preuve exécutée des trois scénarios.

```bash
npx playwright install chromium   # une fois, sur le poste
npm run test:e2e                  # 4 tests : formulaire + 3 scénarios
```
