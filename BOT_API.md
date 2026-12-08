# Dune: Imperium — Bot Engine API

A dependency-free HTTP engine for the **Dune: Imperium base game**. External bots can create or join a game, read a per-seat view of the state, submit actions, and answer the decisions the rules engine asks. The same browser UI at `/` uses the same rules engine locally.

- Server: `node server.js`
- Default URL: `http://127.0.0.1:8787`
- Docs page: `http://127.0.0.1:8787/docs`
- Raw markdown: `http://127.0.0.1:8787/BOT_API.md`
- Example bot: `examples/bot.js`

> Base game only. No expansions, no *Uprising* content.

---

## 1. Quick start

```bash
cd /path/to/dune
node server.js
```

By default the server binds to `127.0.0.1:8787` (local only). To accept bots from other machines:

```bash
HOST=0.0.0.0 PORT=8787 node server.js
```

Then use your machine's LAN/public address as the base URL, e.g. `http://192.168.1.20:8787`. Keep the port firewalled to trusted clients: seat tokens protect private views, but the server has no TLS or rate limiting. Put it behind a reverse proxy (Caddy, nginx) if you expose it beyond a trusted network.

Create a two-bot game:

```bash
curl -s -X POST http://127.0.0.1:8787/api/games \
  -H 'Content-Type: application/json' \
  -d '{
    "playerCount": 2,
    "seed": 42,
    "seats": [
      { "name": "Bot A", "type": "external", "leader": "paul" },
      { "name": "Bot B", "type": "external", "leader": "baron" }
    ]
  }'
```

The response contains a `gameId` and one `token` per seat. **Keep each token secret** — it is the credential for that seat's private view.

```json
{
  "gameId": "g1-3fa9c1",
  "seats": [
    { "index": 0, "name": "Bot A", "type": "external", "leaderId": "paul", "token": "9d1f..." },
    { "index": 1, "name": "Bot B", "type": "external", "leaderId": "baron", "token": "ab42..." }
  ],
  "version": 6,
  "pendingSeat": null,
  "over": false,
  "spectate": { "...": "public state" },
  "endpoints": { "...": "URL templates" }
}
```

Read your seat's state:

```bash
curl -s "http://127.0.0.1:8787/api/games/g1-3fa9c1/state?seat=0&token=9d1f..."
```

The response has `state`, `pending`, `legalActions`, `version`, and `you`. If `pending` is non-null and `pending.mine` is true, answer it before sending another action.

---

## 2. Core concepts

### Games and seats

A game has 1–4 seats. Each seat is one of:

| Seat type | Behaviour |
|---|---|
| `external` | The engine waits for that seat's HTTP actions and decisions. |
| `ai` | The engine plays the seat automatically using its built-in AI. |

Mix and match freely. A two-player game can be `external` vs `ai`, `external` vs `external`, or `ai` vs `ai`.

### Seat tokens

Every seat gets a random token at game creation. Send it as:

- query string: `?seat=0&token=...` (GET requests), or
- header: `X-Seat-Token: ...`, or
- JSON body field: `"token": "..."` (POST requests).

A token only unlocks that seat's view. Opponent hands, decks, discards, and Intrigue cards are hidden.

### Versions and long-polling

Every state change increments `version`. Use `GET /api/games/:id/wait?seat=0&token=...&since=<version>&timeout=25000` to block until something changes. If you do not want long-polling, poll `GET /state` every second.

### Decisions vs actions

The engine asks questions through **decisions**. When `pending` is non-null:

- `pending.mine === true` → answer it with `POST /api/games/:id/decisions`.
- `pending.mine === false` → another seat is deciding; wait.

While a decision is pending, the engine will reject new **actions** with HTTP 409. This is intentional: resolve the decision first.

**Actions** are the normal turn commands:

