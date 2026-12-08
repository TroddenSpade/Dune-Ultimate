# Playtest review — AGGRESSIVE persona, Standard map (37 hex, 4 players)

**Harness run**

```
node tools/ultimate-tester.js --players 4 --maps standard --games 4 --json /tmp/opencode/aggressive.json
```

No engine errors, no anomalies. Raw aggregate (personas rotate seats per game; `aggressive`, `economic`, `political`, `balanced`):

| game | seats (0/1/2/3) | vps (by seat) | winner | persona | ended by | round | battles |
|---|---|---|---|---|---|---|---|
| g0 | aggr / econ / pol / bal | 1, 4, **6**, 5 | P2 | political | deck | 10 | 14 |
| g1 | econ / pol / bal / aggr | 1, 2, **11**, 1 | P2 | balanced | vp | 8 | 15 |
| g2 | pol / bal / **aggr** / econ | 3, 5, **11**, 1 | P2 | aggressive | vp | 8 | 13 |
| g3 | bal / **aggr** / econ / pol | **6**, 5, 2, 5 | P0 | balanced | deck | 10 | 15 |

```
avgRounds 9 | avgVpSpread 7.25 | deckEndings 2 | vpEndings 2
personaWins: political 1, balanced 2, aggressive 1
winnerSeats: {0:1, 2:3}
avgBattles 14.25
```

Two of four games end by **deck exhaustion**, and in both of those *nobody reaches the 8-VP target* (winners end on 6). The other two end on a runaway **11 VP** by round 8. That bimodal result is the headline finding — see the review section.

> **Caveat on sample size.** The persona policies in `tools/ultimate-tester.js` use unseeded host `Math.random()` for decision jitter, so runs are not byte-reproducible (a single-game re-run of g0 produced a different game: aggressive won 8-6-3-5 by deck). The four-game aggregate is directional, not statistically solid — 20+ games per persona are needed to confirm the snowball ratio and the seat bias.

---

## Representative game: g2 (aggressive = seat 2, WINS 11 VP by VP at round 8)

Seat order: `0 political, 1 balanced, 2 aggressive, 3 economic`. Aggressive drafted **Rock Outcroppings** (west home base, +1 troop/round bonus). Starting presence: Sardaukar Barracks (Emperor), Guild Bank (Guild), Tuek's Sietch (Fremen), Meridian (Bene Gesserit). First player = aggressive.

My read going in: as the aggressive player I want (a) my troop-income base, (b) a short march to the *conflict region* each round, and (c) to own the center so the "held the conflict objective" +1 VP keeps paying. Territory for its own sake is not a win condition, so I do **not** care about painting the map — I care about parking bodies on the conflict tile.

### Round 1 — Skirmish I, conflict region: Funeral Plain
- Agents: **Hardy Warriors** (Seek Allies → 2 troops to base) and **Arrakeen** (Reconnaissance → 1 troop). Reveal acquires *Arrakis Recruiter* + *Smuggler's Thopter*. (I'm buying troop-generators, not VP cards — correct for this persona.)
- Command (3 AP + free march): march 3 → Deep Desert 2, march 3 → **Funeral Plain** (spend 1 spice), claim Deep Desert 2.
- Secret: commit an attack on Guild Bank and **3 to the conflict zone**.

Result: I lose the small map skirmish at Guild Bank (2 hits vs 4 — *attacker loses 1, defender loses 1*), but my 3 committed troops win the conflict zone (strength 6) and I keep 3 committed troops sitting on Funeral Plain.

> **Live thought:** the attack was pointless — I took a troop loss for zero ground. But the conflict commitment is what matters: I now "control" the conflict region, so next round I harvest a free +1 VP. Skirmish I itself pays no VP, which is why round 1 is always a setup round. That already feels off: the opening conflict is frequently a no-VP card (Skirmish I = influence+solari, Skirmish II = influence+spice, Skirmish III = water; only Skirmish IIII gives 1 VP, and the deck contains just one randomly-chosen level-I card).

