// Fonctions pures de validation des créneaux (aucune entrée/sortie).
// Les bornes sont celles des consignes : 30–180 minutes incluses,
// participants au plus égaux à la capacité, intervalles semi-ouverts
// [début, fin[ (créneaux adjacents autorisés), annulation 1 h avant incluse.

export const durationMinutes = (start, end) => (end - start) / 60000;

export const isValidDuration = (minutes) =>
  minutes >= 30 && minutes <= 180;

export const canBook = (participants, capacity) =>
  Number.isInteger(participants) &&
  participants > 0 &&
  participants <= capacity;

export const overlaps = (aStart, aEnd, bStart, bEnd) =>
  aStart < bEnd && bStart < aEnd;

export function parseSlot(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return NaN;
  const ms = Date.parse(value + 'Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 16) === value ? ms : NaN;
}

export function withinHours(start, end) {
  const a = new Date(start).toISOString();
  const b = new Date(end).toISOString();
  return a.slice(0, 10) === b.slice(0, 10) &&
    a.slice(11, 16) >= '08:00' &&
    b.slice(11, 16) <= '20:00';
}

export const canCancel = (start, now) => start - now >= 3600000;
