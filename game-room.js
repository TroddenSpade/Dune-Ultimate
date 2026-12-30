/* Dune: Imperium — Cloudflare Durable Object game rooms.
 * Shares the rules engine/factory in engine.js and engine-ultimate.js.
 * Storage state is kept per game inside a Durable Object; the browser UI and
 * bot REST API both talk to the Worker in worker.js.
 */
'use strict';

const W = globalThis.window || globalThis;
const DATA = W.DATA;
const DATA_VARIANTS = W.DATA_VARIANTS;

function makeCatalog(dat) {
  return {
    DATA: dat,
    CARD_BY_ID: new Map(dat.CARDS.map((c) => [c.id, c])),
    INTRIGUE_BY_ID: new Map(dat.INTRIGUES.map((c) => [c.id, c])),
    SPACE_BY_ID: new Map(dat.SPACES.map((s) => [s.id, s])),
    LEADER_BY_ID: new Map(dat.LEADERS.map((l) => [l.id, l])),
  };
}
const CATALOGS = {};
for (const [name, dat] of Object.entries(DATA_VARIANTS)) CATALOGS[name] = makeCatalog(dat);

const CARD_BY_ID = CATALOGS.imperium.CARD_BY_ID;
const INTRIGUE_BY_ID = CATALOGS.imperium.INTRIGUE_BY_ID;
const SPACE_BY_ID = CATALOGS.imperium.SPACE_BY_ID;
const LEADER_BY_ID = CATALOGS.imperium.LEADER_BY_ID;

const STARTING_DECK = [
  'convincing-argument', 'convincing-argument',
  'dagger', 'dagger',
  'diplomacy',
  'dune-planet', 'dune-planet',
  'reconnaissance',
  'seek-allies',
  'signet-ring',
];


const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function uid(n) {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
}

function hashSeed(seed) {
  if (typeof seed === 'number' && Number.isFinite(seed)) return seed >>> 0;
  const s = String(seed);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function httpError(status, message, code) {
  const e = new Error(message);
  e.status = status;
  e.code = code || 'error';
  return e;
}

function deepEqual(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

function jsonResponse(status, body, headers) {
  const h = Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, X-Seat-Token',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Cache-Control': 'no-store',
  }, headers || {});
  return new Response(body === null || body === undefined ? null : JSON.stringify(body), { status, headers: h });
}

async function readJson(request) {
  const text = await request.text();
  if (!text) return {};
  if (text.length > 2 * 1024 * 1024) throw httpError(413, 'request body too large');
  try { return JSON.parse(text); }
  catch (e) { throw httpError(400, 'body must be valid JSON'); }
}

function clampInt(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.trunc(n)));
}

/* ------------------------------------------------------------------ */
/* per-game UI bridge: prompts become routable decisions               */

function makeUI(game) {
  const touch = () => { game.version++; game.activity = Date.now(); if (game.notifyChange) game.notifyChange(); };
  return {
    render() { touch(); },
    log(msg, cls) {
      touch();
      game.log.push({ msg: String(msg == null ? '' : msg), cls: cls || '', at: Date.now() });
      if (game.log.length > 1200) game.log.shift();
    },
    toast(msg) {
      touch();
      game.toasts.push({ msg: String(msg == null ? '' : msg), at: Date.now() });
      if (game.toasts.length > 100) game.toasts.shift();
    },
    setPrompt(text, actor) {
      touch();
      game.waitingFor = (actor === undefined || actor === null) ? null : actor;
      game.promptText = String(text == null ? '' : text);
    },
    confirm(title, actor) {
      return raiseDecision(game, { type: 'confirm', title: String(title || ''), actor });
    },
    choose(opts, actor) {
      opts = opts || {};
      return raiseDecision(game, {
        type: 'choose',
        title: String(opts.title || 'Choose'),
        options: (opts.options || []).map((o) => ({ label: String(o.label == null ? '' : o.label), value: o.value })),
        optional: !!opts.optional,
        actor,
      });
    },
    chooseNumber(title, min, max, def, actor) {
      return raiseDecision(game, {
        type: 'chooseNumber',
        title: String(title || 'Choose a number'),
        min, max, default: def, actor,
      });
    },
    chooseFaction(title, list, actor) {
      return raiseDecision(game, {
        type: 'chooseFaction',
        title: String(title || 'Choose a Faction'),
        options: (list || []).slice(),
        actor,
      });
    },
    acquireChoice(p, actor) {
      const S = game.engine.getState();
      const cat = game.catalog;
      const idMap = { liaison: 'liaison', monopoly: 'monopoly', foldspace: 'foldspace-card' };
      const options = [];
      S.imperiumRow.forEach((c, i) => {
        const def = cat.CARD_BY_ID.get(c.id);
        const cost = game.engine.cardCost(p, def);
        options.push({
          kind: 'row', rowIndex: i, cardId: c.id, name: def.name,
          cost, affordable: cost <= p.persuasion, engineValue: 'row:' + i,
        });
      });
      for (const [which, left] of Object.entries(S.reserve || {})) {
        if (!(left > 0) || which === 'foldspace') continue;
        const def = cat.CARD_BY_ID.get(idMap[which] || which);
        if (!def) continue;
        const cost = game.engine.cardCost(p, def);
        options.push({
          kind: 'reserve', which, cardId: def.id, name: def.name,
          cost, affordable: p.persuasion >= cost, engineValue: 'res:' + which,
        });
      }
      if (p.manipCard) {
        const def = cat.CARD_BY_ID.get(p.manipCard);
        if (def) {
          const cost = game.engine.cardCost(p, def);
          options.push({
            kind: 'manip', cardId: def.id, name: def.name, cost,
            affordable: p.persuasion >= cost, engineValue: 'manip',
          });
        }
      }
      options.push({ kind: 'done', name: 'Done acquiring', cost: 0, affordable: true, engineValue: 'done' });
      options.forEach((o, i) => { o.index = i; });
      return raiseDecision(game, {
        type: 'acquire',
        title: 'Acquire cards',
        actor,
        acquire: { persuasion: p.persuasion, options },
      });
    },
  };
}

