import { describe, it, expect } from 'vitest';
import { isValidDuration, canBook, overlaps, withinHours, canCancel, parseSlot, durationMinutes } from '../../src/validators.js';

const h = 3600000;
const t = (s) => Date.parse(s + 'Z');

describe('isValidDuration', () => {
  it('accepte 60 minutes', () => expect(isValidDuration(60)).toBe(true));

  it.each([
    [29, false],
    [30, true],
    [180, true],
    [181, false],
  ])('pour %i minutes, renvoie %s (bornes 30 et 180 incluses)', (minutes, attendu) => {
    expect(isValidDuration(minutes)).toBe(attendu);
  });
});

describe('canBook', () => {
  it.each([
    [1, 8, true],
    [8, 8, true],
    [9, 8, false],
    [0, 8, false],
    [-1, 8, false],
    [1.5, 8, false],
    ['2', 8, false],
  ])('participants %j pour une capacité de %i : %s', (participants, capacite, attendu) => {
    expect(canBook(participants, capacite)).toBe(attendu);
  });
});

describe('overlaps (intervalles semi-ouverts, adjacents autorisés)', () => {
  it.each([
    { cas: 'entièrement avant', a: [0, h], b: [2 * h, 3 * h], attendu: false },
    { cas: 'entièrement après', a: [2 * h, 3 * h], b: [0, h], attendu: false },
    { cas: 'adjacent, a finit quand b commence', a: [0, h], b: [h, 2 * h], attendu: false },
    { cas: 'adjacent, b finit quand a commence', a: [h, 2 * h], b: [0, h], attendu: false },
    { cas: 'décalé', a: [0, 2 * h], b: [h, 3 * h], attendu: true },
    { cas: 'englobé', a: [0, 3 * h], b: [h, 2 * h], attendu: true },
    { cas: 'identique', a: [0, h], b: [0, h], attendu: true },
  ])('$cas : $a contre $b donne $attendu', ({ a, b, attendu }) => {
    expect(overlaps(...a, ...b)).toBe(attendu);
  });
});

describe('withinHours (08:00–20:00 UTC, même jour)', () => {
  it.each([
    ['créneau complet 08:00–20:00', '2030-01-02T08:00', '2030-01-02T20:00', true],
    ['début avant 08:00', '2030-01-02T07:59', '2030-01-02T09:00', false],
    ['fin après 20:00', '2030-01-02T19:00', '2030-01-02T20:01', false],
    ['jours différents', '2030-01-02T19:00', '2030-01-03T09:00', false],
  ])('%s : %s → %s attendu %s', (_cas, debut, fin, attendu) => {
    expect(withinHours(t(debut), t(fin))).toBe(attendu);
  });
});

describe('canCancel (au moins une heure avant)', () => {
  it.each([
    [3599999, false],
    [3600000, true],
    [3600001, true],
  ])('à %i ms du début, annulation autorisée : %s', (delai, attendu) => {
    expect(canCancel(delai, 0)).toBe(attendu);
  });
});

describe('parseSlot', () => {
  it('interprète une date valide au format strict en UTC', () => {
    expect(parseSlot('2030-01-02T09:00')).toBe(Date.parse('2030-01-02T09:00Z'));
  });

  it.each([
    '2030-01-02T09:00Z',
    '2030-01-02T09:00:00',
    '2030-01-02',
    '2030-02-30T09:00',
    42,
  ])('rejette %j', (entree) => {
    expect(Number.isNaN(parseSlot(entree))).toBe(true);
  });
});

describe('durationMinutes', () => {
  it.each([
    [0, h, 60],
    [60000, 0, -1],
  ])('de %i à %i donne %i minutes', (debut, fin, attendu) => {
    expect(durationMinutes(debut, fin)).toBe(attendu);
  });
});
