#!/usr/bin/env node
/*
 * Dune: Imperium — example HTTP bot
 * ---------------------------------
 * Demo mode (no GAME_ID): creates a 2-seat external game and plays both seats
 * with a simple heuristic. Join mode: set GAME_ID, SEAT and TOKEN to play one
 * seat of an existing game.
 *
 *   node examples/bot.js
 *   DUNE_API=http://127.0.0.1:8787 GAME_ID=g1-abc123 SEAT=0 TOKEN=... node examples/bot.js
 */
'use strict';

const BASE = process.env.DUNE_API || 'http://127.0.0.1:8787';

async function api(path, options) {
  const res = await fetch(BASE + path, options);
  const text = await res.text();
  let body;
  try { body = JSON.parse(text); } catch { body = text; }
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status} ${path}: ${JSON.stringify(body)}`);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body;
}

function post(path, payload) {
  return api(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ------------------------------------------------------------------ */
/* Simple heuristic policy                                             */
/* ------------------------------------------------------------------ */
function chooseAnswer(d) {
  if (d.type === 'confirm') return { value: true };

  if (d.type === 'chooseNumber') {
    // Deploy as many troops as allowed; retreat prompts will be 0.
    return { value: d.title && /retreat/i.test(d.title) ? d.min : d.max };
  }

  if (d.type === 'chooseFaction') {
    // Prefer the Faction where we already have the most influence.
    return { index: 0 };
  }

  if (d.type === 'choose') {
    const options = d.options || [];
    const playable = options.filter((o) => o.value !== null && o.value !== undefined);
    if (!playable.length) return { index: options[0].index };
    // Prefer a real card/effect over Pass, otherwise take the first option.
    return { index: playable[Math.floor(Math.random() * playable.length)].index };
  }

  if (d.type === 'acquire') {
    const options = (d.acquire && d.acquire.options) || [];
    const buys = options
      .filter((o) => o.affordable && o.kind !== 'done')
      .sort((a, b) => b.cost - a.cost);
    if (buys.length && Math.random() < 0.65) return { index: buys[0].index };
    return { value: 'done' };
  }

  return {};
}

function pickAction(view) {
  const actions = view.legalActions || [];
  const agents = actions.filter((a) => a.type === 'playAgent');
  if (agents.length) {
    // Prefer combat spaces, then faction spaces, then anything legal.
    const spaceScore = (a) => {
      if (/hagga|imperial-basin|carthag|arrakeen/.test(a.spaceId)) return 3;
      if (/hall-of-oratory|swordmaster|council|mentat|rally/.test(a.spaceId)) return 2;
      return 1;
    };
    agents.sort((a, b) => spaceScore(b) - spaceScore(a));
    return { type: 'playAgent', cardUid: agents[0].cardUid, spaceId: agents[0].spaceId };
  }
  if (actions.some((a) => a.type === 'takeReveal')) return { type: 'takeReveal' };
  const plot = actions.find((a) => a.type === 'playIntrigue');
  if (plot) return { type: 'playIntrigue', cardId: plot.cardId };
  return null;
}

/* ------------------------------------------------------------------ */
/* One seat loop                                                       */
/* ------------------------------------------------------------------ */
async function playSeat(gameId, seat, token, label) {
  const q = `seat=${seat}&token=${token}`;
  let version = 0;
  let turns = 0;

  while (true) {
    const view = await api(`/api/games/${gameId}/wait?${q}&since=${version}&timeout=25000`);
    version = view.version;

    if (view.over) {
      if (label) console.log(`[${label}] game over; winner: ${view.winner ? view.winner.name : 'unknown'}`);
      return view.winner;
    }

    if (view.pending && view.pending.mine) {
      const answer = chooseAnswer(view.pending);
      await post(`/api/games/${gameId}/decisions`, {
        seat, token, decisionId: view.pending.id, ...answer,
      });
      continue;
    }

    if (view.pending && !view.pending.mine) {
      // Someone else is deciding. The long-poll will wake us on the next change.
      continue;
    }

    if (view.state.phase !== 'playerTurns' || view.state.current !== seat) {
      // Not our turn. Wait for a change.
      continue;
    }

    const action = pickAction(view);
    if (!action) {
      // No legal action (for example, no cards with Agent icons). Reveal.
      await post(`/api/games/${gameId}/actions`, { seat, token, type: 'takeReveal' });
      continue;
    }

    await post(`/api/games/${gameId}/actions`, { seat, token, ...action });
    turns++;
    if (label && turns % 10 === 0) {
      console.log(`[${label}] round ${view.state.round}, ${view.state.phase}, vp=${view.state.players[seat].vp}`);
    }
  }
}

/* ------------------------------------------------------------------ */
/* Main                                                               */
/* ------------------------------------------------------------------ */
async function main() {
  const health = await api('/api/health');
  console.log(`Connected to ${BASE} (${health.engine})`);

  let gameId = process.env.GAME_ID;
  let seats;

  if (gameId) {
    const seat = Number(process.env.SEAT);
    const token = process.env.TOKEN;
    if (!Number.isInteger(seat) || !token) {
      throw new Error('Join mode needs GAME_ID, SEAT and TOKEN');
    }
    seats = [{ index: seat, token, name: 'Joined seat' }];
    console.log(`Joining ${gameId} as seat ${seat}`);
  } else {
    const created = await post('/api/games', {
      playerCount: 2,
      seed: Number(process.env.SEED || 2024),
      seats: [
        { name: 'Demo Bot A', type: 'external', leader: 'paul' },
        { name: 'Demo Bot B', type: 'external', leader: 'baron' },
      ],
    });
    gameId = created.gameId;
    seats = created.seats;
    console.log(`Created ${gameId}: ` + seats.map((s) => `${s.index}=${s.name}/${s.leaderId}`).join(', '));
  }

  const results = await Promise.all(
    seats.map((s) => playSeat(gameId, s.index, s.token, s.name))
  );
  const winner = results.find(Boolean);
  console.log(`Finished. Winner: ${winner ? winner.name : 'unknown'}`);

  const final = await api(`/api/games/${gameId}/spectate`);
  console.log('Final VP:', final.state.players.map((p) => `${p.name}=${p.vp}`).join(', '));
  console.log('Last log:');
  for (const e of final.state.log.slice(-10)) console.log('  ' + e.msg);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
