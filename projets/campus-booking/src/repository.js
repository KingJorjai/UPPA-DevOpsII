import { DatabaseSync } from 'node:sqlite';
export function createRepository(path = ':memory:') {
  const db = new DatabaseSync(path);
  db.exec(`PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS rooms(id INTEGER PRIMARY KEY, name TEXT NOT NULL, capacity INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS bookings(id INTEGER PRIMARY KEY, roomId INTEGER NOT NULL REFERENCES rooms(id), user TEXT NOT NULL, start INTEGER NOT NULL, end INTEGER NOT NULL, participants INTEGER NOT NULL, cancelled INTEGER NOT NULL DEFAULT 0);
    INSERT OR IGNORE INTO rooms VALUES (1,'Ada Lovelace',8),(2,'Alan Turing',12),(3,'Grace Hopper',4);`);
  return {
    rooms: () => db.prepare('SELECT * FROM rooms ORDER BY id').all(),
    room: id => db.prepare('SELECT * FROM rooms WHERE id=?').get(id),
    activeForRoom: id => db.prepare('SELECT * FROM bookings WHERE roomId=? AND cancelled=0').all(id),
    activeForUser: (user, now) => db.prepare('SELECT * FROM bookings WHERE user=? AND cancelled=0 AND end>?').all(user,now),
    list: user => db.prepare('SELECT * FROM bookings WHERE user=? ORDER BY start,id').all(user),
    get: id => db.prepare('SELECT * FROM bookings WHERE id=?').get(id),
    insert(b) {
      const result = db.prepare('INSERT INTO bookings(roomId,user,start,end,participants) VALUES (?,?,?,?,?)').run(b.roomId,b.user,b.start,b.end,b.participants);
      return this.get(Number(result.lastInsertRowid));
    },
    cancel: id => db.prepare('UPDATE bookings SET cancelled=1 WHERE id=?').run(id),
    reset: () => db.exec('DELETE FROM bookings'),
    close: () => db.close(),
    transaction(fn) { db.exec('BEGIN IMMEDIATE'); try { const result=fn(); db.exec('COMMIT'); return result; } catch(e) { db.exec('ROLLBACK'); throw e; } }
  };
}
