// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const ROOMS = [
  { id: 1, name: 'Ada Lovelace', capacity: 8 },
  { id: 2, name: 'Alan Turing', capacity: 12 },
  { id: 3, name: 'Grace Hopper', capacity: 4 },
];

// Le squelette de public/index.html : les sélecteurs utilisés par public/app.js.
const HTML = `
<form id="booking">
  <label>Identifiant<input name="user" value="demo"></label>
  <label>Début (UTC)<input name="start" type="datetime-local"></label>
  <label>Fin (UTC)<input name="end" type="datetime-local"></label>
  <label>Participants<input name="participants" type="number" value="4"></label>
  <label>Salle<select name="roomId"></select></label>
  <button>Réserver</button>
</form>
<p role="status" id="status"></p>
<div id="rooms"></div>
<button id="refresh" type="button">Actualiser</button>
<ul id="bookings"></ul>`;

function mockFetch({ rooms = ROOMS, bookings = [] } = {}) {
  const reponse = (status, body) => ({ ok: status < 400, status, json: async () => body });
  const fetchMock = vi.fn(async (url, options = {}) => {
    if (String(url).startsWith('/api/rooms')) return reponse(200, rooms);
    if (String(url).startsWith('/api/bookings?') && !options.method) return reponse(200, bookings);
    if (options.method === 'POST') return reponse(201, { id: 10 });
    if (options.method === 'DELETE') return reponse(204, null);
    throw new Error('requête inattendue : ' + url);
  });
  globalThis.fetch = fetchMock;
  return fetchMock;
}

async function chargerApp(options) {
  document.body.innerHTML = HTML;
  const fetchMock = mockFetch(options);
  vi.resetModules();
  await import('../../public/app.js');
  return fetchMock;
}

const champ = (name) => document.querySelector(`[name="${name}"]`);
const statut = () => document.querySelector('#status').textContent;

beforeEach(() => { document.body.innerHTML = ''; });
afterEach(() => { delete globalThis.fetch; vi.restoreAllMocks(); });

describe('public/app.js (interface, DOM simulé)', () => {
  it('affiche les salles compatibles avec l’effectif saisi', async () => {
    await chargerApp();
    expect(document.querySelectorAll('#rooms article')).toHaveLength(3);
    expect(document.querySelectorAll('select[name="roomId"] option')).toHaveLength(3);

    champ('participants').value = '9';
    champ('participants').dispatchEvent(new Event('input'));

    const cartes = [...document.querySelectorAll('#rooms article')].map((c) => c.textContent);
    expect(cartes).toHaveLength(1);
    expect(cartes[0]).toContain('Alan Turing');
    expect(cartes[0]).toContain('12 places');
    expect(document.querySelectorAll('select[name="roomId"] option')).toHaveLength(1);
  });

  it('affiche les réservations avec leur statut et un bouton d’annulation seulement si actives', async () => {
    const start = Date.parse('2030-01-02T09:00Z');
    const end = start + 3600000;
    await chargerApp({
      bookings: [
        { id: 1, roomId: 1, start, end, cancelled: 0 },
        { id: 2, roomId: 2, start: end, end: end + 3600000, cancelled: 1 },
      ],
    });
    const lignes = document.querySelectorAll('#bookings li');
    expect(lignes).toHaveLength(2);
    expect(lignes[0].textContent).toContain('active');
    expect(lignes[0].querySelector('button').textContent).toBe('Annuler');
    expect(lignes[1].textContent).toContain('annulée');
    expect(lignes[1].querySelector('button')).toBeNull();
  });

  it('affiche l’erreur quand l’API est indisponible', async () => {
    document.body.innerHTML = HTML;
    globalThis.fetch = vi.fn(async () => { throw new Error('réseau indisponible'); });
    vi.resetModules();
    await import('../../public/app.js');
    expect(statut()).toBe('réseau indisponible');
  });

  it('envoie une réservation avec des nombres puis recharge la liste', async () => {
    const fetchMock = await chargerApp();
    champ('user').value = 'alice';
    champ('start').value = '2030-01-02T09:00';
    champ('end').value = '2030-01-02T10:00';
    champ('participants').value = '2';
    champ('roomId').value = '1';

    document.querySelector('#booking').dispatchEvent(new Event('submit', { cancelable: true }));

    await vi.waitFor(() => expect(statut()).toBe('Réservation confirmée'));
    const [, options] = fetchMock.mock.calls.find(([, o]) => o?.method === 'POST');
    expect(JSON.parse(options.body)).toMatchObject({ user: 'alice', roomId: 1, participants: 2 });
  });

  it('annule une réservation au clic sur Annuler', async () => {
    const start = Date.parse('2030-01-03T09:00Z');
    const fetchMock = await chargerApp({
      bookings: [{ id: 7, roomId: 1, start, end: start + 3600000, cancelled: 0 }],
    });

    document.querySelector('#bookings li button').click();

    await vi.waitFor(() => expect(statut()).toBe('Réservation annulée'));
    const [url] = fetchMock.mock.calls.find(([, o]) => o?.method === 'DELETE');
    expect(url).toBe('/api/bookings/7?user=demo');
  });
});