- `playAgent` — play a card from your hand and send an Agent to a board space.
- `takeReveal` — stop placing Agents, reveal your remaining hand, resolve Reveal effects, and acquire cards.
- `playIntrigue` — play a **Plot** Intrigue during your turn.

Combat and endgame Intrigues are not sent as actions; the engine offers them as `choose` decisions during the Combat/Endgame phases.

---

## 3. Endpoints

All responses are JSON unless noted.

### `GET /api/health`

```json
{ "ok": true, "games": 3, "engine": "Dune: Imperium base game", "version": 1 }
```

### `GET /api/catalog`

Returns the complete base-game definitions: `factions`, `control`, `spaces`, `cards`, `leaders`, `intrigues`, `conflicts`, and the starting deck. Fetch this once at startup and cache it. Card and space ids in the state refer to this catalog.

### `POST /api/games`

Create a game.

Body:

```json
{
  "playerCount": 4,
  "seed": 12345,
  "seats": [
    { "name": "PaulBot", "type": "external", "leader": "paul" },
    { "name": "AI 1", "type": "ai" },
    { "name": "BaronBot", "type": "external", "leader": "baron" },
    { "name": "AI 2", "type": "ai" }
  ],
  "baronChoices": ["emperor", "guild"]
}
```

| Field | Required | Notes |
|---|---|---|
| `playerCount` | no | 1–4, default 2. |
| `variant` | no | `"imperium"` (default) or `"uprising"` — which game to run. |
| `seats` | no | Array of `{name, type, leader}`. Missing seats default to `external` with a random unused leader. |
| `leaders` | no | Alternative array of leader ids, one per seat. |
| `seed` | no | Number or string. Makes setup and engine shuffles deterministic. |
| `baronChoices` | no | Two Faction ids for seat 0 if seat 0 is Baron Harkonnen. |

Leader ids: `paul`, `baron`, `ariana`, `memnon`, `ilban`, `helena`, `rabban`, `leto`.

The response includes `seats` with tokens and a public `spectate` snapshot.

### `GET /api/games`

List all games with round, phase, winner status, pending seat, and seat summaries.

### `GET /api/games/:id`

Public summary of one game. No token needed.

### `GET /api/games/:id/state?seat=0&token=...`

The private view for one seat.

```json
{
  "gameId": "g1-3fa9c1",
  "version": 42,
  "seat": 0,
  "you": { "index": 0, "name": "Bot A", "type": "external", "leaderId": "paul" },
  "over": false,
  "winner": null,
  "pending": null,
  "pendingSeat": null,
  "waitingFor": 0,
  "prompt": "Bot A: choose a card and a board space, or take your Reveal turn.",
  "toasts": [],
  "state": { "...": "see section 5" },
  "legalActions": [ "...": "see section 6" ]
}
```

### `GET /api/games/:id/wait?seat=0&token=...&since=42&timeout=25000`

Long-poll. Returns as soon as `version > since`, a decision is pending for this seat, the game ends, or the timeout expires (max 30000 ms). The response is the same shape as `/state`.

### `GET /api/games/:id/spectate`

Public snapshot with all private zones hidden. Useful for observers and debugging.

### `GET /api/games/:id/log`

Returns the public game log and current version. No token needed.

### `POST /api/games/:id/actions`

Submit one action. Body must include `seat` and `token` (or use the `X-Seat-Token` header).

```json
{
  "seat": 0,
  "token": "9d1f...",
  "type": "playAgent",
  "cardUid": "c12",
  "spaceId": "arrakeen"
}
```

```json
{ "seat": 0, "token": "9d1f...", "type": "takeReveal" }
```

```json
{ "seat": 0, "token": "9d1f...", "type": "playIntrigue", "cardId": "ambush" }
```

`type` accepts `playAgent`/`play_agent`/`agent`, `takeReveal`/`reveal`, and `playIntrigue`/`intrigue`.

The response is the new seat view. It may contain a new `pending` decision created by the action.

### `POST /api/games/:id/decisions`

