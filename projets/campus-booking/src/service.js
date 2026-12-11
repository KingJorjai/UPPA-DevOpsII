import {isValidDuration,canBook,overlaps,durationMinutes,parseSlot,withinHours,canCancel} from './validators.js';
export class DomainError extends Error { constructor(status,message){ super(message); this.status=status; } }
const fail = (status,message) => { throw new DomainError(status,message); };
export function validateUser(user) { if(typeof user !== 'string' || !/^[a-zA-Z0-9_-]{1,40}$/.test(user)) fail(400,'Identifiant invalide'); return user; }
export function createService(repo, clock = Date.now) {
  return {
    rooms: () => repo.rooms(),
    list: user => repo.list(validateUser(user)),
    book(input) {
      if (!input || typeof input !== 'object') fail(400,'Données invalides');
      const {roomId,participants} = input, user=validateUser(input.user);
      const start=parseSlot(input.start), end=parseSlot(input.end), now=clock();
      if (!Number.isFinite(start)||!Number.isFinite(end)||start<now) fail(400,'Créneau invalide ou passé');
      if (!isValidDuration(durationMinutes(start,end))||!withinHours(start,end)) fail(400,'Durée ou horaires invalides');
      return repo.transaction(() => {
        const room=Number.isInteger(roomId)?repo.room(roomId):null;
        if(!room) fail(404,'Salle introuvable');
        if(!canBook(participants,room.capacity)) fail(400,'Capacité invalide');
        if(repo.activeForUser(user,now).length>=3) fail(409,'Limite de réservations atteinte');
        if(repo.activeForRoom(roomId).some(b=>overlaps(start,end,b.start,b.end))) fail(409,'Créneau occupé');
        return repo.insert({roomId,user,start,end,participants});
      });
    },
    cancel(id,user) {
      validateUser(user);
      return repo.transaction(()=>{
        const b=repo.get(id);
        if(!b||b.user!==user||b.cancelled) fail(404,'Réservation introuvable');
        if(!canCancel(b.start,clock())) fail(409,'Annulation trop tardive');
        repo.cancel(id);
      });
    }
  };
}
