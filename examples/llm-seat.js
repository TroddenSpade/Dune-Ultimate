#!/usr/bin/env node
/*
 * Compact seat helper for LLM agents playing Dune: Imperium over the HTTP API.
 *
 *   node llm-seat.js brief   --seat 0 [--timeout 25000]
 *   node llm-seat.js act     --seat 0 --move 3
 *   node llm-seat.js act     --seat 0 --type takeReveal
 *   node llm-seat.js act     --seat 0 --type playIntrigue --card ambush
 *   node llm-seat.js decide  --seat 0 --index 1
 *   node llm-seat.js decide  --seat 0 --value true
 *   node llm-seat.js auto    --seat 0 [--faction fremen]
 *   node llm-seat.js round   --seat 0 --policy policy-0.json [--maxwait 60000]
 *   node llm-seat.js status
 *   node llm-seat.js log [n]
 *
 * `brief` blocks (long-poll) until it is this seat's turn or a decision for
 * this seat is pending.  `auto` answers low-stakes decisions (acquire,
 * chooseFaction, simple confirms).  `round` plays the seat's whole round from a
 * policy file, auto-resolving mechanical prompts and pausing for the ones the
 * policy marks as strategic.  The LLM is expected to make the real choices:
 * which card+space, when to reveal, which intrigue, combat deployment, and
 * combat/endgame cards.
 *
 * Config (env):
 *   BASE         engine URL (default http://127.0.0.1:8787)
 *   GAME_FILE    JSON saved from POST /api/games (default ./llm-game.json)
 *   DUNE_DIR     directory holding data.js (default this script's parent)
 */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');

const BASE = process.env.BASE || 'http://127.0.0.1:8787';
const GAME_FILE = process.env.GAME_FILE || path.resolve(process.cwd(), 'llm-game.json');
const DUNE_DIR = process.env.DUNE_DIR || path.resolve(__dirname, '..');

// ---------------------------------------------------------------- data catalog
function loadData() {
  const ctx = {};
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(DUNE_DIR, 'data.js'), 'utf8'), ctx);
  const D = ctx.DATA;
  const cards = new Map(D.CARDS.map((c) => [c.id, c]));
  const spaces = new Map(D.SPACES.map((s) => [s.id, s]));
  const intrigues = new Map(D.INTRIGUES.map((i) => [i.id, i]));
  const leaders = new Map(D.LEADERS.map((l) => [l.id, l]));
  const conflicts = new Map(D.CONFLICTS.map((c) => [c.id, c]));
  return { D, cards, spaces, intrigues, leaders, conflicts };
}
const CAT = loadData();

// ---------------------------------------------------------------- tiny helpers
function args() {
  const out = { _: [] };
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith('--')) {
      const k = a[i].slice(2);
      const v = a[i + 1] && !a[i + 1].startsWith('--') ? a[++i] : true;
      out[k] = v;
    } else out._.push(a[i]);
  }
  return out;
}
const A = args();
const seatIndex = A.seat !== undefined ? Number(A.seat) : 0;

