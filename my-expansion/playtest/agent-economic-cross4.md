# Playtest review — ECONOMIC persona, map `cross4` (4 players)

**Agent:** economic LLM playtester/designer
**Harness:** `node tools/ultimate-tester.js --players 4 --maps cross4 --games 4 --json /tmp/opencode/economic.json`
**Result:** 4 games played, harness clean (0 failures, 0 errors, 0 anomalies).
**Date:** 2026-12-07

---

## 1. What I ran and what the harness actually does

The tester plays four external seats through the public engine API
(`G.playAgent` / `G.takeReveal` / `G.bgAction` / `G.bgLegalActions`). One of four
policy "personas" (`aggressive, economic, political, balanced`) drives each seat.
**Personas rotate per game**, so the "economic" seat moves:

| game | rotation | economic seat | final VPs | winner (persona) | ended by | rounds | battles |
|------|----------|---------------|-----------|------------------|----------|--------|---------|
| g0 | `[agg, **eco**, pol, bal]` | seat 1 | 3, **5**, 3, 6 | balanced (6) | **deck** | 10 | 18 |
| g1 | `[**eco**, pol, bal, agg]` | seat 0 | **1**, 3, 7, 6 | balanced (7) | **deck** | 10 | 14 |
| g2 | `[pol, bal, agg, **eco**]` | seat 3 | 3, 4, 6, **3** | aggressive (6) | **deck** | 10 | 18 |
| g3 | `[bal, agg, **eco**, pol]` | seat 2 | 5, 2, **9**, 2 | **economic (9)** | **vp** | 8 | 14 |

Aggregates: avg rounds **9.5**, avg VP spread **4.75**, deck endings **3/4**,
vp endings **1/4**, avg battles **16**, persona wins `balanced 2 / aggressive 1 / economic 1`.

**Reconciling the scoreboard.** In 4-player games the base engine seeds every
player at **1 VP** (`engine.js:121`, `if(cfg.playerCount===4) p.vp=1;`). So the real
race is **+7 VP in at most 10 rounds** — relevant to the "ends by deck" question below.

My representative game is **g0** (economic seat 1, finished 2nd with 5 VP, classic
10-round deck ending). I contrast it with **g3** (the one game I won, by VP) and
**g1** (the economic bust).

---

## 2. g0 — my game, round by round (persona: economic, seat 1)

**Draft / setup.** I get base **Arsunt** (+1 Solari) — the persona wants Solari/Spice.
Starting presence (1 troop each): **Carthag (Emperor), Navigator's Keep (Guild),
The Great Flat (Fremen), Sihaya Ridge (Bene Gesserit)**. Note **political picked the
*identical* four regions**, so we are head-to-head in every faction region from the
first turn — every influence cap fight is a knife fight with one specific rival.

> *Thinking:* My whole plan is "own income, fund a big army with Solari/Spice, then
> buy conflict wins." The map is mostly empty; this is my building phase.

**R1 — Conflict: Skirmish II (I), region Arrakeen.**
Agent A `Dune → Secure Contract` (spend 4 Solari, Solari engine online). Agent B
`Dagger → Rally Troops` (keep **4** new troops at home). Reveal → acquire **Arrakis
Recruiter**. Military: `march 3 Arsunt → Deep Desert 2`. Secret: **attack Sihaya
Ridge (1v1)**. I roll `[2,1] = 0 hits`, political rolls `[2,4,6,1,5] = 3 hits` — I'm
blown out, both sides lose 1.
> *Thinking:* Bad opener, but level-I conflicts give no VP anyway. I bank troops and
> a card; the dice will regress.

**R2 — Machinations (II), Sietch Tabr.**
Agents: `Dune → Secure Contract`; `Seek Allies → Wealth`. Reveal → acquire **Guild
Administrator** (my economy card). Military: `claim Deep Desert 2` (free), `march 3
DD2 → Deep Desert 5`, `claim DD5`. Secret: **attack Carthag (1v1)** — I roll
`[6,5,4,6] = 5 hits` vs `[6,5,1,4,1] = 3 hits` and *win*… but both stacks are wiped to
zero, so **no control flips**. Political takes the round's objective.
> *Thinking:* "Win the fight, lose the region." Attack-only + "both sides lose ≥1"
> makes skirmishes pyrrhic. I have a troop glut and nothing productive to do with it.