### Round 2 — Sort Through the Chaos, region: The Sink
- Start of round: **held the conflict objective (Funeral Plain) +1 VP**.
- Agents: Arrakis Recruiter → Arrakeen (2 troops), Signet Ring → Carthag (Rabban, +1 troop). Acquire *Guild Bankers*.
- Command: march 3 → Sihaya Ridge, claim Sihaya Ridge, claim Sardaukar Barracks.
- Secret: attack Tuek's Sietch, **no commit to the conflict zone**.

Result: balanced wins The Sink and banks the objective bonus for round 3.

> **Live thought:** this is a pure AI-positioning blunder (I marched to Sihaya Ridge instead of the conflict region, so I had nothing to commit). But it also exposes a map truth: the 37-hex map is big enough that a 3-troop march often *cannot* both fight the conflict and do something useful, and the dice-roll attack I declared was again a net troop loss. Attacking is almost never worth it.

### Round 3 — Desert Power, region: Cielago North
- Held-income: 2 spice, 2 troops.
- Agents: Reconnaissance → Arrakeen, Signet Ring → Carthag (troops).
- Command: orbital 1 into the conflict; march 3 Sihaya Ridge → Carthag; march 3 Funeral Plain → Arrakeen Outskirts.
- Secret: attack Arrakeen Outskirts (1 to conflict zone). Economic **retreats** from Arrakeen Outskirts rather than fight.

Result: balanced (strength 5, + Master Tactician) takes the conflict; I get nothing.

> **Live thought:** I'm bleeding troops into the map while balanced just sits on the conflict tile and farms it. If you want to win this expansion you should *not* be aggressive — you should be patient and hold one hot tile. That is the opposite of the fantasy.

### Round 4 — Guild Bank Raid, region: Guild Bank
- Held-income 2 spice, 2 troops.
- Agents: Arrakis Recruiter → Arrakeen (2 troops), Diplomacy → Hardy Warriors (blocked: "cannot gain more Fremen influence, cap 0, needs more presence").
- Command: orbital 1; march 3 Carthag → Sihaya Ridge; march 3 Sihaya Ridge → Rock Outcroppings.
- Secret: attack Sardaukar Barracks (+ retreat 1 to Guild Bank), 1 to the conflict zone.

Result: I win Guild Bank (strength 2) → keep 1 troop in Guild Bank → +1 VP next round, plus its solari income.

### Round 5 — Siege of Arrakeen, region: Arrakeen
- **Held Guild Bank +1 VP**.
- Held-income: 1 solari, 2 spice, 1 troop.
- Agents: Guild Bankers → Rally Troops (**4 troops**), Arrakis Recruiter → Arrakeen (2 troops).
- Command: orbital 1; march 3 Arrakeen Outskirts → Deep Desert 3; march 3 Rock Outcroppings → Funeral Plain.
- Secret: **hold, +1 to the conflict zone**.

Result: I win Arrakeen (strength 2), **gain 1 VP**, and **take control of Arrakeen** (Siege reward).

> **Live thought:** here's the engine turning over. Winning a "control X" conflict hands you the capital *without fighting for it*, and from then on I get a free defensive troop and +1 VP at game end for holding Arrakeen. On top of that I keep a committed troop on the conflict tile for next round's objective VP, and I collect the tile's income. Winning one conflict compounds into income + VP + free troops + a positional lock. This is where the game broke open.

### Round 6 — Terrible Purpose, region: Cielago North
- **Held Arrakeen +1 VP**. Income: 1 solari, 3 spice, 1 troop.
- Agents: Rally Troops (Dagger, 4 troops), Signet Ring → Carthag (1 troop).
- Command: march 3 DD3 → Sardaukar Barracks; march 3 DD2 → Cielago South; march 3 Funeral Plain → DD2.
- Secret: attack Cielago South. Political wins the conflict (+1 VP).

### Round 7 — Battle for Carthag, region: Carthag (level III)
- Held-income 1 solari, 3 spice, 1 troop.
- Agents: Signet Ring → Arrakeen (1 troop), Reconnaissance → Carthag (1 troop).
- Command: orbital 2 into the conflict; march 3 DD2 → Funeral Plain; fortify Funeral Plain.
- Secret: attack Sardaukar Barracks, **2 to the conflict zone**.

