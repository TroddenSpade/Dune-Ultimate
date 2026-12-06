/* Dune: Imperium - Ultimate overlay engine.
 *
 * Layers the Battleground (hex map, troop pipeline, secret commitment, battles)
 * on top of the base engine in engine.js. It installs handlers on
 * window.Game.hooks and only activates when the running variant is "ultimate".
 * The base game and Uprising are untouched: every hook returns early otherwise.
 *
 * Design goals:
 *  - Every rule constant lives in DATA.RULES (see data-ultimate.js) so LLM
 *    agents can vary the dials and re-play without code changes.
 *  - All decisions flow through the same UI/decision contract as the base game,
 *    so the HTTP bot API and the browser use one implementation.
 *  - The engine exposes G.bgLegalActions(seat) so agents get a complete list of
 *    legal military moves, including troop counts.
 */
(function () {
  'use strict';
  var G = window.Game;
  if (!G || !G.hooks) return;

  var BG = window.DATA_ULTIMATE_BATTLEGROUND || null;
  if (!BG) return;

  var active = false;
  // Lets the base engine skip overlay hooks unless the overlay is running.
  G.hooks.isActive = function () { return active; };
  var RULES = null;   // merged per-game rules
  var MAP = null;     // chosen map definition
  var bg = null;      // live battleground state (also stored on state.bg)

  var FACTION_SEAT = { emperor: 'imperial_basin', guild: 'spaceport', fremen: 'sietch_tabr', bg: 'chapter_house' };
  var SEAT_START = {
    imperial_basin: { troop: 1, faction: 'emperor' },
    sietch_tabr: { water: 1, faction: 'fremen' },
    chapter_house: { intrigue: 1, faction: 'bg' },
    spaceport: { faction: 'guild' },
  };

  function S() { return G.getState(); }
  function cur() { return S().players[S().current]; }

  /* ---------- rules ---------- */
  function isPlainObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function deepMerge(base, over) {
    var out = {};
    for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k)) out[k] = isPlainObj(base[k]) ? deepMerge(base[k], {}) : base[k];
    for (var k2 in over) if (Object.prototype.hasOwnProperty.call(over, k2)) {
      out[k2] = (isPlainObj(out[k2]) && isPlainObj(over[k2])) ? deepMerge(out[k2], over[k2]) : over[k2];
    }
    return out;
  }
  function rulesFor(cfg) {
    var r = deepMerge(BG.RULES, (cfg && cfg.rules) || {});
    return r;
  }
  function mapKey(playerCount) {
    var m = RULES.map;
    var alias = { 19: 'duel', 37: 'standard', 61: 'epic' };
    if (m && m !== 'auto') {
      if (BG.MAPS[m]) return m;
      if (BG.MAPS[alias[m]]) return alias[m];
      return String(m);
    }
    var d = (BG.DEFAULT_BY_COUNT && BG.DEFAULT_BY_COUNT[String(playerCount)]) || 'standard';
    return BG.MAPS[d] ? d : (Object.keys(BG.MAPS)[0] || 'standard');
  }

  /* ---------- region helpers ---------- */
  function R(id) { return bg.regions[id]; }
  function def(id) { return bg.byId[id]; }
  function own(rid, idx) { var r = bg.regions[rid]; return r ? (r.troops[idx] || 0) : 0; }
  function setOwn(rid, idx, n) {
    var r = bg.regions[rid]; if (!r) return;
    n = Math.max(0, Math.round(n));
    if (n) r.troops[idx] = n; else delete r.troops[idx];
  }
  function enemyTroopsHere(rid, idx) {
    var r = bg.regions[rid]; if (!r) return 0; var t = 0;
    for (var k in r.troops) if (Number(k) !== idx) t += r.troops[k];
    return t;
  }
  function anyTroopsHere(rid) {
    var r = bg.regions[rid]; if (!r) return 0; var t = r.neutral || 0;
    for (var k in r.troops) t += r.troops[k];
    return t;
  }
  function otherPlayersHere(rid, idx) {
    var r = bg.regions[rid]; if (!r) return 0; var n = 0;
    for (var k in r.troops) if (Number(k) !== idx && r.troops[k] > 0) n++;
    return n;
  }
  function canEnterRegion(rid, idx) {
    var r = bg.regions[rid]; if (!r) return false;
    var others = otherPlayersHere(rid, idx);
    if (others >= 2) return false;
    if ((r.neutral || 0) > 0 && others > 0) return false;
    return true;
  }
  function isHome(rid) { return !!(def(rid) && def(rid).is_home_base); }
  function homeOf(idx) { return bg.homeBaseOf[idx]; }
  function contested(rid) {
    if (rid === bg.conflictRegion) return false;
    if (isHome(rid)) return false;
    var r = bg.regions[rid]; if (!r) return false;
    var sides = 0; for (var k in r.troops) if (r.troops[k] > 0) sides++;
    if ((r.neutral || 0) > 0 && sides >= 1) return true;
    return sides >= 2;
  }
  function contestedList() {
    var out = [];
    for (var id in bg.regions) if (contested(id)) out.push(id);
    return out;
  }
  function totalTroops(p) {
    var t = (p.garrison || 0) + (p.troopsInConflict || 0) + (p.policyBase || 0);
    for (var id in bg.regions) t += (bg.regions[id].troops[p.idx] || 0);
    return t;
  }
  function syncSupply(p) {
    // Total troops on the board cannot exceed the 12-troop supply. Trim any
    // overflow from the home-base garrison first.
    var total = totalTroops(p);
    if (total > 12) {
      var excess = total - 12;
      var rem = Math.min(excess, p.garrison || 0);
      p.garrison -= rem; excess -= rem;
      if (excess > 0) {
        for (var id in bg.regions) {
          if (excess <= 0) break;
          var t = bg.regions[id].troops[p.idx] || 0;
          var cut = Math.min(t, excess);
          if (cut) { setOwn(id, p.idx, t - cut); excess -= cut; }
        }
      }
      total = totalTroops(p);
    }
    p.supplyTroops = Math.max(0, 12 - total);
  }
  function syncAll() { S().players.forEach(syncSupply); }

  function stackMax(rid) { var d = def(rid); return (d && d.max_stack) || 6; }
  function roomFor(rid, idx) { return Math.max(0, stackMax(rid) - own(rid, idx)); }

  function addTroopsAtHome(p, n) {
    // Troops gained from any source arrive at the home base.
    var gain = Math.min(n, p.supplyTroops);
    p.garrison += gain; p.supplyTroops -= gain;
    return gain;
  }

  /* ---------- dice ---------- */
  function rollDie() {
    if (RULES.battle.dice === 'deck') {
      if (!bg.diceDeck || !bg.diceDeck.length) bg.diceDeck = G.shuffle([1, 2, 3, 4, 5, 6]);
      return bg.diceDeck.pop();
    }
    return 1 + Math.floor(Math.random() * 6);
  }
  function rollPool(n) {
    var hits = 0, dice = [];
    for (var i = 0; i < n; i++) { var d = rollDie(); dice.push(d); if (d >= RULES.battle.hitOn) hits++; }
    return { hits: hits, dice: dice };
  }

  /* ---------- init ---------- */
  G.hooks.init = function (state) {
    if (!state || !state.cfg || state.cfg.variant !== 'ultimate') return;
    active = true;
    RULES = rulesFor(state.cfg);
    var key = mapKey(state.players.length);
    MAP = BG.MAPS[key] || BG.MAPS['standard'] || Object.values(BG.MAPS)[0];

    bg = {
      mapKey: key,
      mapName: MAP.name,
      rules: RULES,
      byId: {},
      regions: {},
      order: [],
      homeBaseOf: {},
      conflictRegion: null,
      phase: 'setup',
      p: {},
      secret: {},
      revealedOrders: false,
      lastBattles: [],
      diceDeck: [],
      log: [],
    };
    MAP.regions.forEach(function (r) {
      bg.byId[r.id] = r;
      bg.regions[r.id] = {
        id: r.id, type: r.type, name: r.name,
        troops: {}, control: null, outpost: false, fortify: {},
        neutral: r.is_seat ? (r.neutral_defenders || 2) : (r.starting_defenders || 0),
        deep: !!r.is_deep_desert, named: r.is_named !== false,
        x: r.x, y: r.y, adjacent: (r.adjacent || []).slice(),
        defense: r.defense_bonus || 0, income: r.income || null,
        bloc: r.bloc || null, seat: !!r.is_seat, home: !!r.is_home_base,
        maxStack: r.max_stack || 6,
      };
      bg.order.push(r.id);
    });

    // Home bases: one per player in seat order; leftovers become neutral outposts.
    var slots = Object.keys(MAP.homeBases);
    var used = {};
    state.players.forEach(function (p, i) {
      var slot = slots[i] || slots[i % slots.length];
      var hb = MAP.homeBases[slot];
      if (hb && !used[hb.region]) {
        used[hb.region] = true;
        bg.homeBaseOf[p.idx] = hb.region;
        bg.regions[hb.region].control = p.idx;
        bg.regions[hb.region].homeBonus = hb.bonus;
        bg.regions[hb.region].homeSlot = slot;
      }
    });
    slots.forEach(function (slot) {
      var hb = MAP.homeBases[slot];
      if (hb && !used[hb.region]) {
        used[hb.region] = true;
        bg.regions[hb.region].neutral = 2;
        bg.regions[hb.region].homeBonus = hb.bonus;
        bg.regions[hb.region].unusedBase = true;
      }
    });

    // Starting forces: 3 troops at the home base (base engine already set
    // garrison=3 / supplyTroops=9).
    state.players.forEach(function (p) { syncSupply(p); bg.p[p.idx] = resetApron(); });
    state.bg = bg;
    G.logMsg('Battleground: ' + MAP.name + ' (' + key + ' map).', 'hl');
  };

  function resetApron() {
    return { ap: RULES.military.actionPoints, marches: 0, freeMarch: RULES.military.freeMarchPerRound, claims: 0, freeClaim: RULES.military.claimFreePerRound, fortifyUsed: false };
  }

  /* ---------- start of round ---------- */
  G.hooks.startRound = async function (state) {
    if (!active) return;
    bg = state.bg || bg;
    bg.phase = 'command';
    bg.secret = {};
    bg.revealedOrders = false;
    bg.lastBattles = [];
    var conflict = state.conflict;
    var rid = null;
    if (conflict) {
      var name = String(conflict.name).toLowerCase();
      var cards = MAP.conflictCardMapping || {};
      var map = MAP.conflictMapping || {};
      var key = Object.keys(cards).find(function (k) { return k.toLowerCase() === name; });
      if (key) rid = cards[key];
      if (!rid) {
        key = Object.keys(map).find(function (k) { return k.toLowerCase() === name; });
        rid = key ? map[key] : null;
      }
    }
    bg.conflictRegion = rid && bg.regions[rid] ? rid : (bg.regions['arrakeen'] ? 'arrakeen' : bg.order[0]);

    state.players.forEach(function (p) {
      bg.p[p.idx] = resetApron();
      p.bgRevealed = false;
      p.combatBonus = 0;
      p.conflictCommit = 0;
      p.policyBase = 0;
      syncSupply(p);
    });
    collectIncome(state);
    G.logMsg('Conflict region: ' + (bg.regions[bg.conflictRegion] ? bg.regions[bg.conflictRegion].name : bg.conflictRegion) + '.', 'hl');
    G.render();
  };

  function regionValue(r) {
    var inc = (def(r.id) && def(r.id).income) || {};
    var v = 0;
    for (var k in inc) { if (k === 'water') v += inc[k] * 2; else if (k === 'troop') v += inc[k] * 2; else v += inc[k]; }
    if (bg.conflictRegion === r.id) v += 2;
    return v;
  }

  function controlledBy(idx) {
    var out = [];
    for (var id in bg.regions) {
      var r = bg.regions[id];
      if (r.control === idx && !isHome(id)) out.push(id);
    }
    return out;
  }

  function applyIncome(p, inc, mult) {
    mult = mult || 1;
    if (!inc) return;
    if (inc.solari) p.solari += inc.solari * mult;
    if (inc.spice) p.spice += inc.spice * mult;
    if (inc.water) p.water += inc.water * mult;
    if (inc.troop) addTroopsAtHome(p, inc.troop * mult);
  }

  function collectIncome(state) {
    var n = RULES.income.regionsByCount[String(state.players.length)] || 3;
    state.players.forEach(function (p) {
      var regs = controlledBy(p.idx).sort(function (a, b) { return regionValue(R(b)) - regionValue(R(a)); }).slice(0, n);
      var gained = { solari: 0, spice: 0, water: 0, troop: 0 };
      regs.forEach(function (id) {
        var inc = (def(id) && def(id).income) || {};
        for (var k2 in inc) gained[k2] = (gained[k2] || 0) + inc[k2];
      });
      var hb = homeOf(p.idx);
      var bonus = (hb && bg.regions[hb]) ? bg.regions[hb].homeBonus : null;
      if (RULES.income.homeBaseBonus && bonus) for (var bk in bonus) gained[bk] = (gained[bk] || 0) + bonus[bk];
      // Blockade: each region adjacent to the home base with an enemy troop
      // reduces total income by 1.
      if (RULES.income.blockade && hb) {
        var blocks = 0;
        (def(hb).adjacent || []).forEach(function (nb) { if (enemyTroopsHere(nb, p.idx) > 0) blocks++; });
        for (var b = 0; b < blocks; b++) {
          var hit = ['solari', 'spice', 'water'].find(function (k) { return (gained[k] || 0) > 0; });
          if (hit) gained[hit] -= 1;
        }
      }
      applyIncome(p, gained);
      syncSupply(p);
      // Seat start-of-round bonus for controlled faction seats.
      Object.keys(SEAT_START).forEach(function (seat) {
        if (bg.regions[seat] && bg.regions[seat].control === p.idx) {
          var s = SEAT_START[seat];
          if (s.troop) addTroopsAtHome(p, s.troop);
          if (s.water) p.water += s.water;
        }
      });
      p.bgIncome = gained;
    });
    state.players.forEach(function (p) {
      G.logMsg(p.name + ' collects region income: ' + incomeText(p.bgIncome) + '.', '');
    });
  }

  function incomeText(inc) {
    var parts = [];
    if (!inc) return 'nothing';
    ['solari', 'spice', 'water', 'troop'].forEach(function (k) { if (inc[k]) parts.push(inc[k] + ' ' + (k === 'troop' ? 'troop' : k)); });
    return parts.length ? parts.join(', ') : 'nothing';
  }

  /* ---------- turn driver ---------- */
  function apron(p) { return bg.p[p.idx]; }
  function militaryAvailable(p) { return G.bgLegalActions(p.idx).some(function (a) { return a.action && a.action !== 'pass'; }); }

  G.hooks.beginTurn = async function (p) {
    if (!active) return;
    if (p.done) { G.advancePlayer(); return; }
    if (p.isAI) {
      var d = (RULES.aiDelay != null) ? RULES.aiDelay : 220;
      if (d) await G.sleep(d);
      await aiCommand(p);
      return;
    }
    var opts = describeOptions(p);
    window.UI.setPrompt(p.name + ': ' + opts, p.idx);
    G.render();
  };

  function describeOptions(p) {
    var a = apron(p);
    var parts = [];
    if (!p.bgRevealed) parts.push('place an Agent');
    if (!p.bgRevealed) parts.push('take your Reveal');
    if (a && a.ap > 0) parts.push('military action (' + a.ap + ' left)');
    if (p.bgRevealed) parts.push('pass');
    return parts.join(', ') + '.';
  }

  G.hooks.afterAction = function () {
    if (!active) return;
    var p = cur();
    if (bg.justRevealed === p.idx) {
      bg.justRevealed = null;
      p.done = false; // allow the reveal handler to still be offered a turn
      var a = apron(p);
      var more = !!(a && a.ap > 0 && militaryAvailable(p));
      p.done = !more; // a revealed player keeps only military turns
    } else {
      syncAll();
    }
    G.advancePlayer();
  };

  G.hooks.canReveal = function (p) {
    if (!active) return true;
    return !p.bgRevealed;
  };

  G.hooks.didReveal = function (p) {
    if (!active) return;
    p.bgRevealed = true;
    p.agentsAvail = 0; // no more agents after Reveal
    bg.justRevealed = p.idx;
  };

  // Troops recruited by a combat space stay at the home base (deployment
  // conversion). No direct deploy to the conflict region.
  G.hooks.combatDeploy = async function (p, ctx) {
    if (!active) return;
    if (ctx && ctx.recruited) G.logMsg(p.name + ' keeps ' + ctx.recruited + ' new troop(s) at the home base.');
  };

  /* ---------- legal actions + execution ---------- */
  function countChoices(max) {
    max = Math.max(0, Math.min(max, 8));
    var set = {};
    [1, 2, 3, max].forEach(function (n) { if (n >= 1 && n <= max) set[n] = true; });
    return Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
  }
  function canClaim(p, rid) {
    var r = bg.regions[rid];
    if (!r || r.control === p.idx) return false;
    if (own(rid, p.idx) < 1) return false;
    if (enemyTroopsHere(rid, p.idx) > 0 || (r.neutral || 0) > 0) return false;
    return (p.controlMarkers || 0) > 0;
  }
  function canFortify(p, rid) {
    var r = bg.regions[rid];
    return r && own(rid, p.idx) > 0 && !r.fortify[p.idx] && p.solari >= RULES.military.fortifySolari;
  }

  G.bgLegalActions = function (seat) {
    if (!active) return [];
    var st = S();
    if (!st || st.over || st.phase !== 'playerTurns' || st.current !== seat) return [];
    var p = st.players[seat];
    if (!p || p.done) return [];
    var a = apron(p);
    var out = [];
    if (!p.bgRevealed) out.push({ type: 'battleground', action: 'reveal' });

    if (a && a.ap > 0) {
      var m = RULES.military;
      // Deploy: home base -> a controlled captured base.
      for (var id in bg.regions) {
        var r = bg.regions[id];
        if (!isHome(id)) continue;
        if (r.control !== p.idx || id === homeOf(p.idx)) continue;
        if (r.neutral > 0 || enemyTroopsHere(id, p.idx) > 0) continue;
        var maxD = Math.min(p.garrison, Math.floor(p.solari / Math.max(1, m.deploySolariPerTroop)), roomFor(id, p.idx), 6);
        countChoices(maxD).forEach(function (n) { out.push({ type: 'battleground', action: 'deploy', to: id, n: n }); });
      }
      // Orbital deploy: home base -> conflict region.
      var orbitalCost = m.orbitalSpicePerTroop;
      if (bg.regions['spaceport'] && bg.regions['spaceport'].control === p.idx) orbitalCost = Math.max(m.orbitalMinSpice, orbitalCost - m.spaceportOrbitalDiscount);
      orbitalCost = Math.max(m.orbitalMinSpice, orbitalCost);
      var maxO = Math.min(p.garrison, Math.floor(p.spice / orbitalCost), roomFor(bg.conflictRegion, p.idx), 6);
      countChoices(maxO).forEach(function (n) { out.push({ type: 'battleground', action: 'orbital', n: n, n2: orbitalCost }); });
      // March.
      var dests = {};
      function addMarchFrom(from, troops) {
        if (troops < 1) return;
        (def(from) ? def(from).adjacent || [] : []).forEach(function (to) {
          if (!bg.regions[to] || !canEnterRegion(to, p.idx)) return;
          var maxT = Math.min(troops, m.marchTroops, roomFor(to, p.idx) + (to === homeOf(p.idx) ? 0 : 0));
          if (isHome(to) && bg.regions[to].control !== p.idx && bg.regions[to].control !== null) return; // can't enter enemy base
          if (isHome(to) && to !== homeOf(p.idx)) return; // only your own home base
          maxT = Math.min(Math.max(0, maxT), m.marchTroops);
          countChoices(maxT).forEach(function (n) { out.push({ type: 'battleground', action: 'march', from: from, to: to, n: n }); });
        });
      }
      var canMarch = ((apron(p).freeMarch || 0) > 0) || (p.spice >= m.extraMarchSpice);
      if (canMarch) {
        if (p.garrison > 0) addMarchFrom(homeOf(p.idx), p.garrison);
        for (var rid in bg.regions) {
          var t = own(rid, p.idx);
          if (t < 1 || isHome(rid)) continue;
          addMarchFrom(rid, t);
        }
      }
      // Claim and fortify.
      for (var cid in bg.regions) if (canClaim(p, cid)) out.push({ type: 'battleground', action: 'claim', region: cid });
      for (var fid in bg.regions) if (canFortify(p, fid)) out.push({ type: 'battleground', action: 'fortify', region: fid });
    }
    if (p.bgRevealed) out.push({ type: 'battleground', action: 'pass' });
    return out;
  };

  function spendAP(p) { var a = apron(p); if (!a || a.ap <= 0) return false; a.ap--; return true; }

  G.bgAction = async function (payload) {
    if (!active) return false;
    payload = payload || {};
    var st = S();
    var p = st.players[st.current];
    if (!p) return false;
    var action = payload.action || payload.type;
    var m = RULES.military;

    if (action === 'reveal') return false; // handled by takeReveal
    if (action === 'pass') {
      if (!p.bgRevealed) { window.UI.toast('You must take your Reveal turn before passing.'); return false; }
      p.done = true;
      G.logMsg(p.name + ' passes.');
      G.advancePlayer();
      return true;
    }
    if (!apron(p) || apron(p).ap <= 0) { window.UI.toast('No military actions left.'); return false; }

    if (action === 'deploy') {
      var to = payload.to, n = Math.max(1, Math.min(8, parseInt(payload.n, 10) || 1));
      var r = bg.regions[to];
      if (!isHome(to) || r.control !== p.idx || to === homeOf(p.idx)) { window.UI.toast('Deploy must target a captured base.'); return false; }
      if (!canEnterRegion(to, p.idx)) { window.UI.toast('That base already holds too many forces.'); return false; }
      var cost = n * m.deploySolariPerTroop;
      if (p.garrison < n || p.solari < cost || roomFor(to, p.idx) < n) { window.UI.toast('Cannot deploy that many.'); return false; }
      p.garrison -= n; p.solari -= cost; setOwn(to, p.idx, own(to, p.idx) + n);
      G.logMsg(p.name + ' deploys ' + n + ' troop(s) to ' + r.name + ' (' + cost + ' Solari).');
      afterMilitary(p, 'deploy'); return true;
    }
    if (action === 'orbital') {
      var no = Math.max(1, Math.min(8, parseInt(payload.n, 10) || 1));
      var oc = m.orbitalSpicePerTroop;
      if (bg.regions['spaceport'] && bg.regions['spaceport'].control === p.idx) oc = Math.max(m.orbitalMinSpice, oc - m.spaceportOrbitalDiscount);
      oc = Math.max(m.orbitalMinSpice, oc);
      if (p.garrison < no || p.spice < no * oc || roomFor(bg.conflictRegion, p.idx) < no || !canEnterRegion(bg.conflictRegion, p.idx)) { window.UI.toast('Cannot orbital-deploy that many.'); return false; }
      p.garrison -= no; p.spice -= no * oc; setOwn(bg.conflictRegion, p.idx, own(bg.conflictRegion, p.idx) + no);
      G.logMsg(p.name + ' orbital-deploys ' + no + ' troop(s) to the conflict region (' + (no * oc) + ' Spice).');
      afterMilitary(p, 'orbital'); return true;
    }
    if (action === 'march') {
      var from = payload.from, tox = payload.to, nm = Math.max(1, Math.min(m.marchTroops, parseInt(payload.n, 10) || 1));
      var adj = (def(from) ? def(from).adjacent || [] : []);
      if (adj.indexOf(tox) < 0 || !bg.regions[tox]) { window.UI.toast('Not adjacent.'); return false; }
      if (!canEnterRegion(tox, p.idx)) { window.UI.toast('That region already holds too many forces.'); return false; }
      if (isHome(tox) && tox !== homeOf(p.idx)) { window.UI.toast('You cannot enter another home base.'); return false; }
      var isOwnHome = (tox === homeOf(p.idx));
      var avail = (from === homeOf(p.idx)) ? p.garrison : own(from, p.idx);
      var room = isOwnHome ? 99 : roomFor(tox, p.idx);
      if (avail < nm || room < nm) { window.UI.toast('Not enough troops.'); return false; }
      // Extra marches cost spice; the first free march of the round is free.
      var spice = 0;
      if (apron(p).freeMarch > 0) apron(p).freeMarch--; else spice = m.extraMarchSpice;
      if (p.spice < spice) { window.UI.toast('Need ' + spice + ' Spice for an extra march.'); return false; }
      p.spice -= spice;
      if (from === homeOf(p.idx)) p.garrison -= nm; else setOwn(from, p.idx, own(from, p.idx) - nm);
      if (isOwnHome) p.garrison += nm; else setOwn(tox, p.idx, own(tox, p.idx) + nm);
      G.logMsg(p.name + ' marches ' + nm + ' troop(s) to ' + bg.regions[tox].name + (spice ? ' (' + spice + ' Spice)' : '') + '.');
      afterMilitary(p, 'march'); return true;
    }
    if (action === 'claim') {
      var region = payload.region;
      if (!canClaim(p, region)) { window.UI.toast('You cannot claim there.'); return false; }
      var fee = 0;
      if (apron(p).freeClaim > 0) apron(p).freeClaim--; else fee = m.claimSolariAfter;
      if (p.solari < fee) { window.UI.toast('Need ' + fee + ' Solari to claim.'); return false; }
      p.solari -= fee; p.controlMarkers = Math.max(0, (p.controlMarkers || 0) - 1);
      bg.regions[region].control = p.idx; bg.regions[region].outpost = false;
      G.logMsg(p.name + ' claims ' + bg.regions[region].name + '.', 'hl');
      afterMilitary(p, 'claim'); return true;
    }
    if (action === 'fortify') {
      var fr = payload.region;
      if (!canFortify(p, fr)) { window.UI.toast('You cannot fortify there.'); return false; }
      p.solari -= m.fortifySolari; bg.regions[fr].fortify[p.idx] = true;
      G.logMsg(p.name + ' fortifies ' + bg.regions[fr].name + '.');
      afterMilitary(p, 'fortify'); return true;
    }
    return false;
  };

  function afterMilitary(p, kind) {
    spendAP(p);
    syncAll();
    G.render();
    G.advancePlayer();
  }

  /* ---------- AI ---------- */
  async function aiCommand(p) {
    var st = S();
    var a = apron(p) || (bg.p[p.idx] = resetApron());
    // 1. Place an agent if useful.
    if (!p.bgRevealed && p.agentsAvail > 0) {
      var canAgent = false;
      var spaces = (window.DATA.SPACES || []);
      for (var i = 0; i < p.hand.length && !canAgent; i++) {
        var d = G.cardDef(p.hand[i].id);
        if (!d || !d.icons || !d.icons.length) continue;
        for (var s = 0; s < spaces.length; s++) {
          if (G.canPlace(p, d, spaces[s].id)) { canAgent = true; break; }
        }
      }
      if (canAgent) { await G.aiTurn(p); return; }
    }
    // 2. Reveal.
    if (!p.bgRevealed) { await G.revealTurn(p); return; }
    // 3. Military.
    if (a.ap > 0 && await aiMilitary(p)) return;
    // 4. Pass.
    await G.bgAction({ action: 'pass' });
  }

  async function aiMilitary(p) {
    var acts = G.bgLegalActions(p.idx).filter(function (x) { return x.action && x.action !== 'pass' && x.action !== 'reveal'; });
    if (!acts.length) return false;
    // Priority: orbital to contest the conflict, then claim, then march, then fortify.
    var orbital = acts.filter(function (x) { return x.action === 'orbital'; });
    if (orbital.length) return await tryAction(p, orbital[orbital.length - 1]);
    var claims = acts.filter(function (x) { return x.action === 'claim'; });
    if (claims.length && Math.random() < 0.7) return await tryAction(p, claims[0]);
    var marches = acts.filter(function (x) { return x.action === 'march'; });
    marches.sort(function (a, b) { return (isAdjacent(a.to, bg.conflictRegion) ? -1 : 0) - (isAdjacent(b.to, bg.conflictRegion) ? -1 : 0); });
    if (marches.length) return await tryAction(p, marches[0]);
    var forts = acts.filter(function (x) { return x.action === 'fortify'; });
    if (forts.length) return await tryAction(p, forts[0]);
    var deploys = acts.filter(function (x) { return x.action === 'deploy'; });
    if (deploys.length) return await tryAction(p, deploys[deploys.length - 1]);
    return false;
  }
  async function tryAction(p, act) {
    var ok = await G.bgAction(act);
    if (!ok) G.logMsg('Ultimate AI: rejected ' + JSON.stringify(act) + ' (falling back).', '');
    return !!ok;
  }
  function isAdjacent(a, b) { return (def(a) ? def(a).adjacent || [] : []).indexOf(b) >= 0; }

  /* ---------- secret commitment + battles ---------- */
  G.hooks.beforeCombat = async function () {
    if (!active) return;
    var st = S();
    var list = contestedList();
    G.logMsg('— Secret commitment —', 'hl');
    // Collect secret orders and conflict commitments (sequentially; humans use
    // their decision UI).
    for (var ii = 0; ii < st.players.length; ii++) {
      var p = st.players[(st.first + ii) % st.players.length];
      var mine = list.filter(function (id) { return own(id, p.idx) > 0; });
      var order = { hold: true };
      if (mine.length) {
        if (p.isAI) {
          var target = mine.sort(function (a, b) { return (own(b, p.idx) - enemyTroopsHere(b, p.idx)) - (own(a, p.idx) - enemyTroopsHere(a, p.idx)); })[0];
          if (Math.random() < 0.75) order = { attack: target };
        } else if (RULES.secret && RULES.secret.enabled !== false) {
          var options = mine.map(function (id) { return { label: 'Attack ' + bg.regions[id].name + ' (' + own(id, p.idx) + ' vs ' + (enemyTroopsHere(id, p.idx) + (bg.regions[id].neutral || 0)) + ')', value: id }; });
          options.push({ label: 'Hold', value: null });
          var pick = await window.UI.choose({ title: 'Secret Battleground order', options: options }, p.idx);
          order = pick ? { attack: pick } : { hold: true };
        }
      }
      var here = own(bg.conflictRegion, p.idx);
      var commit = 0;
      if (here > 0) {
        if (p.isAI) commit = here;
        else if (RULES.secret && RULES.secret.enabled !== false) {
          commit = await window.UI.chooseNumber('Commit troops to the conflict zone (the rest stay in your policy base)', 0, here, Math.ceil(here / 2), p.idx);
        } else commit = here;
      }
      order.commit = Math.max(0, Math.min(here, commit || 0));
      bg.secret[p.idx] = order;
    }
    // Reveal orders.
    st.players.forEach(function (p) {
      var o = bg.secret[p.idx] || { hold: true };
      G.logMsg(p.name + ' commits: ' + (o.attack ? 'attack ' + bg.regions[o.attack].name : 'hold') + (o.commit ? ', ' + o.commit + ' to the conflict zone' : '') + '.');
    });
    bg.revealedOrders = true;

    // Resolve battles only where someone chose Attack.
    var attacked = {};
    st.players.forEach(function (p) {
      var o = bg.secret[p.idx];
      if (o && o.attack && o.attack !== bg.conflictRegion) attacked[o.attack] = true;
    });
    var ordered = Object.keys(attacked);
    for (var k = 0; k < ordered.length; k++) resolveBattle(ordered[k]);

    // Conflict region is policy-only: troops go to policy bases, then the
    // committed portion enters the conflict zone for the base-game conflict.
    var cr = bg.regions[bg.conflictRegion];
    st.players.forEach(function (p) {
      var n = own(bg.conflictRegion, p.idx);
      var o = bg.secret[p.idx] || {};
      p.conflictCommit = Math.max(0, Math.min(n, o.commit || 0));
      p.policyBase = n - p.conflictCommit;
      p.troopsInConflict = p.conflictCommit;
      if (n) setOwn(bg.conflictRegion, p.idx, 0);
      if (cr && cr.control === p.idx && p.conflictCommit > 0) p.combatBonus = (p.combatBonus || 0) + 1;
      if (bg.conflictRegion === 'arrakeen' && cr && cr.control === p.idx && p.conflictCommit > 0) p.combatBonus = (p.combatBonus || 0) + 1;
      syncSupply(p);
    });
    syncAll();
    G.render();
  };

  G.hooks.afterCombat = function (state) {
    if (!active) return;
    var players = state.players || [];
    var cr = bg.regions[bg.conflictRegion];
    if (!cr) return;

    // Base troops always survive and return to the conflict region.
    players.forEach(function (p) {
      var base = p.policyBase || 0;
      if (base) setOwn(bg.conflictRegion, p.idx, own(bg.conflictRegion, p.idx) + base);
      p.policyBase = 0;
    });

    // Among committed troops, only the highest committer keeps survivors.
    var max = 0;
    players.forEach(function (p) { max = Math.max(max, p.conflictCommit || 0); });
    if (max > 0) {
      var tied = players.filter(function (p) { return (p.conflictCommit || 0) === max; });
      tied.sort(function (a, b) {
        var ds = (b.strength || 0) - (a.strength || 0);
        if (ds) return ds;
        return ((a.idx - state.first + players.length) % players.length) - ((b.idx - state.first + players.length) % players.length);
      });
      var winner = tied[0];
      var keep = winner ? (winner.troopsInConflict || 0) : 0;
      if (winner && keep) {
        setOwn(bg.conflictRegion, winner.idx, own(bg.conflictRegion, winner.idx) + keep);
        winner.troopsInConflict = 0;
        G.logMsg(winner.name + ' keeps ' + keep + ' committed troop(s) in the conflict region.', 'hl');
      }
    }
    players.forEach(function (p) {
      if (p.conflictCommit && p.troopsInConflict) {
        G.logMsg(p.name + ' loses ' + p.troopsInConflict + ' committed troop(s).');
      }
      p.conflictCommit = 0;
    });

    // An existing controller keeps the marker. If nobody controls the region,
    // a sole occupant may place a free marker.
    if (!cr.control) {
      var holders = [];
      for (var k in cr.troops) if (cr.troops[k] > 0) holders.push(Number(k));
      if (holders.length === 1) cr.control = holders[0];
    }
    syncAll();
  };

  function resolveBattle(rid) {
    var r = bg.regions[rid];
    var sides = [];
    for (var k in r.troops) if (r.troops[k] > 0) sides.push({ idx: Number(k), n: r.troops[k] });
    sides.sort(function (a, b) { return b.n - a.n || a.idx - b.idx; });
    if (!sides.length) return;

    // Attacker: a player who chose Attack here; if both players attacked, the
    // larger force presses the attack. No attack order means no battle.
    var attacker = null;
    sides.forEach(function (s) {
      var o = bg.secret[s.idx];
      if (o && o.attack === rid) {
        if (!attacker || s.n > attacker.n) attacker = s;
      }
    });
    if (!attacker) return;
    var defender = null;
    if (r.neutral > 0) defender = { neutral: true };
    else defender = sides.find(function (s) { return s.idx !== attacker.idx; }) || null;

    if (!defender && r.neutral === 0) { // sole occupier: claim for free if possible
      if (r.control !== attacker.idx) { r.control = attacker.idx; r.outpost = false; }
      return;
    }

    var dTarget = r.neutral || 0;
    var dTroops = defender && !defender.neutral ? defender.n : dTarget;
    var aRoll = rollPool(Math.min(RULES.battle.maxDice, attacker.n));
    var dDice = Math.min(RULES.battle.maxDice, dTroops);
    if (RULES.battle.terrainAddsDefense) {
      var dd = def(rid).defense_bonus || 0;
      if (r.fortify && defender && !defender.neutral && r.fortify[defender.idx]) dd += RULES.battle.fortifyDefense;
      dDice += dd;
    }
    var dRoll = rollPool(dDice);
    var log = { rid: rid, attacker: attacker.idx, defender: defender ? defender.idx : 'neutral', a: aRoll, d: dRoll, lossesA: 0, lossesD: 0 };
    if (aRoll.hits > dRoll.hits) log.lossesD = Math.max(1, aRoll.hits - dRoll.hits);
    else if (dRoll.hits > aRoll.hits) log.lossesA = Math.max(1, dRoll.hits - aRoll.hits);
    else if (!RULES.battle.tieNoLosses) log.lossesA = 1;
    log.lossesD = Math.min(log.lossesD, dTroops);
    log.lossesA = Math.min(log.lossesA, attacker.n);

    if (log.lossesA) attacker.n -= log.lossesA;
    if (log.lossesD) dTroops -= log.lossesD;
    if (defender && defender.neutral) r.neutral = dTroops;
    else if (defender) setOwn(rid, defender.idx, dTroops);
    setOwn(rid, attacker.idx, attacker.n);
    log.attackerLeft = attacker.n;
    log.defenderLeft = dTroops;

    // Control: a sole surviving force with no neutral defenders captures; in
    // every other case the existing marker stays in place (presence does not
    // suppress control).
    var survivors = [];
    for (var kk in r.troops) if (r.troops[kk] > 0) survivors.push(Number(kk));
    if (r.neutral === 0 && survivors.length === 1) r.control = survivors[0];
    bg.lastBattles.push(log);
    G.logMsg('Battle at ' + r.name + ' — attacker ' + S().players[attacker.idx].name + ' rolls [' + aRoll.dice.join(',') + '] ' + aRoll.hits + ' hits; defender ' + (defender ? (defender.neutral ? 'neutrals' : S().players[defender.idx].name) : '—') + ' rolls [' + dRoll.dice.join(',') + '] ' + dRoll.hits + ' hits. Losses: attacker ' + log.lossesA + ', defender ' + log.lossesD + '.', 'hl');
    syncAll();
  }

  /* ---------- public introspection for UI/bots ---------- */
  G.bgActive = function () { return active; };
  G.bgRules = function () { return RULES; };
  G.bgMap = function () { return MAP; };
  G.bgShapes = function () { return (BG.SHAPES || []).slice(); };
  G.bgMapKey = function () { return bg ? bg.mapKey : null; };
})();