function raiseDecision(game, spec) {
  const S = game.engine && game.engine.getState();
  const actor = (spec.actor === undefined || spec.actor === null)
    ? (S ? S.current : 0)
    : spec.actor;
  if (game.pending) {
    // The engine is strictly sequential, so this should never happen. Keep the
    // older decision alive and report the collision instead of deadlocking.
    game.lastError = 'decision collision';
    return Promise.reject(new Error('decision collision'));
  }
  const id = 'd' + (++game.decisionSeq);
  const dec = {
    id,
    seat: actor,
    type: spec.type,
    title: spec.title,
    options: spec.options || null,
    min: spec.min,
    max: spec.max,
    default: spec.default,
    optional: !!spec.optional,
    acquire: spec.acquire || null,
    createdAt: Date.now(),
  };
  game.version++;
  game.activity = Date.now();
  if (game.notifyChange) game.notifyChange();
  return new Promise((resolve, reject) => {
    game.pending = { dec, resolve, reject };
  });
}

function createGame(body) {
  body = body || {};
  const variant = (body.variant === 'uprising' || body.variant === 'ultimate') ? body.variant : 'imperium';
  const cat = CATALOGS[variant] || CATALOGS.imperium;
  const playerCount = clampInt(body.playerCount, 1, 4, 2);
  const rawSeats = Array.isArray(body.seats) ? body.seats : [];
  const rawLeaders = Array.isArray(body.leaders) ? body.leaders : [];
  const seed = body.seed;
  const rng = seed === undefined || seed === null ? Math.random : mulberry32(hashSeed(seed));

  const noChoam = !!(body.rules && body.rules.noChoam);
  const allowedLeaders = cat.DATA.LEADERS.filter((l) => !(noChoam && l.module === 'choam'));
  const allowedLeaderIds = new Set(allowedLeaders.map((l) => l.id));
  const used = new Set();
  const seats = [];
  for (let i = 0; i < playerCount; i++) {
    const raw = rawSeats[i] || {};
    const type = raw.type === 'ai' || raw.type === 'AI' ? 'ai' : 'external';
    let leaderId = raw.leader || rawLeaders[i] || null;
    if (!leaderId || !allowedLeaderIds.has(leaderId) || used.has(leaderId)) {
      const pool = allowedLeaders.filter((l) => !used.has(l.id));
      leaderId = pool[Math.floor(rng() * pool.length)].id;
    }
    used.add(leaderId);
    seats.push({
      index: i,
      name: String(raw.name || (type === 'ai' ? 'AI ' + i : 'Seat ' + i)).slice(0, 48),
      type,
      leaderId,
      token: uid(12),
    });
  }

  const game = {
    id: body.gameId || ('g' + Date.now().toString(36) + '-' + uid(3)),
    createdAt: Date.now(),
    playerCount,
    seats,
    engine: null,
    sandbox: null,
    pending: null,
    decisionSeq: 0,
    version: 0,
    activity: Date.now(),
    waitingFor: null,
    promptText: '',
    toasts: [],
    log: [],
    lastError: null,
    over: false,
    chain: Promise.resolve(),
    seed: seed === undefined ? null : seed,
    baronChoices: Array.isArray(body.baronChoices) ? body.baronChoices.slice(0, 2) : null,
    rules: (body.rules && typeof body.rules === 'object') ? body.rules : null,
    variant,
    catalog: cat,
  };

  bootEngine(game);
  startEngine(game);
  return game;
}

function createGameFromSnapshot(meta, engineSnap) {
  const variant = (meta.variant === 'uprising' || meta.variant === 'ultimate') ? meta.variant : 'imperium';
  const cat = CATALOGS[variant] || CATALOGS.imperium;
  const seats = (meta.seats || []).map((s, i) => ({
    index: i,
    name: String(s.name || ((s.type === 'ai' ? 'AI ' : 'Seat ') + i)).slice(0, 48),
    type: s.type === 'ai' ? 'ai' : 'external',
    leaderId: s.leaderId,
    token: s.token || uid(12),
  }));
  const game = {
    id: meta.id,
    createdAt: meta.createdAt || Date.now(),
    playerCount: meta.playerCount || seats.length,
    seats,
    engine: null,
    sandbox: null,
    pending: null,
    decisionSeq: meta.decisionSeq || 0,
    version: (meta.version || 1) + 1,
    activity: Date.now(),
    waitingFor: (meta.waitingFor === undefined ? null : meta.waitingFor),
    promptText: meta.promptText || '',
    toasts: Array.isArray(meta.toasts) ? meta.toasts.slice(-100) : [],
    log: [],
    lastError: null,
    over: !!meta.over,
    chain: Promise.resolve(),
    seed: (meta.seed === undefined ? null : meta.seed),
    baronChoices: Array.isArray(meta.baronChoices) ? meta.baronChoices.slice(0, 2) : null,
    rules: meta.rules || null,
    variant,
    catalog: cat,
  };
  bootEngine(game);
  if (!game.engine.importState(engineSnap, variant, game.rules || {})) {
    throw new Error('snapshot restore failed');
  }
  const S = game.engine.getState();
  game.over = !!(S && S.over);
  return game;
}

