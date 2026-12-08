# Dune: Ultimate — Playtest Review
## Persona: **POLITICAL** (influence / faction seats / alliances / intrigue) · Map: **triangle3** (28 hexes, 3 players)

**Reviewer:** political-policy subagent
**Harness:** `tools/ultimate-tester.js` (driven through the public engine API — no engine files touched)
**Data:** `/tmp/opencode/political.json` (exactly as requested)

---

## 0. The run

Command, verbatim:

```
cd /home/parsa/Documents/test/dune && node tools/ultimate-tester.js --players 3 --maps triangle3 --games 4 --json /tmp/opencode/political.json
```

It completed cleanly: **0 failures, 0 errors, 0 anomalies, noBattle = 0**.

| Game | Seed | Winner | VPs `[econ, pol, agg]`→by seat | Spread | Round | Battles | Ended by | Winner persona |
|---|---|---|---|---|---|---|---|---|
| 0 | `test\|3\|triangle3\|0` | seat 2 | `[5, 0, 5]` | 5 | 10 | 12 | **deck** | political |
| 1 | `test\|3\|triangle3\|1` | seat 1 | `[2, 8, 4]` | 6 | 10 | 15 | **deck** | political |
| 2 | `test\|3\|triangle3\|2` | seat 1 | `[4, 7, 6]` | 3 | 10 | 15 | **deck** | aggressive |
| 3 | `test\|3\|triangle3\|3` | seat 1 | `[2, 8, 4]` | 6 | 10 | 12 | **deck** | economic |

**Aggregate:** 4 games · avg rounds **10.0** · avg VP spread **5** · avg battles **13.5** · **4/4 deck endings, 0/4 VP endings** · persona wins `{political: 2, aggressive: 1, economic: 1}`.

The headline, before any narration: **every game ended because the conflict deck ran out, not because anyone reached 8 VP.** The last round was always round 10 — the conflict deck is built as `1×level-1 + 5×level-2 + 4×level-3 = 10 cards` (`engine.js` init), so 10 rounds is a hard wall for every 3-player game.

---

## 1. Representative game — game 1, `test|3|triangle3|1`

I am **political, seat 1**. Opponents: economic (seat 0), aggressive (seat 2). This is the best game to
narrate because I *won* it (8 VP) and it exposes exactly what the political path does and does not do.

### Setup (reverse order: aggressive → political → economic)

- **Base draft:** aggressive takes Rock Outcroppings (+1 troop), **I take Mount Idaho (+1 water)**, economic takes Arsunt (+1 solari).
- **Starting presence (1 troop per faction):** I seed **Carthag (Emperor), Navigator's Keep (Guild), The Great Flat (Fremen), Sihaya Ridge (Bene Gesserit)**.
  - Live thought: *"Cap 1 in each faction. To ever reach 2 influence I need to hold TWO regions of the same faction at once, so I must double down on one bloc fast — Fremen looks closest (my home is north, Sietch Tabr/Tuek's are near)."*
  - Note the persona pain point already: four different factions means four cap-1 tracks and **no** route to 2 influence without fighting for a second region in one of them.

### Round 1 — *"get troops down, grab the flag"*

Conflict region: **Arrakeen** (the capital).
- Agent **Signet Ring → The Great Flat** (harvest 3 spice, then use Signet Ring as Ilban).
- Agent **Dagger → Hall of Oratory** (keep 1 troop).
- Reveal hand: acquire **Fremen Camp**, **Sardaukar Infantry**.
- Military: **orbital 1 → conflict**; **claim Arrakeen**; **march 3 Mount Idaho → Corrino Garrison** (Emperor). Pass.
- Secret order: **attack Sihaya Ridge (1 vs 1)**; commit **1** to the conflict zone.
- Battles: economic attacks **The Great Flat** — I roll `[4,3,1]` = 0 hits, lose my only troop there → **my Fremen presence drops to 0, cap 0.** At Sihaya Ridge I tie aggressive (both lose 1).
- Because I topped the conflict strength (4), **political gains 1 VP** and holds Arrakeen.

> Live thought: *"There it goes. My Fremen foothold in The Great Flat (2 spice) was too juicy — economic
> punished it turn 1. My Fremen influence cap is now 0 for the whole game unless I retake a Fremen region,
> and I'm the 'political' player."* This one battle is the political subplot of the entire game.

### Round 2 — *"chase Fremen influence I can't have"*