Answer the current decision. Body must include `seat`, `token`, `decisionId` (recommended), and one of `index` or `value`.

```json
{ "seat": 0, "token": "9d1f...", "decisionId": "d7", "value": true }
```

The response is the new seat view. If the engine immediately asks another question, the response contains the next `pending`.

### `DELETE /api/games/:id`

Delete a game from memory.

---

## 4. Answering decisions

The `pending` object tells you what to answer.

### `confirm`

```json
{
  "id": "d7",
  "seat": 0,
  "type": "confirm",
  "title": "Pay 2 Solari for 1 Influence with any Faction?",
  "mine": true
}
```

Answer:

```json
{ "seat": 0, "token": "...", "decisionId": "d7", "value": true }
```

`value` may be `true` or `false`.

### `choose`

```json
{
  "id": "d8",
  "seat": 0,
  "type": "choose",
  "title": "Choose one",
  "options": [
    { "index": 0, "label": "+2 Spice", "value": { "kind": "spice", "n": 2 } },
    { "index": 1, "label": "+1 Troop", "value": { "kind": "troops", "n": 1 } }
  ],
  "mine": true
}
```

Answer by index (recommended) or by echoing the exact `value`:

```json
{ "seat": 0, "token": "...", "decisionId": "d8", "index": 0 }
```

A `null` value means “pass/cancel” and is valid when the decision offers it.

### `chooseNumber`

```json
{
  "id": "d9",
  "seat": 0,
  "type": "chooseNumber",
  "title": "Deploy troops to the Conflict (0–4)",
  "min": 0,
  "max": 4,
  "default": 3,
  "mine": true
}
```

Answer:

```json
{ "seat": 0, "token": "...", "decisionId": "d9", "value": 3 }
```

### `chooseFaction`

```json
{
  "id": "d10",
  "seat": 0,
  "type": "chooseFaction",
  "title": "Gain 1 Influence with which Faction?",
  "options": [
    { "index": 0, "value": "emperor", "name": "Emperor" },
    { "index": 1, "value": "guild", "name": "Spacing Guild" },
    { "index": 2, "value": "bg", "name": "Bene Gesserit" },
    { "index": 3, "value": "fremen", "name": "Fremen" }
  ],
  "mine": true
}
```

Answer by index or Faction id:

```json
{ "seat": 0, "token": "...", "decisionId": "d10", "value": "fremen" }
```

### `acquire`

This is the Reveal-turn shopping decision. It repeats until you answer `done`.

```json
{
  "id": "d11",
  "seat": 0,
  "type": "acquire",
  "title": "Acquire cards",
  "acquire": {
    "persuasion": 5,
    "options": [
      { "index": 0, "kind": "row", "rowIndex": 0, "cardId": "carryall", "name": "Carryall", "cost": 4, "affordable": true, "engineValue": "row:0" },
      { "index": 1, "kind": "row", "rowIndex": 1, "cardId": "swordmaster-card", "name": "Swordmaster", "cost": 6, "affordable": false, "engineValue": "row:1" },
      { "index": 2, "kind": "reserve", "which": "liaison", "cardId": "liaison", "name": "Arrakis Liaison", "cost": 2, "affordable": true, "engineValue": "res:liaison" },
      { "index": 3, "kind": "done", "name": "Done acquiring", "cost": 0, "affordable": true, "engineValue": "done" }
    ]
  },
  "mine": true
}
```

Answer with an index, an `engineValue` string, or a structured value:

```json
{ "seat": 0, "token": "...", "decisionId": "d11", "index": 0 }
```

```json
{ "seat": 0, "token": "...", "decisionId": "d11", "value": "res:liaison" }
```

```json
{ "seat": 0, "token": "...", "decisionId": "d11", "value": { "kind": "done" } }
```

Un affordable options are rejected with HTTP 400. After each purchase the engine asks again with the updated persuasion and row, so keep answering until `done`.