function bootEngine(game) {
  // Each game gets an isolated fake window so one Durable Object hosts a
  // fresh engine instance without eval/vm (not available in Workers).
  const win = {};
  win.window = win;
  win.globalThis = win;
  win.DATA = game.catalog.DATA;
  win.DATA_VARIANTS = DATA_VARIANTS;
  win.DATA_ULTIMATE_BATTLEGROUND = (game.catalog.DATA && game.catalog.DATA.BATTLEGROUND) || null;
  win.UI = makeUI(game);
  win.console = console;
  if (typeof globalThis.createDuneEngine !== 'function') {
    throw new Error('Dune engine factory is not loaded');
  }
  const engine = globalThis.createDuneEngine(win);
  if (typeof globalThis.createUltimateOverlay === 'function') globalThis.createUltimateOverlay(win);
  game.sandbox = win;
  game.engine = engine;
}

function trackEngine(game, p) {
  if (!p || typeof p.then !== 'function') return p;
  game.engineBusy = (game.engineBusy || 0) + 1;
  p.then(() => {}, (err) => {
    game.lastError = err && err.stack ? err.stack : String(err);
  }).then(() => {
    game.engineBusy = Math.max(0, (game.engineBusy || 1) - 1);
    game.activity = Date.now();
    if (game.notifyChange) game.notifyChange();
  });
  return p;
}

function startEngine(game) {
  const cfg = {
    playerCount: game.playerCount,
    names: game.seats.map((s) => s.name),
    isAI: game.seats.map((s) => s.type === 'ai'),
    leaders: game.seats.map((s) => s.leaderId),
    baronChoices: game.baronChoices,
    rules: game.rules,
    variant: game.variant,
  };
  game.activity = Date.now();
  let started;
  try {
    started = game.engine.start(cfg);
  } catch (err) {
    game.lastError = err && err.message ? err.message : String(err);
    return;
  }
  if (started && typeof started.then === 'function') trackEngine(game, started);
}

/* ------------------------------------------------------------------ */
/* settling: wait until the engine is quiet or asks for a decision     */
/* ------------------------------------------------------------------ */
async function settle(game, timeoutMs) {
  const started = Date.now();
  const limit = timeoutMs || 15000;
  let last = game.activity;
  let idle = 0;
  while (Date.now() - started < limit) {
    const S = game.engine.getState();
    if (!S) { await sleep(30); continue; }
    if (S.over) { game.over = true; return; }
    if (game.lastError) return;
    if (game.pending) return;
    if ((game.engineBusy || 0) > 0) {
      await sleep(30);
      last = game.activity;
      idle = 0;
      continue;
    }
    if (S.phase === 'playerTurns' && game.waitingFor !== null &&
        S.current === game.waitingFor &&
        S.players[game.waitingFor] && !S.players[game.waitingFor].isAI) {
      return;
    }
    await sleep(40);
    if (game.activity !== last) { last = game.activity; idle = 0; }
    else idle += 40;
    if (idle >= 1000) return;
  }
}

function enqueue(game, fn) {
  const run = game.chain.then(fn, fn);
  game.chain = run.then(() => {}, () => {});
  return run;
}

/* ------------------------------------------------------------------ */
/* state views                                                         */
/* ------------------------------------------------------------------ */
function leaderSummary(l) {
  if (!l) return null;
  return {
    id: l.id, name: l.name, house: l.house,
    ability: l.ability, signet: l.signet, complexity: l.complexity,
  };
}

function sanitizePlayer(p, seat) {
  const me = p.idx === seat;
  const out = {
    idx: p.idx,
    name: p.name,
    isAI: p.isAI,
    color: p.color,
    leader: leaderSummary(p.leader),
    spice: p.spice,
    solari: p.solari,
    water: p.water,
    vp: p.vp,
    garrison: p.garrison,
    supplyTroops: p.supplyTroops,
    influence: Object.assign({}, p.influence),
    crossed2: Object.assign({}, p.crossed2),
    above4: Object.assign({}, p.above4),
    alliance: Object.assign({}, p.alliance),
    agentsTotal: p.agentsTotal,
    agentsAvail: p.agentsAvail,
    swordmaster: p.swordmaster,
    council: p.council,
    hasMentat: p.hasMentat,
    persuasion: p.persuasion,
    combatSwords: p.combatSwords,
    troopsInConflict: p.troopsInConflict,
    sandwormsInConflict: p.sandwormsInConflict || 0,
    spies: p.spies,
    spySupply: p.spySupply,
    makerHooks: !!p.makerHooks,
    objective: p.objective ? { id: p.objective.id, name: p.objective.name, text: p.objective.text, battleIcon: p.objective.battleIcon, firstPlayer: !!p.objective.firstPlayer } : null,
    objectiveFlipped: !!p.objectiveFlipped,
    completedContracts: p.completedContracts || 0,
    activeContracts: (p.activeContracts || []).slice(),
    completedContractIds: (p.completedContractIds || []).slice(),
    setAsideContracts: (p.setAsideContracts || []).slice(),
    feydPos: p.feydPos || 0,
    memories: p.memories || 0,
    rmJessica: !!p.rmJessica,
    wonCards: (p.wonCards || []).map((c) => ({ id: c.id, name: c.name, battleIcon: c.battleIcon || c.icon, faceUp: c.faceUp !== false })),
    spiesOnBoard: Math.max(0, (p.spySupply || 3) - (p.spies || 0)),
    strength: p.strength,
    revealWater: p.revealWater,
    acquiredTop: p.acquiredTop,
    ignoreBlocking: p.ignoreBlocking,
    anyIconThisTurn: p.anyIconThisTurn,
    inReveal: p.inReveal,
    done: p.done,
    firstPlayer: p.firstPlayer,
    lastDeploy: p.lastDeploy,
    handCount: p.hand.length,
    deckCount: p.deck.length,
    discardCount: p.discard.length,
    intrigueCount: p.intrigue.length,
    playedCount: p.played.length,
    played: p.played.map((c) => ({ uid: c.uid, id: c.id })),
  };
  if (me) {
    out.hand = p.hand.map((c) => ({ uid: c.uid, id: c.id }));
    out.discard = p.discard.map((c) => ({ uid: c.uid, id: c.id }));
    out.intrigue = p.intrigue.slice();
    out.manipCard = p.manipCard || null;
    out.setAside = (p.setAside || []).map((c) => ({ uid: c.uid, id: c.id }));
    out.baronChoices = p.baronChoices ? p.baronChoices.slice() : null;
  }
  return out;
}

