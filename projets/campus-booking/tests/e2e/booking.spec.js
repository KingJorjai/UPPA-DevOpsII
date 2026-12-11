import {test,expect} from '@playwright/test';
test('affiche le formulaire',async({page})=>{await page.goto('/');await expect(page.getByRole('heading',{name:'Réserver une salle'})).toBeVisible();});
test.fixme('réserver une salle',async()=>{});
test.fixme('annuler une réservation',async()=>{});
test.fixme('refuser un conflit',async()=>{});
