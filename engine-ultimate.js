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
(function (root) {
  'use strict';
  function createUltimateOverlay(win) {
  win = win || root;
  var G = win.Game;
  if (!G || !G.hooks) return;

  var BG = win.DATA_ULTIMATE_BATTLEGROUND || null;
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

  /* ---------- board placement (build the Battleground ring by ring) ----------
   * The map arrives as a set of cells, each already tagged with the level
   * (ring) it belongs to and the region tile that the canonical layout puts
   * there. Placement re-deals the tiles level by level exactly as the rulebook
   * describes: level 0 (the capital) is fixed; for every deeper level the
   * level's tiles are shuffled and then placed around the levels already
   * placed, dealt clockwise from the northernmost cell of that level. Cells
   * carry the geometry and adjacency; tiles carry the identity, income and
   * tags, so a re-deal only moves tiles between cells -- it can never change a
   * level's composition or unbalance it.
   */
  var TILE_SKIP = { q: 1, r: 1, x: 1, y: 1, ring: 1, adjacent: 1 };
  function levelOf(r) {
    if (r.ring !== undefined && r.ring !== null) return r.ring;
    var q = r.q || 0, rr = r.r || 0;
    return Math.max(Math.abs(q), Math.abs(rr), Math.abs(-q - rr));
  }
  function angleFromNorth(c) { return Math.atan2(c.x || 0, -(c.y || 0)); }
  function tileFields(r) {
    var t = {};
    for (var k in r) if (!TILE_SKIP[k]) t[k] = r[k];
    return t;
  }
  function dealBoard(map) {
    var levels = {};
    map.regions.forEach(function (r) {
      var lv = levelOf(r);
      (levels[lv] = levels[lv] || []).push(r);
    });
    var placements = [];
    Object.keys(levels).map(Number).sort(function (a, b) { return a - b; }).forEach(function (lv) {
      var group = levels[lv];
      var cells = group.map(function (r) {
        return { id: r.id, q: r.q, r: r.r, x: r.x, y: r.y, ring: r.ring,
                 adjacent: (r.adjacent || []).slice() };
      });
      // Deal clockwise from due north around the already-placed inner levels.
      cells.sort(function (a, b) { return angleFromNorth(a) - angleFromNorth(b); });
      var tiles = G.shuffle(group.map(tileFields));
      for (var i = 0; i < cells.length; i++) placements.push({ tile: tiles[i], cell: cells[i] });
    });
    // Rewrite each cell's adjacency (which names its original occupant) to name
    // the tile that now sits in the neighbouring cell.
    var tileAtCell = {};
    placements.forEach(function (pl) { tileAtCell[pl.cell.id] = pl.tile.id; });
    return placements.map(function (pl) {
      var reg = {};
      for (var k in pl.tile) reg[k] = pl.tile[k];
      reg.q = pl.cell.q; reg.r = pl.cell.r; reg.x = pl.cell.x; reg.y = pl.cell.y;
      reg.ring = pl.cell.ring;
      reg.adjacent = pl.cell.adjacent.map(function (cn) { return tileAtCell[cn]; })
        .filter(function (x) { return x; });
      return reg;
    });
  }
  function placedRegions(map) {
    var mode = RULES.placement && RULES.placement.mode;
    return (mode === 'fixed') ? map.regions : dealBoard(map);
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
    if (others >= (RULES.maxPlayersPerRegion || 2)) return false;
    if ((r.neutral || 0) > 0 && others > 0) return false;
    return true;
  }
  function isHome(rid) { return !!(def(rid) && def(rid).is_home_base); }
  function homeOf(idx) { return bg.homeBaseOf[idx]; }
  // A protected home base belongs to a player. An unused home base is a neutral,
  // capturable outpost (rulebook 5.3).
  function isProtectedHome(rid) { var r = bg.regions[rid]; return !!(r && r.homeOwner !== undefined && r.homeOwner !== null); }
  // A region is worth offering as an Attack target when the acting player's
  // troops have someone to fight or an unprotected enemy marker to liberate.
  // Control itself is never suppressed by presence (rulebook 4.4).
  function hasOpposition(rid) {
    if (rid === bg.conflictRegion) return false;
    if (isProtectedHome(rid)) return false;
    var r = bg.regions[rid]; if (!r) return false;
    var sides = 0; for (var k in r.troops) if (r.troops[k] > 0) sides++;
    if ((r.neutral || 0) > 0 && sides >= 1) return true;
    if (sides >= 2) return true;
    // An enemy marker with no defending troops can be liberated.
    if (sides >= 1 && r.control !== null && r.control !== undefined && !(r.troops[r.control] > 0)) return true;
    return false;
  }
  function oppositionList() {
    var out = [];
    for (var id in bg.regions) if (hasOpposition(id)) out.push(id);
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
    var hits = 0, shields = 0, dice = [];
    for (var i = 0; i < n; i++) {
      var d = rollDie(); dice.push(d);
      if (d === 6) hits += 2;                          // 6 = 2 hits
      else if (d === 5) { hits += 1; shields += 1; }   // 5 = 1 hit + 1 shield
      else if (d === 4) hits += 1;                     // 4 = 1 hit
    }
    return { hits: hits, shields: shields, dice: dice };
  }

  /* ---------- init ---------- */
  G.hooks.init = function (state) {
    if (!state || !state.cfg || state.cfg.variant !== 'ultimate') return;
    active = true;
    RULES = rulesFor(state.cfg);
    // Victory target scales with player count (see rules.vpTargetByCount).
    if (RULES.vpTargetByCount && RULES.vpTargetByCount[String(state.players.length)]) {
      RULES.vpTarget = RULES.vpTargetByCount[String(state.players.length)];
    }
    state.rules = RULES; // expose merged defaults (e.g. vpTarget) to the base engine
    // Extend the conflict clock with unused level-II cards so the VP race has
    // runway (rules.conflictExtra). Added at the front: popped last.
    if (RULES.conflictExtra > 0 && state.conflictDeck && win.DATA && win.DATA.CONFLICTS) {
      var have = {};
      state.conflictDeck.forEach(function (c) { have[c.id] = 1; });
      var pool = win.DATA.CONFLICTS.filter(function (c) { return c.level === 2 && !have[c.id]; });
      G.shuffle(pool).slice(0, RULES.conflictExtra).forEach(function (c) { state.conflictDeck.unshift(c); });
    }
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
    placedRegions(MAP).forEach(function (r) {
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

    // Home bases are chosen in the Ultimate setup draft (reverse turn order),
    // which runs at the start of round 1 (see ultimateSetup). Just record the
    // available slots here.
    bg.baseSlots = Object.keys(MAP.homeBases).slice();
    bg.setupDone = false;

    // Starting forces: 3 troops at the home base (base engine already set
    // garrison=3 / supplyTroops=9).
    state.players.forEach(function (p) { p.controlMarkers = 8; syncSupply(p); bg.p[p.idx] = resetApron(); });
    state.bg = bg;
    G.logMsg('Battleground: ' + MAP.name + ' (' + key + ' map).', 'hl');
  };

  function resetApron() {
    return { ap: RULES.military.actionPoints, marches: 0, freeMarch: RULES.military.freeMarchPerRound, claims: 0, freeClaim: RULES.military.claimFreePerRound, fortifyUsed: false };
  }

  /* ---------- Ultimate setup: reverse-order base draft + starting presence ----------
   * Turn order for round 1 runs first -> last. Both setup drafts run in the
   * REVERSE of that order (last player first, first player last), so the player
   * who moves first in the game drafts last. Bases are chosen first; then each
   * player, still in reverse order, places one starting troop in a region of
   * each faction bloc, giving every player presence in every faction.
   */
  // Region blocs are named in the map data; influence tracks use 'bg' for the
  // Bene Gesserit. Keep both names straight.
  var PRESENCE_BLOCS = ['emperor', 'guild', 'fremen', 'bene_gesserit'];
  function infKey(bloc) { return bloc === 'bene_gesserit' ? 'bg' : bloc; }
  function turnOrder(state) {
    var order = [];
    for (var i = 0; i < state.players.length; i++) order.push((state.first + i) % state.players.length);
    return order;
  }
  function reverseTurnOrder(state) { return turnOrder(state).slice().reverse(); }
  function facLabel(bloc) {
    var key = infKey(bloc);
    var fd = (win.DATA && win.DATA.FACTIONS && win.DATA.FACTIONS[key]) || {};
    return fd.name || bloc;
  }
  function baseOption(slot) { return MAP.homeBases[slot]; }
  function baseValue(slot) {
    var w = { troop: 4, water: 3, solari: 2, spice: 2 }, v = 0;
    var b = (baseOption(slot) || {}).bonus || {};
    for (var k in b) v += (w[k] || 1) * b[k];
    return v;
  }
  function bonusText(b) {
    var parts = [];
    for (var k in (b || {})) parts.push(b[k] + ' ' + k.charAt(0).toUpperCase() + k.slice(1));
    return parts.join(' + ') || 'no bonus';
  }
  function assignBase(p, slot) {
    var hb = baseOption(slot); if (!hb) return;
    var r = bg.regions[hb.region]; if (!r) return;
    bg.homeBaseOf[p.idx] = hb.region;
    r.control = p.idx; r.homeOwner = p.idx; r.homeBonus = hb.bonus || null; r.homeSlot = slot;
  }
  function aiPickBase(p, opts) {
    return opts.slice().sort(function (a, b) {
      var vb = baseValue(b.slot), va = baseValue(a.slot);
      return vb - va || (a.slot < b.slot ? -1 : 1);
    })[0].slot;
  }
  async function draftBases(state, order) {
    var remaining = bg.baseSlots.slice();
    for (var oi = 0; oi < order.length && remaining.length; oi++) {
      var p = state.players[order[oi]];
      var opts = remaining.map(function (slot) {
        var hb = baseOption(slot);
        return { value: slot, slot: slot,
                 label: bg.regions[hb.region].name + ' — +' + bonusText(hb.bonus) +
                        (hb.primary_faction ? ' (' + facLabel(hb.primary_faction) + ')' : '') };
      });
      var pick = null;
      if (p.isAI || !win.UI || !win.UI.choose) pick = aiPickBase(p, opts);
      else pick = await win.UI.choose({ title: p.name + ': choose your home base', options: opts }, p.idx);
      if (remaining.indexOf(pick) < 0) pick = opts[0].slot;
      remaining.splice(remaining.indexOf(pick), 1);
      assignBase(p, pick);
      G.logMsg(p.name + ' drafts ' + bg.regions[baseOption(pick).region].name + ' as their home base.', 'hl');
    }
    // Undrafted bases become neutral outposts.
    remaining.forEach(function (slot) {
      var hb = baseOption(slot), r = bg.regions[hb.region];
      if (r) { r.neutral = 2; r.homeBonus = hb.bonus || null; r.unusedBase = true; }
    });
  }
  function presenceCandidates(state, p, fac) {
    var cap = RULES.maxPlayersPerRegion || 2;
    return bg.order.filter(function (rid) {
      var r = bg.regions[rid];
      if (!r || r.bloc !== fac) return false;
      if (r.seat || r.home || r.deep) return false;
      if (rid === bg.conflictRegion) return false;
      if (otherPlayersHere(rid, p.idx) >= cap) return false;
      return true;
    });
  }
  function aiPickPresence(state, p, cands, hb) {
    var base = hb ? def(hb) : null;
    return cands.slice().sort(function (a, b) {
      var da = (base && def(a)) ? Math.max(Math.abs(def(a).q - base.q), Math.abs(def(a).r - base.r), Math.abs(-def(a).q - def(a).r + base.q + base.r)) : 0;
      var db = (base && def(b)) ? Math.max(Math.abs(def(b).q - base.q), Math.abs(def(b).r - base.r), Math.abs(-def(b).q - def(b).r + base.q + base.r)) : 0;
      if (da !== db) return da - db; // nearest to home base first
      return regionValue(bg.regions[b]) - regionValue(bg.regions[a]);
    })[0];
  }
  function hasPresence(p, fac) {
    for (var id in bg.regions) {
      var r = bg.regions[id];
      if (r.bloc === fac && (r.troops[p.idx] || 0) > 0) return true;
    }
    return false;
  }
  // Number of faction regions where the player has troops. This is the base
  // influence ceiling: to raise an influence you must hold at least that many
  // regions of the faction. A control marker can also count, because it is a
  // persistent claim that survives the troops leaving (rules.influence.countControl).
  function presenceCount(p, bloc) {
    var n = 0;
    for (var id in bg.regions) {
      var r = bg.regions[id];
      if (r.bloc === bloc && (r.troops[p.idx] || 0) > 0) n++;
    }
    return n;
  }
  function influenceGrounds(p, bloc) {
    var n = 0, countControl = !(RULES.influence && RULES.influence.countControl === false);
    for (var id in bg.regions) {
      var r = bg.regions[id];
      if (r.bloc !== bloc) continue;
      if ((r.troops[p.idx] || 0) > 0) { n++; continue; }
      if (countControl && r.control === p.idx) n++;
    }
    return n;
  }
  function blocOf(inf) { return inf === 'bg' ? 'bene_gesserit' : inf; }
  G.hooks.influenceCap = function (p, fac) {
    if (!bg) return 6;
    if (!(RULES.influence && RULES.influence.presenceCap)) return 6;
    var max = (RULES.influence && RULES.influence.max) || 4;
    return Math.min(max, influenceGrounds(p, blocOf(fac)));
  };
  // Ultimate replaces the base game's "influence 4 grants an alliance" with a
  // territorial check (dominance + controlled regions + influence) at round end.
  G.hooks.autoAlliance = function () { return false; };
  async function placePresence(state, order) {
    var gain = (RULES.setup && RULES.setup.startingInfluence) || 0;
    for (var oi = 0; oi < order.length; oi++) {
      var p = state.players[order[oi]];
      var hb = homeOf(p.idx);
      for (var fi = 0; fi < PRESENCE_BLOCS.length; fi++) {
        var fac = PRESENCE_BLOCS[fi];
        var cands = presenceCandidates(state, p, fac);
        if (!cands.length) continue;
        var rid = null;
        if (p.isAI || !win.UI || !win.UI.choose) rid = aiPickPresence(state, p, cands, hb);
        else {
          var opts = cands.map(function (id) {
            return { value: id, label: bg.regions[id].name + ' (' + bg.regions[id].type + ')' };
          });
          rid = await win.UI.choose({ title: p.name + ': place a starting troop in a ' + facLabel(fac) + ' region', options: opts }, p.idx);
          if (cands.indexOf(rid) < 0) rid = cands[0];
        }
        setOwn(rid, p.idx, own(rid, p.idx) + 1);
        p.supplyTroops = Math.max(0, p.supplyTroops - 1);
        G.logMsg(p.name + ' places a starting troop in ' + bg.regions[rid].name + ' (' + facLabel(fac) + ').');
      }
      if (gain > 0) {
        for (var g = 0; g < PRESENCE_BLOCS.length; g++) {
          if (hasPresence(p, PRESENCE_BLOCS[g])) await G.gainInfluence(p, infKey(PRESENCE_BLOCS[g]), gain);
        }
      }
    }
    state.players.forEach(syncSupply);
  }
  async function ultimateSetup(state) {
    var order = reverseTurnOrder(state);
    var setup = RULES.setup || {};
    if (setup.baseDraft === 'random') {
      var slots = G.shuffle(bg.baseSlots.slice());
      state.players.forEach(function (p, i) {
        var slot = slots[i % Math.max(1, slots.length)];
        if (slot) { assignBase(p, slot); slots.splice(slots.indexOf(slot), 1); }
      });
      slots.forEach(function (slot) {
        var hb = baseOption(slot), r = bg.regions[hb.region];
        if (r) { r.neutral = 2; r.homeBonus = hb.bonus || null; r.unusedBase = true; }
      });
    } else {
      G.logMsg('Ultimate setup: base draft and starting presence run in reverse turn order (' +
        order.map(function (i) { return state.players[i].name; }).join(' → ') + ').', 'hl');
      await draftBases(state, order);
    }
    if (setup.startingPresence !== false) {
      if (setup.baseDraft === 'random') G.logMsg('Ultimate setup: starting presence (reverse turn order).', 'hl');
      await placePresence(state, order);
    }
    G.render();
  }

  /* Restore an exported snapshot after a Durable Object eviction. */
  G.hooks.restoreState = function (state) {
    if (!state || !state.cfg || state.cfg.variant !== 'ultimate' || !state.bg) {
      active = false; RULES = null; MAP = null; bg = null;
      return;
    }
    active = true;
    RULES = state.rules || rulesFor(state.cfg);
    MAP = BG.MAPS[state.bg.mapKey] || BG.MAPS[mapKey(state.players.length)] || BG.MAPS['standard'] || Object.values(BG.MAPS)[0];
    bg = state.bg;
    if (!bg.lastBattles) bg.lastBattles = [];
    if (!bg.p) bg.p = {};
  };

  /* ---------- start of round ---------- */
  G.hooks.startRound = async function (state) {
    if (!active) return;
    bg = state.bg || bg;
    bg.phase = 'command';
    bg.secret = {};
    bg.revealedOrders = false;
    bg.lastBattles = [];
    var prevConflictRegion = bg.conflictRegion;
    // Optional: the sole controller of last round's conflict region scores +1 VP.
    if (RULES.scoring && RULES.scoring.objectiveVP && state.round > 1 && prevConflictRegion && bg.regions[prevConflictRegion]) {
      var pcr = bg.regions[prevConflictRegion];
if (pcr.control !== null && pcr.control !== undefined && pcr.neutral === 0 && state.players[pcr.control] &&
          own(prevConflictRegion, pcr.control) >= ((RULES.scoring && RULES.scoring.objectiveMinTroops) || 0)) {
        state.players[pcr.control].vp += 1;
        G.logMsg(state.players[pcr.control].name + ' held the conflict objective (' + pcr.name + ') (+1 VP).', 'hl');
      }
    }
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
    if (!rid || !bg.regions[rid]) {
      // Fallback: rotate the conflict region across named, capturable regions so
      // every map shape exposes its geography (TI shapes carry no card mapping).
      var pool = bg.order.filter(function (id) { var r = bg.regions[id]; return r && r.named && !r.deep && !isProtectedHome(id); });
      rid = pool.length ? pool[(Math.max(0, (state.conflictIdx || 1) - 1)) % pool.length] : (bg.regions['arrakeen'] ? 'arrakeen' : bg.order[0]);
    }
    bg.conflictRegion = rid;

    if (!bg.setupDone) { await ultimateSetup(state); bg.setupDone = true; }

    state.players.forEach(function (p) {
      bg.p[p.idx] = resetApron();
      p.bgRevealed = false;
      p.combatBonus = 0;
      p.conflictCommit = 0;
      p.policyBase = 0;
      p.pendingConflictClaim = false;
      syncSupply(p);
    });
    collectIncome(state);
    if (state.round > 1) await awardSeatInfluence(state);
    G.logMsg('Conflict region: ' + (bg.regions[bg.conflictRegion] ? bg.regions[bg.conflictRegion].name : bg.conflictRegion) + '.', 'hl');
    G.render();
  };

  // Holding a faction seat yields +1 influence with that faction each round, so
  // map control converts into the base game's victory-point track.
  async function awardSeatInfluence(state) {
    if (!(RULES.scoring && RULES.scoring.seatInfluence)) return;
    for (var i = 0; i < state.players.length; i++) {
      var p = state.players[i];
      for (var fac in (BG.FACTION_SEATS || {})) {
        var seatId = BG.FACTION_SEATS[fac];
        var sr = bg.regions[seatId];
        if (sr && sr.control === p.idx && (sr.neutral || 0) === 0) {
          await G.gainInfluence(p, fac, 1);
        }
      }
    }
  }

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
      if (r.control === idx && !isProtectedHome(id)) out.push(id);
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
    win.UI.setPrompt(p.name + ': ' + opts, p.idx);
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

  G.hooks.didReveal = function (p, revealed) {
    if (!active) return;
    p.bgRevealed = true;
    p.agentsAvail = 0; // no more agents after Reveal
    // Keep the revealed hand for Battleground battle spends.
    p.bgHand = (revealed || []).map(function (c) { return { uid: c.uid, id: c.id }; });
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
    if ((p.controlMarkers || 0) <= 0) return false;
    var a = apron(p);
    var fee = (a && a.freeClaim > 0) ? 0 : RULES.military.claimSolariAfter;
    if (p.solari < fee) return false;
    return true;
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
        if (!canEnterRegion(id, p.idx)) continue;
        var maxD = Math.min(p.garrison, Math.floor(p.solari / Math.max(1, m.deploySolariPerTroop)), roomFor(id, p.idx), 6);
        countChoices(maxD).forEach(function (n) { out.push({ type: 'battleground', action: 'deploy', to: id, n: n }); });
      }
      // Orbital deploy: home base -> conflict region.
      var orbitalCost = m.orbitalSpicePerTroop;
      if (bg.regions['spaceport'] && bg.regions['spaceport'].control === p.idx) orbitalCost = Math.max(m.orbitalMinSpice, orbitalCost - m.spaceportOrbitalDiscount);
      orbitalCost = Math.max(m.orbitalMinSpice, orbitalCost);
      var maxO = canEnterRegion(bg.conflictRegion, p.idx) ? Math.min(p.garrison, Math.floor(p.spice / orbitalCost), roomFor(bg.conflictRegion, p.idx), 6) : 0;
      countChoices(maxO).forEach(function (n) { out.push({ type: 'battleground', action: 'orbital', n: n, n2: orbitalCost }); });
      // March.
      var dests = {};
      function addMarchFrom(from, troops) {
        if (troops < 1) return;
        (def(from) ? def(from).adjacent || [] : []).forEach(function (to) {
          if (!bg.regions[to] || !canEnterRegion(to, p.idx)) return;
          var maxT = Math.min(troops, m.marchTroops, roomFor(to, p.idx) + (to === homeOf(p.idx) ? 0 : 0));
          if (isProtectedHome(to) && to !== homeOf(p.idx)) return; // protected homes off-limits; neutral outposts are attackable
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
      if (!p.bgRevealed) { win.UI.toast('You must take your Reveal turn before passing.'); return false; }
      p.done = true;
      G.logMsg(p.name + ' passes.');
      G.advancePlayer();
      return true;
    }
    if (!apron(p) || apron(p).ap <= 0) { win.UI.toast('No military actions left.'); return false; }

    if (action === 'deploy') {
      var to = payload.to, n = Math.max(1, Math.min(8, parseInt(payload.n, 10) || 1));
      var r = bg.regions[to];
      if (!isHome(to) || r.control !== p.idx || to === homeOf(p.idx)) { win.UI.toast('Deploy must target a captured base.'); return false; }
      if (!canEnterRegion(to, p.idx)) { win.UI.toast('That base already holds too many forces.'); return false; }
      var cost = n * m.deploySolariPerTroop;
      if (p.garrison < n || p.solari < cost || roomFor(to, p.idx) < n) { win.UI.toast('Cannot deploy that many.'); return false; }
      p.garrison -= n; p.solari -= cost; setOwn(to, p.idx, own(to, p.idx) + n);
      G.logMsg(p.name + ' deploys ' + n + ' troop(s) to ' + r.name + ' (' + cost + ' Solari).');
      afterMilitary(p, 'deploy'); return true;
    }
    if (action === 'orbital') {
      var no = Math.max(1, Math.min(8, parseInt(payload.n, 10) || 1));
      var oc = m.orbitalSpicePerTroop;
      if (bg.regions['spaceport'] && bg.regions['spaceport'].control === p.idx) oc = Math.max(m.orbitalMinSpice, oc - m.spaceportOrbitalDiscount);
      oc = Math.max(m.orbitalMinSpice, oc);
      if (p.garrison < no || p.spice < no * oc || roomFor(bg.conflictRegion, p.idx) < no || !canEnterRegion(bg.conflictRegion, p.idx)) { win.UI.toast('Cannot orbital-deploy that many.'); return false; }
      p.garrison -= no; p.spice -= no * oc; setOwn(bg.conflictRegion, p.idx, own(bg.conflictRegion, p.idx) + no);
      G.logMsg(p.name + ' orbital-deploys ' + no + ' troop(s) to the conflict region (' + (no * oc) + ' Spice).');
      afterMilitary(p, 'orbital'); return true;
    }
    if (action === 'march') {
      var from = payload.from, tox = payload.to, nm = Math.max(1, Math.min(m.marchTroops, parseInt(payload.n, 10) || 1));
      var adj = (def(from) ? def(from).adjacent || [] : []);
      if (adj.indexOf(tox) < 0 || !bg.regions[tox]) { win.UI.toast('Not adjacent.'); return false; }
      if (!canEnterRegion(tox, p.idx)) { win.UI.toast('That region already holds too many forces.'); return false; }
      if (isProtectedHome(tox) && tox !== homeOf(p.idx)) { win.UI.toast('You cannot enter another home base.'); return false; }
      var isOwnHome = (tox === homeOf(p.idx));
      var avail = (from === homeOf(p.idx)) ? p.garrison : own(from, p.idx);
      var room = isOwnHome ? 99 : roomFor(tox, p.idx);
      if (avail < nm || room < nm) { win.UI.toast('Not enough troops.'); return false; }
      // Extra marches cost spice; the first free march of the round is free.
      var spice = 0;
      if (apron(p).freeMarch > 0) apron(p).freeMarch--; else spice = m.extraMarchSpice;
      if (p.spice < spice) { win.UI.toast('Need ' + spice + ' Spice for an extra march.'); return false; }
      p.spice -= spice;
      if (from === homeOf(p.idx)) p.garrison -= nm; else setOwn(from, p.idx, own(from, p.idx) - nm);
      if (isOwnHome) p.garrison += nm; else setOwn(tox, p.idx, own(tox, p.idx) + nm);
      G.logMsg(p.name + ' marches ' + nm + ' troop(s) to ' + bg.regions[tox].name + (spice ? ' (' + spice + ' Spice)' : '') + '.');
      afterMilitary(p, 'march'); return true;
    }
    if (action === 'claim') {
      var region = payload.region;
      if (!canClaim(p, region)) { win.UI.toast('You cannot claim there.'); return false; }
      var fee = 0;
      if (apron(p).freeClaim > 0) apron(p).freeClaim--; else fee = m.claimSolariAfter;
      if (p.solari < fee) { win.UI.toast('Need ' + fee + ' Solari to claim.'); return false; }
      p.solari -= fee;
      setControl(region, p.idx); bg.regions[region].outpost = false;
      G.logMsg(p.name + ' claims ' + bg.regions[region].name + '.', 'hl');
      afterMilitary(p, 'claim'); return true;
    }
    if (action === 'fortify') {
      var fr = payload.region;
      if (!canFortify(p, fr)) { win.UI.toast('You cannot fortify there.'); return false; }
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
      var spaces = (win.DATA.SPACES || []);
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
    var list = oppositionList();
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
          var pick = await win.UI.choose({ title: 'Secret Battleground order', options: options }, p.idx);
          order = pick ? { attack: pick } : { hold: true };
        }
      }
      var here = own(bg.conflictRegion, p.idx);
      var commit = 0;
      if (here > 0) {
        if (p.isAI) commit = here;
        else if (RULES.secret && RULES.secret.enabled !== false) {
          commit = await win.UI.chooseNumber('Commit troops to the conflict zone (the rest stay in your policy base)', 0, here, Math.ceil(here / 2), p.idx);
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

  function regionsInBloc(bloc) { var n = 0; for (var id in bg.regions) if (bg.regions[id].bloc === bloc) n++; return n; }
  function controlledInBloc(idx, bloc) { var n = 0; for (var id in bg.regions) { var r = bg.regions[id]; if (r.bloc === bloc && r.control === idx) n++; } return n; }
  function allianceReq(bloc) {
    var n = regionsInBloc(bloc);
    return { inf: Math.min(4, Math.max(3, n - 1)), min: Math.min(4, Math.max(2, n - 2)) };
  }
  // End-of-round territorial alliance check (replaces the base game's
  // "reach 4 influence → take the token" rule while Ultimate is active).
  function checkAlliances(state) {
    if (!(RULES.scoring && RULES.scoring.territorialAlliance !== false)) return;
    ['emperor', 'guild', 'fremen', 'bene_gesserit'].forEach(function (bloc) {
      var fac = infKey(bloc), req = allianceReq(bloc);
      var counts = state.players.map(function (p) { return controlledInBloc(p.idx, bloc); });
      var best = Math.max.apply(null, counts.concat([0]));
      if (best <= 0) return;
      var leaders = [];
      counts.forEach(function (c, i) { if (c === best) leaders.push(i); });
      if (leaders.length !== 1) return;
      var dom = state.players[leaders[0]];
      if (!dom || (dom.influence[fac] || 0) < req.inf || best < req.min) return;
      var holder = null;
      state.players.forEach(function (p) { if (p.alliance[fac] === p.idx) holder = p; });
      if (holder === dom) return;
      if (holder) { holder.alliance[fac] = undefined; holder.vp -= 1; G.logMsg(holder.name + ' loses the ' + facLabel(bloc) + ' Alliance.', 'hl'); }
      dom.alliance[fac] = dom.idx; dom.vp += 1;
      G.logMsg(dom.name + ' takes the ' + facLabel(bloc) + ' Alliance (' + (dom.influence[fac] || 0) + ' influence, ' + best + ' regions) (+1 VP).', 'hl');
    });
  }

  // A conflict-card control reward is converted into a free claim of this
  // round's conflict region, resolved after survivors return (rulebook 10.5).
  var BLOC_FACTION = { emperor: 'emperor', guild: 'guild', fremen: 'fremen', bene_gesserit: 'bg' };
  G.hooks.applyReward = async function (p, r, ctx) {
    if (!active) return false;
    var k = r && (r.k || r.kind);
    // In a faction-bloc conflict, an "any faction" influence reward is locked
    // to that bloc's faction; neutral conflicts keep a free choice (rulebook
    // 10.5). `influence2` is the base game's "gain 2 with any faction".
    if (k === 'infany' || k === 'influence2') {
      var reg = bg.regions[bg.conflictRegion];
      var fac = reg && reg.bloc ? BLOC_FACTION[reg.bloc] : null;
      if (!fac) return false;
      var n = k === 'influence2' ? 2 : ((r && r.n) || 1);
      n *= (ctx && ctx.mult) || 1;
      await G.gainInfluence(p, fac, n);
      G.logMsg(p.name + ' gains ' + n + ' influence with ' + (G.factions[fac] ? G.factions[fac].name : fac) + ' (bloc conflict).', 'hl');
      return true;
    }
    if (k !== 'control') return false;
    p.pendingConflictClaim = true;
    G.logMsg(p.name + ' will claim the conflict region if they still hold it after the conflict.', 'hl');
    return true;
  };

  function tryFreeClaim(p, rid) {
    var r = bg.regions[rid];
    if (!r) return false;
    if (r.control === p.idx) return true;
    if (own(rid, p.idx) < 1) return false;
    if (enemyTroopsHere(rid, p.idx) > 0 || (r.neutral || 0) > 0) return false;
    if ((p.controlMarkers || 0) <= 0) return false;
    setControl(rid, p.idx);
    r.outpost = false;
    return true;
  }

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
    var othersKeep = (RULES.commitKeep && typeof RULES.commitKeep.others === 'number') ? RULES.commitKeep.others : 0;
    players.forEach(function (p) {
      if (p.conflictCommit) {
        var left = p.troopsInConflict || 0;
        var keepN = Math.floor(left * othersKeep);
        if (keepN) {
          setOwn(bg.conflictRegion, p.idx, own(bg.conflictRegion, p.idx) + keepN);
          G.logMsg(p.name + ' keeps ' + keepN + ' committed troop(s).', 'hl');
        }
        if (left - keepN > 0) G.logMsg(p.name + ' loses ' + (left - keepN) + ' committed troop(s).');
      }
      p.conflictCommit = 0;
    });

    // Conflict-card control rewards are free claims of the conflict region,
    // and only succeed if the recipient still meets the normal claim terms.
    players.forEach(function (p) {
      if (!p.pendingConflictClaim) return;
      p.pendingConflictClaim = false;
      if (tryFreeClaim(p, bg.conflictRegion)) {
        G.logMsg(p.name + ' takes the conflict region with the card\'s control reward.', 'hl');
      } else {
        G.logMsg(p.name + ' cannot claim the conflict region: no qualifying ground presence.', '');
      }
    });

    // An existing controller keeps the marker. If nobody controls the region,
    // a sole occupant may place a free marker.
    if (!cr.control) {
      var holders = [];
      for (var k in cr.troops) if (cr.troops[k] > 0) holders.push(Number(k));
      if (holders.length === 1) setControl(bg.conflictRegion, holders[0]);
    }
    syncAll();
    checkAlliances(state);
  };

  function setControl(rid, idx) {
    var r = bg.regions[rid];
    var prev = r.control;
    if (prev === idx) return;
    if (prev !== null && prev !== undefined && S().players[prev]) {
      S().players[prev].controlMarkers = Math.min(12, (S().players[prev].controlMarkers || 0) + 1);
    }
    if (idx !== null && idx !== undefined && S().players[idx]) {
      S().players[idx].controlMarkers = Math.max(0, (S().players[idx].controlMarkers || 0) - 1);
    }
    r.control = (idx === null || idx === undefined) ? null : idx;
  }

  function playersHere(rid) {
    var r = bg.regions[rid], out = [];
    for (var k in r.troops) if (r.troops[k] > 0) out.push(Number(k));
    return out;
  }

  function postBattleControl(rid) {
    var r = bg.regions[rid];
    // Surviving neutral defenders leave the region neutral: no marker changes.
    if (r.neutral > 0) return;
    var here = playersHere(rid);
    // A sole occupant captures or retains the region. With two occupants the
    // region stays shared and any existing control marker remains in place;
    // with none, the marker (if any) stays unprotected (rulebook 9.9).
    if (here.length === 1) setControl(rid, here[0]);
  }

  function friendlyOrEmpty(rid, idx, need) {
    var out = [];
    (def(rid) ? def(rid).adjacent || [] : []).forEach(function (nb) {
      var r = bg.regions[nb]; if (!r) return;
      if (r.neutral > 0) return;
      var hasEnemy = false;
      for (var k in r.troops) if (Number(k) !== idx && r.troops[k] > 0) hasEnemy = true;
      if (hasEnemy) return;
      if (!(r.control === null || r.control === idx || own(nb, idx) > 0)) return;
      if (need && roomFor(nb, idx) < need) return;
      out.push(nb);
    });
    return out;
  }

  function retreatTroops(rid, idx) {
    var n = own(rid, idx);
    if (n <= 0) return false;
    var dests = friendlyOrEmpty(rid, idx, n);
    if (!dests.length) return false;
    var dest = null;
    for (var i = 0; i < dests.length; i++) { if (!bg.regions[dests[i]].deep) { dest = dests[i]; break; } }
    if (!dest) {
      var p = S().players[idx];
      if (p.water < 1) return false;
      dest = dests[0]; p.water -= 1; // deep desert costs 1 Water
    }
    setOwn(rid, idx, 0);
    setOwn(dest, idx, own(dest, idx) + n);
    G.logMsg(S().players[idx].name + ' retreats ' + n + ' troop(s) from ' + bg.regions[rid].name + ' to ' + bg.regions[dest].name + '.');
    return true;
  }

  function cardCombatDice(id) {
    var d = G.cardDef(id); if (!d) return 0;
    var s = 0;
    ['reveal', 'combat', 'agent'].forEach(function (key) {
      (d[key] || []).forEach(function (e) { var k = e.kind || e.k; if (k === 'swords' || k === 'strength') s += (e.n || 1); });
    });
    return Math.min(3, s);
  }

  function battleSpend(idx, room) {
    var p = S().players[idx];
    var dice = 0, cancel = 0;
    // 1 card from the revealed hand (combat icons, max 3 dice).
    if (p.bgHand && p.bgHand.length) {
      var best = -1, bi = -1;
      for (var i = 0; i < p.bgHand.length; i++) { var cd = cardCombatDice(p.bgHand[i].id); if (cd > best) { best = cd; bi = i; } }
      if (best > 0) { p.bgHand.splice(bi, 1); dice += best; }
    }
    // 1 Combat Intrigue: +1 die or cancel 1 hit.
    if (p.intrigue && p.intrigue.length) {
      var ci = -1;
      for (var j = 0; j < p.intrigue.length; j++) {
        var d = G.intrigueDef(p.intrigue[j]);
        if (d && (d.type === 'combat' || d.type === 'combo' || (d.combat && d.combat.length))) { ci = j; break; }
      }
      if (ci >= 0) { p.intrigue.splice(ci, 1); if (dice + 1 <= room) dice += 1; else cancel += 1; }
    }
    // 1 resource: Spice = +1 die, Water = cancel 1 hit, Solari = +1 die (reroll).
    if (p.spice >= 1 && dice + 1 <= room) { p.spice -= 1; dice += 1; }
    else if (p.water >= 1) { p.water -= 1; cancel += 1; }
    else if (p.solari >= 1) { p.solari -= 1; if (dice + 1 <= room) dice += 1; else cancel += 1; }
    // Leader battle ability: +1 die or cancel 1 hit (generic default).
    if (dice + 1 <= room) dice += 1; else cancel += 1;
    return { dice: dice, cancel: cancel };
  }

  function turnRank(idx) {
    var n = S().players.length;
    return (idx - S().first + n) % n;
  }

  function resolveBattle(rid) {
    var r = bg.regions[rid];
    var sides = playersHere(rid).map(function (idx) { return { idx: idx, n: own(rid, idx) }; });
    sides.sort(function (a, b) { return b.n - a.n || turnRank(a.idx) - turnRank(b.idx); });
    if (!sides.length && r.neutral === 0) return;

    // Attacker: a player who chose Attack here; if both attacked, the larger
    // force presses the attack. On a tie the controller defends, so the other
    // player attacks; with no controller, turn order breaks the tie. No attack
    // order means no battle.
    var attackers = sides.filter(function (s) {
      var o = bg.secret[s.idx];
      return !!(o && o.attack === rid);
    });
    if (!attackers.length) return;
    var attacker = attackers[0];
    if (attackers.length > 1) {
      var ranked = attackers.slice().sort(function (a, b) { return b.n - a.n || turnRank(a.idx) - turnRank(b.idx); });
      if (ranked[0].n === ranked[1].n && r.control !== null && r.control !== undefined) {
        var ctrl = attackers.filter(function (s) { return s.idx === r.control; })[0];
        attacker = ctrl ? (attackers.filter(function (s) { return s.idx !== r.control; })[0] || ranked[0]) : ranked[0];
      } else attacker = ranked[0];
    }
    var neutralDef = r.neutral > 0;
    var defender = neutralDef ? null : (sides.filter(function (s) { return s.idx !== attacker.idx; })[0] || null);

    if (!neutralDef && !defender) { setControl(rid, attacker.idx); r.outpost = false; return; }

    // Defender retreats before dice if badly outnumbered and a refuge exists.
    if (defender && defender.n * 2 <= attacker.n && retreatTroops(rid, defender.idx)) {
      postBattleControl(rid); syncAll(); return;
    }

    var aTroops = attacker.n;
    var dTroops = neutralDef ? (r.neutral || 0) : defender.n;
    var aDice = Math.min(8, Math.min(RULES.battle.maxDice, aTroops));
    var dDice = Math.min(8, Math.min(RULES.battle.maxDice, dTroops));
    var aSpend = battleSpend(attacker.idx, 8 - aDice);
    aDice += aSpend.dice;
    var aCancel = aSpend.cancel;
    var dCancel = 0;
    if (defender) { var dSpend = battleSpend(defender.idx, 8 - dDice); dDice += dSpend.dice; dCancel = dSpend.cancel; }
    if (RULES.battle.terrainAddsDefense) {
      dDice += (def(rid).defense_bonus || 0);
      if (r.fortify && defender && r.fortify[defender.idx]) dDice += RULES.battle.fortifyDefense;
    }
    aDice = Math.max(0, Math.min(8, aDice));
    dDice = Math.max(0, Math.min(8, dDice));

    var aRoll = rollPool(aDice), dRoll = rollPool(dDice);
    var aHits = Math.max(0, aRoll.hits - dRoll.shields - dCancel);
    var dHits = Math.max(0, dRoll.hits - aRoll.shields - aCancel);

    var lossesA = 0, lossesD = 0, tie = false;
    if (aHits > dHits) { lossesD = Math.max(1, aHits - dHits); lossesA = 1; }
    else if (dHits > aHits) { lossesA = Math.max(1, dHits - aHits); lossesD = 1; }
    else { tie = true; lossesA = 1; lossesD = 1; } // defender wins ties; both lose 1
    lossesA = Math.min(lossesA, aTroops);
    lossesD = Math.min(lossesD, dTroops);

    setOwn(rid, attacker.idx, aTroops - lossesA);
    if (neutralDef) r.neutral = dTroops - lossesD; else setOwn(rid, defender.idx, dTroops - lossesD);

    var log = { rid: rid, attacker: attacker.idx, defender: neutralDef ? 'neutral' : defender.idx, a: aRoll, d: dRoll, aHits: aHits, dHits: dHits, lossesA: lossesA, lossesD: lossesD, tie: tie };
    bg.lastBattles.push(log);
    G.logMsg('Battle at ' + r.name + ' — ' + S().players[attacker.idx].name + ' rolls [' + aRoll.dice.join(',') + '] = ' + aHits + ' hits / ' + aRoll.shields + ' shields; ' +
      (neutralDef ? 'neutrals' : S().players[defender.idx].name) + ' rolls [' + dRoll.dice.join(',') + '] = ' + dHits + ' hits / ' + dRoll.shields + ' shields. Losses: attacker ' + lossesA + ', defender ' + lossesD + (tie ? ' (tie)' : '') + '.', 'hl');

    postBattleControl(rid);
    syncAll();
  }

  /* ---------- public introspection for UI/bots ---------- */
  G.hooks.beforeEndgame = function () {
    if (!active) return;
    // Arrakeen: +1 VP to its controller (rulebook 13.3).
    var r = bg && bg.regions['arrakeen'];
    if (r && r.control !== null && r.control !== undefined && S().players[r.control]) {
      S().players[r.control].vp += 1;
      G.logMsg(S().players[r.control].name + ' controls Arrakeen (+1 VP at game end).', 'hl');
    }
    // Most faction seats: the unique player with the most controlled seats gains +1 VP.
    var counts = {};
    for (var id in bg.regions) {
      var reg = bg.regions[id];
      if (reg.seat && reg.control !== null && reg.control !== undefined) counts[reg.control] = (counts[reg.control] || 0) + 1;
    }
    var best = 0, leaders = [];
    for (var k in counts) {
      if (counts[k] > best) { best = counts[k]; leaders = [Number(k)]; }
      else if (counts[k] === best && best > 0) leaders.push(Number(k));
    }
    if (leaders.length === 1 && best >= ((RULES.scoring && RULES.scoring.mostSeatsMin) || 0) && S().players[leaders[0]]) {
      S().players[leaders[0]].vp += 1;
      G.logMsg(S().players[leaders[0]].name + ' controls the most faction seats (' + best + ') (+1 VP at game end).', 'hl');
    }
  };
  G.bgActive = function () { return active; };
  G.bgRules = function () { return RULES; };
  G.bgMap = function () { return MAP; };
  G.bgDealBoard = function (map) { return dealBoard(map || MAP); };
  G.bgShapes = function () { return (BG.SHAPES || []).slice(); };
  G.bgMapKey = function () { return bg ? bg.mapKey : null; };
  return G;
  }
  root.createUltimateOverlay = createUltimateOverlay;
  if (root.Game) createUltimateOverlay(root);
})(typeof globalThis !== 'undefined' ? globalThis : this);