function sanitizeBg(bg, seat) {
  if (!bg) return null;
  const out = {
    mapKey: bg.mapKey,
    mapName: bg.mapName,
    conflictRegion: bg.conflictRegion,
    phase: bg.phase,
    revealedOrders: !!bg.revealedOrders,
    rules: bg.rules,
    order: bg.order,
    homeBaseOf: bg.homeBaseOf,
    p: bg.p,
    lastBattles: bg.lastBattles || [],
    regions: {},
  };
  for (const id of Object.keys(bg.regions)) {
    const r = bg.regions[id];
    out.regions[id] = {
      id: r.id, name: r.name, type: r.type,
      troops: Object.assign({}, r.troops),
      control: r.control, outpost: !!r.outpost,
      fortify: Object.assign({}, r.fortify || {}),
      neutral: r.neutral || 0,
      homeBonus: r.homeBonus || null,
      unusedBase: !!r.unusedBase,
      deep: !!r.deep, named: r.named !== false,
      x: r.x, y: r.y, adjacent: r.adjacent || [],
      defense: r.defense || 0, income: r.income || null,
      bloc: r.bloc || null, seat: !!r.seat, home: !!r.home,
      maxStack: r.maxStack || 6,
    };
  }
  if (bg.revealedOrders) out.secret = bg.secret;
  else if (seat >= 0 && bg.secret && bg.secret[seat] !== undefined) out.secret = { [seat]: bg.secret[seat] };
  return out;
}

function sanitizeState(S, seat) {
  return {
    round: S.round,
    phase: S.phase,
    current: S.current,
    first: S.first,
    over: !!S.over,
    winner: S.winner ? { index: S.winner.idx, name: S.winner.name, vp: S.winner.vp } : null,
    conflict: S.conflict || null,
    conflictIdx: S.conflictIdx,
    conflictDeckCount: S.conflictDeck.length,
    imperiumRow: S.imperiumRow.map((c) => ({ uid: c.uid, id: c.id })),
    imperiumDeckCount: S.imperiumDeck.length,
    intrigueDeckCount: S.intrigueDeck.length,
    reserve: Object.assign({}, S.reserve),
    spaces: S.spaces,
    control: Object.assign({}, S.control),
    posts: Object.assign({}, S.posts),
    shieldWall: S.shieldWall,
    contractsDeckCount: (S.contractsDeck || []).length,
    contractDisplay: (S.contractDisplay || []).slice(),
    variant: S.variant || (S.cfg && S.cfg.variant) || 'imperium',
    rules: S.rules || null,
    mentatOnBoard: S.mentatOnBoard,
    lastRewards: S.lastRewards,
    bg: sanitizeBg(S.bg, seat),
    players: S.players.map((p) => sanitizePlayer(p, seat)),
    log: S.log.map((e) => ({ msg: e.msg, cls: e.cls })),
  };
}

function pendingView(game, seat) {
  if (!game.pending) return null;
  const dec = game.pending.dec;
  const mine = dec.seat === seat;
  const base = { id: dec.id, seat: dec.seat, type: dec.type, title: dec.title, mine };
  if (!mine) return base;
  if (dec.type === 'choose') {
    return Object.assign(base, {
      options: (dec.options || []).map((o, i) => ({ index: i, label: o.label, value: o.value })),
      optional: dec.optional,
    });
  }
  if (dec.type === 'chooseFaction') {
    return Object.assign(base, {
      options: (dec.options || []).map((f, i) => {
        const facs = (game.catalog && game.catalog.DATA && game.catalog.DATA.FACTIONS) || DATA.FACTIONS;
        return { index: i, value: f, name: facs[f] ? facs[f].name : f };
      }),
    });
  }
  if (dec.type === 'chooseNumber') {
    return Object.assign(base, { min: dec.min, max: dec.max, default: dec.default });
  }
  if (dec.type === 'acquire') {
    return Object.assign(base, { acquire: dec.acquire });
  }
  return base;
}

