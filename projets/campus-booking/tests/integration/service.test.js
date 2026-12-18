import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { createRepository } from '../../src/repository.js';
import { createService } from '../../src/service.js';

// Horloge fixe : toutes les réservations sont dans le futur par rapport au 2030-01-01.
const CLOCK = () => Date.parse('2030-01-01T00:00Z');
const resa = (over = {}) => ({
  roomId: 1, user: 'alice', start: '2030-01-02T09:00', end: '2030-01-02T10:00', participants: 2, ...over,
});

describe('service + repository SQLite en mémoire', () => {
  let repo;

  beforeEach(() => { repo = createRepository(); });
  afterEach(() => repo.close());

  it('initialise trois salles', () => {
    expect(repo.rooms()).toHaveLength(3);
    expect(repo.rooms().map((r) => [r.name, r.capacity])).toEqual([
      ['Ada Lovelace', 8], ['Alan Turing', 12], ['Grace Hopper', 4],
    ]);
  });

  it('persiste une réservation et vérifie son contenu en base', () => {
    const service = createService(repo, CLOCK);
    const created = service.book(resa());
    // Relecture directe en base (pas l'objet retourné) : c'est la preuve d'écriture.
    const stored = repo.get(created.id);
    expect(stored.roomId).toBe(1);
    expect(stored.user).toBe('alice');
    expect(stored.start).toBe(Date.parse('2030-01-02T09:00Z'));
    expect(stored.end).toBe(Date.parse('2030-01-02T10:00Z'));
    expect(stored.participants).toBe(2);
    expect(stored.cancelled).toBe(0);
    // Un nouveau service sur le même dépôt voit la même réservation.
    expect(createService(repo, CLOCK).list('alice')).toHaveLength(1);
  });

  it('refuse un chevauchement réel mais accepte un créneau adjacent', () => {
    const service = createService(repo, CLOCK);
    service.book(resa());
    expect(() => service.book(resa({ user: 'bob', start: '2030-01-02T09:30', end: '2030-01-02T10:30' })))
      .toThrowError(expect.objectContaining({ status: 409 }));
    const adjacent = service.book(resa({ user: 'bob', start: '2030-01-02T10:00', end: '2030-01-02T11:00' }));
    expect(repo.activeForRoom(1)).toHaveLength(2);
    expect(adjacent.id).toBeGreaterThan(0);
  });

  it('annule en conservant la ligne marquée annulée', () => {
    const service = createService(repo, CLOCK);
    const b = service.book(resa());
    service.cancel(b.id, 'alice');
    expect(repo.get(b.id).cancelled).toBe(1);
    expect(service.list('alice')).toHaveLength(1);
    expect(repo.activeForUser('alice', CLOCK())).toHaveLength(0);
    expect(repo.activeForRoom(1)).toHaveLength(0);
  });

  it('reset efface les réservations et conserve les salles', () => {
    const service = createService(repo, CLOCK);
    service.book(resa());
    repo.reset();
    expect(repo.rooms()).toHaveLength(3);
    expect(service.list('alice')).toHaveLength(0);
  });
});
