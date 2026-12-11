import {mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {createRepository} from './repository.js';
const path=process.env.DB_PATH||'data/campus.sqlite';
mkdirSync(dirname(path),{recursive:true});
const repo=createRepository(path); repo.reset(); repo.close(); console.log('Réservations effacées.');