function pendingLegalActions(game, dec) {
  if (!dec) return [];
  if (dec.type === 'confirm') {
    return [
      { type: 'decision', decisionId: dec.id, value: true, label: 'Yes' },
      { type: 'decision', decisionId: dec.id, value: false, label: 'No' },
    ];
  }
  if (dec.type === 'choose' || dec.type === 'chooseFaction') {
    const out = (dec.options || []).map((o, i) => ({
      type: 'decision', decisionId: dec.id, index: i,
      value: dec.type === 'choose' ? o.value : o,
      label: dec.type === 'choose' ? o.label : (DATA.FACTIONS[o] ? DATA.FACTIONS[o].name : o),
    }));
    if (dec.type === 'choose' && dec.optional) {
      out.push({ type: 'decision', decisionId: dec.id, cancel: true, label: 'Cancel' });
    }
    return out;
  }
  if (dec.type === 'chooseNumber') {
    return [{
      type: 'decision', decisionId: dec.id,
      min: dec.min, max: dec.max, default: dec.default,
    }];
  }
  if (dec.type === 'acquire') {
    return (dec.acquire.options || []).map((o) => ({
      type: 'decision', decisionId: dec.id, index: o.index,
      value: o.engineValue, label: o.name, cost: o.cost, affordable: o.affordable,
    }));
  }
  return [];
}

function legalActions(game, seat) {
  const S = game.engine.getState();
  if (!S || S.over) return [];
  if (game.pending) {
    return game.pending.dec.seat === seat ? pendingLegalActions(game, game.pending.dec) : [];
  }
  if (S.phase !== 'playerTurns' || S.current !== seat) return [];
  const p = S.players[seat];
  if (!p || p.done || p.isAI) return [];

  const actions = [];
  const cat = game.catalog;
  for (const c of p.hand) {
    const def = cat.CARD_BY_ID.get(c.id);
    if (!def) continue;
    for (const sp of cat.DATA.SPACES) {
      if (!S.spaces || !S.spaces[sp.id]) continue;
      if (game.engine.canPlace(p, def, sp.id)) {
        actions.push({
          type: 'playAgent', cardUid: c.uid, cardId: c.id, spaceId: sp.id,
        });
      }
    }
  }
  const ult = game.variant === 'ultimate';
  if (!(ult && p.bgRevealed)) actions.push({ type: 'takeReveal' });
  for (const id of p.intrigue) {
    const def = cat.INTRIGUE_BY_ID.get(id);
    if (def && (def.type === 'plot' || (def.plot && def.plot.length))) {
      if (def.special === 'binduSuspension' && ((p.turnActions || 0) > 0 || S.current !== seat || p.done)) continue;
      actions.push({ type: 'playIntrigue', cardId: id });
    }
  }
  if (ult && typeof game.engine.bgLegalActions === 'function') {
    for (const a of game.engine.bgLegalActions(seat) || []) {
      if (a.action === 'reveal') continue; // covered by takeReveal
      actions.push({ type: 'battleground', action: a.action, to: a.to, from: a.from, region: a.region, n: a.n });
    }
  }
  return actions;
}

function viewFor(game, seat) {
  const S = game.engine.getState();
  if (!S) throw httpError(503, 'game is still initializing', 'not_ready');
  const info = game.seats[seat];
  return {
    gameId: game.id,
    version: game.version,
    seat,
    you: { index: seat, name: info.name, type: info.type, leaderId: info.leaderId },
    over: !!S.over,
    winner: S.winner ? { index: S.winner.idx, name: S.winner.name, vp: S.winner.vp } : null,
    pending: pendingView(game, seat),
    pendingSeat: game.pending ? game.pending.dec.seat : null,
    waitingFor: game.waitingFor,
    prompt: game.promptText,
    toasts: game.toasts.slice(-10),
    error: game.lastError || null,
    state: sanitizeState(S, seat),
    legalActions: legalActions(game, seat),
  };
}

function spectate(game) {
  const S = game.engine.getState();
  if (!S) throw httpError(503, 'game is still initializing', 'not_ready');
  return {
    gameId: game.id,
    version: game.version,
    over: !!S.over,
    winner: S.winner ? { index: S.winner.idx, name: S.winner.name, vp: S.winner.vp } : null,
    pendingSeat: game.pending ? game.pending.dec.seat : null,
    error: game.lastError || null,
    state: sanitizeState(S, -1),
  };
}

/* ------------------------------------------------------------------ */
/* authentication + action/decision validation                         */
/* ------------------------------------------------------------------ */
function authSeat(game, req, url, body) {
  const rawSeat = url.searchParams.get('seat') !== null
    ? url.searchParams.get('seat')
    : (body && body.seat);
  const seat = Number(rawSeat);
  if (!Number.isInteger(seat) || seat < 0 || seat >= game.seats.length) {
    throw httpError(400, 'seat must be a valid seat index');
  }
  const info = game.seats[seat];
  const token = url.searchParams.get('token')
    || (req && req.headers && req.headers.get ? req.headers.get('x-seat-token') : null)
    || (body && body.token);
  if (!token || token !== info.token) {
    throw httpError(401, 'invalid or missing seat token');
  }
  return seat;
}

function validateAction(game, seat, body) {
  const info = game.seats[seat];
  if (info.type !== 'external') throw httpError(403, 'that seat is controlled by the engine AI');
  if (game.pending) {
    throw httpError(409,
      'the game is waiting for decision ' + game.pending.dec.id +
      ' from seat ' + game.pending.dec.seat, 'decision_pending');
  }
  const S = game.engine.getState();
  if (!S || S.over) throw httpError(409, 'the game is over', 'game_over');
  if (S.phase !== 'playerTurns') {
    throw httpError(409, 'actions are only accepted during the player-turns phase (phase=' + S.phase + ')');
  }
  if (S.current !== seat) {
    throw httpError(409, 'it is not your turn (current seat=' + S.current + ')', 'not_your_turn');
  }
  const p = S.players[seat];
  if (p.done) throw httpError(409, 'you have already taken your Reveal turn');
  return { info, S, p };
}