function game() {
  return JSON.parse(fs.readFileSync(GAME_FILE, 'utf8'));
}
function seat() {
  const g = game();
  const s = g.seats.find((x) => Number(x.index) === seatIndex);
  if (!s) throw new Error('no seat ' + seatIndex + ' in ' + GAME_FILE);
  return { g, s };
}
async function api(p, opts) {
  const r = await fetch(BASE + p, opts);
  const text = await r.text();
  let body;
  try { body = JSON.parse(text); } catch { body = text; }
  if (!r.ok) {
    const err = new Error('HTTP ' + r.status + ' ' + p + ': ' + (typeof body === 'string' ? body : JSON.stringify(body)));
    err.status = r.status; err.body = body;
    throw err;
  }
  return body;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const q = (s) => `seat=${s.index}&token=${encodeURIComponent(s.token)}`;

// ---------------------------------------------------------------- text helpers
function effectText(list) {
  if (!list || !list.length) return '—';
  return list.map((e) => {
    const n = e.n === undefined || e.n === 1 ? '' : e.n + ' ';
    const k = e.k || e.kind;
    const names = {
      persuasion: 'persuasion', solari: 'Solari', spice: 'spice', water: 'water',
      troops: 'troop', draw: 'card', intrigue: 'intrigue', vp: 'VP',
      inf: 'influence', infany: 'influence (any)', council: 'Council seat',
      mentat: 'Mentat', swordmaster: 'Swordmaster', foldspace: 'Foldspace',
      carryall: 'Carryall', deployx: 'deploy', retreat: 'retreat',
      oppdiscard: 'opponent discards', oppgarrison: 'opponent garrison',
      oppchoose: 'opponent chooses', opp: 'opponent', trash: 'trash',
      trashacq: 'trash acquired', trashself: 'trash self', secrets: 'secrets',
      smf: 'Signet/mentat/foldspace', signet: 'Signet', voice: 'Voice',
      spaceinf: 'space influence', perfaction: 'per faction', pay: 'pay',
      if: 'if', or: 'or', kwisatz: 'Kwisatz Haderach', control: 'control',
    };
    let t = (n + (names[k] || k)).trim();
    if (e.arg) t += ' [' + e.arg + ']';
    if (e.then) t += ' then ' + effectText(e.then);
    if (e.options) t += ' (' + e.options.map((o) => effectText(o)).join(' / ') + ')';
    return t;
  }).join(', ');
}
function rewardText(rewards) {
  if (!rewards) return '—';
  return rewards.map((r, i) => `${i + 1}${['st', 'nd', 'rd'][i] || 'th'}: ${effectText(r)}`).join(' | ');
}
function cardText(c) {
  return {
    id: c.id, name: c.name, cost: c.cost, faction: c.faction || '', icons: c.icons || [],
    agent: effectText(c.agent), reveal: effectText(c.reveal),
    bond: c.bond && c.bond.length ? effectText(c.bond) : '',
    text: c.text || '',
  };
}
function spaceText(s) {
  return {
    id: s.id, name: s.name, area: s.area, icon: s.icon,
    cost: effectText(s.cost), gain: effectText(s.gain),
    combat: !!s.combat, faction: s.faction || '', req: s.req || '',
    maker: !!s.maker, control: s.control || '', text: s.text || '',
  };
}

// ---------------------------------------------------------------- scoring
const VAL = {
  vp: 8, inf: 4, infany: 4, council: 5, swordmaster: 7, mentat: 4.5,
  persuasion: 1.8, spice: 1.35, solari: 1.2, water: 1.6, troops: 1.5,
  draw: 1.9, intrigue: 2.0, foldspace: 2.6, carryall: 3.5, deployx: 3,
  secrets: 2, control: 2, kwisatz: 5,
};
function effectValue(list, me) {
  if (!list) return 0;
  let v = 0;
  for (const e of list) {
    const k = e.k || e.kind;
    const n = e.n === undefined ? 1 : e.n;
    let base = VAL[k] === undefined ? 0.6 : VAL[k];
    if (k === 'inf' || k === 'infany') {
      const inf = me.influence || {};
      const max = Math.max(0, ...Object.values(inf));
      base += n * (max >= 4 ? 1 : max >= 2 ? 0.7 : 0);
    }
    if (k === 'draw') base *= 0.8;
    v += base * n;
    if (e.then) v += effectValue(e.then, me) * 0.8;
    if (e.options) v += Math.max(...e.options.map((o) => effectValue(o, me))) * 0.6;
  }
  return v;
}
function costValue(list) {
  if (!list) return 0;
  return list.reduce((v, e) => {
    const k = e.k || e.kind;
    const n = e.n === undefined ? 1 : e.n;
    return v + (VAL[k] === undefined ? 1 : VAL[k]) * n;
  }, 0);
}
function moveScore(card, space, me, st) {
  let v = effectValue(space.gain, me) + effectValue(card.agent, me);
  v -= costValue(space.cost);
  const sp = st.spaces[space.id] || {};
  if (space.maker && sp.bonusSpice) v += sp.bonusSpice * 1.35;
  if (space.control) {
    const owner = st.control && st.control[space.id];
    if (owner === me.idx) v += 0.8;
    else v += 0.5;
  }
  if (space.combat) v += 0.8;
  if (space.id === 'swordmaster' && me.swordmaster) v -= 99;
  if (space.id === 'council' && me.council) v -= 99;
  if (space.id === 'sell') v += (me.spice || 0) >= 2 ? 3 : -2;
  if (space.id === 'swordmaster') {
    // value of the third agent, if affordable
    const ok = (me.solari >= 8) || (me.spice >= 6) || (me.water >= 4) || (me.vp >= 1);
    v += ok ? 5 : -2;
  }
  if (space.id === 'mentat' && me.solari < 2) v -= 3;
  if (space.req === 'fremen2' && (me.influence?.fremen || 0) < 2) v -= 3;
  return Math.round(v * 10) / 10;
}

// ---------------------------------------------------------------- views
function pendingBrief(v) {
  const p = v.pending;
  if (!p) return null;
  const o = { id: p.id, type: p.type, title: p.title, seat: p.seat };
  if (p.type === 'confirm') o.hint = 'value true/false';
  if (p.type === 'chooseNumber') { o.min = p.min; o.max = p.max; o.default = p.default; }
  if (p.type === 'chooseFaction') o.options = p.options;
  if (p.type === 'choose') {
    o.options = (p.options || []).map((x) => ({
      index: x.index, label: x.label, value: x.value,
    }));
  }
  if (p.type === 'acquire') {
    o.persuasion = p.acquire && p.acquire.persuasion;
    o.options = ((p.acquire && p.acquire.options) || []).map((x) => ({
      index: x.index, kind: x.kind, cardId: x.cardId, name: x.name,
      cost: x.cost, affordable: x.affordable, engineValue: x.engineValue,
    }));
  }
  return o;
}

function brief(v, extra) {
  const st = v.state;
  const me = st.players[v.seat];
  const c = st.conflict || {};
  const conflict = {
    id: c.id, name: c.name, level: c.level,
    rewards: rewardText(c.rewards),
    rewardsRaw: c.rewards,
  };
  const out = {
    gameId: v.gameId,
    seat: v.seat,
    name: me.name,
    leader: me.leader && me.leader.name,
    round: st.round,
    phase: st.phase,
    current: st.current,
    prompt: v.prompt,
    me: {
      vp: me.vp, spice: me.spice, solari: me.solari, water: me.water,
      persuasion: me.persuasion, troopsInConflict: me.troopsInConflict,
      strength: me.strength, garrison: me.garrison, supplyTroops: me.supplyTroops,
      agentsAvail: me.agentsAvail, agentsTotal: me.agentsTotal,
      influence: me.influence, alliance: me.alliance,
      swordmaster: me.swordmaster, council: me.council, hasMentat: me.hasMentat,
      handCount: me.handCount, deckCount: me.deckCount, discardCount: me.discardCount,
      intrigueCount: me.intrigueCount, played: me.played,
    },
    conflict,
    hand: (me.hand || []).map((h) => {
      const cd = CAT.cards.get(h.id) || {};
      return { uid: h.uid, ...cardText(cd) };
    }),
    intrigue: (me.intrigue || []).map((id) => {
      const it = CAT.intrigues.get(id) || {};
      return { id, name: it.name || id, text: it.text || effectText(it.effects) };
    }),
    control: st.control,
    board: Object.fromEntries(Object.entries(st.spaces).map(([id, s]) => [id, {
      agents: s.agents, bonusSpice: s.bonusSpice, usedBy: s.usedBy, voiceBlock: s.voiceBlock,
    }])),
    opponents: st.players.filter((p) => p.idx !== v.seat).map((p) => ({
      idx: p.idx, name: p.name, leader: p.leader && p.leader.name,
      vp: p.vp, spice: p.spice, solari: p.solari, water: p.water,
      influence: p.influence, alliance: p.alliance,
      troopsInConflict: p.troopsInConflict, strength: p.strength,
      agentsAvail: p.agentsAvail, garrison: p.garrison,
      handCount: p.handCount, intrigueCount: p.intrigueCount, done: p.done,
    })),
    row: (st.imperiumRow || []).map((h) => {
      const cd = CAT.cards.get(h.id) || {};
      return { uid: h.uid, id: h.id, name: cd.name, cost: cd.cost, faction: cd.faction || '',
        agent: effectText(cd.agent), reveal: effectText(cd.reveal) };
    }),
    reserve: st.reserve,
    log: (st.log || []).slice(-6).map((e) => e.msg),
  };
  if (v.pending) out.pending = pendingBrief(v);
  if (v.over) { out.over = true; out.winner = v.winner; }

  // annotate legal actions with move indexes
  const moves = [];
  const reveals = [];
  const plots = [];
  for (const a of v.legalActions || []) {
    if (a.type === 'playAgent') {
      const cd = CAT.cards.get(a.cardId) || {};
      const sp = CAT.spaces.get(a.spaceId) || {};
      const meP = st.players[v.seat];
      const sc = moveScore(cd, sp, meP, st);
      moves.push({
        n: moves.length, cardUid: a.cardUid, card: cd.name || a.cardId,
        spaceId: a.spaceId, space: sp.name || a.spaceId,
        spaceText: sp.text || '', cost: effectText(sp.cost), gain: effectText(sp.gain),
        agent: effectText(cd.agent), score: sc, combat: !!sp.combat,
      });
    } else if (a.type === 'takeReveal') reveals.push({ type: 'takeReveal' });
    else if (a.type === 'playIntrigue') {
      const it = CAT.intrigues.get(a.cardId) || {};
      plots.push({ type: 'playIntrigue', cardId: a.cardId, name: it.name, text: it.text || effectText(it.effects) });
    }
  }
  moves.sort((x, y) => y.score - x.score);
  moves.forEach((m, i) => { m.n = i; });
  if (moves.length) out.moves = moves;
  if (reveals.length) out.reveal = { available: true };
  if (plots.length) out.plots = plots;
  if (extra) Object.assign(out, extra);
  return out;
}

function print(o) { console.log(JSON.stringify(o, null, 1)); }

// ---------------------------------------------------------------- commands
async function getView(s) {
  return api(`/api/games/${game().gameId}/state?${q(s)}`);
}

async function waitForMyTurn(s, timeout = 25000) {
  const g = game();
  let v = await getView(s);
  const start = Date.now();
  while (!v.over && !(v.pending && v.pending.mine) &&
         !(v.state.phase === 'playerTurns' && v.state.current === s.index)) {
    const left = timeout - (Date.now() - start);
    if (left <= 0) break;
    const waitMs = Math.min(25000, Math.max(1000, left));
    v = await api(`/api/games/${g.gameId}/wait?${q(s)}&since=${v.version}&timeout=${waitMs}`);
  }
  // The engine may raise a decision a moment after the turn reaches us.
  if (!v.over && !(v.pending && v.pending.mine)) {
    const sv = await settle(s, v.version, 700);
    if (sv.pending && sv.pending.mine) v = sv;
  }
  return v;
}

async function cmdBrief() {
  const { s } = seat();
  const timeout = A.timeout ? Number(A.timeout) : 25000;
  const v = await waitForMyTurn(s, timeout);
  if (v.error) { print({ error: v.error }); process.exit(2); }
  print(brief(v));
}

async function cmdStatus() {
  const g = game();
  const v = await api(`/api/games/${g.gameId}/spectate`);
  const st = v.state;
  print({
    gameId: g.gameId, over: st.over, winner: st.winner,
    round: st.round, phase: st.phase, current: st.current,
    conflict: st.conflict && { name: st.conflict.name, level: st.conflict.level, rewards: rewardText(st.conflict.rewards) },
    players: st.players.map((p) => ({
      idx: p.idx, name: p.name, leader: p.leader && p.leader.name,
      vp: p.vp, spice: p.spice, solari: p.solari, water: p.water,
      influence: p.influence, alliance: p.alliance,
      troopsInConflict: p.troopsInConflict, strength: p.strength,
      agentsAvail: p.agentsAvail, garrison: p.garrison, done: p.done,
    })),
    log: (st.log || []).slice(-12).map((e) => e.msg),
  });
}

async function settle(s, prevVersion, ms = 2000) {
  const start = Date.now();
  let last = prevVersion;
  let lastChange = Date.now();
  let v = await getView(s);
  while (Date.now() - start < ms) {
    if (v.over) return v;
    if (v.pending && v.pending.mine) return v;
    if (v.version !== last) { last = v.version; lastChange = Date.now(); }
    // The engine runs asynchronously; give it a quiet moment to raise a prompt.
    if (Date.now() - lastChange > 350 && v.version === last) return v;
    await sleep(80);
    v = await getView(s);
  }
  return v;
}

async function cmdAct() {
  const { g, s } = seat();
  let body;
  if (A.move !== undefined) {
    const v = await getView(s);
    // rebuild moves from the current view to resolve index -> ids
    const actions = (v.legalActions || []).filter((a) => a.type === 'playAgent');
    const seen = [];
    const meP = v.state.players[v.seat];
    for (const a of actions) {
      const cd = CAT.cards.get(a.cardId) || {};
      const sp = CAT.spaces.get(a.spaceId) || {};
      seen.push({ a, score: moveScore(cd, sp, meP, v.state) });
    }
    seen.sort((x, y) => y.score - x.score);
    const pick = seen[Number(A.move)];
    if (!pick) throw new Error('move index out of range: ' + A.move + ' (have ' + seen.length + ')');
    body = { type: 'playAgent', cardUid: pick.a.cardUid, spaceId: pick.a.spaceId };
  } else {
    const type = A.type || 'takeReveal';
    body = { type };
    if (A.card) body.cardId = A.card;
    if (A.cardUid) body.cardUid = A.cardUid;
    if (A.space) body.spaceId = A.space;
  }
  const v0 = await getView(s);
  const res = await api(`/api/games/${g.gameId}/actions`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ seat: s.index, token: s.token, ...body }),
  });
  const v = await settle(s, res.version);
  print(brief(v, { acted: body }));
}

