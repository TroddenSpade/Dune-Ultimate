/*
 * Dune: Imperium — Cloudflare Worker entry point.
 * Routes /api/* to per-game Durable Objects and serves the static web app
 * through Cloudflare Workers Assets. Deployed automatically on every push to
 * main by .github/workflows/deploy.yml.
 */
import './worker-globals.js';
import './data.js';
import './data-uprising.js';
import './data-ultimate.js';
import './engine.js';
import './engine-ultimate.js';
import { GameRoom, Lobby } from './game-room.js';

export { GameRoom, Lobby };

const API_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, X-Seat-Token',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Cache-Control': 'no-store',
};

function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: API_HEADERS });
}

function apiError(err) {
  return json(err && err.status ? err.status : 500, {
    error: (err && err.code) || 'error',
    message: (err && err.message) || 'internal error',
  });
}

async function readJson(request) {
  const text = await request.text();
  if (!text) return {};
  if (text.length > 2 * 1024 * 1024) {
    const e = new Error('request body too large');
    e.status = 413;
    e.code = 'too_large';
    throw e;
  }
  try { return JSON.parse(text); }
  catch (e) {
    const err = new Error('body must be valid JSON');
    err.status = 400;
    err.code = 'bad_json';
    throw err;
  }
}

function lobbyStub(env) {
  return env.LOBBY.get(env.LOBBY.idFromName('global'));
}

function roomStub(env, gameId) {
  return env.GAME_ROOMS.get(env.GAME_ROOMS.idFromName(gameId));
}

/* Same catalog helper as game-room.js, built from the loaded data scripts. */
function catalogPayload(variant) {
  const windowData = globalThis.window;
  const variants = windowData.DATA_VARIANTS || {};
  const names = Object.keys(variants);
  const name = (variant && variants[variant]) ? variant : 'imperium';
  const dat = variants[name] || windowData.DATA;
  const startingDeck = [
    'convincing-argument', 'convincing-argument',
    'dagger', 'dagger',
    'diplomacy',
    'dune-planet', 'dune-planet',
    'reconnaissance',
    'seek-allies',
    'signet-ring',
  ];
  const out = {
    version: 1,
    variant: name,
    game: dat.NAME || ('Dune: Imperium (' + name + ')'),
    factions: dat.FACTIONS,
    control: dat.CONTROL,
    spaces: dat.SPACES,
    cards: dat.CARDS,
    leaders: dat.LEADERS,
    intrigues: dat.INTRIGUES,
    conflicts: dat.CONFLICTS,
    posts: dat.POSTS || [],
    objectives: dat.OBJECTIVES || [],
    contracts: dat.CONTRACTS || [],
    startingDeck,
    variants: names,
    notes: {
      hiddenInformation: 'Your view includes your hand, discard, Intrigue cards, set-aside card and Baron choices. Opponent hands, decks, discards and Intrigues are counts only. Deck order is never revealed.',
      turnPhases: ['roundStart', 'playerTurns', 'combat', 'makers', 'recall', 'end'],
      winning: 'Reach 10 VP, or finish the Conflict deck. Tiebreak: spice, Solari, water, garrison troops.',
      decisions: 'When pending is non-null and pending.mine is true, answer it with POST /decisions before sending more actions.',
      ultimate: name === 'ultimate'
        ? 'The Battleground adds a hex map: military actions (POST /actions type=battleground), region income, secret commitment and battles. The rules object is in state.bg.rules and is fully overridable at game creation via body.rules.'
        : undefined,
    },
  };
  if (name === 'ultimate' && dat.BATTLEGROUND) out.battleground = dat.BATTLEGROUND;
  return out;
}

async function handleApi(request, env, url) {
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const parts = pathname.split('/').filter(Boolean);

  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: API_HEADERS });

  if (pathname === '/api/health' && request.method === 'GET') {
    let gameCount = 0;
    try {
      const lr = await lobbyStub(env).fetch(new Request('https://lobby/list'));
      if (lr.ok) gameCount = ((await lr.json()).games || []).length;
    } catch (_) { /* ignore */ }
    return json(200, {
      ok: true,
      games: gameCount,
      engine: 'Dune: Imperium base game + Uprising + Ultimate',
      version: 1,
      now: Date.now(),
    });
  }

  if (pathname === '/api/catalog' && request.method === 'GET') {
    return json(200, catalogPayload(url.searchParams.get('variant')));
  }

  if (pathname === '/api/games' && request.method === 'GET') {
    const lobby = lobbyStub(env);
    const lr = await lobby.fetch(new Request('https://lobby/list'));
    if (!lr.ok) return lr;
    const entries = ((await lr.json()).games || []);
    const games = await Promise.all(entries.map(async (entry) => {
      try {
        const res = await roomStub(env, entry.id).fetch(new Request('https://room/summary'));
        if (res.ok) return await res.json();
      } catch (_) { /* ignore */ }
      return { gameId: entry.id, createdAt: entry.createdAt, starting: true };
    }));
    return json(200, { games });
  }

  if (pathname === '/api/games' && request.method === 'POST') {
    try {
      const body = await readJson(request);
      const bytes = new Uint8Array(3);
      crypto.getRandomValues(bytes);
      const gameId = 'g' + Date.now().toString(36) + '-' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      const stub = roomStub(env, gameId);
      const initRes = await stub.fetch(new Request('https://room/init', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.assign({}, body, { gameId })),
      }));
      if (initRes.ok) {
        const lobby = lobbyStub(env);
        await lobby.fetch(new Request('https://lobby/add', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id: gameId, createdAt: Date.now() }),
        }));
      }
      return initRes;
    } catch (err) {
      return apiError(err);
    }
  }

  if (parts[0] === 'api' && parts[1] === 'games' && parts[2]) {
    const gameId = parts[2];
    const tail = parts.slice(3).join('/');
    const stub = roomStub(env, gameId);
    let doPath = '/' + (tail || 'summary');
    if (!tail && request.method === 'DELETE') doPath = '/delete';
    const doUrl = new URL(request.url);
    doUrl.protocol = 'https:';
    doUrl.hostname = 'room';
    doUrl.pathname = doPath;
    let doRes;
    try {
      doRes = await stub.fetch(new Request(doUrl.toString(), request));
    } catch (err) {
      return apiError(err);
    }
    if (!tail && request.method === 'DELETE' && doRes.ok) {
      try {
        await lobbyStub(env).fetch(new Request('https://lobby/remove', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id: gameId }),
        }));
      } catch (_) { /* ignore */ }
    }
    return doRes;
  }

  return json(404, { error: 'not_found', message: 'unknown API route' });
}

async function handleStatic(request, env, url) {
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); }
  catch (_) { return new Response('Bad path', { status: 400 }); }
  let target = pathname;
  if (target === '/' || target === '/index.html') target = '/index.html';
  else if (target === '/docs' || target === '/docs/') target = '/docs.html';
  else if (target === '/rulebook' || target === '/rulebook/') target = '/my-expansion/rulebook.html';
  const mapped = new URL(url);
  mapped.pathname = target;
  const res = await env.ASSETS.fetch(new Request(mapped.toString(), request));
  return res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, env, url);
      } catch (err) {
        return apiError(err);
      }
    }
    return handleStatic(request, env, url);
  },
};
