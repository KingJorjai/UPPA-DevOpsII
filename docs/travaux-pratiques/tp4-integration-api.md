# TP4 — Intégration (base en mémoire) et API

**Consigne 4** : écrire des tests sur une base en mémoire, vérifier la persistance et le conflit, puis tester les codes HTTP 201/400/404/409/204.

## Intégration — `tests/integration/service.test.js`

Le service est branché sur le vrai repository SQLite en mémoire (`createRepository()`), horloge fixe au 2030-01-01 :

- les 3 salles initiales (noms et capacités) ;
- **persistance** : après `service.book()`, relecture directe en base avec `repo.get(id)` — champs écrits vérifiés un à un, puis un nouveau service sur le même dépôt relit la réservation ;
- **conflit** : chevauchement réel dans la même salle refusé (409), créneau **adjacent accepté** et persisté (2 actives en base) ;
- **annulation** : la ligne reste en base avec `cancelled=1`, elle disparaît des actives (`activeForUser`, `activeForRoom`).

## API — `tests/api/bookings.test.js`

Routes Express exercées avec Supertest, horloge fixe injectée dans le service :

| Cas | Code vérifié |
| --- | --- |
| `POST /api/bookings` nominal | **201**, corps avec les champs créés |
| Durée trop courte (10 min) / créneau passé | **400** |
| Salle inconnue (`roomId 99`) | **404** |
| Second POST chevauchant la même salle | **409** |
| `DELETE /api/bookings/:id` par un autre utilisateur | **404** |
| `DELETE` par le propriétaire | **204**, puis `GET /api/bookings?user=alice` montre la ligne `cancelled: 1` |

## Résultats

```text
npm run test:integration → Tests 3 passed (3)
npm run test:api         → Tests 3 passed (3)
npm test                 → Tests 20 passed (20)   # plus aucun it.todo dans Vitest
```

Les `test.fixme` Playwright restants relèvent du TP5.