Result: **gain 2 VP** and **take control of Carthag**.

> **Live thought:** level-III conflicts are worth 2 VP on top of the objective +1, so once I have the troop pipeline rolling I gain ~3 VP per round. One more round like this and the 8-VP target is crossed — and because the endgame check only runs at end of round, I can overshoot it.

### Round 8 — Battle for Arrakeen, region: Arrakeen
- **Deploy a free defensive troop (I control Arrakeen).** **Held Carthag +1 VP**.
- Agents: Arrakis Recruiter → Arrakeen (2 troops), Diplomacy → Stillsuits (blocked again: Fremen cap 1).
- Command: march across the desert to stage at Chapter House.
- Secret: attack Chapter House, 1 to the conflict zone.

Result: **gain 2 VP**, take control of Arrakeen again. **GAME OVER — aggressive 11 VP** (plus the Arrakeen endgame +1).

Endgame: +1 for controlling Arrakeen, balanced +1 for most seats. Final **11 VP**, spread of 10.

> **Live thought:** I never really "played military." Attacks lost me troops every single time and never once captured a region — the only conquest in the whole game came from conflict-card "control" rewards. What actually won was (1) park 3 troops on the conflict tile every round, (2) win the conflict, (3) keep the committed troop there so the objective +1 recurs, (4) take the "control Arrakeen/Carthag" rewards. This is a *camping* strategy wearing a general's uniform.

### Other games (why aggressive lost)
- **g0** (aggr seat 0): aggressive's only scoring beat was the round-2 objective hold, and it finished last on 1 VP. Political won on 6 by deck. Aggressive's troop pipeline came online but it could never convert map presence into conflict-zone strength.
- **g1** (aggr seat 3): aggressive finished on 1 VP while balanced ran away to 11. Same pattern: the player who locks the capital + a faction seat wins; the attacker just feeds the meat grinder.
- **g3** (aggr seat 1): aggressive played the best "normal" game (5 VP) and still lost to balanced on 6 by deck exhaustion. Aggressive's attacks: 8 declared, 0 captures.

Cross-game, aggressive's attack orders (4–8/game) never produced a captured region. `takes control of X` only ever came from conflict-reward cards.

---

## END REVIEW

### Balanced — 3/10
The persona win split (aggressive 1, balanced 2, political 1, economic 0) is a small sample, but the *shape* of every game is not close. Two games ended 11-x-x-x (spread 10) and two ended with a 6-VP winner. There is no game in the set that came down to a contested 7-vs-8 finish. The military persona is not competitive with the "sit on the hot tile and take control rewards" line. `winnerSeats {0:1, 2:3}` is worth re-testing (likely noise, but could indicate first-player/seat skew).

### Logical — 6/10
The pipeline (base → march → conflict zone → secret commitment → battle) reads cleanly and the rulebook matches the engine for most dials. But the **engine and rulebook disagree on the target**: rulebook 13.1 lists "37-hex Standard → 10 VP", while `DATA_ULTIMATE_BATTLEGROUND.RULES.vpTarget = 8`. And neither target is reachable in a 10-card conflict-deck game for balanced play. Also `scoring.seatInfluence = false` (engine) sits awkwardly against the rulebook's emphasis on seats/dominance.

### Strategic — 5/10
There *is* a strategy, but it's narrower than advertised: **own the conflict region and never leave it.** The +1 objective VP plus `commitKeep.highest = 1` (winner literally gets a free troop parked on the conflict tile) plus control-reward cards make the conflict tile self-funding. Meanwhile the advertised "military rush / territory" strategy is a trap: `attackOnly`, `tieNoLosses`, and `terrainAddsDefense` mean the defender rolls terrain bonus dice, ties favour the defender, and the attacker always loses ≥1 troop. Attacking has strictly negative expected value for territory that gives **zero VP** ("No VP for controlling ordinary regions… This is intentional").

### Practical — 6/10
It runs, no crashes/anomalies, the log is readable, and the 3 AP + free march economy is easy to track. But **14 battles/game of dice-rolling that almost always resolves to "attacker −1, defender −1"** is a lot of table time for very little decision weight. Battles "stall" exactly as the rulebook's own checklist worried.