- Hold Arrakeen → **+1 VP** (objective hold).
- Agent **Seek Allies → Hardy Warriors** (Fremen influence space): **"political cannot gain more Fremen influence (cap 0, needs more presence)."** Wasted.
- Agent **Diplomacy → Wealth / Court Stipend**.
- Reveal: acquire **Spice Hunter**.
- Military: **claim Corrino Garrison** (Emperor presence #2 → Emperor cap would now be 2), **march 2 → Shipping Lanes** (Guild), **claim Shipping Lanes** (Guild presence #2 → Guild cap 2).
- Secret: **attack Carthag** (Emperor) vs aggressive. I roll 2 hits to 0 — I win the clash but the region doesn't flip.

> Live thought: *"Look — I now have two Emperor regions (Carthag + Corrino Garrison) AND two Guild regions
> (Navigator's Keep + Shipping Lanes). I could have cap 2 in two factions and be one influence from a VP.
> But I spent the agent on Fremen, where I have nothing. The persona is throwing away its best setup."*

### Rounds 3–7 — *"military grind, political drift"*

From here the pattern is set. Every round I keep the same engine running:
- **Money/income agents** (Signet Ring → Hagga Basin / Oratory) and repeated attempts at the **Fremen influence space "Hardy Warriors"**, which the log answers with *"cannot gain more Fremen influence (cap 0)"* — **five times in the game.**
- **Military:** I claim and fortify a belt of Guild/Emperor regions — **Navigator's Keep (fortified), Shipping Lanes (claimed/fortified), Corrino Garrison, Guild Bank** — and cycle marches between home base and Shipping Lanes. In round 3 I even march 3 *into* Cielago South (Fremen) and then straight back out, never holding it.
- **Battles:** over rounds 2–7 I fight at Carthag, Navigator's Keep, Shipping Lanes, and Guild Bank. Several are ties (both lose 1, no flip); the map barely changes hands.
- **Conflict:** I mostly **"hold, 1 to the conflict zone"** — I stop contesting the flag and just collect a little strength.

> Live thoughts through the middle: *"Influence is a locked door. I have presence in two factions' regions
> and I still can't cash it because I keep picking the Fremen space. The engine nags me every round with
> 'needs more presence,' and honestly I've stopped caring — the VP is in the conflict."*

### Round 8 — *"the whole game is conflict strength"*

Conflict region: **Tuek's Sietch**. I commit **hold, 1 to the conflict zone**, then play **Ambush** in the combat step. Combat strengths: **political 6, aggressive 5** → **political gains 2 VP** and takes control of **Carthag**.

### Round 9 — *"take an Emperor seat by accident"*

Conflict region: **Guild Bank**. I **attack Tuek's Sietch** (Fremen) in the secret step, commit 1. My strength 3 edges aggressive's 2 → **political gains 2 VP** and **takes control of Imperial Basin — the Emperor faction seat.** (Seat ability + dominance credit, none of which I convert, because my influence never moved.)

### Round 10 — *"the deck decides it"*

Conflict region: **Corrino Garrison**. I hold the previous flag (**Guild Bank**) → **+1 VP**. In the combat step my Guild Bank clash with economic ties (both 3 hits), so neither tops it.
- **Endgame:** I control **Arrakeen → +1 VP**; aggressive controls the **most faction seats (3)** → +1 VP.
- **Final: political 8 VP — game over.** (But `endedBy = deck`: round 10 emptied the conflict deck.)

**Final state (game 1):** influence totals `[econ 1, political 1, aggressive 4]`; map troops `[10, 9, 10]`; controlled regions `[7, 6, 8]`.

### My VP, turned inside out

| Source | VP |
|---|---|
| Conflict-strength rewards (rounds 1, 8, 9) | 1 + 2 + 2 = **5** |
| Objective-hold (+1 per round holding previous conflict region) | **2** |
| Control Arrakeen at game end | **1** |
| **Influence (2-influence VP)** | **0** |
| **Alliance token** | **0** |

The winner of the political seat won **entirely on combat strength, objective-hold VP, and endgame control bonuses — with one point of influence in the whole game.** That is the review in one sentence.

---

## 2. The new influence rules under the microscope

The intended rule is clean and thematic:

> Influence starts at 0; cap = **number of that faction's regions where you have presence (troops), max 4**. Reaching 2 → +1 VP. Alliance needs 4 influence + dominance + a minimum number of controlled regions.

**What actually happened across all 4 games:**

| Metric | Count | Per game |
|---|---|---|
| Influence-gain attempts **blocked by the presence cap** | **39** | ~10 |
| Times any player **reached 2 influence** (+1 VP) | **4** | ~1 |
| **Alliance tokens taken** | **0** | 0 |
| Players reaching 4 influence | **0** | 0 |
| Final influence total, best player (sum over 4 factions) | **4** | — |

The cap is the whole problem. To reach 2 influence in a faction you must hold **presence in 2 of that faction's regions simultaneously**, and presence is the *fragile* half of the map state:
- Battle is **attack-only**, and only in the **secret commitment**, so keeping a garrison means spending a commitment order on "hold" and losing tempo.
- A region holds at most **2 players**, so a single rival squatting the hex freezes your growth.
- Your starting presence is **one troop in one region per faction** — it is a magnet target (economic proved it round 1 in game 1).
- Falling out of a region **does not remove influence you already have, but it zeroes the ceiling**, so a political player who is "winning influence" gets hard-frozen the moment they lose a hex.

Result: everyone parks at **influence 1** in their one surviving foothold and can essentially never reach 2. The **2-influence VP fired just 4 times in 4 games**, and the unique combination needed for an **alliance never once** assembled — **0 alliances in 4 games**. The entire "faction seats, alliances, intrigue" pillar is, in practice, **dead weight**; the political persona's win rate came from war, not politics.

**Is it fun?** No, and the tell is behavioral: the persona *knows* influence is worth points (it scores influence cards +4) yet every attempt is refused by a wall it can't see until it has already spent the agent. Losing a starting troop on turn 1 silently deleted a whole faction from my game. That is not "territory gates politics" — it is "politics is gated behind a resource that combat deletes."

### Rulebook vs engine — three concrete mismatches (found while checking the harness output)

These are correctness bugs, not balance opinions:

1. **The cap formula contradicts itself.** §11.1 and the engine use **presence-based** `cap = presenceCount, max 4` (the log says *"cap 0, needs more presence"*). But §12.5 step 4 and the §14 map notes say **`cap = 1 + controlled faction regions (+1 if you control the seat), max 4`** — a *control*-based formula. Two different caps are printed; the engine implements §11.1 only.
2. **The new alliance rule is not implemented at all.** §11.2 says an alliance is taken only by the **unique dominant player who also meets 4 influence + minimum controlled regions**, and that the base-game "reach 4 → alliance" is *replaced*. `engine-ultimate.js` contains **zero** alliance logic; the base `engine.js` still auto-grants the alliance (and +1 VP) the instant a player's influence hits 4, with **no dominance and no minimum-region check**. Because nobody hit 4, the bug is invisible — but it is live.
3. **`triangle3` is undocumented for alliances.** §11.2's alliance table lists only **19-hex Tight / 37-hex Standard / 61-hex Epic**; §14 maps 3–4 players to the 37-hex board. `triangle3` is a **28-hex, 3–4 player** map that appears in **neither** table — so its alliance influence threshold and minimum-region requirement are simply **undefined**. (The engine sidesteps this by never running the check.)

Plus one stale-doc item: the §5 setup **checklist says each player "gained 1 influence in each faction"**, directly contradicting §5's own starting-influence text ("every player starts at 0") and the engine (`startingInfluence: 0`). The checklist is wrong.

---

## 3. END REVIEW — the seven axes

**Balanced — poor, and the map made it worse.** Winner VPs were `5/8/7/8` with an average spread of **5**. Two seats finished at **0 and 2 VP**. The conflict is winner-take-most (top/second only in 3p, no third), and **orbital deployment (home base → conflict region) bypasses the entire map**, letting the richest player dump 4–8 spice straight into the flag region (aggressive posted an **8-strength** conflict in round 6). The map is supposed to gate the conflict; orbital deploy tunnels under it. Political didn't lose because politics are weak — it won — it lost because the *political system* contributes ≈0 and it had to play military anyway.

**Logical — the pieces are coherent; the scoring contradicts the fiction.** "Influence needs ground" is a great idea. But the cap makes the political track a dead end, while **objective-hold +1 VP per round** rewards whoever already holds the flag region — the opposite of a political game. And alliances (the listed payoff of the whole subsystem) can't be reached.

**Strategic — thin for a political persona.** Optimal political play collapses to "claim regions for income, hold a garrison, and win conflict strength." Because influence is capped at ~1, there is no *investment curve* — no "spend 3 turns building the Fremen track to an alliance" arc. The one real lever is the objective-hold flag.

**Practical — the bookkeeping is heavy for the value returned.** You track 4 influence tracks, per-faction presence caps, seats, and alliance requirements, and in a typical 10-round game the payoff is ~1 influence and 0 alliances. That's a lot of counters for a track that never crosses threshold.

**Enjoyable — the battles carried it; politics didn't.** 12–15 battles/game kept the table busy, but rounds 6–7 saw my persona open, do two agents, and pass while nothing on the political front moved. The map reads as a military theater with a **decorative** political overlay.

**Intriguing — yes, in blueprint.** "Alliance = 4 influence + unique dominance + minimum controlled regions" is a genuinely interesting three-lock gate, and "losing ground freezes growth but never removes influence" is elegant. The blueprint is the best part; the implementation buries it.

**Challenging — yes, but by accident.** It is hard to reach 2 influence — not because opponents contest the track, but because the rules make it barely possible. That's fake difficulty; the interesting kind (a rival racing you to dominance) never happens.

---

## 4. Prioritized, concrete suggestions

### P0 — make the political pillar actually reachable

**S1. Widen the cap so control counts, not just troops.**
Replace the presence-only cap with **presence ∪ control**:

> **Influence cap = number of that faction's regions where you have at least one troop *or* a control marker, maximum 4.**

Rationale: a claim is a *persistent* investment (the marker survives even when troops leave), so your starting foothold + one claim = cap 2, and 2 influence becomes an achievable, defensible goal. Keeps "territory gates politics" fully intact; only stops the ceiling from flickering with every battle. (Engine: `influenceCap = min(4, #faction regions with troops>0 or control==me)`.)

**S2. Feed influence from play, not just from one agent space.**
Turn on the seat→influence engine already coded and disabled, with a cap-friendly number:

> **Hold a faction seat at the start of the round → +1 influence in that faction** (subject to the cap; so at most 2 if you also hold one region). Set `RULES.scoring.seatInfluence = true`.

This makes capturing a seat (already a big military goal) pay on the political track and gives a *second* route to 2 influence. If that overshoots, gate it: only award it if you also have presence in ≥1 other region of that faction.

**S3. Implement the territorial alliance rule and delete the auto-grant.**
In the end-of-round "Check alliances" step, for each faction:

> Eligible = a player who (a) is the **unique** controller of the most faction regions in that bloc, (b) has influence ≥ threshold, and (c) controls ≥ min faction regions. If the token is held, it passes only to such a unique dominant player; otherwise it stays. Remove the base "influence == 4 → alliance" branch from the ultimate path.

Thresholds for the **28-hex `triangle3`** (interpolating the 19-hex *3 / 2 regions* and 37-hex *4 / 3 regions* rows), and add the row to §11.2 and §14:

| Map | Influence | Min controlled faction regions |
|---|---|---|
| 19-hex Tight | 3 | 2 |
| **28-hex triangle3** | **3** | **2** |
| 37-hex Standard | 4 | 3 |
| 61-hex Epic | 4 | 4 |

Influence **3** (not 4) is the key: with a working cap you can hold 3 influence with 2–3 regions and dominance, which the current 4-influence wall makes impossible.

### P1 — fix the pacing and the snowballs

**S4. Lower the VP target for 3 players, or lengthen the deck.** The conflict deck is **exactly 10 cards → exactly 10 rounds**. With the map slowing VP, the target of **8** is reached only at the buzzer (and sometimes not at all — game 0's winner finished at **5**). Set a per-count target:

> `vpTarget`: 2p **9**, 3p **7**, 4p **8**, 5–6p **9**.

That flips roughly half the games to **VP endings** and makes the last two rounds a genuine race instead of a deck-exhaustion formality. Separately, **log the deck-out explicitly** ("The conflict deck is exhausted — the game ends after this round") so it doesn't read as a bug.

**S5. Objective-hold is a runaway VP tap — convert it to influence.** `RULES.scoring.objectiveVP` gave the holder of last round's flag region **+1 VP, 3–5 times per game** (it is the single biggest VP source in my games). Change it to:

> **Holding last round's conflict region → +1 influence in the region's faction** (Arrakeen, a neutral flag, gives nothing).

This removes a *pure* snowball (the strongest player gets paid for standing still) and feeds the political track at the same time — a two-birds fix that directly addresses both "politics is dead" and "the leader runs away."

**S6. Stop orbital deploy from bypassing the map.** "Home base → conflict region" for 2 spice (1 with Spaceport) lets a rich player ignore the hexes entirely and still win the flag (aggressive's 4-troop orbital dump). Either:

- require the conflict-region **flag to be adjacent to a controlled base** for orbital, **or**
- repurpose orbital as "home base → any region adjacent to one of your controlled bases," **or**
- raise it to **3 spice per troop (min 2)**.

Any of these makes the ground campaign matter to the conflict, which is the stated design goal ("the location has a defending force, and that force has to get there first").

**S7. Drop or gate Arrakeen's conflict bonus.** `engine-ultimate.js:950` gives the Arrakeen controller **+1 combat strength** whenever Arrakeen is the flag region and they commit — stacked on the objective VP and the endgame +1. Make it require **presence** (not just control) or remove it, so camping the capital isn't the whole plan.

### P2 — documentation & tuning

**S8. Reconcile the rulebook.** (a) Single cap formula — pick **S1** and delete the §12.5 / §14 control-only wording, or vice-versa; (b) fix the §5 checklist to say **0 influence** at setup; (c) add the **28-hex `triangle3`** row to the §11.2 alliance table and to §14's map list.

**S9. Tune the political test persona (tools — not edited here).** In this run the persona always chose the **first** faction on the influence-space list (`chooseFaction: list[0]`) and never seeded a *second* presence region before chasing influence, so it logged **~5–7 self-inflicted "cap 0" refusals per game**. It also scores influence cards +4 without checking whether the cap can absorb them. Any future political evaluation should (i) pick the faction with the **most presence**, and (ii) prioritize marching into a 2nd region of that faction *before* taking its influence space. Until then, "political" wins/losses largely measure military play.

**S10. Surface the political scoreboard at game end.** Print per-faction **influence / cap / dominance / alliance holder**. Right now the only visible trace is a line of "cannot gain more…" refusals, so a reviewer can't see the track working (or not).

**S11. Consider one more influence faucet on the map.** A neutral "Council/Heighliner" region that grants **+1 influence with any faction where you have presence** (cap-limited) on toggle would give a non-combat political play each round without changing the cap math.

---

## 5. Degenerate / random / snowball / boring flags

- **Degenerate:** influence is a **binary dead-end** — 1 influence is trivially reachable, 2 is nearly unreachable, so the 2-influence VP is effectively rolled at setup and the alliance is never live. The subsystem's ceiling is functional decoration.
- **Snowball:** (1) **orbital dumping** lets resources convert straight to conflict VP, skipping the map; (2) **objective-hold +1 VP** pays the incumbent each round; (3) the **Arrakeen** conflict bonus (strength + VP + endgame VP) rewards camping the central capital. Game 1's winner held the flag for most of the game on these stacking bonuses.
- **Random:** attack-only + secret commitment means many regions simply *don't* contest (both players "hold"), and the dice chart (6=2 hits, 5=1 hit+shield) at a 5-die ceiling is swingy — game 0's "winner" finished on **5 VP** largely on which conflict strengths happened to land.
- **Boring:** rounds 6–7 of the political game had the persona place two agents and pass; with influence un-cashable there is no political decision to make.
- **Ends by deck, not VP (4/4):** because the conflict deck is **10 cards**, the game is a **fixed 10-round clock**, and the **8-VP target is a hair above** what this map can deliver in 10 rounds (winners: 5/8/7/8). So the game usually "ends" when the deck empties, then **endgame bonuses (Arrakeen, most seats)** decide the winner — the final scores are made *after* play stops. Fixing the clock/target (S4) and the VP pacing (S5) is what turns this into a race instead of a countdown.

---

## 6. Appendix — raw evidence

- Command, harness output and full JSON: `/tmp/opencode/political.json`; extracted political turns cached at `/tmp/opencode/political_g1_turns.txt`; game-1 log at `/tmp/opencode/g1_log.txt`.
- Conflict deck size (source of the 10-round wall): `engine.js` init — `1×level-1 + 5×level-2 + all level-3`; `data.js` conflicts = 4 / 10 / 4 by level.
- Influence cap implementation: `engine-ultimate.js:404` `influenceCap = min(max, presenceCount(...))` (presence-based, §11.1).
- Missing alliance logic: `engine-ultimate.js` contains **0** matches for "alliance"; base grant-without-dominance lives at `engine.js:~672`.
- Objective-hold VP: `engine-ultimate.js:475` (`RULES.scoring.objectiveVP`).
- Arrakeen combat bonus: `engine-ultimate.js:950`.
- `RULES` (from `data-ultimate.js`): `vpTarget: 8`, `influence: {presenceCap: true, max: 4}`, `scoring: {objectiveVP: true, seatInfluence: false}`, `military: {orbitalSpicePerTroop: 2, spaceportOrbitalDiscount: 1}`.
- Setup dummy data enabling influence at 2: `startingInfluence: 0`.

*No engine, data, rulebook, or `tools/` file was modified — this review is the only file written.*
