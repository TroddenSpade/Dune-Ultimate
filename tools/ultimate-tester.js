#!/usr/bin/env node
/* Dune: Imperium - Ultimate persona test harness.
 *
 * Plays full games with a distinct policy ("persona") per seat so different
 * strategies are exercised, then reports balance and quality metrics. Seats are
 * driven as external players through the same public engine API the browser and
 * bot server use (G.playAgent / G.takeReveal / G.bgAction / G.bgLegalActions).
 *
 *   node tools/ultimate-tester.js --players 2,3,4 --games 8 --maps auto,cross4
 *   node tools/ultimate-tester.js --json report.json
 *
 * Personas: aggressive, economic, political, balanced.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.dirname(__dirname);
const src = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashSeed(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function parseArgs() {
  const a = { players: [2, 3, 4], games: 6, maps: ['auto'], seed: 'test', json: null };
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--players') a.players = argv[++i].split(',').map(Number);
    else if (k === '--games') a.games = parseInt(argv[++i], 10);
    else if (k === '--maps') a.maps = argv[++i].split(',').map((s) => s.trim());
    else if (k === '--seed') a.seed = argv[++i];
    else if (k === '--json') a.json = argv[++i];
  }
  return a;
}

const PERSONAS = ['aggressive', 'economic', 'political', 'balanced'];

/* ---------- one game ---------- */
function makeSandbox(seed) {
  const sandbox = {};
  sandbox.console = console;
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  const m = Object.create(Math);
  m.random = mulberry32(hashSeed(seed));
  sandbox.Math = m;
  sandbox.setTimeout = setTimeout;
  sandbox.clearTimeout = clearTimeout;
  return sandbox;
}

function personaFor(seat, names) { return names[seat % names.length]; }

function influenceThresholdBonus(p, f) {
  if (!f || !p.influence) return 0;
  var v = p.influence[f] || 0;
  if (v === 1) return 5; // next point reaches 2 influence (+1 VP)
  if (v === 3) return 7; // next point reaches 4 (alliance +1 VP)
  return 0;
}

function effectScoreFor(p, e) {
  const k = e.kind || e.k;
  const n = e.n || 1;
  if (k === 'vp') return n * 9;
  if (k === 'spice' || k === 'solari') return n * 2;
  if (k === 'water') return n * 1.5;
  if (k === 'troops') return n * 2;
  if (k === 'inf' || k === 'infany' || k === 'influence2') return n * 2 + influenceThresholdBonus(p, e.arg);
  if (k === 'intrigue') return n * 1.2;
  if (k === 'persuasion' || k === 'draw') return n * 1.7;
  if (k === 'swords') return n * 2.5;
  return 0;
}

function scoreSpace(persona, p, def, sp, G) {
  let s = 1 + Math.random() * 0.5;
  (sp.gain || []).forEach((e) => { s += effectScoreFor(p, e); });
  (def.agent || []).forEach((e) => { s += effectScoreFor(p, e) * 0.7; });
  if (sp.combat) s += persona === 'aggressive' ? 4 : (persona === 'political' ? 0.5 : 1);
  if (sp.faction) s += persona === 'political' ? 3 : 1;
  if (sp.maker) s += persona === 'economic' ? 3 : 1;
  if (sp.area === 'landsraad') s += persona === 'political' ? 2.5 : 0.5;
  if (persona === 'balanced') {
    if (sp.combat) s += 1.5;
    if (sp.faction) s += 1.5;
    if (sp.maker) s += 1.5;
    if (sp.area === 'landsraad') s += 1;
  }
  return s;
}

function chooseAgent(persona, p, G) {
  const S = G.getState();
  const spaces = S.spaces || {};
  const opts = [];
  for (const card of p.hand) {
    const def = G.cardById(card.id);
    if (!def || !def.icons || !def.icons.length) continue;
    for (const spaceId of Object.keys(spaces)) {
      if (G.canPlace(p, def, spaceId)) {
        const sp = G.spaceById(spaceId);
        opts.push({ card, def, spaceId, score: scoreSpace(persona, p, def, sp, G) });
      }
    }
  }
  if (!opts.length) return null;
  opts.sort((a, b) => b.score - a.score);
  return opts[0];
}