async function cmdDecide() {
  const { g, s } = seat();
  const v0 = await getView(s);
  if (!v0.pending || !v0.pending.mine) throw new Error('no pending decision for this seat');
  const body = { seat: s.index, token: s.token, decisionId: v0.pending.id };
  if (A.index !== undefined) body.index = Number(A.index);
  else if (A.value !== undefined) {
    let val = A.value;
    if (val === 'true') val = true;
    else if (val === 'false') val = false;
    else if (!isNaN(Number(val)) && val !== '') val = Number(val);
    body.value = val;
  } else throw new Error('decide needs --index or --value');
  const res = await api(`/api/games/${g.gameId}/decisions`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const v = await settle(s, res.version);
  print(brief(v, { decided: body }));
}

// auto-resolve low-stakes decisions
function chooseFactionFor(me, pref) {
  const inf = me.influence || {};
  const ids = Object.keys(inf);
  const order = pref ? [pref].concat(ids.filter((x) => x !== pref)) : ids;
  // Prefer a faction at 3 influence (one away from alliance), then 1 (one from VP).
  let best = order[0], bestScore = -1e9;
  for (const id of order) {
    const n = inf[id] || 0;
    let sc = -n;
    if (n === 3) sc += 10;
    if (n === 1) sc += 5;
    if (n === 4) sc -= 4;
    if (id === pref) sc += 2;
    if (sc > bestScore) { bestScore = sc; best = id; }
  }
  return best;
}
function autoChoose(p, me, st) {
  const opts = (p.options || []).filter((o) => o.value !== null && o.value !== undefined);
  const pool = opts.length ? opts : (p.options || []);
  if (!pool.length) return { index: 0 };
  let best = pool[0], bestSc = -1e9;
  for (const o of pool) {
    let sc = 0;
    if (o.value && typeof o.value === 'object') sc = effectValue([o.value], me);
    if (/VP|victory/i.test(o.label || '')) sc += 8;
    if (/influence/i.test(o.label || '')) sc += 3;
    if (/spice/i.test(o.label || '')) sc += 1.2;
    if (/water/i.test(o.label || '')) sc += 1.4;
    if (/troop/i.test(o.label || '')) sc += 1.3;
    if (/persuasion/i.test(o.label || '')) sc += 1.6;
    if (o.value === null) sc -= 2;
    if (sc > bestSc) { bestSc = sc; best = o; }
  }
  return { index: best.index };
}
async function answerPending(v, s, pref) {
  const p = v.pending;
  const me = v.state.players[v.seat];
  const body = { seat: s.index, token: s.token, decisionId: p.id };
  if (p.type === 'confirm') {
    body.value = true;
  } else if (p.type === 'chooseFaction') {
    body.value = chooseFactionFor(me, pref);
  } else if (p.type === 'choose') {
    Object.assign(body, autoChoose(p, me, v.state));
  } else if (p.type === 'chooseNumber') {
    body.value = p.max;
  } else if (p.type === 'acquire') {
    const opts = (p.acquire && p.acquire.options) || [];
    const buys = opts.filter((o) => o.affordable && o.kind !== 'done' && o.cost > 0);
    // Buy the most expensive affordable card that still leaves us able to buy;
    // simple heuristic: buy the highest-cost affordable card once, then done.
    if (buys.length && (p.acquire.persuasion || 0) >= Math.min(...buys.map((b) => b.cost))) {
      buys.sort((a, b) => b.cost - a.cost);
      const card = CAT.cards.get(buys[0].cardId) || {};
      const want = (card.reveal && card.reveal.length) || (card.agent && card.agent.length);
      if (want || buys[0].cost <= 3) return { ...body, index: buys[0].index };
    }
    const done = opts.find((o) => o.kind === 'done');
    return done ? { ...body, index: done.index } : { ...body, value: 'done' };
  } else {
    throw new Error('auto cannot answer decision type ' + p.type);
  }
  return body;
}

async function cmdAuto() {
  const { g, s } = seat();
  const pref = A.faction;
  for (let i = 0; i < 80; i++) {
    const v = await getView(s);
    if (v.over) { print(brief(v)); return; }
    if (!v.pending || !v.pending.mine) { print(brief(v, { autoDone: true })); return; }
    const p = v.pending;
    const simple = p.type === 'acquire' || p.type === 'chooseFaction' ||
      (p.type === 'confirm' && !/combat|intrigue|play|deploy|retreat/i.test(p.title));
    if (!simple) { print(brief(v, { autoStopped: true })); return; }
    const body = await answerPending(v, s, pref);
    const res = await api(`/api/games/${g.gameId}/decisions`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    await settle(s, res.version, 1500);
    await sleep(80);
  }
  throw new Error('auto loop exceeded');
}

// ---------------------------------------------------------------- policy runner
const DEFAULT_POLICY = {
  persona: 'balanced',
  spaceBonus: {},
  cardBonus: {},
  buyOrder: ['kwisatz-haderach', 'swordmaster-card', 'gurney-halleck', 'thufir-hawat',
    'duncan-idaho', 'lady-jessica', 'liet-kynes', 'chani', 'stilgar', 'fremen-camp',
    'carryall', 'choam-directorship', 'opulence', 'missionaria', 'sardaukar-infantry'],
  buyMax: 2,
  buyThreshold: 3.5,
  aggression: 0.65,
  factionPref: ['fremen', 'guild', 'emperor', 'bg'],
  plotPolicy: 'value',           // value | never | aggressive
  combatIntrigue: 'ifBehind',    // always | ifBehind | never
  revealMinPersuasion: 0,        // reveal only if at least this much persuasion (or no agents)
  interactive: true,             // stop for combat deploy / combat cards
  notes: '',
};
function policyFor(seatIdx) {
  const p = A.policy || `/tmp/opencode/policy-${seatIdx}.json`;
  let pol = {};
  try { pol = JSON.parse(fs.readFileSync(p, 'utf8')); } catch { pol = {}; }
  return { ...DEFAULT_POLICY, ...pol };
}
function buyStatePath(seatIdx) { return path.join(os.tmpdir(), `dune-llm-buys-${seatIdx}.json`); }
function loadBuys(seatIdx) {
  try { return JSON.parse(fs.readFileSync(buyStatePath(seatIdx), 'utf8')); }
  catch { return { round: -1, count: 0 }; }
}
function saveBuys(seatIdx, b) { fs.writeFileSync(buyStatePath(seatIdx), JSON.stringify(b)); }

function factionScore(pol, me, id) {
  const inf = me.influence || {};
  const n = inf[id] || 0;
  let sc = 0;
  const pref = pol.factionPref || [];
  const i = pref.indexOf(id);
  if (i >= 0) sc += (pref.length - i) * 1.5;
  if (n === 3) sc += 8;       // one from alliance
  if (n === 1) sc += 4;       // one from VP
  if (n === 4) sc -= 3;
  return sc;
}
function policyFaction(pol, me, opts) {
  const ids = opts ? opts.map((o) => o.value) : Object.keys(me.influence || {});
  let best = ids[0], bestSc = -1e9;
  for (const id of ids) {
    const sc = factionScore(pol, me, id);
    if (sc > bestSc) { bestSc = sc; best = id; }
  }
  return best;
}
function policyOptionScore(o, me, pol) {
  let sc = 0;
  if (o.value && typeof o.value === 'object') sc += effectValue([o.value], me);
  const lab = o.label || '';
  if (/VP|victory/i.test(lab)) sc += 9;
  if (/alliance/i.test(lab)) sc += 6;
  if (/influence/i.test(lab)) sc += 3;
  if (/persuasion/i.test(lab)) sc += 1.7;
  if (/spice/i.test(lab)) sc += 1.2;
  if (/water/i.test(lab)) sc += 1.4;
  if (/troop/i.test(lab)) sc += 1.3;
  if (/solari/i.test(lab)) sc += 1.1;
  if (/draw|card/i.test(lab)) sc += 1.5;
  if (/intrigue/i.test(lab)) sc += 1.8;
  if (/trash|discard|lose/i.test(lab)) sc -= 1.5;
  if (o.value === null) sc -= 3;
  return sc;
}
function policyChoose(pol, me, p) {
  const pool = (p.options || []).filter((o) => o.value !== null && o.value !== undefined);
  const use = pool.length ? pool : (p.options || []);
  let best = use[0], bestSc = -1e9;
  for (const o of use) {
    const sc = policyOptionScore(o, me, pol);
    if (sc > bestSc) { bestSc = sc; best = o; }
  }
  return best;
}
function policyConfirm(pol, me, p, v) {
  const t = p.title || '';
  if (/combat|intrigue|endgame/i.test(t)) {
    if (pol.combatIntrigue === 'never') return false;
    if (pol.combatIntrigue === 'ifBehind') {
      // behind if our strength is not the highest
      const strengths = v.state.players.map((x) => x.strength || 0);
      return (me.strength || 0) >= Math.max(...strengths) - 1;
    }
    return true;
  }
  return true;
}
function policyDeploy(pol, me, p) {
  const max = Number(p.max || 0);
  if (max <= 0) return 0;
  let n = Math.round((me.garrison || 0) * (Number(pol.aggression) || 0.6));
  n = Math.max(1, Math.min(max, n));
  // Do not overcommit when the reward is small and troops are scarce.
  if ((me.garrison || 0) <= 2) n = Math.min(n, 1);
  return n;
}
function buyScore(pol, o, me) {
  const card = CAT.cards.get(o.cardId) || {};
  let sc = 0;
  const idx = (pol.buyOrder || []).indexOf(o.cardId);
  if (idx >= 0) sc += 12 - idx * 0.7;
  sc += effectValue(card.agent, me) * 0.8 + effectValue(card.reveal, me) * 0.6;
  sc += (Number(o.cost) || 0) * 0.6;
  if (card.faction && (pol.factionPref || []).includes(card.faction)) sc += 2;
  if (card.id === 'swordmaster-card' && me.swordmaster) sc -= 20;
  if (card.id === 'kwisatz-haderach' && (me.influence?.bg || 0) < 2) sc -= 2;
  return sc;
}
function policyAcquire(pol, me, p, seatIdx, round) {
  const opts = (p.acquire && p.acquire.options) || [];
  const done = opts.find((o) => o.kind === 'done');
  let buys = loadBuys(seatIdx);
  if (buys.round !== round) { buys = { round, count: 0 }; }
  if (buys.count >= (pol.buyMax || 2)) return done ? { index: done.index } : { value: 'done' };
  const candidates = opts.filter((o) => o.affordable && o.kind !== 'done' && o.cost > 0);
  if (!candidates.length) return done ? { index: done.index } : { value: 'done' };
  candidates.sort((a, b) => buyScore(pol, b, me) - buyScore(pol, a, me));
  const best = candidates[0];
  if (buyScore(pol, best, me) < (pol.buyThreshold || 3.5)) {
    return done ? { index: done.index } : { value: 'done' };
  }
  buys.count++;
  saveBuys(seatIdx, buys);
  return { index: best.index };
}
function isInteractiveDecision(p, pol) {
  if (!pol.interactive) return false;
  const t = p.title || '';
  if (p.type === 'chooseNumber' && /deploy|retreat/i.test(t)) return true;
  if (p.type === 'choose' && /combat|conflict|intrigue|endgame|win|discard|trash|retreat|test of humanity|voice|play|spend/i.test(t)) return true;
  if (p.type === 'confirm' && /combat|conflict|intrigue|endgame|win|spend.*strength|discard|retreat|play/i.test(t)) return true;
  return false;
}
async function policyAnswer(v, s, pol) {
  const p = v.pending;
  const me = v.state.players[v.seat];
  const body = { seat: s.index, token: s.token, decisionId: p.id };
  if (p.type === 'confirm') { body.value = policyConfirm(pol, me, p, v); return body; }
  if (p.type === 'chooseFaction') {
    const ids = (p.options || []).map((o) => o.value);
    body.value = policyFaction(pol, me, p.options) || ids[0];
    return body;
  }
  if (p.type === 'choose') {
    const o = policyChoose(pol, me, p);
    body.index = o.index; return body;
  }
  if (p.type === 'chooseNumber') {
    body.value = policyDeploy(pol, me, p);
    return body;
  }
  if (p.type === 'acquire') {
    return { ...body, ...policyAcquire(pol, me, p, s.index, v.state.round) };
  }
  throw new Error('policy cannot answer ' + p.type);
}

function chooseMove(v, pol) {
  const me = v.state.players[v.seat];
  const st = v.state;
  const actions = (v.legalActions || []).filter((a) => a.type === 'playAgent');
  if (!actions.length) return null;
  let best = null, bestSc = -1e9;
  for (const a of actions) {
    const cd = CAT.cards.get(a.cardId) || {};
    const sp = CAT.spaces.get(a.spaceId) || {};
    let sc = moveScore(cd, sp, me, st);
    sc += Number((pol.spaceBonus || {})[a.spaceId] || 0);
    sc += Number((pol.cardBonus || {})[a.cardId] || 0);
    if (sp.faction && (pol.factionPref || []).includes(sp.faction)) sc += 1.2;
    if (sp.combat) sc += (Number(pol.aggression) || 0.6) * 1.5;
    if (sp.id === 'swordmaster') {
      const ok = (me.solari >= 8) || (me.spice >= 6) || (me.water >= 4) || (me.vp >= 1);
      sc += ok ? 5 : -4;
    }
    if (sp.id === 'sell' && (me.spice || 0) < 2) sc -= 4;
    if (sp.id === 'mentat' && me.solari < 2) sc -= 4;
    if (best === null || sc > bestSc) { best = { a, sc }; bestSc = sc; }
  }
  return best && best.a;
}
function choosePlot(v, pol) {
  if (pol.plotPolicy === 'never') return null;
  const plots = (v.legalActions || []).filter((a) => a.type === 'playIntrigue');
  if (!plots.length) return null;
  const me = v.state.players[v.seat];
  // Only auto-play clearly good, affordable plots. Combat/endgame cards are not legal here.
  const good = plots.map((a) => {
    const it = CAT.intrigues.get(a.cardId) || {};
    let sc = 0;
    if (/influence/i.test(it.text || '')) sc += 4;
    if (/VP/i.test(it.text || '')) sc += 7;
    if (/draw|card/i.test(it.text || '')) sc += 2;
    if (/water|spice|solari/i.test(it.text || '')) sc += 1.5;
    if (/deploy|troop/i.test(it.text || '')) sc += 1.5;
    if (/mentat/i.test(it.text || '')) sc += 3;
    if (/recall/i.test(it.text || '')) sc += 1;
    if (/acquire/i.test(it.text || '')) sc += 2;
    return { a, sc, text: it.text || '' };
  }).sort((x, y) => y.sc - x.sc);
  const top = good[0];
  if (!top || top.sc < 2.5) return null;
  // Do not spam: one plot per turn unless aggressive.
  if (pol.plotPolicy !== 'aggressive' && me.playedCount > 0 && Math.random() < 0.5) return null;
  return top.a;
}

async function cmdRound() {
  const { g, s } = seat();
  const pol = policyFor(s.index);
  const maxWait = A.maxwait ? Number(A.maxwait) : 85000;
  const startRound = (await getView(s)).state.round;
  const started = Date.now();
  let steps = 0;
  let actionsTaken = 0;
  let decisionsTaken = 0;
  let lastVersion = 0;
  let idle = 0;
  while (steps++ < 500) {
    let v = await getView(s);
    lastVersion = v.version;
    if (v.over) {
      print(brief(v, { roundDone: true, actionsTaken, decisionsTaken }));
      return;
    }
    if (v.pending && v.pending.mine) {
      if (isInteractiveDecision(v.pending, pol)) {
        print(brief(v, {
          stop: 'decision',
          reason: 'LLM decision requested: ' + v.pending.title,
          actionsTaken, decisionsTaken,
        }));
        return;
      }
      const body = await policyAnswer(v, s, pol);
      const res = await api(`/api/games/${g.gameId}/decisions`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      decisionsTaken++;
      await settle(s, res.version, 1500);
      idle = 0;
      continue;
    }
    if (v.state.phase === 'playerTurns' && v.state.current === s.index) {
      const me = v.state.players[v.seat];
      const plot = choosePlot(v, pol);
      if (plot) {
        const res = await api(`/api/games/${g.gameId}/actions`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seat: s.index, token: s.token, type: 'playIntrigue', cardId: plot.cardId }),
        });
        actionsTaken++;
        await settle(s, res.version, 1500);
        idle = 0;
        continue;
      }
      if (me.agentsAvail > 0) {
        const move = chooseMove(v, pol);
        if (move) {
          const res = await api(`/api/games/${g.gameId}/actions`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ seat: s.index, token: s.token, type: 'playAgent', cardUid: move.cardUid, spaceId: move.spaceId }),
          });
          actionsTaken++;
          await settle(s, res.version, 1500);
          idle = 0;
          continue;
        }
      }
      if ((v.legalActions || []).some((a) => a.type === 'takeReveal')) {
        const res = await api(`/api/games/${g.gameId}/actions`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seat: s.index, token: s.token, type: 'takeReveal' }),
        });
        actionsTaken++;
        await settle(s, res.version, 1500);
        idle = 0;
        continue;
      }
    }
    // not our turn (or between decisions): wait for a change
    if (v.state.round !== startRound && !(v.pending && v.pending.mine)) {
      print(brief(v, { roundDone: true, actionsTaken, decisionsTaken }));
      return;
    }
    if (Date.now() - started > maxWait) {
      print(brief(v, { stop: 'waiting', actionsTaken, decisionsTaken }));
      return;
    }
    let w;
    try {
      w = await api(`/api/games/${g.gameId}/wait?${q(s)}&since=${v.version}&timeout=20000`);
    } catch (e) {
      if (e.status === 409) { await sleep(300); continue; }
      throw e;
    }
    if (w.version === v.version) {
      idle++;
      if (idle > 6 && Date.now() - started > 120000) {
        print(brief(w, { stop: 'idle', actionsTaken, decisionsTaken }));
        return;
      }
    } else idle = 0;
  }
  const v = await getView(s);
  print(brief(v, { stop: 'maxSteps', actionsTaken, decisionsTaken }));
}

async function cmdLog() {  const g = game();
  const n = Number(A._[1] || A.n || 20);
  const v = await api(`/api/games/${g.gameId}/log`);
  const log = v.log || v.state?.log || [];
  for (const e of log.slice(-n)) console.log(e.msg || e);
}

async function cmdRaw() {
  const { s } = seat();
  print(await getView(s));
}

(async () => {
  const cmd = A._[0] || 'brief';
  try {
    if (cmd === 'brief') await cmdBrief();
    else if (cmd === 'status') await cmdStatus();
    else if (cmd === 'act') await cmdAct();
    else if (cmd === 'decide') await cmdDecide();
    else if (cmd === 'auto') await cmdAuto();
    else if (cmd === 'round') await cmdRound();
    else if (cmd === 'log') await cmdLog();
    else if (cmd === 'raw') await cmdRaw();
    else throw new Error('unknown command: ' + cmd);
  } catch (e) {
    console.error('ERR', e.message);
    if (e.body) console.error(JSON.stringify(e.body));
    process.exit(1);
  }
})();
