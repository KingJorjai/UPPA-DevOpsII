import { describe, it, expect } from 'vitest';
import { isValidDuration, canBook, overlaps, withinHours, canCancel, parseSlot, durationMinutes } from '../../src/validators.js';

const h = 3600000;
const t = (s) => Date.parse(s + 'Z');
// Minutes depuis minuit : même unité pour toutes les bornes de chevauchement.
const hm = (s) => { const [hh, mm] = s.split(':').map(Number); return (hh * 60 + mm) * 60000; };

describe('isValidDuration', () => {
  it('accepte 60 minutes', () => expect(isValidDuration(60)).toBe(true));

  it.each([
    [15, false],
    [29, false],
    [30, true],
    [31, true],
    [90, true],
    [179, true],
    [180, true],
    [181, false],
  ])('pour %i minutes, renvoie %s (bornes 30 et 180 incluses)', (minutes, attendu) => {
    expect(isValidDuration(minutes)).toBe(attendu);
  });
});

describe('canBook', () => {
  it('accepte exactement 8 participants pour 8 places', () => {
    // Arrange
    const participants = 8;
    const capacite = 8;
    // Act
    const accepte = canBook(participants, capacite);
    // Assert
    expect(accepte).toBe(true);
  });

  it.each([
    [5, 8, true],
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

describe('overlaps : exercice du support S03 (créneau 10:00–12:00 réservé)', () => {
  it.each([
    { cas: '08:00–09:00', debut: '08:00', fin: '09:00', attendu: false },
    { cas: '09:00–10:00', debut: '09:00', fin: '10:00', attendu: false },
    { cas: '09:00–11:00', debut: '09:00', fin: '11:00', attendu: true },
    { cas: '10:00–12:00', debut: '10:00', fin: '12:00', attendu: true },
    { cas: '10:30–11:30', debut: '10:30', fin: '11:30', attendu: true },
    { cas: '11:00–13:00', debut: '11:00', fin: '13:00', attendu: true },
    { cas: '12:00–13:00', debut: '12:00', fin: '13:00', attendu: false },
    { cas: '13:00–14:00', debut: '13:00', fin: '14:00', attendu: false },
    { cas: '09:00–13:00', debut: '09:00', fin: '13:00', attendu: true },
  ])('$cas contre 10:00–12:00 : chevauchement $attendu', ({ debut, fin, attendu }) => {
    expect(overlaps(hm(debut), hm(fin), hm('10:00'), hm('12:00'))).toBe(attendu);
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
    [59, false],
    [60, true],
    [61, true],
  ])('%i minutes restantes : annulation autorisée %s', (minutes, attendu) => {
    expect(canCancel(minutes * 60000, 0)).toBe(attendu);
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