### Enjoyable — 5/10
The first three rounds are fun (building the pipeline). Rounds 5–8 are where it either snowballs or goes flat. As the aggressive player it felt bad to declare 7 attacks and capture nothing. The best moments (winning a level-III conflict for 2 VP + a city) are genuinely exciting.

### Intriguing — 6/10
The map, presence-capped influence, and secret commitment are a nice layer. The "conquering the map" fantasy is compelling on paper — it just isn't supported by the scoring.

### Challenging — 4/10
Once a leader owns the conflict tile, the rest of the table's counter-play is weak: they can't easily attack it off (attack EV is negative), and the leader keeps re-winning because they bank a free troop there each round. That's not challenging, it's a lock.

---

## Flags: degenerate / random / snowbally / boring

1. **SNOWBALL (critical): the conflict-tile loop.** Win conflict → `commitKeep.highest = 1` parks a troop on the conflict region → next round `objectiveVP` +1 if you're the sole controller → repeat. Plus Siege/Battle rewards grant "control Arrakeen/Carthag/Imperial Basin" for free, which yields the capital's endgame +1, a free defensive troop each round, and its income. Game g2: aggressive held the conflict region at the start of rounds 5, 6, 7, 8. Game g1: balanced did the same rounds 4–8. In both, the loop-holder reached 11 VP.
2. **SNOWBALL: `vpTarget` overshoot.** The win check runs only once per round (after combat cleanup), so g2 and g1 ended at 11 VP, not 8 — the round's remaining VP sources all resolve before the single check. Cosmetically fine, but it hides how far ahead the leader really was.
3. **DEGENERATE: attacking is never worth it.** `attackOnly:true`, `battle.tieNoLosses` (defender wins ties → both lose 1), `terrainAddsDefense:true` (defender gets +terrain dice). Across all 4 games, **0 regions were captured by attack orders**; every capture came from a conflict reward card. A whole subsystem (marches, battles, retreats) is decorative.
4. **BORING/DEAD SCORING: influence is unreachable.** Total influence per player ended at 0–3 (e.g. g2 aggressive = 2 total). The "+1 VP per 2 influence per faction" axis was essentially never realized. The presence cap (`influence.presenceCap`, `max:4`) plus agent-slot scarcity makes it a non-factor, so `scoring.seatInfluence=false` compounds the problem: seats give no influence, only a single endgame +1.
5. **RANDOM/ARBITRARY: "most faction seats (+1 at game end)" fires with best = 1.** In g0 and g1 the winner's bonus was "controls the most faction seats (1)". A 1-seat "majority" is not a meaningful achievement; it's a coin-flip tiebreak.
6. **BORING: a level-III conflict with zero VP.** `Grand Vision` (level III) rewards only `influence2 + intrigue`. g3's round-9 conflict was Grand Vision — a VP-dead card in the final third of a game that ended 6-5-2-5. The most dramatic tier of card can't advance anyone toward the target.
7. **DECK EXHAUSTION instead of 8 VP.** The conflict deck is exactly **1× level-I + 5× level-II + 4× level-III = 10 cards** (selection in `engine.js`: `c1 slice(0,1)`, `c2 slice(0,5)`, all `c3`; pool sizes in `data.js`), and the engine ends the game when the deck empties (`engine.js`: `if (... || state.conflictDeck.length === 0) { await endgame(); }`). vpTarget 8 in a 10-round game is too high for the observed faucet: **2 of 4 games hit round 10 with the winner on 6 VP.** The VP faucet (expectation ≈ 5–7 VP for a non-runaway player) simply cannot reach 8 before the deck dies.

---

## Prioritized, concrete suggestions

**P0 — break the conflict-tile loop (this alone fixes the snowball and most spreads).**
- In `RULES`: change `commitKeep: { highest: 1, others: 0.5 }` → `{ highest: 0, others: 0 }`, *or* keep the troop but move it to the *controller's adjacent region* rather than onto the conflict tile. Rationale: the free parked troop is what guarantees next round's `objectiveVP`.
- Change `scoring.objectiveVP` from "any conflict" to **only levels II–III**, and require the controller to have **≥2 own troops** in the region. Exact wording: *"At the start of the round, the sole controller of the previous conflict region scores +1 VP only if that conflict was level II or higher and they have at least 2 troops there."*