function scoreMil(persona, a) {
  let s = 0;
  if (a.action === 'orbital') s = persona === 'aggressive' ? 7 : (persona === 'balanced' ? 5.5 : (persona === 'political' ? 4 : 3));
  else if (a.action === 'march') s = persona === 'aggressive' ? 5 : (persona === 'balanced' ? 4 : 2.5);
  else if (a.action === 'claim') s = persona === 'economic' || persona === 'political' ? 4.5 : (persona === 'balanced' ? 4 : 3);
  else if (a.action === 'deploy') s = persona === 'aggressive' ? 4 : (persona === 'balanced' ? 3.5 : 2);
  else if (a.action === 'fortify') s = persona === 'economic' ? 2 : 1;
  else if (a.action === 'pass') s = -1;
  // Prefer larger moves (more troops committed) and towards the conflict region.
  if (a.n) s += Math.min(a.n, 3) * 0.3;
  return s + Math.random() * 0.5;
}

function describeMil(a) {
  if (!a) return '';
  if (a.action === 'march') return 'march ' + a.n + ' ' + a.from + ' -> ' + a.to;
  if (a.action === 'deploy') return 'deploy ' + a.n + ' -> ' + a.to;
  if (a.action === 'orbital') return 'orbital ' + a.n + ' to conflict';
  if (a.action === 'claim') return 'claim ' + a.region;
  if (a.action === 'fortify') return 'fortify ' + a.region;
  return a.action;
}