function normalizeAction(body) {
  const t = String(body.type || '').replace(/[_\s-]/g, '').toLowerCase();
  if (t === 'playagent' || t === 'agent') return 'playAgent';
  if (t === 'takereveal' || t === 'reveal') return 'takeReveal';
  if (t === 'playintrigue' || t === 'intrigue') return 'playIntrigue';
  if (t === 'battleground' || t === 'bg' || t === 'military') return 'battleground';
  return null;
}

function resolveDecisionValue(dec, body) {
  if (dec.type === 'confirm') {
    if (typeof body.value === 'boolean') return body.value;
    if (typeof body.accept === 'boolean') return body.accept;
    if (body.value === 'yes' || body.value === 'true' || body.value === 1) return true;
    if (body.value === 'no' || body.value === 'false' || body.value === 0) return false;
    throw httpError(400, 'confirm decisions need value: true or false');
  }
  if (dec.type === 'choose') {
    if (body.cancel === true || body.value === '__cancel__') {
      if (!dec.optional) throw httpError(400, 'this choose decision is not optional');
      return undefined;
    }
    let opt = null;
    if (Number.isInteger(body.index)) opt = (dec.options || [])[body.index];
    else opt = (dec.options || []).find((o) => deepEqual(o.value, body.value));
    if (!opt) throw httpError(400, 'invalid option for this choose decision');
    return opt.value;
  }
  if (dec.type === 'chooseNumber') {
    const n = Number(body.value);
    if (!Number.isInteger(n) || n < dec.min || n > dec.max) {
      throw httpError(400, 'value must be an integer between ' + dec.min + ' and ' + dec.max);
    }
    return n;
  }
  if (dec.type === 'chooseFaction') {
    let f = null;
    if (Number.isInteger(body.index)) f = (dec.options || [])[body.index];
    else f = (dec.options || []).find((x) => x === body.value || x === body.faction);
    if (!f || !DATA.FACTIONS[f]) throw httpError(400, 'invalid Faction');
    return f;
  }
  if (dec.type === 'acquire') {
    const opts = dec.acquire.options || [];
    let opt = null;
    if (Number.isInteger(body.index)) opt = opts[body.index];
    else if (typeof body.value === 'string') {
      opt = opts.find((o) => o.engineValue === body.value || o.kind === body.value);
    } else if (body.value && typeof body.value === 'object') {
      const v = body.value;
      if (v.kind === 'row') opt = opts.find((o) => o.kind === 'row' && o.rowIndex === v.rowIndex);
      else if (v.kind === 'reserve') opt = opts.find((o) => o.kind === 'reserve' && o.which === v.which);
      else if (v.kind === 'manip') opt = opts.find((o) => o.kind === 'manip');
      else if (v.kind === 'done') opt = opts.find((o) => o.kind === 'done');
    }
    if (!opt) throw httpError(400, 'invalid acquisition option');
    if (opt.affordable === false) throw httpError(400, 'that acquisition is not affordable');
    return opt.engineValue;
  }
  throw httpError(400, 'unknown decision type');
}

/* ------------------------------------------------------------------ */
/* API handlers                                                        */
/* ------------------------------------------------------------------ */
function runEngine(game, fn) {
  let p;
  try { p = fn(); }
  catch (err) {
    game.lastError = err && err.stack ? err.stack : String(err);
    throw httpError(500, 'engine error: ' + (err && err.message ? err.message : err));
  }
  if (p && typeof p.then === 'function') trackEngine(game, p);
  return p;
}

