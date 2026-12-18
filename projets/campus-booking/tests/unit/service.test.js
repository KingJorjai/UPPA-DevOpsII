import { describe, it, expect, beforeEach } from 'vitest';
import { createService, validateUser, DomainError } from '../../src/service.js';

// Repository simulé : même interface que src/repository.js, aucune base réelle.
function createFakeRepository() {
  const rooms = [
    { id: 1, name: 'Ada Lovelace', capacity: 8 },
    { id: 2, name: 'Alan Turing', capacity: 12 },
  ];
  const bookings = [];
  let seq = 0;
  return {
    bookings,
    rooms: () => rooms,
    room: (id) => rooms.find((r) => r.id === id) ?? null,
    transaction: (fn) => fn(),
    activeForUser: (user, now) => bookings.filter((b) => b.user === user && !b.cancelled && b.end > now),
    activeForRoom: (roomId) => bookings.filter((b) => b.roomId === roomId && !b.cancelled),
    insert: (b) => { const row = { id: ++seq, ...b, cancelled: 0 }; bookings.push(row); return row; },
    list: (user) => bookings.filter((b) => b.user === user),
    get: (id) => bookings.find((b) => b.id === id) ?? null,
    cancel: (id) => { bookings.find((b) => b.id === id).cancelled = 1; },
  };
}

const NOW = Date.parse('2030-01-01T00:00Z');
const resa = (over = {}) => ({
  roomId: 1, user: 'alice', start: '2030-01-02T09:00', end: '2030-01-02T10:00', participants: 2, ...over,
});

describe('validateUser', () => {
  it('accepte un identifiant valide et le renvoie', () => {
    expect(validateUser('alice_1')).toBe('alice_1');
  });

  it('refuse un identifiant vide en levant DomainError', () => {
    expect(() => validateUser('')).toThrow(DomainError);
  });

  it('fournit un message explicite', () => {
    expect(() => validateUser('')).toThrow('Identifiant invalide');
  });
});

describe('service isolé (repository simulé, horloge fixe)', () => {
  let now, repo, service;

  beforeEach(() => {
    now = NOW;
    repo = createFakeRepository();
    service = createService(repo, () => now);
  });

  describe('création', () => {
    it('crée une réservation valide via le repository simulé', () => {
      const b = service.book(resa());
      expect(b.roomId).toBe(1);
      expect(b.user).toBe('alice');
      expect(b.start).toBe(Date.parse('2030-01-02T09:00Z'));
      expect(b.end).toBe(Date.parse('2030-01-02T10:00Z'));
      expect(service.list('alice')).toHaveLength(1);
    });

    it.each([
      { cas: 'salle inconnue', entree: resa({ roomId: 99 }), attendu: { status: 404, message: 'Salle introuvable' } },
      { cas: 'identifiant utilisateur invalide', entree: resa({ user: 'a b' }), attendu: { status: 400 } },
      { cas: 'entrée null', entree: null, attendu: { status: 400, message: 'Données invalides' } },
      { cas: 'entrée chaîne', entree: 'x', attendu: { status: 400, message: 'Données invalides' } },
      { cas: 'salle non entière', entree: resa({ roomId: '1' }), attendu: { status: 404, message: 'Salle introuvable' } },
      { cas: 'capacité dépassée', entree: resa({ participants: 99 }), attendu: { status: 400, message: 'Capacité invalide' } },
    ])('refuse $cas', ({ entree, attendu }) => {
      expect(() => service.book(entree)).toThrowError(expect.objectContaining(attendu));
    });
  });

  describe('règles dépendant de l\'état', () => {
    it('limite à trois réservations actives par utilisateur (409)', () => {
      service.book(resa({ start: '2030-01-02T09:00', end: '2030-01-02T09:30' }));
      service.book(resa({ start: '2030-01-02T11:00', end: '2030-01-02T11:30' }));
      service.book(resa({ start: '2030-01-02T13:00', end: '2030-01-02T13:30' }));
      let err;
      try { service.book(resa({ start: '2030-01-02T15:00', end: '2030-01-02T15:30' })); }
      catch (e) { err = e; }
      expect(err).toBeInstanceOf(DomainError);
      expect(err.status).toBe(409);
      expect(err.message).toBe('Limite de réservations atteinte');
    });

    it('refuse un créneau déjà occupé dans la même salle (409)', () => {
      service.book(resa());
      expect(() => service.book(resa({ user: 'bob', start: '2030-01-02T09:30', end: '2030-01-02T10:30' })))
        .toThrowError(expect.objectContaining({ status: 409 }));
    });
  });

  describe('annulation', () => {
    it('avec horloge fixe : trop tardive refusée, puis acceptée à exactement 1 h', () => {
      const b = service.book(resa({ start: '2030-01-02T10:00', end: '2030-01-02T11:00' }));
      now = b.start - 1800000;
      expect(() => service.cancel(b.id, 'alice'))
        .toThrowError(expect.objectContaining({ status: 409 }));
      now = b.start - 3600000;
      service.cancel(b.id, 'alice');
      expect(repo.get(b.id).cancelled).toBe(1);
    });

    it('par un autre utilisateur ou sur un identifiant absent : 404', () => {
      const b = service.book(resa());
      expect(() => service.cancel(b.id, 'bob'))
        .toThrowError(expect.objectContaining({ status: 404 }));
      expect(() => service.cancel(999, 'alice'))
        .toThrowError(expect.objectContaining({ status: 404 }));
    });
  });
});