**R3 — Guild Bank Raid (II), Imperial Basin.**
Agents: `Guild Administrator → Secure Contract` (trash Diplomacy); `Dagger → Rally
Troops` (spend 4 Solari, **+4 troops**). Military: `march 3 → Cielago North`,
`claim Cielago North` (Fremen presence +1 → Fremen influence cap 2), `fortify The
Great Flat`. Secret: attack The Great Flat (1v1) → tie, both lose 1, no control.
> *Thinking:* I'm now harvesting **spice** and stocking Solari. I fortify my starting
> presence to protect the influence cap. This is the "economic" turn: income and
> holding, not VP.

**R4 — Raid Stockpiles (II), Chapter House.**
Income 1 Spice. Agents: `Dune → Imperial Basin` (harvest 1 Spice); `Signet Ring →
Secure Contract` (memnon). Military: I shuffle — `DD2 → Arsunt`, `Cielago N →
Corrino Garrison`. Secret: **attack Navigator's Keep (1v1)**; political commits 2 to
the conflict. I roll `[2,3,6,5,5,1] = 4 hits` (win the side battle) but political
banks the objective (strength 4).
> *Thinking:* My Solari/spice engine is genuinely humming — I've funded multiple
> Rallies. But the **conflict VP keeps going to whoever commits to the objective
> region**, regardless of who wins the map skirmishes. That's the core tension of
> this expansion: the map is where you *position and pay*; the conflict is where you
> *score*.

**R5 — Terrible Purpose (II), Tuek's Sietch.**
Income 1 Spice. Agents: `Guild Administrator → Imperial Basin` (harvest, trash Arrakis
Recruiter); `Reconnaissance → Arrakeen` (+1 troop). Military: `claim Corrino Garrison`,
`march 3 → Shipping Lanes`, `claim Shipping Lanes`. Secret: **HOLD**. I sit the round out.
> *Thinking:* I now hold two extra faction regions (Emperor, Guild) → my influence
> caps there rise to 2. Great on paper, **but +0 VP this round.** The efficient play
> is the *slow* play.

**R6 — Siege of Arrakeen (II), Spaceport.**
Income 1/1/1. Agents: `Signet Ring → Secure Contract`; `Reconnaissance → Arrakeen`.
Military: `orbital 1 → conflict` (2 Spice), `march 3 Arsunt → DD2`, `orbital 1 →
conflict`. Secret: attack Deep Desert 2 (3v3 vs aggressive) **and commit 1 to the
conflict**. I lose the DD2 roll; in the conflict **balanced 3, economic 2** → balanced
wins +1 VP, and I lose my 1 committed troop.
> *Thinking:* First real conflict push. Second place keeps only 50% of committed
> troops (commit-keep `others: 0.5`), so a "token" commitment is pure waste — you must
> commit *more than everyone else* to keep anything. That makes commitment sizing
> near-binary: all-in or nothing.

**R7 — Grand Vision (III), Guild Bank.**
Agents: `Dagger → Rally` (spend 4, +4); `Dune → Secure Contract`. Military: `march 3
Corrino Garrison → Guild Bank`, `claim Guild Bank`, `march 3 Guild Bank → Sardaukar
Barracks`. Secret: attack Spaceport (1v1, balanced too) → I roll 0 hits, lose.
> *Thinking:* I claim Guild Bank deliberately: **last round's conflict region is next
> round's "+1 VP if you solely hold it."** I'm buying next-round VP this round. It's
> the one repeatable VP engine the map offers.

**R8 — Battle for Imperial Basin (III), Corrino Garrison.**
**Start: economic held the conflict objective (Guild Bank) → +1 VP** (my first). Income
1/1/1. Agents: `Signet Ring → Rally` (memnon, +4); `Dune → Secure Contract`. Military:
`claim Sardaukar Barracks`; move troops into DD2/Shipping Lanes. Secret: attack Deep
Desert 2 (3v1) and **win** → take DD2. Conflict: balanced **6** vs political 2 →
balanced **+2 VP**, takes Imperial Basin. I don't commit.
> *Thinking:* I'm on **1 VP** while balanced is on 6. My army and treasury are the
> biggest on the board, and it doesn't matter. Solari/spice do not convert to VP except
> through the conflict, and I keep choosing map chores over conflict commitment.

