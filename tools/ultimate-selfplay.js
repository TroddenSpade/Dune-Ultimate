#!/usr/bin/env node
/* Headless self-play test for the Dune: Imperium - Ultimate engine.
 *
 *   node tools/ultimate-selfplay.js [playerCount] [seed] [games]
 *
 * Loads the browser engine in a VM with a scripted UI, plays all seats with the
 * built-in AI, and reports whether the games terminate and how the map/VP move.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.dirname(__dirname);
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const playerCount = parseInt(process.argv[2] || '4', 10);
const baseSeed = process.argv[3] || '1';
const games = parseInt(process.argv[4] || '1', 10);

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

function makeUI(ctx) {
  return {
    render() {}, log() {}, toast() {},
    setPrompt(text) { ctx.prompt = text; },
    confirm: async () => true,
    choose: async (opts) => {
      const list = (opts && opts.options) || [];
      const first = list.find((o) => o.value !== null && o.value !== undefined);
      return first ? first.value : (list[0] ? list[0].value : null);
    },
    chooseNumber: async (title, min, max, def) => (typeof def === 'number' ? def : max),
    chooseFaction: async (title, list) => list[0],
    acquireChoice: async () => 'done',
  };
}

async function playGame(seed) {
  const sandbox = {};
  sandbox.console = console;
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  const m = Object.create(Math);
  m.random = mulberry32(hashSeed(String(seed) + ':engine'));
  sandbox.Math = m;
  sandbox.setTimeout = setTimeout;
  sandbox.clearTimeout = clearTimeout;
  const ctx = { prompt: '' };
  sandbox.UI = makeUI(ctx);
  vm.createContext(sandbox, { name: 'ultimate-test' });
  vm.runInContext(read('data.js'), sandbox, { filename: 'data.js' });
  vm.runInContext(read('data-uprising.js'), sandbox, { filename: 'data-uprising.js' });
  vm.runInContext(read('data-ultimate.js'), sandbox, { filename: 'data-ultimate.js' });
  vm.runInContext(read('engine.js'), sandbox, { filename: 'engine.js' });
  vm.runInContext(read('engine-ultimate.js'), sandbox, { filename: 'engine-ultimate.js' });

  const G = sandbox.window.Game;
  const leaders = sandbox.window.DATA.LEADERS.map((l) => l.id).slice(0, playerCount);
  const cfg = {
    playerCount,
    names: leaders.map((_, i) => 'P' + i),
    isAI: leaders.map(() => true),
    leaders,
    variant: 'ultimate',
    rules: { aiDelay: 0 },
  };
  await G.start(cfg);

  let steps = 0;
  while (steps++ < 20000) {
    const S = G.getState();
    if (!S || S.over) break;
    await new Promise((r) => setTimeout(r, 5));
  }
  const S = G.getState();
  return {
    over: !!(S && S.over),
    round: S ? S.round : -1,
    winner: S && S.winner ? S.winner.name : null,
    vps: S ? S.players.map((p) => p.vp) : [],
  };
}

(async () => {
  const summary = [];
  for (let i = 0; i < games; i++) {
    const r = await playGame(baseSeed + ':' + i);
    summary.push(r);
    console.log(`game ${i}: over=${r.over} round=${r.round} winner=${r.winner} vps=[${r.vps}]`);
  }
  const allOver = summary.every((r) => r.over);
  console.log(allOver ? 'ALL GAMES TERMINATED' : 'SOME GAMES DID NOT TERMINATE');
  process.exit(allOver ? 0 : 1);
})();
