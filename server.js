#!/usr/bin/env node
/*
 * Dune: Imperium — engine HTTP API
 * ------------------------------------------------------------------
 * A dependency-free Node server that hosts one isolated rules-engine VM
 * per game. Humans can keep using the local browser UI (app.js + engine.js);
 * external bots can create/join games over HTTP, read a per-seat view of the
 * state, and submit actions or answers to engine decisions.
 *
 * Start:   node server.js
 * Default: http://127.0.0.1:8787
 * Docs:    /docs   (also /BOT_API.md)
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '127.0.0.1';
const DATA_SRC = fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8');
const UPRISING_SRC = fs.readFileSync(path.join(ROOT, 'data-uprising.js'), 'utf8');
const ULTIMATE_SRC = fs.readFileSync(path.join(ROOT, 'data-ultimate.js'), 'utf8');
const ENGINE_SRC = fs.readFileSync(path.join(ROOT, 'engine.js'), 'utf8');
const ULTIMATE_ENGINE_SRC = fs.readFileSync(path.join(ROOT, 'engine-ultimate.js'), 'utf8');

/* ------------------------------------------------------------------ */
/* catalog: load both game variants once and share definitions         */
/* ------------------------------------------------------------------ */
const catalogCtx = {};
catalogCtx.window = catalogCtx;
catalogCtx.globalThis = catalogCtx;
vm.createContext(catalogCtx, { name: 'catalog' });
vm.runInContext(DATA_SRC, catalogCtx, { filename: 'data.js' });
vm.runInContext(UPRISING_SRC, catalogCtx, { filename: 'data-uprising.js' });
vm.runInContext(ULTIMATE_SRC, catalogCtx, { filename: 'data-ultimate.js' });
const DATA = catalogCtx.window.DATA;
const DATA_VARIANTS = catalogCtx.window.DATA_VARIANTS;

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

/* ------------------------------------------------------------------ */
/* small helpers                                                       */
/* ------------------------------------------------------------------ */
let gameSeq = 0;
const games = new Map();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function uid(n) { return crypto.randomBytes(n).toString('hex'); }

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

function json(res, status, body, headers) {
  const text = JSON.stringify(body);
  res.writeHead(status, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(text),
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, X-Seat-Token',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Cache-Control': 'no-store',
  }, headers || {}));
  res.end(text);
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > (limit || 2 * 1024 * 1024)) {
        reject(httpError(413, 'request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch (e) { reject(httpError(400, 'body must be valid JSON')); }
    });
    req.on('error', reject);
  });
}

function clampInt(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.trunc(n)));
}

/* ------------------------------------------------------------------ */
/* per-game UI bridge: prompts become routable decisions               */
/* ------------------------------------------------------------------ */
function makeUI(game) {
  const touch = () => { game.version++; game.activity = Date.now(); };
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
  return new Promise((resolve, reject) => {
    game.pending = { dec, resolve, reject };
  });
}

/* ------------------------------------------------------------------ */
/* game creation + isolated engine boot                                */
/* ------------------------------------------------------------------ */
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
    id: 'g' + (++gameSeq) + '-' + uid(3),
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

