import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import { createRepository } from '../../src/repository.js';
import { createService } from '../../src/service.js';
import { createApp } from '../../src/app.js';

const payload = (over = {}) => ({
  roomId: 1, user: 'alice', start: '2030-01-02T09:00', end: '2030-01-02T10:00', participants: 2, ...over,
});

describe('API Express (Supertest, SQLite en mémoire, horloge fixe)', () => {
  let repo, app;

  beforeEach(() => {
    repo = createRepository();
    app = createApp(createService(repo, () => Date.parse('2030-01-01T00:00Z')));
  });
  afterEach(() => repo.close());

  describe('GET /api/rooms', () => {
    it('renvoie les trois salles', async () => {
      const res = await request(app).get('/api/rooms');
      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(3);
    });
  });

  describe('POST /api/bookings', () => {
    it('crée une réservation valide (201)', async () => {
      const res = await request(app).post('/api/bookings').send(payload());
      expect(res.status).toBe(201);
      expect(res.body).toMatchObject({ roomId: 1, user: 'alice', participants: 2, cancelled: 0 });
    });

    it.each([
      { cas: 'durée trop courte', corps: payload({ start: '2030-01-03T09:00', end: '2030-01-03T09:10' }), attendu: 400 },
      { cas: 'créneau passé', corps: payload({ start: '2029-12-31T09:00', end: '2029-12-31T10:00' }), attendu: 400 },
      { cas: 'salle inconnue', corps: payload({ roomId: 99 }), attendu: 404 },
    ])('refuse $cas ($attendu)', async ({ corps, attendu }) => {
      const res = await request(app).post('/api/bookings').send(corps);
      expect(res.status).toBe(attendu);
    });

    it('refuse un chevauchement dans la même salle (409)', async () => {
      await request(app).post('/api/bookings').send(payload());
      const res = await request(app).post('/api/bookings')
        .send(payload({ user: 'bob', start: '2030-01-02T09:30', end: '2030-01-02T10:30' }));
      expect(res.status).toBe(409);
    });
  });

  describe('DELETE /api/bookings/:id', () => {
    it('renvoie 404 pour un autre utilisateur, puis 204 au propriétaire', async () => {
      const created = await request(app).post('/api/bookings').send(payload());
      const autre = await request(app).delete(`/api/bookings/${created.body.id}?user=bob`);
      expect(autre.status).toBe(404);
      const supprime = await request(app).delete(`/api/bookings/${created.body.id}?user=alice`);
      expect(supprime.status).toBe(204);
      const liste = await request(app).get('/api/bookings?user=alice');
      expect(liste.status).toBe(200);
      expect(liste.body).toHaveLength(1);
      expect(liste.body[0].cancelled).toBe(1);
    });
  });

  describe('erreurs de transport et de validation', () => {
    it('JSON invalide : 400 avec message', async () => {
      const res = await request(app).post('/api/bookings')
        .set('Content-Type', 'application/json').send('{');
      expect(res.status).toBe(400);
      expect(res.body.error).toBe('JSON invalide');
    });

    it('corps trop volumineux (> 16 kb) : 413', async () => {
      const res = await request(app).post('/api/bookings')
        .send(payload({ user: 'a'.repeat(20000) }));
      expect(res.status).toBe(413);
    });

    it('identifiant invalide en GET : 400', async () => {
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
  });
});
