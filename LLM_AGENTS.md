# Dune: Imperium — LLM Agent Guide

This document tells an **LLM agent** everything it needs to play a full game of
*Dune: Imperium* (base game only — no expansions, no *Uprising*) against other
agents or humans over the HTTP bot API. It has three parts:

1. **Connect** — create/join a game and drive a seat.
2. **The rules you must know** — a digest of the written rulebook, in the order a
   turn actually happens.
3. **Rules audit** — the engine checked against the rulebook and card artwork, with defects fixed.

If you only read one section, read [Part 2](#part-2--the-rules-you-must-know)
and [Part 5](#part-5--known-issues--rules-audit).

---

## Part 1 — Connect and drive a seat

Start the server (`node server.js`, default `http://127.0.0.1:8787`). Full REST
reference: [`BOT_API.md`](BOT_API.md). Served copy: `/docs`.

### 1.1 Create or join a game

```bash
curl -s -X POST http://127.0.0.1:8787/api/games \
  -H 'Content-Type: application/json' \
  -d '{
    "playerCount": 4,
    "seed": 2026,
    "seats": [
      { "name": "Paul",   "type": "external", "leader": "paul" },
      { "name": "Baron",  "type": "external", "leader": "baron" },
      { "name": "Ariana", "type": "external", "leader": "ariana" },
      { "name": "Ilban",  "type": "external", "leader": "ilban" }
    ]
  }'
```

Save the response JSON to a file (the helper reads it). Each `seat` has a
`token`; keep it secret — it unlocks that seat's private hand, deck, discards and
Intrigues. Leader ids: `paul`, `baron`, `ariana`, `memnon`, `ilban`, `helena`,
`rabban`, `leto`. A seat may be `external` (waits for your HTTP calls) or `ai`
(engine plays it).

### 1.2 Use the seat helper

`examples/llm-seat.js` gives an LLM a decision-ready briefing and submits moves.
It reads the game JSON via `GAME_FILE` (default `./llm-game.json`).

```bash
node examples/llm-seat.js status                       # public scoreboard + log tail
node examples/llm-seat.js brief  --seat 0 --timeout 20000
node examples/llm-seat.js act    --seat 0 --move 3     # play the 3rd suggested move
node examples/llm-seat.js act    --seat 0 --type takeReveal
node examples/llm-seat.js act    --seat 0 --type playIntrigue --card ambush
node examples/llm-seat.js decide --seat 0 --index 2    # answer a `choose`
node examples/llm-seat.js decide --seat 0 --value 3    # answer `chooseNumber`/`confirm`
node examples/llm-seat.js auto   --seat 0              # auto-resolve acquire/faction/simple confirms
node examples/llm-seat.js round  --seat 0 --policy policy-0.json --maxwait 60000
```

`brief` long-polls until it is that seat's turn or a decision is pending for it,
then prints one JSON object containing: the round/phase/current seat, the
Conflict and its rewards, **your** resources and influence, your hand (with
effects), the Imperium Row, opponents' public stats, and:
- `moves` — legal Agent placements, best-first, each with a `score`;
- `reveal` — if you may take your Reveal turn;
- `plots` — Plot Intrigues you may play;
- `pending` — the decision you must answer, if any.

### 1.3 The loop

```
loop:
  out = brief(seat)                 # waits for your turn / a pending decision
  if out.over: stop
  if out.pending:                   # answer it
      choose an option (see Part 3) and call decide
  else if out.moves or out.reveal:  # your Agent/Reveal turn
      pick a move or take the Reveal, call act
  else:
      wait / call brief again
```

For higher throughput, keep a **policy file** and call `round`, which plays the
whole seat-turn for you (Agent placements, Reveal, acquire, combat deploy) and
only stops when a genuinely strategic decision needs you. A policy looks like:

```json
{
  "persona": "spice economy, fight efficiently",
  "interactive": true,
  "aggression": 0.65,
  "factionPref": ["fremen", "guild", "emperor", "bg"],
  "spaceBonus": { "hagga": 3, "secrets": 3 },
  "buyOrder": ["kwisatz-haderach", "gurney-halleck", "fremen-camp"],
  "buyMax": 2,
  "plotPolicy": "value",
  "combatIntrigue": "ifBehind"
}
```

Keep `interactive: true` so **you** (the LLM) resolve combat deployment, combat
cards and other high-stakes `choose` decisions.

### 1.4 Systems you will touch

| Endpoint | Use |
|---|---|
| `GET /api/games/:id/state?seat&token` | your private view + `legalActions` |
| `GET /api/games/:id/wait?seat&token&since&timeout` | long-poll for changes |
| `POST /api/games/:id/actions` | `playAgent`, `takeReveal`, `playIntrigue` |
| `POST /api/games/:id/decisions` | answer `confirm`/`choose`/`chooseNumber`/`chooseFaction`/`acquire` |
| `GET /api/games/:id/spectate` | public snapshot (all hands hidden) |
| `GET /api/games/:id/log` | public log |

A pending decision always wins over an action: while `pending.mine` is true the
engine rejects actions with **409 `decision_pending`**. Answer, then continue.

---

## Part 2 — The rules you must know

> Source: the official *Dune: Imperium* base-game rulebook. Where the engine
> differs, it is called out in Part 5.

### 2.1 Objective and end of game

Be the player with the most **Victory Points (VP)** when the game ends.

The endgame is triggered during the **Recall phase** if either:
- any player has **10 or more VP**, or
- the **Conflict deck is empty**.

Then players may play **Endgame Intrigues**, and the most VP wins. Tiebreakers,
in order: **spice → Solari → water → garrisoned troops**.

### 2.2 Setup facts an agent should assume

- Deck-building + worker placement.
- Each player starts with a **10-card deck** (the starter cards), draws **5**.
- Start resources: **3 troops in garrison**, **1 water**, **0 spice**, **0 Solari**.
- **In a 4-player game you start at 1 VP; otherwise 0.**
- Agents: **2** per round by default; the **Swordmaster** makes it **3**.
- Conflict deck: **1 level-I, 5 level-II, 4 level-III** = **10 rounds**.
- Four Factions: Emperor, Spacing Guild, Bene Gesserit, Fremen.

### 2.3 The round

Reveal a Conflict → **Player turns** (each player does Agent turns and one Reveal
turn) → **Combat** → **Makers** → **Recall** → next round. A player who has no
Agents left (or chooses not to place more) takes their **Reveal turn** and is
done for the round.

### 2.4 Agent turn

Play one card from hand; its **icons** must match the board space. Then:
1. Pay the space's cost (never forced — if you can't/won't, you can't use it).
2. Resolve the space's effect.
3. Gain **1 Influence** with the space's Faction if it has one.
4. Resolve the card's **Agent** effect.
5. If the space is a **Combat space** (crossed swords), deploy troops (below).
6. Place your Agent on the space (one Agent per space unless a card says otherwise).

**Deploying when you enter a Combat space:** you may deploy *any or all troops you
recruited this turn* (from the space and the card), **plus up to 2 more from your
garrison**. Troops left in garrison/garrisoned do nothing. You need ≥1 troop in
the Conflict to have any strength.

**Faction spaces** grant 1 Influence with that Faction when visited. Reach:
- **2 Influence → 1 VP.**
- **4 Influence → the Faction bonus, and the Alliance token (+1 VP)** if no one
  else holds it; if another player later has **more** Influence, they take the
  Alliance (they gain 1 VP, you lose 1).

**Control:** winning a Conflict that names Arrakeen/Carthag/Imperial Basin places
your Control marker there. While you control one, **any** player who sends an
Agent there pays you its bonus (**+1 Solari** for Arrakeen/Carthag, **+1 spice**
for Imperial Basin). When a Conflict for a space you control is revealed, you get
a **defensive bonus**: deploy 1 troop from your supply.

**Harvesting:** on a Maker space (The Great Flat, Hagga Basin, Imperial Basin)
you gain the space's base spice **plus any bonus spice banked there**.

### 2.5 Reveal turn

1. Reveal your remaining hand.
2. Resolve the **Reveal** effects of those cards (not of cards played on Agent
   turns).
3. Use **Persuasion** to acquire cards — you may do this before, between, or
   after the Reveal effects. Persuasion is lost at end of turn.
4. **Set strength:** 2 per troop in the Conflict + 1 per sword revealed. With no
   troops in the Conflict your strength is 0.
5. Clean up (all cards to discard).

**Acquire:** pay a card's cost in Persuasion to take it from the Imperium Row or
the Reserve (Arrakis Liaison, The Spice Must Flow; Foldspace is taken at its
board space). New cards go to your **discard** (unless an effect says top of
deck). The Row refills to 5 immediately, so you can buy the replacement.

### 2.6 Combat

First, starting with the First Player and clockwise, each player **with a troop
in the Conflict** may play any number of **Combat Intrigues** or pass; when all
involved players pass consecutively, resolve.

- **Strength = 2 per troop + swords.** Highest wins the **1st** reward, next the
  **2nd**; **3rd place is rewarded only in 4-player games**. 0 strength gets nothing.
- **Ties:** tie for 1st → nobody wins; tied players each take the 2nd reward (in
  4p the others still compete for 3rd). Tie for 2nd → each takes the 3rd reward.
  Tie for 3rd → nothing.
- "When you win a Conflict" Intrigues (`Demand Respect`, `To The Victor…`) are
  played after rewards are known.
- Troops in the Conflict return to your **supply** (not garrison) after combat.

### 2.7 Makers, Recall, Endgame

- **Makers:** each Maker space with **no Agent** banks **+1 spice**.
- **Recall:** check the endgame condition; otherwise return Agents, pass the First
  Player marker clockwise, start a new round.
- **Endgame:** play Endgame Intrigues, then most VP wins (tiebreak spice → Solari
  → water → garrison).

### 2.8 Intrigue types

| Type | Played | Examples |
|---|---|---|
| **Plot** | during your Agent turn | Bribery, Water of Life, Sleeper, Rapid Mobilization |
| **Combat** | during Combat | Ambush, Private Army, Master Tactician, Staged Incident |
| **Endgame** | at game end | Plans Within Plans, Corner the Market |
| **Combo** | either | Tiebreaker (+2 strength *or* +10 spice at end) |

"Win-triggered" cards (`Demand Respect`, `To The Victor…`) resolve only if you
win.

### 2.9 Effect / icon glossary (from the rulebook)

- **Cube/spice icon** = recruit 1 troop to garrison; **crossed swords** = Combat space.
- **Water drop** = water; **Solari** = the currency; **Persuasion** (suitcase) = buy power.
- **Influence icon** = gain 1 influence with the shown Faction (some require an
  influence minimum to use).
- **Trash** = remove a card from hand/discard/in play permanently (optional unless
  it is a cost).
- **Deploy** = move garrison troops to the Conflict.

---

## Part 3 — Answering each decision type

| `pending.type` | Answer with | Notes |
|---|---|---|
| `confirm` | `{"value": true/false}` | e.g. "Spend 2 spice for +5 strength?" |
| `choose` | `{"index": k}` | options include card/effect choices; `null` = pass/cancel |
| `chooseNumber` | `{"value": n}` | combat deploy (0..max), retreat, quantity |
| `chooseFaction` | `{"value": "fremen"}` or `{"index": k}` | which Faction to gain/lose |
| `acquire` | `{"index": k}` or `{"value":"done"}` | repeats after each purchase until `done` |

Always echo `decisionId` from `pending`. `legalActions` describes the decision
answers while a decision is pending.

---

## Part 4 — Strategy heuristics

- **Tempo:** an early **Swordmaster** or **Mentat** compounds every round.
- **Influence:** 2 → 1 VP, 4 → Faction bonus + Alliance (+1 VP). Protect a lead;
  steal an Alliance by reaching one more Influence than the holder.
- **Combat is optional:** deploy troops only when the reward (VP/control) is worth
  it; you may bait opponents into over-committing.
- **Control:** Arrakeen/Carthag pay Solari every time anyone visits — a quiet
  income engine; take them when the Conflict offers it.
- **Spice:** harvest it, sell it, or buy the Heighliner for a burst of troops.
- **Don't over-buy:** a bloated deck dilutes your best cards. Trash starters.
- **Intrigue:** hold a combat trick for a swing round; win-triggered cards are
  dead until you actually win.
- **Watch the clock:** the game ends at 10 VP *or* when the Conflict deck empties,
  so count remaining Conflicts and time your VP pushes.

---

## Part 5 — Rules audit (fixed)

A full audit of `engine.js` and `data.js` against the official base-game rulebook
and the printed card artwork was carried out, and every defect found was fixed.
Verification: headless games (`sim.js`), four-seat external-bot games, a
concurrent four-process bot run, and focused unit checks all pass with no engine
errors.

### Fixed

| Was | Fix |
|---|---|
| **Card strength (`swords`) was a no-op** — every card strength bonus and *Ambush* did nothing, so all combat strengths were even (2×troops). | Implemented `swords` (adds to strength). |
| 44 card values/icons were wrong vs the printed cards. | Corrected `data.js` (see examples below). |
| *Carryall* agent did nothing. | Doubles the **base** spice harvested that turn. |
| *Other Memory* "draw a Bene Gesserit card from discard" did nothing. | Returns a chosen BG card from discard to hand. |
| *Liet Kynes* granted 1 influence instead of persuasion. | `perfaction`: **2 Persuasion per Fremen card in play (including itself)**. |
| *Guild Bankers* set the TSMF discount to `min(3, your SMF count)`. | Sets the discount to **3** for the turn. |
| *Power Play* granted 1 influence and never trashed itself. | Grants **2** influence with the space's faction and trashes itself. |
| Self-trash and non-resource costs (`Imperial Spy` trash, `Shifting Allegiances` lose-influence) never applied. | Costs now resolve (trash self / lose 1 influence / pay resources). |
| *Kwisatz Haderach* could not enter an occupied space. | It may now send to **any** space, occupied included (Voice still blocks). |
| `legalActions` offered **unaffordable** *Swordmaster*/*Sell Melange*. | A space with `options` is only offered if at least one option is affordable. |
| Ilban's *Ruthless Negotiator* missed Solari paid for option-spaces. | All board-space Solari payments trigger the draw. |
| *Bypass Protocol* text said "water". | Text corrected to **Persuasion** (the engine was right). |
| *Bindu Suspension* only drew a card. | Draws, then offers to **pass the turn** (skip Agent/Reveal). |
| *Assassination Mission* "when trashed" not implemented. | Trashing it grants **4 Solari**; its Reveal is 1 Solari + 1 sword. |
| Fremen Bond / "another BG card" checks counted **hand** cards and ignored second-faction banners. | Conditions use cards **in play** only, count both faction banners, and exclude the resolving card ("another"). |
| Endgame Intrigues resolved in seat order. | Resolve in **First-Player** order. |
| `state.log` capped at 300 entries. | Raised to **1200** (matches the server). |

Card-data examples corrected: *Bene Gesserit Sister* = "2 Persuasion **or** 2
Swords" (removed a spurious sword), *Duncan Idaho* = 2 swords (was 3), *Firm Grip*
= 4 Persuasion only with the Emperor Alliance, *Guild Ambassador* = 3 spice→1 VP
with the Guild Alliance, *The Spice Must Flow* = reveal 1 spice + acquire 1 VP,
*Chani/Opulence/Mohiam/…* persuasion and strength values, *Dagger* gains the City
icon, and *Helena's* signet text now says "1 Persuasion less".

### Verified correct

4-player starting VP of 1; conflict-deck composition (1×I, 5×II, 4×III);
combat deployment (recruited-this-turn + up to 2 from garrison, only on Combat
spaces); control and defensive bonuses; Maker banking; Influence VP thresholds and
Alliance stealing; combat strength and **all tie cases**; third-place rewards only
in 4-player games; win-triggered Intrigues; endgame trigger, scoring and
tiebreakers; starting deck; board-space effects; Intrigue types and timing.

### Remaining minor deviations

- Reveal effects resolve before acquisition; the rulebook allows acquiring before,
  between or after Reveal effects (rarely material).
- *Selective Breeding* draws 2 and offers an **optional** trash, rather than
  requiring a trash to draw 2.
- The Imperium deck holds 65 of the official 67 cards (two card copies), which
  does not affect any rule logic.

---

## Part 6 — Further reading

- [`BOT_API.md`](BOT_API.md) — full REST reference and state shape.
- [`LLM_GAME_REPORT.md`](LLM_GAME_REPORT.md) — the four-persona playtest write-up.
- [`examples/llm-seat.js`](examples/llm-seat.js) — the seat helper.
- [`examples/bot.js`](examples/bot.js) — a minimal baseline bot.

*Base game only. The engine is the authority: if a request is illegal it returns
an error and does not mutate the game.*
