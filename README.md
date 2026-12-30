# Dune: Imperium — Web Edition

A fully playable web implementation of the **Dune: Imperium base game** (no expansions or *Uprising* content), plus a headless engine API that external bots can drive over HTTP.

- **Play in the browser:** open `index.html` through any static server, or run the Node server and visit `/`.
- **Bot API:** run `node server.js` and read the docs at `/docs` or [`BOT_API.md`](BOT_API.md).
- **Rules engine:** `engine.js` is the single implementation of the rules, shared by the UI and the API.
- **Game data:** `data.js` holds the base-game spaces, cards, leaders, Intrigues, conflicts, and factions.

## Play online / Deploy to Cloudflare

The app is deployed as a Cloudflare Worker with Durable Objects and static
Workers Assets:

- **Game site:** https://dune.parsasam.ir (GitHub Pages; talks to the API below)
- **Worker / API:** https://dune-api.parsasam.ir (`/api/...`, plus the app itself)

Every push to `main` automatically redeploys the Worker through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml); the workflow
uses the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.

```bash
# Manual deploy (after `wrangler login` or with CLOUDFLARE_API_TOKEN set)
wrangler deploy
```

Open https://dune.parsasam.ir and tick **Play online with friends** during setup to
create a private room (the browser on that domain automatically calls the API at
`https://dune-api.parsasam.ir`). You can then copy a private invite link for each seat from
the **Invite** button; friends open their link to join and play from their own
browser. Games are kept in per-game Durable Objects with periodic snapshots so a
room survives Worker restarts. The same online rooms and bot API work locally
with `node server.js` or `wrangler dev`.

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
`window.Game.hooks`), driven by a tunable `rules` object. At setup the engine
**deals the Battleground level by level** (`rules.placement.mode: "shuffle"`):
the capital is placed at the centre, then every level's tiles are shuffled and
dealt clockwise around the levels already placed, so no two games share a board.
Setup then runs two drafts in **reverse turn order**: home bases (last player
first, so the player who moves first picks last), then starting presence — each
player places one troop in a region of each faction bloc. Presence is what caps
influence: you start at 0 influence with a cap of 1 in every faction
(`rules.influence`), and a faction's influence can rise only as high as the
number of its regions you hold — troops or a control marker — up to 4. Alliances
are territorial (`rules.scoring.territorialAlliance`): unique dominance plus the
influence and region minimum, not "reach 4 influence". The conflict deck gets 2
extra level-II conflicts (`rules.conflictExtra`) and the target scales by player
count (`rules.vpTargetByCount`).

Set `rules.placement.mode` to `"fixed"` for the symmetric canonical layout, or
tune the setup drafts with `rules.setup.*`.

> **The rulebook is [`my-expansion/rulebook.html`](my-expansion/rulebook.html)** —
> one standalone web page with diagrams, from setup to scoring. That page is the
> single, authoritative rulebook and readme for the expansion; this README only
> covers how to run the app and the API.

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
| `my-expansion/` | Fan-expansion source: map shapes and balance study |
| `my-expansion/rulebook.html` | **The single, authoritative Dune: Ultimate rulebook (graphical web page)** |
| `tools/gen_ultimate_data.py` | Rebuilds `data-ultimate.js` from the map shapes |
| `tools/ultimate-tester.js` | Persona-driven Ultimate balance harness |
| `tools/ultimate-selfplay.js` | Headless Ultimate self-play smoke test |
| `server.js` | Dependency-free HTTP API + static server |
| `BOT_API.md`, `docs.html` | Bot documentation |
| `examples/bot.js` | Runnable example bot |
| `examples/llm-seat.js` | Seat helper for LLM-driven agents (brief/act/decide/round) |
| `LLM_AGENTS.md` | LLM agent guide: rules digest, decision contract, logic audit |
| `LLM_GAME_REPORT.md` | Four-persona LLM playtest write-up |
| `assets/` | Card, space, and font artwork |