function catalogPayload(variant) {
  const name = (variant && CATALOGS[variant]) ? variant : 'imperium';
  const dat = CATALOGS[name].DATA;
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
    startingDeck: STARTING_DECK,
    variants: Object.keys(CATALOGS),
    notes: {
      hiddenInformation: 'Your view includes your hand, discard, Intrigue cards, set-aside card and Baron choices. Opponent hands, decks, discards and Intrigues are counts only. Deck order is never revealed.',
      turnPhases: name === 'ultimate'
        ? ['roundStart', 'playerTurns', 'combat', 'makers', 'recall', 'end']
        : ['roundStart', 'playerTurns', 'combat', 'makers', 'recall', 'end'],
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


/* ------------------------------------------------------------------ */
/* Durable Object: one game per room                                   */
/* ------------------------------------------------------------------ */
export class GameRoom {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.game = null;
    this.waiters = new Set();
    this._loaded = false;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    try {
      if (path === '/init') {
        if (request.method !== 'POST') throw httpError(405, 'method_not_allowed');
        return await this.handleInit(request);
      }
      if (!this.game) {
        const restored = await this.ensureLoaded();
        if (!restored) throw httpError(404, 'game not found');
      }

      if (path === '/summary' && request.method === 'GET') {
        return jsonResponse(200, this.summary());
      }
      if (path === '/spectate' && request.method === 'GET') {
        return jsonResponse(200, spectate(this.game));
      }
      if (path === '/state' && request.method === 'GET') {
        const seat = authSeat(this.game, request, url, null);
        return jsonResponse(200, viewFor(this.game, seat));
      }
      if (path === '/wait' && request.method === 'GET') {
        const seat = authSeat(this.game, request, url, null);
        const since = Number(url.searchParams.get('since') || 0);
        const timeout = clampInt(url.searchParams.get('timeout'), 0, 30000, 25000);
        await this.waitChange(seat, since, timeout);
        return jsonResponse(200, viewFor(this.game, seat));
      }
      if (path === '/actions' && request.method === 'POST') {
        return await this.handleAction(request, url);
      }
      if (path === '/decisions' && request.method === 'POST') {
        return await this.handleDecision(request, url);
      }
      if (path === '/log' && request.method === 'GET') {
        const S = this.game.engine.getState();
        if (!S) throw httpError(503, 'game is still initializing', 'not_ready');
        return jsonResponse(200, { gameId: this.game.id, version: this.game.version, log: S.log });
      }
      if (path === '/delete' && request.method === 'DELETE') {
        const game = this.game;
        const pending = game.pending;
        game.pending = null;
        if (pending) {
          try { pending.reject(httpError(410, 'game deleted')); } catch (_) { /* ignore */ }
        }
        this.game = null;
        this._loaded = true;
        try { await this.state.storage.deleteAll(); } catch (_) { /* ignore */ }
        this.notifyWaiters();
        return jsonResponse(200, { ok: true, deleted: game.id });
      }
      throw httpError(404, 'unknown API route');
    } catch (err) {
      return jsonResponse(err.status || 500, {
        error: err.code || 'error',
        message: err.message || 'internal error',
      });
    }
  }

  summary() {
    const S = this.game.engine.getState();
    if (!S) return { gameId: this.game.id, createdAt: this.game.createdAt, starting: true };
    return {
      gameId: this.game.id,
      createdAt: this.game.createdAt,
      round: S.round,
      phase: S.phase,
      over: !!S.over,
      pendingSeat: this.game.pending ? this.game.pending.dec.seat : null,
      error: this.game.lastError || null,
      seats: this.game.seats.map((s) => ({
        index: s.index,
        name: s.name,
        type: s.type,
        leaderId: s.leaderId,
        vp: S.players[s.index].vp,
      })),
    };
  }

  async handleInit(request) {
    const body = await readJson(request);
    const game = createGame(body);
    this.game = game;
    game.notifyChange = () => this.notifyWaiters();
    await enqueue(game, () => settle(game, 5000));
    if (game.lastError) {
      const msg = game.lastError;
      this.game = null;
      throw httpError(500, 'engine failed to start: ' + msg);
    }
    if (!game.engine.getState()) {
      this.game = null;
      throw httpError(500, 'engine did not produce a game state');
    }
    const S = game.engine.getState();
    await this.saveSnapshot();
    return jsonResponse(201, {
      gameId: game.id,
      seats: game.seats.map((s) => ({
        index: s.index, name: s.name, type: s.type, leaderId: s.leaderId, token: s.token,
      })),
      version: game.version,
      pendingSeat: game.pending ? game.pending.dec.seat : null,
      over: !!S.over,
      spectate: spectate(game),
      endpoints: {
        state: '/api/games/' + game.id + '/state?seat=0&token=...',
        wait: '/api/games/' + game.id + '/wait?seat=0&token=...&since=0&timeout=25000',
        actions: '/api/games/' + game.id + '/actions',
        decisions: '/api/games/' + game.id + '/decisions',
        spectate: '/api/games/' + game.id + '/spectate',
        catalog: '/api/catalog',
        docs: '/docs',
      },
    });
  }

  async handleAction(request, url) {
    const body = await readJson(request);
    const game = this.game;
    const seat = authSeat(game, request, url, body);
    return await enqueue(game, async () => {
      try {
        if (game.lastError) throw httpError(500, 'engine error: ' + game.lastError);
        const { p } = validateAction(game, seat, body);
        const type = normalizeAction(body);
        if (!type) throw httpError(400, 'type must be playAgent, takeReveal, playIntrigue, or battleground');

        if (type === 'playAgent') {
          if (typeof body.cardUid !== 'string' || typeof body.spaceId !== 'string') {
            throw httpError(400, 'playAgent needs cardUid and spaceId');
          }
          const card = p.hand.find((c) => c.uid === body.cardUid);
          if (!card) throw httpError(400, 'cardUid is not in your hand');
          const def = game.catalog.CARD_BY_ID.get(card.id);
          if (!def || !game.engine.canPlace(p, def, body.spaceId)) {
            throw httpError(400, 'that card cannot be placed on that space');
          }
          runEngine(game, () => game.engine.playAgent(body.cardUid, body.spaceId));
        } else if (type === 'takeReveal') {
          runEngine(game, () => game.engine.takeReveal());
        } else if (type === 'playIntrigue') {
          if (typeof body.cardId !== 'string') throw httpError(400, 'playIntrigue needs cardId');
          const def = game.catalog.INTRIGUE_BY_ID.get(body.cardId);
          if (!def) throw httpError(400, 'unknown Intrigue');
          if (!p.intrigue.includes(body.cardId)) throw httpError(400, 'that Intrigue is not in your hand');
          if (!(def.type === 'plot' || (def.plot && def.plot.length))) {
            throw httpError(409, 'combat and endgame Intrigues are played through decisions, not actions');
          }
          runEngine(game, () => game.engine.playIntrigue(body.cardId));
        } else if (type === 'battleground') {
          if (typeof game.engine.bgAction !== 'function') {
            throw httpError(409, 'battleground actions are not available in this game');
          }
          const payload = { action: body.action, to: body.to, from: body.from, n: body.n, region: body.region };
          let ok;
          try {
            ok = await game.engine.bgAction(payload);
          } catch (err) {
            game.lastError = err && err.stack ? err.stack : String(err);
            throw httpError(500, 'engine error: ' + (err && err.message ? err.message : err));
          }
          if (!ok) throw httpError(400, 'illegal battleground action');
        }

        await settle(game, 15000);
        if (game.lastError) throw httpError(500, 'engine error: ' + game.lastError);
        await this.saveSnapshot();
        this.notifyWaiters();
        return jsonResponse(200, viewFor(game, seat));
      } catch (err) {
        this.notifyWaiters();
        throw err;
      }
    });
  }

  async handleDecision(request, url) {
    const body = await readJson(request);
    const game = this.game;
    const seat = authSeat(game, request, url, body);
    return await enqueue(game, async () => {
      try {
        if (game.lastError) throw httpError(500, 'engine error: ' + game.lastError);
        if (!game.pending) throw httpError(409, 'there is no pending decision');
        const pending = game.pending;
        const dec = pending.dec;
        if (dec.seat !== seat) {
          throw httpError(409, 'that decision belongs to seat ' + dec.seat, 'not_your_decision');
        }
        if (body.decisionId && body.decisionId !== dec.id) {
          throw httpError(409, 'decisionId does not match the current decision (' + dec.id + ')');
        }
        const value = resolveDecisionValue(dec, body);
        game.pending = null;
        game.version++;
        game.activity = Date.now();
        this.notifyWaiters();
        pending.resolve(value);
        await settle(game, 15000);
        if (game.lastError) throw httpError(500, 'engine error: ' + game.lastError);
        await this.saveSnapshot();
        this.notifyWaiters();
        return jsonResponse(200, viewFor(game, seat));
      } catch (err) {
        this.notifyWaiters();
        throw err;
      }
    });
  }

  async saveSnapshot() {
    const game = this.game;
    if (!game || game.pending) return;
    if (!game.engine || typeof game.engine.exportState !== 'function') return;
    try {
      const engineSnap = game.engine.exportState();
      if (!engineSnap) return;
      const meta = {
        id: game.id,
        createdAt: game.createdAt,
        playerCount: game.playerCount,
        seats: game.seats.map((s) => ({
          index: s.index, name: s.name, type: s.type, leaderId: s.leaderId, token: s.token,
        })),
        baronChoices: game.baronChoices,
        rules: game.rules,
        variant: game.variant,
        seed: game.seed,
        version: game.version,
        decisionSeq: game.decisionSeq,
        over: !!game.over,
        waitingFor: game.waitingFor,
        promptText: game.promptText,
        toasts: game.toasts.slice(-20),
      };
      await this.state.storage.put('snapshot', JSON.stringify({ meta, engine: engineSnap }));
    } catch (err) {
      console.warn('snapshot save failed', err && err.message ? err.message : err);
    }
  }

  async ensureLoaded() {
    if (this.game) return true;
    if (this._loaded) return false;
    this._loaded = true;
    try {
      const raw = await this.state.storage.get('snapshot');
      if (!raw) return false;
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!parsed || !parsed.meta || !parsed.engine) return false;
      const game = createGameFromSnapshot(parsed.meta, parsed.engine);
      this.game = game;
      game.notifyChange = () => this.notifyWaiters();
      return true;
    } catch (err) {
      console.warn('snapshot restore failed', err && err.message ? err.message : err);
      this.game = null;
      return false;
    }
  }

  waitChange(seat, since, timeoutMs) {
    const game = this.game;
    const changed = (w) => {
      const S = game && game.engine.getState();
      if (!S) return true;
      if (game.version > w.since) return true;
      if (S.over) return true;
      if (game.pending && game.pending.dec.seat === w.seat) return true;
      return false;
    };
    if (changed({ seat, since })) return Promise.resolve();
    return new Promise((resolve) => {
      const w = { seat, since, resolve, timer: null };
      w.timer = setTimeout(() => {
        this.waiters.delete(w);
        resolve();
      }, timeoutMs);
      w.changed = changed;
      this.waiters.add(w);
    });
  }

  notifyWaiters() {
    for (const w of Array.from(this.waiters)) {
      let done = false;
      try { done = w.changed ? w.changed(w) : true; } catch (_) { done = true; }
      if (!done) continue;
      clearTimeout(w.timer);
      this.waiters.delete(w);
      w.resolve();
    }
  }
}