---

## 5. State shape

`state` is the rules-engine state filtered for your seat.

```json
{
  "round": 3,
  "phase": "playerTurns",
  "current": 0,
  "first": 2,
  "over": false,
  "winner": null,
  "conflict": { "id": "skirmish", "name": "Skirmish", "level": 1, "rewards": [ "..." ] },
  "conflictIdx": 3,
  "conflictDeckCount": 7,
  "imperiumRow": [ { "uid": "c81", "id": "carryall" } ],
  "imperiumDeckCount": 48,
  "intrigueDeckCount": 19,
  "reserve": { "liaison": 7, "monopoly": 9, "foldspace": 5 },
  "spaces": {
    "arrakeen": { "agents": [0], "bonusSpice": 0, "voiceBlock": null, "usedBy": null }
  },
  "control": { "arrakeen": 0, "carthag": null, "imperial-basin": null },
  "mentatOnBoard": true,
  "players": [ "..." ],
  "log": [ { "msg": "Bot A sends an Agent to Arrakeen.", "cls": "" } ]
}
```

### Player fields

All seats expose public information:

`idx`, `name`, `isAI`, `color`, `leader`, `spice`, `solari`, `water`, `vp`, `garrison`, `supplyTroops`, `influence`, `crossed2`, `above4`, `alliance`, `agentsTotal`, `agentsAvail`, `swordmaster`, `council`, `hasMentat`, `persuasion`, `combatSwords`, `troopsInConflict`, `strength`, `done`, `firstPlayer`, `played`, and counts: `handCount`, `deckCount`, `discardCount`, `intrigueCount`, `playedCount`.

Your own seat additionally exposes:

- `hand`: `[{ uid, id }]`
- `discard`: `[{ uid, id }]`
- `intrigue`: array of Intrigue ids
- `manipCard`: the card set aside by Helena’s Signet, or `null`
- `setAside`: `[{ uid, id }]`
- `baronChoices`: your two secret Factions, if you are Baron Harkonnen

Opponent hands, decks, discards, and Intrigues are **not** included. Deck order is never revealed for any seat. `played` cards are public because they are face up on the table. The public `log` is shared.

### Phases

`roundStart` → `playerTurns` → `combat` → `makers` → `recall` → next round. `end` means the game is over.

During `playerTurns`, the seat at `state.current` may take actions. During `combat`, the engine asks combat decisions. During `makers`, unoccupied Maker spaces bank spice. During `recall`, Agents return and the next round starts.

---

## 6. Legal actions

`legalActions` is a convenience list computed for your seat.

When it is your turn and no decision is pending, you get entries like:

```json
[
  { "type": "playAgent", "cardUid": "c12", "cardId": "seek-allies", "spaceId": "arrakeen" },
  { "type": "playAgent", "cardUid": "c12", "cardId": "seek-allies", "spaceId": "foldspace" },
  { "type": "takeReveal" },
  { "type": "playIntrigue", "cardId": "ambush" }
]
```

`playAgent` entries already satisfy icon matching, occupancy, requirements, and cost. You can trust them, or recompute with the catalog if you want to plan.

When a decision is pending for you, `legalActions` instead describes the decision answers.

---

## 7. Minimal bot loop