async function playOne(cfg) {
  const sandbox = makeSandbox(cfg.seed + ':engine');
  sandbox.setTimeout = setTimeout;
  let currentSeat = 0;
  const buyState = {};
  const tlog = [];
  sandbox.UI = {
    render() {}, log() {}, toast() {},
    setPrompt() {},
    confirm: async () => true,
    chooseNumber: async (title, min, max, d, seat) => {
      const persona = cfg.personas[(typeof seat === 'number' ? seat : 0) % cfg.personas.length];
      if (/conflict zone/i.test(String(title))) {
        const frac = { aggressive: 1, political: 0.7, economic: 0.6, balanced: 0.8 }[persona];
        const v = Math.max(min, Math.min(max, Math.round(max * (frac == null ? 0.75 : frac))));
        tlog.push({ kind: 'commit', seat, value: v });
        return v;
      }
      return typeof d === 'number' ? d : max;
    },
    chooseFaction: async (t, list) => list[0],
    choose: async (opts, seat) => {
      const list = (opts && opts.options) || [];
      if (/Secret Battleground order/i.test(String(opts && opts.title))) {
        const attacks = list.filter((o) => o.value !== null && o.value !== undefined);
        if (!attacks.length) return null;
        let best = attacks[0], bestRatio = -1e9;
        for (const o of attacks) {
          const m = String(o.label).match(/(\d+)\s+vs\s+(\d+)/);
          const ratio = m ? (+m[1] - +m[2]) : 0;
          if (ratio > bestRatio) { bestRatio = ratio; best = o; }
        }
        tlog.push({ kind: 'order', seat, target: best.value, label: best.label });
        return best.value;
      }
      const title = String(opts && opts.title);
      if (/choose your home base/i.test(title)) {
        const persona = cfg.personas[(typeof seat === 'number' ? seat : 0) % cfg.personas.length];
        const wants = { aggressive: ['Troop'], economic: ['Solari', 'Spice'], political: ['Water'], balanced: [] }[persona] || [];
        const score = (o) => {
          let s = Math.random() * 0.2;
          wants.forEach((w) => { if (String(o.label).indexOf(w) >= 0) s += 3; });
          return s;
        };
        const best = list.slice().sort((a, b) => score(b) - score(a))[0];
        tlog.push({ kind: 'base', seat, label: best && best.label });
        return best ? best.value : null;
      }
      if (/place a starting troop in a .* region/i.test(title)) {
        const S = sandbox.window.Game.getState();
        const persona = cfg.personas[(typeof seat === 'number' ? seat : 0) % cfg.personas.length];
        const scoreRegion = (id) => {
          const r = S && S.bg && S.bg.regions ? S.bg.regions[id] : null;
          if (!r) return 0;
          const inc = r.income || {};
          let s = (inc.solari || 0) + (inc.spice || 0) + (inc.water || 0) * 0.8 + (r.defense || 0) * 0.7;
          if (persona === 'aggressive') s += (r.defense || 0) * 1.2 + (inc.troop || 0);
          if (persona === 'economic') s += (inc.solari || 0) + (inc.spice || 0) * 1.3;
          if (persona === 'political') s += (r.adjacent || []).length * 0.15;
          if (persona === 'balanced') s += (r.defense || 0) * 0.5;
          return s + Math.random() * 0.05;
        };
        const best = list.slice().sort((a, b) => scoreRegion(b.value) - scoreRegion(a.value))[0];
        tlog.push({ kind: 'presence', seat, region: best && best.value });
        return best ? best.value : null;
      }
      const first = list.find((o) => o.value !== null && o.value !== undefined);
      return first ? first.value : (list[0] ? list[0].value : null);
    },
    acquireChoice: async (p) => {
      const S = sandbox.window.Game.getState();
      const persona = personaFor(p.idx, cfg.personas);
      const key = p.idx;
      buyState[key] = (buyState[key] || 0) + 1;
      if (buyState[key] > 4) return 'done';
      const cardScore = (def) => {
        let s = def.cost * 0.3;
        ['reveal', 'agent', 'acquire'].forEach((slot) => (def[slot] || []).forEach((e) => { s += effectScoreFor(p, e); }));
        const has = (kinds) => (def.reveal || []).some((e) => kinds.includes(e.kind || e.k));
        if (persona === 'aggressive') s += has(['swords']) ? 4 : 0;
        if (persona === 'political') s += has(['inf', 'infany', 'influence2']) ? 4 : 0;
        if (persona === 'economic') s += has(['spice', 'solari']) ? 4 : 0;
        return s;
      };
      const row = S.imperiumRow.map((c, i) => ({ i, def: sandbox.window.Game.cardById(c.id) }))
        .filter((x) => x.def && x.def.cost <= p.persuasion);
      if (!row.length) return 'done';
      row.sort((a, b) => cardScore(b.def) - cardScore(a.def));
      return 'row:' + row[0].i;
    },
  };
  vm.createContext(sandbox, { name: 'tester' });
  vm.runInContext(src('data.js'), sandbox, { filename: 'data.js' });
  vm.runInContext(src('data-uprising.js'), sandbox, { filename: 'data-uprising.js' });
  vm.runInContext(src('data-ultimate.js'), sandbox, { filename: 'data-ultimate.js' });
  vm.runInContext(src('engine.js'), sandbox, { filename: 'engine.js' });
  vm.runInContext(src('engine-ultimate.js'), sandbox, { filename: 'engine-ultimate.js' });

  const G = sandbox.window.Game;
  const leaders = sandbox.window.DATA.LEADERS.map((l) => l.id);
  // Shuffle leaders per game so a persona isn't permanently paired with one
  // leader, then give each seat a distinct leader.
  const lrng = mulberry32(hashSeed(cfg.seed + ':leaders'));
  const pool = leaders.slice();
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(lrng() * (i + 1)); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  const chosen = pool.slice(0, cfg.players);
  const rules = { aiDelay: 0 };
  if (cfg.map && cfg.map !== 'auto') rules.map = cfg.map;

  const metrics = { military: {}, errors: [], anomalies: [], transcript: tlog };
  const origBg = G.bgAction;
  G.bgAction = async function (payload) {
    const act = payload && payload.action;
    metrics.military[act] = (metrics.military[act] || 0) + 1;
    return origBg.apply(this, arguments);
  };

  try {
    await G.start({
      playerCount: cfg.players,
      names: chosen.map((_, i) => cfg.personas[i % cfg.personas.length]),
      isAI: chosen.map(() => false),
      leaders: chosen,
      variant: 'ultimate',
      rules,
    });
  } catch (err) {
    metrics.errors.push('start: ' + err.message);
    return finish(G, metrics, cfg);
  }

  let guard = 0;
  let lastSig = '';
  while (guard++ < 30000) {
    const S = G.getState();
    if (!S || S.over) break;
    if (S.phase !== 'playerTurns') { await tick(); continue; }
    const p = S.players[S.current];
    if (!p || p.done) { await tick(); continue; }
    const persona = personaFor(p.idx, cfg.personas);
    try {
      const la = G.bgLegalActions(p.idx) || [];
      const canReveal = la.some((a) => a.action === 'reveal') || !p.bgRevealed;
      const mil = la.filter((a) => a.action !== 'reveal' && a.action !== 'pass');
      let acted = false;
      let actionDesc = '';
      // 1. agent placement
      if (!p.bgRevealed && p.agentsAvail > 0) {
        const a = chooseAgent(persona, p, G);
        if (a) { await G.playAgent(a.card.uid, a.spaceId); acted = true; actionDesc = 'agent: ' + a.card.id + ' -> ' + a.spaceId; }
      }
      // 2. reveal
      if (!acted && !p.bgRevealed) { await G.takeReveal(); acted = true; actionDesc = 'reveal hand'; }
      // 3. military
      if (!acted && mil.length) {
        const best = mil.slice().sort((x, y) => scoreMil(persona, y) - scoreMil(persona, x))[0];
        if (best && scoreMil(persona, best) > 0) {
          const ok = await G.bgAction(best);
          acted = !!ok;
          if (ok) actionDesc = 'military: ' + describeMil(best);
          if (!ok) metrics.rejected = (metrics.rejected || 0) + 1;
        }
      }
      // 4. pass
      if (!acted) { await G.bgAction({ action: 'pass' }); acted = true; actionDesc = 'pass'; }
      tlog.push({ kind: 'turn', round: S.round, seat: p.idx, persona, action: actionDesc, legal: mil.length });
    } catch (err) {
      metrics.errors.push('turn p' + p.idx + ': ' + err.message);
    }
  }
  if (guard >= 30000) metrics.anomalies.push('turn loop guard hit');
  await tick(5);
  return finish(G, metrics, cfg);
}