**R9 — Battle for Carthag (III), Cielago North.**
Income 2/1/1. Agents: `Guild Administrator → Imperial Basin` (harvest, trash Dagger);
`Dune → Secure Contract`. Military: `orbital 1 → conflict`; `march 3 → Arsunt`;
`fortify DD2`. Secret: **HOLD, commit 1 to the conflict**. Conflict: **economic 3,
aggressive 2 → I win.** Reward for Battle for Carthag III = **+2 VP and take control of
Carthag**; I keep 1 committed troop.
> *Thinking:* There it is — a level-III conflict is worth 2 VP **plus** a control
> marker. My stockpiled army finally paid off, and I leap to 3–4 VP. One big conflict
> outweighs three rounds of careful economy.

**R10 — Battle for Arrakeen (III), Cielago Depression.**
**Start: economic held Cielago North → +1 VP.** Income 2/1/1. Agents: `Signet Ring →
Rally` (+4); `Dune → Secure Contract`. Military: `march 3 → Shipping Lanes`. Secret:
**HOLD** (commit 0). Conflict: aggressive 7 vs political 2 → aggressive +2 VP and
takes Arrakeen. Endgame: political most faction seats +1; aggressive controls Arrakeen +1.
**Final: balanced 6, economic 5, aggressive 3, political 3 — deck exhausted.**

> *End-of-game thought:* I finished a respectable 2nd on 5 VP, but I never threatened
> 8. My VP all arrived in rounds 8–10 (one objective hold, one big conflict, one more
> hold). The engine I actually built — **~30 Solari/Spice of income over the game** —
> was largely **unspent** (I ended with **12 Solari and 2 Spice**). That's the whole
> story of the economic persona in this expansion: **the resource engine is real and
> satisfying to run, but resources are only a means to buy conflict power, and VP is
> ~all conflict.**

---

## 3. Contrast: g3 (the one economic win) and g1 (the economic bust)