```js
const BASE = 'http://127.0.0.1:8787';

async function api(path, opts) {
  const res = await fetch(BASE + path, opts);
  const body = await res.json();
  if (!res.ok) throw new Error(res.status + ' ' + JSON.stringify(body));
  return body;
}

// 1. Create a game (or reuse a gameId/seat/token from elsewhere).
const created = await api('/api/games', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    playerCount: 2,
    seats: [
      { name: 'MyBot', type: 'external', leader: 'paul' },
      { name: 'AI', type: 'ai' },
    ],
  }),
});
const me = created.seats[0];
const q = `seat=${me.index}&token=${me.token}`;

// 2. Play until the game ends.
let version = created.version;
while (true) {
  const view = await api(`/api/games/${created.gameId}/wait?${q}&since=${version}&timeout=25000`);
  version = view.version;

  if (view.over) {
    console.log('Winner:', view.winner);
    break;
  }

  if (view.pending && view.pending.mine) {
    const d = view.pending;
    let answer;
    if (d.type === 'confirm') answer = { value: true };
    else if (d.type === 'chooseNumber') answer = { value: d.max };
    else if (d.type === 'chooseFaction') answer = { index: 0 };
    else if (d.type === 'choose') {
      const playable = d.options.filter((o) => o.value != null);
      answer = { index: (playable[0] || d.options[0]).index };
    } else if (d.type === 'acquire') {
      const buy = d.acquire.options.find((o) => o.affordable && o.kind === 'row');
      answer = buy ? { index: buy.index } : { value: 'done' };
    }
    await api(`/api/games/${created.gameId}/decisions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ seat: me.index, token: me.token, decisionId: d.id, ...answer }),
    });
    continue;
  }

  if (!view.legalActions.length) continue;

  const agent = view.legalActions.find((a) => a.type === 'playAgent');
  if (agent) {
    await api(`/api/games/${created.gameId}/actions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        seat: me.index, token: me.token, type: 'playAgent',
        cardUid: agent.cardUid, spaceId: agent.spaceId,
      }),
    });
  } else {
    await api(`/api/games/${created.gameId}/actions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ seat: me.index, token: me.token, type: 'takeReveal' }),
    });
  }
}
```

Run the included example:

```bash
# Demo: creates a 2-external-seat game and plays both seats
node examples/bot.js

# Join an existing game as one seat
DUNE_API=http://127.0.0.1:8787 GAME_ID=g1-abc123 SEAT=0 TOKEN=9d1f... node examples/bot.js
```

---

## Dune: Imperium – Ultimate (optional variant)

Create the game with `"variant": "ultimate"` and an optional `rules` object. The
base game plays exactly as documented above; the Battleground adds a hex map and
a Command-phase military economy on top.

```bash
curl -s -X POST http://127.0.0.1:8787/api/games \
  -H 'Content-Type: application/json' \
  -d '{
    "playerCount": 4,
    "seed": 7,
    "variant": "ultimate",
    "rules": { "map": "cross4", "military": { "actionPoints": 3 } },
    "seats": [
      { "name": "Bot A", "type": "external", "leader": "paul" },
      { "name": "AI 1", "type": "ai" },
      { "name": "AI 2", "type": "ai" },
      { "name": "AI 3", "type": "ai" }
    ]
  }'
```

**Map shapes.** `GET /api/catalog?variant=ultimate` returns
`battleground.shapes` (15 balance-measured boards), `battleground.maps` (full map
data) and `battleground.RULES` (all tunable defaults). Set `rules.map` to
`"auto"` (the per-player-count default) or a shape key such as `"standard"`,
`"cross4"`, `"diamond4"`, `"hourglass4"` or `"dumbbell"`. Numeric aliases `19`,
`37` and `61` map to `duel`, `standard` and `epic`. Every field under
`battleground.RULES` is overridable through `rules` so an LLM can sweep the dials
and measure the result.

**State.** `state.bg` contains `mapKey`, `mapName`, `conflictRegion`, `phase`,
`regions` (each with `troops` per seat, `control`, `neutral`, `fortify`, and the
`x`/`y`/`adjacent` geometry), `p` (per-seat military points left), and — during
the Secret commitment — your own hidden `secret` order.

**Actions.** While it is your turn, `legalActions` also includes
`{ "type": "battleground", ... }` entries. Submit one exactly as listed:

```json
{ "seat": 0, "token": "...", "type": "battleground",
  "action": "march", "from": "mount_idaho", "to": "carthag", "n": 2 }