function tick(ms) { return new Promise((r) => setTimeout(r, ms || 1)); }

function finish(G, metrics, cfg) {
  const S = G.getState();
  const out = Object.assign({ players: cfg.players, map: cfg.map, seed: cfg.seed, military: metrics.military, errors: metrics.errors, anomalies: metrics.anomalies }, {});
  if (!S) { out.failed = true; return out; }
  out.over = !!S.over;
  out.transcript = metrics.transcript || [];
  out.gameLog = (S.log || []).map((e) => e.msg);
  out.round = S.round;
  out.winner = S.winner ? S.winner.idx : null;
  out.vps = S.players.map((p) => p.vp);
  out.vpSpread = Math.max(...out.vps) - Math.min(...out.vps);
  out.influence = S.players.map((p) => Object.values(p.influence).reduce((a, b) => a + b, 0));
  out.resources = S.players.map((p) => ({ spice: p.spice, solari: p.solari, water: p.water }));
  out.garrison = S.players.map((p) => p.garrison);
  out.mapTroops = S.players.map((p) => {
    let t = 0; for (const k in S.bg.regions) t += (S.bg.regions[k].troops[p.idx] || 0); return t;
  });
  out.regions = S.players.map((p) => {
    let c = 0; for (const k in S.bg.regions) if (S.bg.regions[k].control === p.idx) c++; return c;
  });
  out.battles = S.log.filter((e) => /Battle at/.test(e.msg)).length;
  out.mapKey = S.bg.mapKey;
  out.endedBy = (S.conflictDeck && S.conflictDeck.length === 0) ? 'deck' : 'vp';
  out.winnerPersona = (S.winner && cfg.personas) ? cfg.personas[S.winner.idx % cfg.personas.length] : null;
  out.dbg = {
    phase: S.phase,
    current: S.current,
    players: S.players.map((p) => ({ done: p.done, agents: p.agentsAvail, rev: !!p.bgRevealed, ap: S.bg && S.bg.p[p.idx] ? S.bg.p[p.idx].ap : null })),
    legal: (G && G.bgLegalActions) ? (G.bgLegalActions(S.current) || []).map((a) => a.action).slice(0, 8) : [],
  };
  // anomaly checks
  if (out.vps.some((v) => v < 0)) out.anomalies.push('negative VP');
  if (out.resources.some((r) => r.spice < 0 || r.solari < 0 || r.water < 0)) out.anomalies.push('negative resource');
  if (out.battles === 0) out.anomalies.push('no battles');
  return out;
}