**P0 — make attacking matter (fix the dead military subsystem).**
- Add an attacker edge: `RULES.battle.attackerBonus = 1` (attacker rolls +1 die) **and** resolve ties in favour of the aggressor when they declared the attack (currently `tieNoLosses` + defender tie-win). 
- Give conquest a payoff so territory isn't VP-dead: add *"+1 VP the first time you capture a named region from another player"* (once per region per game, max +2/round). This turns the map into a real front line without becoming risk-style area counting.

**P0 — fix the target vs deck mismatch.**
- Reconcile the docs: either set `RULES.vpTarget = 10` for standard (matching rulebook 13.1) **and** extend the deck, or keep 8 and lower it. Concretely, if you keep 10 rounds: set **`vpTarget = 6`** for 4-player standard (the observed non-runaway winner is exactly 6) — this makes every game a real race to the finish instead of a whimper.
- If you prefer to keep the 10-VP feel, add a **Reshuffle rule**: *"When the conflict deck empties, reshuffle the four level-III cards plus the five level-II cards and continue; the game only ends by deck if no player is within 2 VP of the target."* This converts deck exhaustion from an anticlimax into a forced endgame.

**P1 — remove the dead/arbitrary scoring axis.**
- Fix `Grand Vision`: change its reward to `[{vp:2}, {influence2:any}, {intrigue:1}]` so every level-III card can close a game.
- "Most faction seats": require **≥2 controlled seats** to earn the +1 (or make it +1 per seat beyond the second). Kills the best=1 coin flip.
- Turn seats back on: set `scoring.seatInfluence = true` and drop `influence.max` to **3** (matching the rulebook's "3-influence alliance"). Then holding a seat → +1 influence/round → converts to the 2-influence VP, giving territory a *reason* to exist besides the endgame +1. If that proves too fast, keep it at 4 but start players at `startingInfluence: 1`.

**P1 — de-fang Arrakeen.**
- Remove the "deploy a defensive troop (controls Arrakeen)" freebie for the expansion, and make the Siege/Battle "control X" reward conditional: **you take control only if you have at least 1 troop in a region adjacent to X**. Otherwise the capital is a free, self-defending VP printer.
- Consider reducing Arrakeen's endgame bonus to +1 only if you *also* have ≥2 troops there at game end, so it can be contested back.

**P2 — tune the influence cap ("constraint vs punishment").**
- The presence cap working as intended is good design, but the numbers make it a punishment (players end at 1–3 total influence). Options: `startingInfluence: 1`; or scale the cap requirement (1 influence needs 1 region, 2nd needs 2, 3rd needs 3, 4th needs 4 — already true — but make *gaining* influence cheaper: several spaces currently cost an agent just to bump one track and still get blocked by the cap). The cleanest fix is the P1 seat-influence change.

**P2 — reduce battle noise.**
- Limit to **one declared attack per player per round** (or make each attack cost 1 AP) and cap `maxDice` at 4. 14 battles/game where ~90% resolve as "1 and 1" is table noise.

**P2 — verify seat/first-player bias.**
- Re-run 20+ games and check `winnerSeats` and whether the round-1 first player wins more; the `{0:1, 2:3}` split is alarming but under-powered at n=4.

---

## Bottom line for the AGGRESSIVE persona

Aggression is *thematically* the point of the Battleground, but the scoring punishes it. The one game aggressive won was won by **camping the conflict tile**, not by taking ground. If the goal is that a military rush is a viable, fun archetype:
1. Make attacking have positive expected value (P0 attacker bonus + tie rule), and
2. Make capturing a region worth VP (P0 capture bonus), and
3. Break the free-troop-on-the-conflict-tile loop (P0 `commitKeep` + `objectiveVP`).

Do those three and the "aggressive" player will actually be *aggressive* instead of a turtle that happens to own the tallest hill.
