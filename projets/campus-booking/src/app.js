import express from 'express';
import {fileURLToPath} from 'node:url';
import {DomainError} from './service.js';
export function createApp(service) {
  const app=express();
  app.use(express.json({limit:'16kb'}));
  app.use(express.static(fileURLToPath(new URL('../public/',import.meta.url))));
  app.get('/api/rooms',(_req,res)=>res.json(service.rooms()));
  app.get('/api/bookings',(req,res)=>res.json(service.list(req.query.user)));
  app.post('/api/bookings',(req,res)=>res.status(201).json(service.book(req.body)));
  app.delete('/api/bookings/:id',(req,res)=>{service.cancel(Number(req.params.id),req.query.user);res.sendStatus(204);});
  app.use((err, _req, res, _next) => {
    if (err instanceof DomainError) {
      return res.status(err.status).json({ error: err.message });
    }
    if (err.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Corps de la requête trop volumineux' });
    }
    if (err.status === 400) {
      return res.status(400).json({ error: 'JSON invalide' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Erreur interne' });
  });
  return app;
}
