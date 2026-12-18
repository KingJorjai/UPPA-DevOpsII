import { test, expect } from '@playwright/test';

const iso = (ms) => new Date(ms).toISOString().slice(0, 16);

// Créneau futur déterministe par décalage en jours (chaque test a le sien).
function slot(dayOffset) {
  const start = new Date();
  start.setUTCDate(start.getUTCDate() + dayOffset);
  start.setUTCHours(10, 0, 0, 0);
  return { start: iso(+start), end: iso(+start + 3600000) };
}

async function remplir(page, { user, ...dates }) {
  await page.getByLabel('Identifiant').fill(user);
  await page.getByLabel('Début (UTC)').fill(dates.start);
  await page.getByLabel('Fin (UTC)').fill(dates.end);
  await page.getByLabel('Participants').fill('2');
  await expect(page.getByLabel('Salle')).toContainText('Ada Lovelace');
  await page.getByLabel('Salle').selectOption({ label: 'Ada Lovelace' });
}

test.describe('CampusBooking (interface)', () => {
  test.describe('formulaire', () => {
    test('affiche le formulaire', async ({ page }) => {
      await page.goto('/');
      await expect(page.getByRole('heading', { name: 'Réserver une salle' })).toBeVisible();
    });
  });

  test.describe('réservations', () => {
    test('réserve une salle', async ({ page }) => {
      const dates = slot(1);
      await page.goto('/');
      await remplir(page, { user: 'e2e-resa', ...dates });
      await page.getByRole('button', { name: 'Réserver' }).click();
      await expect(page.getByRole('status')).toHaveText('Réservation confirmée');
      await expect(page.locator('#bookings li', { hasText: dates.start })).toContainText('active');
    });

    test('refuse un conflit', async ({ page }) => {
      const dates = slot(2);
      await page.goto('/');
      await remplir(page, { user: 'e2e-conf1', ...dates });
      await page.getByRole('button', { name: 'Réserver' }).click();
      await expect(page.getByRole('status')).toHaveText('Réservation confirmée');

      await remplir(page, { user: 'e2e-conf2', ...dates });
      await page.getByRole('button', { name: 'Réserver' }).click();
      await expect(page.getByRole('status')).toHaveText('Créneau occupé');
      await expect(page.locator('#bookings li', { hasText: dates.start })).toHaveCount(1);
    });

    test('annule une réservation', async ({ page }) => {
      const dates = slot(3);
      await page.goto('/');
      await remplir(page, { user: 'e2e-annul', ...dates });
      await page.getByRole('button', { name: 'Réserver' }).click();
      await expect(page.getByRole('status')).toHaveText('Réservation confirmée');

      const ligne = page.locator('#bookings li', { hasText: dates.start });
      await ligne.getByRole('button', { name: 'Annuler' }).click();
      await expect(page.getByRole('status')).toHaveText('Réservation annulée');
      await expect(ligne).toContainText('annulée');
      await expect(ligne.getByRole('button', { name: 'Annuler' })).toHaveCount(0);
    });
  });
});
