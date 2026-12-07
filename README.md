# Dune: Imperium — Web Edition

A fully playable web implementation of the **Dune: Imperium base game** (no expansions or *Uprising* content), plus a headless engine API that external bots can drive over HTTP.

- **Play in the browser:** open `index.html` through any static server, or run the Node server and visit `/`.
- **Bot API:** run `node server.js` and read the docs at `/docs` or [`BOT_API.md`](BOT_API.md).
- **Rules engine:** `engine.js` is the single implementation of the rules, shared by the UI and the API.
- **Game data:** `data.js` holds the base-game spaces, cards, leaders, Intrigues, conflicts, and factions.

## Run it

No build step and no npm dependencies.

```bash
# Full app + engine API (recommended)
node server.js
# Game UI:  http://127.0.0.1:8787/
# API:      http://127.0.0.1:8787/api
# Docs:     http://127.0.0.1:8787/docs
```

To accept bots from other machines:

```bash
HOST=0.0.0.0 PORT=8787 node server.js
```

Seat tokens protect private views, but the server has no TLS or rate limiting. Keep it on a trusted network or put it behind a reverse proxy.

### Static-only option

The browser UI does not need Node. From the project directory:

```bash
python3 -m http.server 8123
# then open http://127.0.0.1:8123/
```

The static server has no engine API; bots need `node server.js`.

## Bot quick start

```bash
# Demo: creates a 2-seat external game and plays both seats
node examples/bot.js

# Join an existing game as one seat
DUNE_API=http://127.0.0.1:8787 \
GAME_ID=g1-abc123 SEAT=0 TOKEN=9d1f... \
node examples/bot.js
```

See [`BOT_API.md`](BOT_API.md) for the full REST reference, state shape, decisions, and error handling.

## LLM agents

[`examples/llm-seat.js`](examples/llm-seat.js) is a compact seat helper for an
LLM (or any scripted agent) to play a seat over the bot API. It gives the model a
decision-ready briefing, submits actions and decisions, and can auto-play a whole
round from a small JSON **policy** file:

```bash
# Save the JSON returned by POST /api/games to llm-game.json, then:
node examples/llm-seat.js brief  --seat 0
node examples/llm-seat.js round  --seat 0 --policy policy-0.json
node examples/llm-seat.js decide --seat 0 --index 2
```

A policy sets the agent's persona, aggression, faction preferences, per-space and
per-card priorities, and card buy order, so an LLM can author a strategy once and
then supervise the game round by round.

Read [`LLM_AGENTS.md`](LLM_AGENTS.md) for the full agent guide: the base-game
rules digest in turn order, the decision contract, strategy heuristics, and a
rules/logic audit of the engine. The engine and card data were audited against the
official rulebook and card artwork and corrected (card-strength effects, card
values/icons, option-space costs, Kwisatz Haderach, and more — see Part 5 of that
guide). A full four-persona playtest (Baron Harkonnen, Paul Atreides, Ariana,
Ilban) is written up in [`LLM_GAME_REPORT.md`](LLM_GAME_REPORT.md).

## Game variants

The start screen lets you pick either **Dune: Imperium** (base game) or
**Dune: Imperium – Uprising** by clicking its box image. When **Dune: Imperium**
is selected you can additionally toggle **+ Ultimate (Battleground)** to play the
fan expansion below; the map-shape dropdown then lists the available boards.
The selected game is highlighted and the leader gallery switches to that game's
leaders.

Uprising is implemented as a full standalone variant in the same engine: its own
board spaces and observation posts, the four Factions, Spies, Sandworms, the
Shield Wall, Maker Hooks, battle-icon Victory Points, sandworm reward doubling,
Objectives, and the *Prepare the Way* / *The Spice Must Flow* reserve. Its
component data lives in `data-uprising.js` and its official card/board art in
`assets/uprising/`.

### Dune: Imperium – Ultimate (the Battleground)

Ultimate wraps the base game in a hex-map military layer. Its component data is
generated from `my-expansion/maps/shape_*.json` into `data-ultimate.js`, and its
rules live in `engine-ultimate.js` (an overlay on the base engine via
`window.Game.hooks`). A round runs Start → Command → Secret commitment → Combat →
End: you use agents, then spend **military actions** to march, deploy, orbital
drop, claim, and fortify; after everyone passes, the **Secret commitment**
resolves battles only in regions a player chose to **Attack**, and the
**Combat** phase moves conflict-region troops to policy bases, commits troops to
the normal policy conflict, then returns survivors.

The expansion ships **15 selectable map shapes** with balance measurements
(`my-expansion/maps/balance_results.csv`), from the 12-hex *Dumbbell* to the
61-hex *Epic*. Pick one in the start-screen dropdown, or set `rules.map` to a
shape key (for example `"cross4"`) through the API. Every rule constant —
military actions per round, march size, battle dice, income, and more — is a
tunable field in the `rules` object so LLM agents can vary the game and measure
the result. The **vp target** (`rules.vpTarget`, default 8 for the web build),
**commit keep** (`rules.commitKeep`: the highest committer keeps all its
committed troops, others keep half), the **conflict-objective VP**
(`rules.scoring.objectiveVP`: +1 VP per round for sole control of the conflict
region), and the battle chart (a 6 deals 2 hits, a 5 deals 1 hit and 1 shield,
shields cancel hits; the loser loses the difference, the winner loses 1, ties
cost both 1) are all part of that surface. Regenerate the data after editing the
shapes with `python3 tools/gen_ultimate_data.py`; play a persona-driven balance
run with `node tools/ultimate-tester.js`.

## Project layout

| Path | Purpose |
|---|---|
| `index.html`, `app.js`, `styles.css` | Redesigned browser UI |
| `engine.js` | Rules engine (shared by UI and server) |
| `data.js` | Base-game (Imperium) component data |
| `data-uprising.js` | Dune: Imperium – Uprising component data |
| `data-ultimate.js` | Generated Ultimate (Battleground) data: map shapes + rules |
| `engine-ultimate.js` | Ultimate overlay: map, military actions, secret commitment, battles |
| `assets/uprising/` | Official Uprising card, leader, conflict and board art |
| `my-expansion/` | Fan-expansion source: map shapes, balance study, rulebook |
| `tools/gen_ultimate_data.py` | Rebuilds `data-ultimate.js` from the map shapes |
| `tools/ultimate-selfplay.js` | Headless Ultimate self-play smoke test |
| `server.js` | Dependency-free HTTP API + static server |
| `BOT_API.md`, `docs.html` | Bot documentation |
| `examples/bot.js` | Runnable example bot |
| `examples/llm-seat.js` | Seat helper for LLM-driven agents (brief/act/decide/round) |
| `LLM_AGENTS.md` | LLM agent guide: rules digest, decision contract, logic audit |
| `LLM_GAME_REPORT.md` | Four-persona LLM playtest write-up |
| `assets/` | Card, space, and font artwork |