function bootEngine(game) {
  const sandbox = {};
  sandbox.console = {
    log() {}, info() {}, warn() {}, error() {}, debug() {},
  };
  sandbox.setTimeout = setTimeout;
  sandbox.clearTimeout = clearTimeout;
  sandbox.setInterval = setInterval;
  sandbox.clearInterval = clearInterval;
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.DATA_VARIANTS = DATA_VARIANTS;
  sandbox.DATA = game.catalog.DATA;
  sandbox.window.DATA = game.catalog.DATA;
  sandbox.window.DATA_VARIANTS = DATA_VARIANTS;
  sandbox.window.DATA_ULTIMATE_BATTLEGROUND = (game.catalog.DATA && game.catalog.DATA.BATTLEGROUND) || null;
  if (game.seed !== null && game.seed !== undefined) {
    const m = Object.create(Math);
    m.random = mulberry32(hashSeed(String(game.seed) + ':engine'));
    sandbox.Math = m;
  }
  sandbox.UI = makeUI(game);
  vm.createContext(sandbox, { name: game.id });
  vm.runInContext(ENGINE_SRC, sandbox, { filename: 'engine.js' });
  vm.runInContext(ULTIMATE_ENGINE_SRC, sandbox, { filename: 'engine-ultimate.js' });
  game.sandbox = sandbox;
  game.engine = sandbox.window.Game;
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
    || req.headers['x-seat-token']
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
async function handleApi(req, res, url) {
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const parts = pathname.split('/').filter(Boolean); // ['api', ...]

  if (req.method === 'OPTIONS') return json(res, 204, {});

  if (pathname === '/api/health' && req.method === 'GET') {
    return json(res, 200, {
      ok: true,
      games: games.size,
      engine: 'Dune: Imperium base game',
      version: 1,
      now: Date.now(),
    });
  }

  if (pathname === '/api/catalog' && req.method === 'GET') {
    return json(res, 200, catalogPayload(url.searchParams.get('variant')));
  }

  if (pathname === '/api/games' && req.method === 'GET') {
    return json(res, 200, {
      games: [...games.values()].map((g) => {
        const S = g.engine.getState();
        if (!S) {
          return { gameId: g.id, createdAt: g.createdAt, starting: true };
        }
        return {
          gameId: g.id,
          createdAt: g.createdAt,
          round: S.round,
          phase: S.phase,
          over: !!S.over,
          pendingSeat: g.pending ? g.pending.dec.seat : null,
          error: g.lastError || null,
          seats: g.seats.map((s) => ({
            index: s.index, name: s.name, type: s.type, leaderId: s.leaderId,
            vp: S.players[s.index].vp,
          })),
        };
      }),
    });
  }

  if (pathname === '/api/games' && req.method === 'POST') {
    const body = await readBody(req);
    let game;
    try {
      game = createGame(body);
    } catch (err) {
      throw httpError(500, 'failed to create game: ' + (err && err.message ? err.message : err));
    }
    await enqueue(game, () => settle(game, 5000));
    if (game.lastError) {
      const msg = game.lastError;
      games.delete(game.id);
      throw httpError(500, 'engine failed to start: ' + msg);
    }
    if (!game.engine.getState()) {
      games.delete(game.id);
      throw httpError(500, 'engine did not produce a game state');
    }
    games.set(game.id, game);
    return json(res, 201, {
      gameId: game.id,
      seats: game.seats.map((s) => ({
        index: s.index, name: s.name, type: s.type, leaderId: s.leaderId, token: s.token,
      })),
      version: game.version,
      pendingSeat: game.pending ? game.pending.dec.seat : null,
      over: !!game.engine.getState().over,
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

  if (parts[0] === 'api' && parts[1] === 'games' && parts[2]) {
    const game = games.get(parts[2]);
    if (!game) throw httpError(404, 'game not found');
    const tail = parts[3] || '';

    if (!tail && req.method === 'GET') {
      const S = game.engine.getState();
      if (!S) throw httpError(503, 'game is still initializing', 'not_ready');
      return json(res, 200, {
        gameId: game.id,
        createdAt: game.createdAt,
        version: game.version,
        over: !!S.over,
        pendingSeat: game.pending ? game.pending.dec.seat : null,
        error: game.lastError || null,
        seats: game.seats.map((s) => ({
          index: s.index, name: s.name, type: s.type, leaderId: s.leaderId,
        })),
      });
    }

    if (tail === 'spectate' && req.method === 'GET') {
      return json(res, 200, spectate(game));
    }

    if (tail === 'state' && req.method === 'GET') {
      const seat = authSeat(game, req, url, null);
      return json(res, 200, viewFor(game, seat));
    }

    if (tail === 'wait' && req.method === 'GET') {
      const seat = authSeat(game, req, url, null);
      const since = Number(url.searchParams.get('since') || 0);
      const timeout = clampInt(url.searchParams.get('timeout'), 0, 30000, 25000);
      await waitForChange(game, seat, since, timeout);
      return json(res, 200, viewFor(game, seat));
    }

    if (tail === 'actions' && req.method === 'POST') {
      const body = await readBody(req);
      const seat = authSeat(game, req, url, body);
      return await enqueue(game, async () => {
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
        return json(res, 200, viewFor(game, seat));
      });
    }

    if (tail === 'decisions' && req.method === 'POST') {
      const body = await readBody(req);
      const seat = authSeat(game, req, url, body);
      return await enqueue(game, async () => {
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
        pending.resolve(value);
        await settle(game, 15000);
        if (game.lastError) throw httpError(500, 'engine error: ' + game.lastError);
        return json(res, 200, viewFor(game, seat));
      });
    }

    if (tail === 'log' && req.method === 'GET') {
      const S = game.engine.getState();
      if (!S) throw httpError(503, 'game is still initializing', 'not_ready');
      return json(res, 200, { gameId: game.id, version: game.version, log: S.log });
    }

    if (!tail && req.method === 'DELETE') {
      const pending = game.pending;
      game.pending = null;
      if (pending) {
        try { pending.reject(httpError(410, 'game deleted')); } catch (_) { /* ignore */ }
      }
      games.delete(game.id);
      return json(res, 200, { ok: true, deleted: game.id });
    }
  }

  throw httpError(404, 'unknown API route');
}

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

async function waitForChange(game, seat, since, timeoutMs) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const S = game.engine.getState();
    if (game.version > since) return;
    if (S && S.over) return;
    if (game.pending && game.pending.dec.seat === seat) return;
    await sleep(100);
  }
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
/* static files                                                        */
/* ------------------------------------------------------------------ */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.md': 'text/markdown; charset=utf-8',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

function serveStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return json(res, 405, { error: 'method_not_allowed' });
  }
  let rel;
  if (pathname === '/' || pathname === '/index.html') rel = 'index.html';
  else if (pathname === '/docs' || pathname === '/docs/') rel = 'docs.html';
  else if (pathname === '/rulebook' || pathname === '/rulebook/') rel = 'my-expansion/rulebook.html';
  else if (pathname === '/BOT_API.md') rel = 'BOT_API.md';
  else rel = pathname.replace(/^\/+/, '');

  const filePath = path.resolve(ROOT, rel);
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== path.join(ROOT, 'index.html')) {
    return json(res, 403, { error: 'forbidden' });
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) return json(res, 404, { error: 'not_found', path: pathname });
    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=300',
      'Access-Control-Allow-Origin': '*',
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
}

/* ------------------------------------------------------------------ */
/* server                                                              */
/* ------------------------------------------------------------------ */
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
    } else {
      serveStatic(req, res, decodeURIComponent(url.pathname));
    }
  } catch (err) {
    if (res.headersSent) {
      try { res.end(); } catch (_) { /* ignore */ }
      return;
    }
    const status = err.status || 500;
    json(res, status, {
      error: err.code || 'error',
      message: err.message || 'internal error',
    });
  }
});

server.listen(PORT, HOST, () => {
  console.log('Dune: Imperium engine API');
  console.log('  API:  http://' + HOST + ':' + PORT + '/api');
  console.log('  Game: http://' + HOST + ':' + PORT + '/');
  console.log('  Docs: http://' + HOST + ':' + PORT + '/docs');
});