(async () => {
  const args = parseArgs();
  const results = [];
  for (const players of args.players) {
    const basePersonas = PERSONAS.slice(0, players);
    for (const map of args.maps) {
      for (let g = 0; g < args.games; g++) {
        // Rotate personas across seats so winner stats aren't confounded by seat.
        const personas = basePersonas.slice(g % players).concat(basePersonas.slice(0, g % players));
        const cfg = { players, map, seed: `${args.seed}|${players}|${map}|${g}`, personas };
        const r = await playOne(cfg);
        results.push(r);
        process.stdout.write(`p${players} ${map} g${g}: ` +
          (r.failed ? 'FAILED' : `winner P${r.winner} vps=[${r.vps}] spread=${r.vpSpread} round=${r.round} battles=${r.battles} map=${r.mapKey} by=${r.endedBy}`) +
          (r.errors.length ? ` errors=${r.errors.length}` : '') +
          (r.anomalies.length ? ` anomalies=[${r.anomalies.join(',')}]` : '') + '\n');
      }
    }
  }
  // aggregate
  const good = results.filter((r) => !r.failed);
  const agg = {
    games: good.length,
    failures: results.filter((r) => r.failed).length,
    avgRounds: avg(good.map((r) => r.round)),
    avgVpSpread: avg(good.map((r) => r.vpSpread)),
    deckEndings: good.filter((r) => r.endedBy === 'deck').length,
    vpEndings: good.filter((r) => r.endedBy === 'vp').length,
    noBattle: good.filter((r) => (r.battles || 0) === 0).length,
    errorGames: good.filter((r) => r.errors.length).length,
    anomalyGames: good.filter((r) => r.anomalies.length).length,
    winnerSeats: seatHist(good),
    personaWins: personaHist(good),
    vulgo: { avgBattles: avg(good.map((r) => r.battles)) },
  };
  console.log('\n=== AGGREGATE ===');
  console.log(JSON.stringify(agg, null, 2));
  if (args.json) { fs.writeFileSync(args.json, JSON.stringify({ args, agg, results }, null, 2)); console.log('wrote', args.json); }
  const anyBad = agg.failures || agg.errorGames || agg.anomalyGames;
  process.exit(anyBad ? 1 : 0);
})();

function avg(a) { return a.length ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 100) / 100 : 0; }
function seatHist(good) {
  const h = {};
  good.forEach((r) => { if (r.winner !== null && r.winner !== undefined) h[r.winner] = (h[r.winner] || 0) + 1; });
  return h;
}
function personaHist(good) {
  const h = {};
  good.forEach((r) => { if (r.winnerPersona) h[r.winnerPersona] = (h[r.winnerPersona] || 0) + 1; });
  return h;
}
