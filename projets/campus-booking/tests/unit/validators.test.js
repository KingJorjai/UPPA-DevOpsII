import { it, expect } from 'vitest';
import { isValidDuration, canBook, overlaps, withinHours, canCancel, parseSlot, durationMinutes } from '../../src/validators.js';

it('accepte 60 minutes', () => expect(isValidDuration(60)).toBe(true));

it('durée : bornes 30 et 180 incluses (consignes)', () => {
  expect(isValidDuration(29)).toBe(false);
  expect(isValidDuration(30)).toBe(true);
  expect(isValidDuration(180)).toBe(true);
  expect(isValidDuration(181)).toBe(false);
});

it('capacité : participants entiers positifs au plus égaux à la capacité', () => {
  expect(canBook(1, 8)).toBe(true);
  expect(canBook(8, 8)).toBe(true);
  expect(canBook(9, 8)).toBe(false);
  expect(canBook(0, 8)).toBe(false);
  expect(canBook(-1, 8)).toBe(false);
  expect(canBook(1.5, 8)).toBe(false);
  expect(canBook('2', 8)).toBe(false);
});

it('chevauchement : créneaux adjacents autorisés (intervalles semi-ouverts)', () => {
  const h = 3600000;
  expect(overlaps(0, h, 2 * h, 3 * h)).toBe(false);
  expect(overlaps(2 * h, 3 * h, 0, h)).toBe(false);
  expect(overlaps(0, h, h, 2 * h)).toBe(false);
  expect(overlaps(h, 2 * h, 0, h)).toBe(false);
  expect(overlaps(0, 2 * h, h, 3 * h)).toBe(true);
  expect(overlaps(0, 3 * h, h, 2 * h)).toBe(true);
  expect(overlaps(0, h, 0, h)).toBe(true);
});

it('horaires : 08:00–20:00 UTC le même jour uniquement', () => {
  const t = (s) => Date.parse(s + 'Z');
  expect(withinHours(t('2030-01-02T08:00'), t('2030-01-02T20:00'))).toBe(true);
  expect(withinHours(t('2030-01-02T07:59'), t('2030-01-02T09:00'))).toBe(false);
  expect(withinHours(t('2030-01-02T19:00'), t('2030-01-02T20:01'))).toBe(false);
  expect(withinHours(t('2030-01-02T19:00'), t('2030-01-03T09:00'))).toBe(false);
});

it('annulation : au moins une heure avant, exactement 1 h comprise', () => {
  expect(canCancel(3600000, 0)).toBe(true);
  expect(canCancel(3600001, 0)).toBe(true);
  expect(canCancel(3599999, 0)).toBe(false);
});

it('parseSlot : format strict YYYY-MM-DDTHH:mm interprété en UTC', () => {
  expect(parseSlot('2030-01-02T09:00')).toBe(Date.parse('2030-01-02T09:00Z'));
  expect(Number.isNaN(parseSlot('2030-01-02T09:00Z'))).toBe(true);
  expect(Number.isNaN(parseSlot('2030-01-02T09:00:00'))).toBe(true);
  expect(Number.isNaN(parseSlot('2030-01-02'))).toBe(true);
  expect(Number.isNaN(parseSlot('2030-02-30T09:00'))).toBe(true);
  expect(Number.isNaN(parseSlot(42))).toBe(true);
});

it('durationMinutes convertit en minutes', () => {
  expect(durationMinutes(0, 3600000)).toBe(60);
  expect(durationMinutes(60000, 0)).toBe(-1);
});
