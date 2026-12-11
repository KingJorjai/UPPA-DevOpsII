import {it,expect} from 'vitest';
import {isValidDuration} from '../../src/validators.js';
it('accepte 60 minutes',()=>expect(isValidDuration(60)).toBe(true));
it.todo('tester les bornes de durée');
it.todo('tester la capacité et le chevauchement');
it.todo('tester les horaires et l’annulation');