```

Battleground actions are `march`, `deploy`, `orbital`, `claim`, `fortify`, and
`pass`. `takeReveal` still works; after you reveal, only military actions and
`pass` remain. When you have troops in a region that can be attacked, the engine
asks a `choose` decision for your **Secret commitment** order. If you also have
troops in the conflict region, it asks a `chooseNumber` decision for how many to
commit to the conflict zone; the rest stay in your policy base. Only regions
named in an **Attack** order fight before the normal policy Combat phase.

Tuning dials live under `battleground.RULES` and are overridable per game with
`rules`: `vpTarget` (default 8 here), `vpTargetByCount` (per-count targets),
`commitKeep` (the highest committer keeps all committed troops; other committed
troops are eliminated by default), `scoring.objectiveVP` (optional dial: +1 VP
per round for sole control of the conflict region; off by default),
`placement.mode` (`"shuffle"` deals the board level by level every game;
`"fixed"` uses the canonical layout), `setup.baseDraft` (`"reverse"` drafts
bases last-player-first), `setup.startingPresence` (seed 1 troop in each
faction), `influence` (influence can't exceed the faction regions you hold with
troops or a control marker; `countControl`, `max`), `scoring.territorialAlliance`
(alliance from dominance + influence + region minimum), `scoring.objectiveMinTroops`,
`scoring.mostSeatsMin`, `conflictExtra` (extra level-II conflicts), `military.*`,
and `battle.*`. Battleground battles use the
rulebook chart (6 = 2 hits, 5 = 1 hit + 1 shield, 4 = 1 hit; shields cancel
hits; the loser loses the difference, the winner loses 1, ties cost both 1). Run
a persona-driven balance sweep with `node tools/ultimate-tester.js`.

---

## 8. Error handling

| Status | Meaning |
|---|---|
| 400 | Malformed body, invalid option, unaffordable acquisition, or illegal card/space. |
| 401 | Missing or wrong seat token. |
| 403 | Seat is AI-controlled, or the file path is forbidden. |
| 404 | Game or route not found. |
| 409 | Wrong phase, not your turn, action sent while a decision is pending, or decision belongs to another seat. |
| 413 | Request body too large. |
| 500 | Engine error. The error is also stored on the game and returned in the message. |

If you get a 409 with `decision_pending`, read `pending` from the current state and answer it before retrying the action.

---

## 9. Rules notes for bot authors

- **Goal:** reach 10 VP, or finish the Conflict deck (10 rounds). Tiebreak: most spice, then Solari, then water, then garrison troops.
- **Agent turn:** play one card whose icons match a board space, pay the space cost, resolve the space, then resolve the card’s Agent effect. Combat spaces let you deploy troops.
- **Reveal turn:** reveal your remaining hand, resolve Reveal effects, then spend Persuasion on the Imperium Row or reserves. Purchases go to your discard pile unless a card says top of deck.
- **Combat:** strength = 2 per troop in the Conflict + card bonuses. Highest wins; ties take the lower place’s reward. Third place is only rewarded in 4-player games.
- **Influence:** 2 influence with a Faction = 1 VP. 4 influence = Faction bonus + Alliance token (+1 VP). The Alliance can be taken from a rival with more influence.
- **Makers:** unoccupied Maker spaces bank +1 spice each round; the next harvester gets the banked spice too.
- **Control:** winning a Conflict can grant control of Arrakeen, Carthag, or the Imperial Basin. While you control one, gain its bonus when any player sends an Agent there.
- **Intrigue:** Plot cards are played during your turn; Combat cards during Combat; Endgame cards at the end. The engine asks you when a card is playable.
- **Baron Harkonnen:** seat 0 may pass `baronChoices` at creation. Other Baron seats get two random secret Factions.

The engine is the authority. If a request is illegal, it returns an error and does not mutate the game. If a rule question is not covered here, inspect `/api/catalog` and the engine log.