### g3 — economic wins, 9 VP, **by VP at round 8** (deck not exhausted)
Persona rotation put me on seat 2. The win was *not* a resource win. Logged VP for me:
- R2 **held the objective (Arrakeen) +1**
- R6 **held the objective (Tuek's Sietch) +1**
- R6 **reached 2 Emperor influence +1**
- R7 won the R7 conflict **+2** (with two `Private Army` combat cards)
- R8 **held the objective (Arrakeen Outskirts) +1**
- endgame: **controls Arrakeen +1**

Plus the 1 starting VP = **9**. My winning "engine" was: **grab the conflict region
early → hold it for the between-round +1 → commit the max to win 2-point level-III
conflicts → climb one influence track to 2.** Resources were the *fuel*, not the *engine*.

### g1 — economic **busts** (1 VP) while *dominating the map*
Final board: I controlled **9 regions** (most) and had **11 troops on the map** (most),
plus **18 Solari / 3 Spice** left over — and I scored **1 VP** (the base VP).
Between rounds 4–9 I chose **`hold` in the Secret phase six times in a row**; I never
fought for a conflict region, never hit 2 influence, never won a conflict reward.
> This is the cleanest possible proof of the design's central fact: **you can win the
> map and still lose badly**, because map control pays income/influence-cap but almost
> no VP. Worse, **income only counts your top-3 controlled regions by value**
> (`collectIncome` slices to `regionsByCount[4] = 3`), so holding 9 regions is
> functionally identical to holding 3 — the other 6 are dead weight except for
> influence caps and blocking.

---

## 4. Where the VP actually comes from (all 4 games)

Tally of logged VP events across the 4 games (52 VP total besides the 16 starting VP
= 4 players × 4 games × 1):

| source | VP | share |
|--------|----|-------|
| Conflict rewards (`gains N VP`) | ~28 | **~54%** |
| "Held the conflict objective" (+1 between rounds) | 14 | **~27%** |
| Endgame bonuses (Arrakeen, most faction seats) | 6 | ~12% |
| Influence milestones / Alliance | 5 | ~10% |

**~81% of all VP comes from the conflict and holding the objective.** Influence (the
political track) contributes ~10%, and the only sub-item, the **Alliance (+1 VP at 4
influence), never once triggered** in four games — influence never exceeded 2 in any
faction (final influence totals per player were 0–3 *summed across all four factions*).

---

## 5. END REVIEW — judging the expansion

### Balanced
Mixed. The intents are clearly separated (map = economy/space; conflict = VP), and
the battle rule "the winner still loses ≥1 troop" plus "attack-only" is a good
anti-snowball brake. But **outcome balance is poor**: avg VP spread **4.75**, with two
games at spread 6–7, and one archetype (economic) went 5 / 1 / 3 / 9. Persona wins
clustered on `balanced` (2). The VP is too concentrated in one subsystem (conflict).
**Score: 3/5.**

### Logical
Mostly coherent and readable. Setup (reverse-order base draft + 1 presence/faction),
presence-gated influence, top-3-region income, and the conflict→objective→hold loop all
hold together. Two logical snags: (a) **income caps at 3 regions** so over-expansion is
incoherent, and (b) the **Alliance tier is unreachable** under `influenceCap =
presenceCount` (start cap is 1; reaching 4 needs simultaneous troops in 4 of 5 faction
regions), so a headline base-game subsystem is dead content. **Score: 4/5.**

### Strategic
Good at the micro level — claim-vs-march-vs-orbital, commit sizing, and *which* region
to take are real decisions, and the economic vs conflict tradeoff is genuine. Weak at
the macro level: because resources funnel into the one VP spigot, the "correct" line
collapses to *"grab the conflict region, hold it, all-in the level-III conflicts."*
That's a narrower strategic tree than the substrate supports, and the forced
`hold`-six-times line (g1) shows a player can drift out of the only scoring loop and be
stranded. **Score: 3/5.**

### Practical
Excellent. The harness ran 4 games with **0 engine errors, 0 anomalies, 0 failures**;
VP arithmetic reconciles once the 4-player 1-VP seed is accounted for; no negative
resources/VP. The dials are data-driven and easy to tune. **Score: 5/5.**

### Enjoyable
The economic loop *feels* good — chaining `Secure Contract` + `Rally Troops` + harvests
is a satisfying engine. But 3/4 games end by **deck exhaustion** (the 10-card conflict
deck is a hard 10-round clock) with few players near 8, and the wide VP spread means
the last 2–3 rounds often feel decided. Grindy. **Score: 3/5.**

### Intriguing
The interaction between a spatial economy (map) and a scoring conflict (base game) is
the whole point, and it produces genuinely interesting moments (a colonist who holds
Guild Bank sets up next round's +1; level-III "Battle for X" is 2 VP **and** a control
marker). **Score: 4/5.**

### Challenging
Yes. Battle dice (6=2 hits, 5=1 hit+shield, 4=1 hit) add real variance; observed
battles swung on single rolls (g0 R2 Carthag, R4 Navigator's Keep). Combined with
"both sides lose ≥1" and 50%-keep for non-top committers, every fight is a real risk.
The 10-round clock keeps pressure on. **Score: 4/5.**

### Flags — degenerate / random / snowbally / boring
- **Snowball:** Conflict VP + objective-hold VP + influence milestones all feed the
  early leader; avg spread 4.75. Holding a region persists, so VP compounds.
- **Random:** Combat is high-variance d6; several decisive battles flipped on one roll.
  Combined with `commitKeep` (max committer keeps 100%, everyone else 50%), a single
  bad roll can erase a round's investment. (Also note: `RULES.battle.maxDice = 5`, but
  the ultimate `resolveBattle` clamps to **8** — the dial is not authoritative.)
- **Degenerate / dead content:** (1) **Alliance never reachable** under the presence
  cap; (2) **income caps at 3 regions**, so map over-expansion is pointless beyond
  influence caps; (3) **commit-max-or-nothing** makes commitment sizing near-binary.
- **Boring:** 3/4 games end by deck exhaustion, and the optimal economic line is a
  quiet "build 6 rounds, score in the last 3," which can feel like solitaire.
- **Not a bug:** the +1 unlogged VP is the base rule `playerCount===4 → vp=1`.

---

## 6. Prioritized, concrete, implementable suggestions

Ordered by expected impact per unit of change. Dials are named by their real location.

**P1 — Re-enable the political/alliance tier (fix dead content).**
`engine-ultimate.js`, `G.hooks.influenceCap`:
```
// change
return Math.min(max, presenceCount(p, blocOf(fac)));
// to
return Math.min(max, presenceCount(p, blocOf(fac)) + 1);
```
Effect: one foothold lets you reach 2 influence (the +1 VP milestone), two footholds
reach 3, three reach 4 (**Alliance**). Keeps "presence gates politics" while restoring
the tier that currently never fires.

**P2 — Make map control pay a little VP (fix "win the map, lose the game").**
`engine-ultimate.js`, `G.hooks.beforeEndgame`, mirror the "most faction seats" block:
```
// unique player controlling the most non-home regions gains +1 VP
var rc = {};
for (var id in bg.regions) {
  var r = bg.regions[id];
  if (r.control !== null && r.control !== undefined && !r.homeOwner && r.seat !== true)
    rc[r.control] = (rc[r.control] || 0) + 1;
}
// find unique max (best>0), award +1 VP and log "controls the most regions (N) (+1 VP at game end)"
```
Gives the economic/spatial layer a real (small) payoff without letting it dominate.
Optional stronger version: `+1 VP per 5 controlled non-home regions, max +2`.

**P3 — Give the conflict deck (and thus the race) room to breathe.**
The game is clock-limited: `conflictDeck = 1×I + 5×II + 4×III = 10`, so it always ends
at round 10, and with the 4-player 1-VP head start the effective gap is 7 VP. Either:
- (a) *Preferred:* keep the 10-round clock and rely on P1/P2 to create more VP endings; or
- (b) add a dial `RULES.conflictDeckExtra: 2` that shuffles 2 extra level-III cards in
  (`engine.js:135-139`), making games 12 rounds and giving 8-VP endings a chance; or
- (c) lower `RULES.vpTarget` from `8` to `7` in `data-ultimate.js` (modest; still leaves
  some deck endings).
Recommend (a)+(b); avoid lowering the target below 7.

**P4 — Make commitment sizing less binary.**
`data-ultimate.js` `RULES.commitKeep.others: 0.5 → 0.34` (non-top committers keep 1/3
instead of 1/2), or better, in `afterCombat` scale retention:
`keepN = floor(left * (p.conflictCommit / max))`. Rewards partial commitment and makes
"how many troops do I risk?" a real slider.

**P5 — Make the dice cap authoritative.**
`engine-ultimate.js` `resolveBattle` clamps to a hard-coded `8`. Replace with
`var cap = (RULES.battle && RULES.battle.maxDice) || 8;` and set
`RULES.battle.maxDice: 8` in `data-ultimate.js` if 8 is intended (observed 6-dice
battles). Right now changing `maxDice` silently does nothing for Ultimate battles.

**P6 — Price extra region grabs so the economy matters more.**
`data-ultimate.js` `RULES.military.claimSolariAfter: 1 → 2`. Extra claims currently
cost 1 Solari — trivial next to 3 AP/round and Solari income — which is why games log
24–57 `march`/`claim` actions. Doubling the fee makes Solari (the economic persona's
currency) genuinely scarce and slows region-flooding.

**P7 — Turn on seat-derived influence (optional, pairs with P1).**
`data-ultimate.js` `RULES.scoring.seatInfluence: false → true`. Holding a faction seat
then grants +1 influence/round. With P1's `presenceCap+1` this creates a real political
engine (hold the seat → climb influence → hit 2/Alliance VP) and gives the map a second
purpose. Without P1 it stays throttled by the cap.

**P8 — Surface the 3-region income cap to players.**
Either raise `RULES.income.regionsByCount[4]` from `3` to `4` (more reward for
expansion), or state the cap prominently in the rulebook. As-is, controlling 9 regions
(g1) produced exactly the income of controlling 3, which reads to players as a bug.

---

## 7. Bottom line

The expansion is **practically solid and conceptually intriguing**, and it faithfully
keeps *Dune: Imperium* a conflict game — the map is an economy/space layer that funds
the fight, not a parallel win path. But that choice currently goes too far: **~81% of
VP is conflict-driven, the political/alliance track is dead, over-expansion is
pointless (3-region income cap), and 3/4 games end by deck exhaustion with a wide VP
spread.** The economic persona can win (g3, 9 VP by VP) but only by playing conflict,
not by playing economy — and a perfect map game (g1: 9 regions, most troops) scores 1 VP.

Highest-leverage fixes: **P1 (revive the influence/alliance tier) and P2 (small VP for
map control)**, then **P3/P6** to tune the clock and the economy's scarcity.
