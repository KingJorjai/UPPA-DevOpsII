import {beforeEach,afterEach,it,expect} from 'vitest';
import {createRepository} from '../../src/repository.js';
let repo;
beforeEach(()=>{repo=createRepository();});
afterEach(()=>repo.close());
it('contient trois salles',()=>expect(repo.rooms()).toHaveLength(3));
it.todo('persister une réservation et vérifier son contenu');
it.todo('tester conflit et annulation');
