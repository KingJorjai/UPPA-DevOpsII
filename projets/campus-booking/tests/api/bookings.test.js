import { beforeEach, afterEach, it, expect } from 'vitest';
import request from 'supertest';
import { createRepository } from '../../src/repository.js';
import { createService } from '../../src/service.js';
import { createApp } from '../../src/app.js';

let repo, app;
beforeEach(() => { repo = createRepository(); app = createApp(createService(repo, () => Date.parse('2030-01-01T00:00Z'))); });
afterEach(() => repo.close());

const payload = (over = {}) => ({
  roomId: 1, user: 'alice', start: '2030-01-02T09:00', end: '2030-01-02T10:00', participants: 2, ...over,
});

it('GET salles', async () => {
  const res = await request(app).get('/api/rooms');
  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(3);
});

it('tester POST nominal et invalide', async () => {
  const ok = await request(app).post('/api/bookings').send(payload());
  expect(ok.status).toBe(201);
  expect(ok.body).toMatchObject({ roomId: 1, user: 'alice', participants: 2, cancelled: 0 });

  const tropCourte = await request(app).post('/api/bookings')
    .send(payload({ start: '2030-01-03T09:00', end: '2030-01-03T09:10' }));
  expect(tropCourte.status).toBe(400);

  const passee = await request(app).post('/api/bookings')
    .send(payload({ start: '2029-12-31T09:00', end: '2029-12-31T10:00' }));
  expect(passee.status).toBe(400);

  const salleInconnue = await request(app).post('/api/bookings').send(payload({ roomId: 99 }));
  expect(salleInconnue.status).toBe(404);
});

it('tester conflit et suppression', async () => {
  const created = await request(app).post('/api/bookings').send(payload());
  expect(created.status).toBe(201);

  const conflit = await request(app).post('/api/bookings')
    .send(payload({ user: 'bob', start: '2030-01-02T09:30', end: '2030-01-02T10:30' }));
  expect(conflit.status).toBe(409);

  const autreUtilisateur = await request(app).delete(`/api/bookings/${created.body.id}?user=bob`);
  expect(autreUtilisateur.status).toBe(404);

  const supprime = await request(app).delete(`/api/bookings/${created.body.id}?user=alice`);
  expect(supprime.status).toBe(204);

  const liste = await request(app).get('/api/bookings?user=alice');
  expect(liste.status).toBe(200);
  expect(liste.body).toHaveLength(1);
  expect(liste.body[0].cancelled).toBe(1);
});

it('erreurs de transport : JSON invalide (400) et corps trop volumineux (413)', async () => {
  const jsonInvalide = await request(app).post('/api/bookings')
    .set('Content-Type', 'application/json').send('{');
  expect(jsonInvalide.status).toBe(400);
  expect(jsonInvalide.body.error).toBe('JSON invalide');

  const tropGros = await request(app).post('/api/bookings')
    .send(payload({ user: 'a'.repeat(20000) }));
  expect(tropGros.status).toBe(413);
});

it('GET bookings avec identifiant invalide : 400', async () => {
  const res = await request(app).get('/api/bookings?user=a%20b');
  expect(res.status).toBe(400);
});

it('erreur interne (500) quand le service lève une erreur non métier', async () => {
  const boom = createApp({
    rooms() { throw new Error('boom simulé'); },
    list() {}, book() {}, cancel() {},
  });
  const res = await request(boom).get('/api/rooms');
  expect(res.status).toBe(500);
  expect(res.body).toEqual({ error: 'Erreur interne' });
});