/* ------------------------------------------------------------------ */
/* Durable Object: lightweight game index for GET /api/games           */
/* ------------------------------------------------------------------ */
export class Lobby {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async getIds() {
    const ids = await this.state.storage.get('ids');
    return Array.isArray(ids) ? ids : [];
  }

  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    try {
      if (path === '/list' && request.method === 'GET') {
        return jsonResponse(200, { games: await this.getIds() });
      }
      if (path === '/add' && request.method === 'POST') {
        const body = await readJson(request);
        const ids = await this.getIds();
        if (body && body.id && !ids.some((x) => x.id === body.id)) {
          ids.push({ id: body.id, createdAt: body.createdAt || Date.now() });
          if (ids.length > 500) ids.splice(0, ids.length - 500);
          await this.state.storage.put('ids', ids);
        }
        return jsonResponse(200, { ok: true });
      }
      if (path === '/remove' && request.method === 'POST') {
        const body = await readJson(request);
        const ids = (await this.getIds()).filter((x) => x.id !== (body && body.id));
        await this.state.storage.put('ids', ids);
        return jsonResponse(200, { ok: true });
      }
      throw httpError(404, 'unknown lobby route');
    } catch (err) {
      return jsonResponse(err.status || 500, { error: err.code || 'error', message: err.message || 'internal error' });
    }
  }
}
