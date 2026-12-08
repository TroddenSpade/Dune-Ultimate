# Dune: Ultimate — Playtest Review
## Persona: BALANCED (all-rounder) · Map: **duel** (19 hexes, 2 players)

**Reviewer:** balanced-policy subagent
**Harness:** `tools/ultimate-tester.js` (driven through the public engine API)
**Seeds / data:** `/tmp/opencode/balanced.json` (as instructed), plus matched runs below.

---

## 0. Harness note (important, and itself a finding)

I ran the requested command verbatim:

```
node tools/ultimate-tester.js --players 2 --maps duel --games 5 --json /tmp/opencode/balanced.json
```

It completed with **0 failures, 0 errors, 0 anomalies**. But the 2-player harness seeds only the
first two personas:

```js
const basePersonas = PERSONAS.slice(0, players);   // players=2 -> ['aggressive','economic']
```

So the **balanced persona never actually sat down** in that run — the aggregate showed
`personaWins: { aggressive: 4, economic: 1 }`. There is no CLI flag for personas.

To honour my role I made a **scratch copy** of the harness at `/tmp/opencode/tester-balanced.js`
(patch: absolute `ROOT` + `PERSONAS` env override; **no file under `tools/` was edited**) and
replayed duel games with balanced versus each archetype. Results:

| Matchup (6 games each, duel) | Balanced | Opponent | Deck endings | VP endings | avg rounds | avg battles |
|---|---|---|---|---|---|---|
| Balanced vs Aggressive | **3** | 3 | 2 | 4 | 9 | 8.8 |
| Balanced vs Economic | **2** | 4 | 1 | 5 | 8.5 | 9.3 |
| Balanced vs Political | **1** | 5 | 2 | 4 | 9 | 9.5 |
| *(requested run)* Aggressive vs Economic | — | agg 4 / eco 1 | 2 | 3 | 9 | 9 |

Balanced is a *mediocre* policy: it loses the political matchup badly (1–5) and cannot out-tempo
economic. More importantly, balanced's wins come heavily from **endgame bonuses**, not from the
influence/VP engine (see §4). Across all 23 games I played:

- Influence **presence-cap blocks: 99** (~4.3/game, ~1.3 per player per round).
- Alliance tokens taken: **0**.
- Players reaching 4 influence (alliance threshold): **0**.
- Battle ties: **33** (~1.4/game).
- Conflict-objective holds ("held the conflict objective +1 VP"): **113** (~4.9/game) — the dominant VP tap.

---

## 1. Representative game

**`bva|2|duel|3` — Balanced (me, seat 1 / 2nd player) def. Aggressive (seat 0), 8–6, ended by deck, round 10, 9 battles.**
This is the tightest, most instructive duel I played: it went the full 10 rounds, finished 2 VP
apart, and was *only* decided by endgame bonuses. Final influence [agg 3, bal 2], map troops
[12, 10], regions controlled [5, 9].

Setup (reverse draft; I go first in the draft as second player): I draft **Mount Idaho**, aggressive
drafts **Broken Land**. We each seed 1 troop in a region of every faction:
me → Carthag (Emperor), Guild Bank (Guild), Tuek's Sietch (Fremen), Sihaya Ridge (BG);
aggressive identical. Everyone's cap is **1** for every faction from the start.

### Round 1 — Skirmish I · region: Funeral Plain
Aggressive opens hard: Agent→Hagga Basin (spice) + Hall of Oratory (Dagger → troops). I go wider:
Agent→Hardy Warriors (Seek Allies → 2 troops home) and Imperial Basin (Dune → 1 spice). On the
Reveal turn aggressive buys *Gun Thopter + Arrakis Recruiter*; I buy *Scout + Missionaria Protectiva*
(draw engine). Then the military phase is a race: aggressive marches 3 into Shield Wall, I
orbital-deploy 1 to the conflict, we both pile into the middle. I **claim Funeral Plain**.
Combat: aggressive hits a neutral at Imperial Basin; I commit "attack Carthag, 1 to the conflict."
The dice (2/3/2 = 0 hits) go badly for me, but I still hold the conflict region.
> *Live thought:* "I'm not trying to win every battle — I'm trying to **own the round's objective
> region**. Whoever controls the region named on the conflict card collects +1 VP next round for
> free. That's the real scoreboard."

End R1: **Balanced 1 – Aggressive 0**.
Notably already: *"balanced cannot gain more Emperor influence (cap 0, needs more presence)"* — my
Carthag troop died, so my Emperor cap dropped to 0 and any influence gain was dead on arrival.

### Round 2 — Siege of Carthag · region: Carthag
I keep developing via Hall of Oratory (Signet Ring → Paul) and Stillsuits (Diplomacy) — and get
blocked again: *"cannot gain more Fremen influence (cap 1)."* Aggressive extorts Arrakeen.
I march 3→Arrakeen, 3→Chapter House (1 spice); aggressive marches into Shield Wall and claims it.
Combat: aggressive attacks Sihaya Ridge, I attack Chapter House (3 hits vs 2 neutrals).
Nobody ends up alone in the conflict region, so **no objective VP is awarded** this round.
> *Live thought:* "Trading region-control here. The board is a big tug-of-war; neither of us can
> convert a hold into VP if the other is standing in the region."

### Round 3 — Cloak and Dagger · region: Sihaya Ridge
I harvest 3 spice at Hagga and buy tempo (Dagger → 1 troop). Aggressive deploys to the conflict.
Military: I orbital 1, march 2→Wind Pass, 2→Funeral Plain; aggressive marches into Arrakeen and
Chapter House. Combat: I commit "attack Guild Bank, 1 to the conflict." I lose the skirmish roll
(0 hits vs 3) but stay the **highest committer**, so I keep my troop and hold the objective.
> *Live thought:* "This 'highest committer keeps their troops' rule is quietly huge. Who committed
> more to the conflict zone keeps their stack; the other keeps 50% and loses the rest. It's not
> really a blind bluff — committing more is both more dice AND more survivors."

End R3: **Balanced 2 – Aggressive 0**.

### Round 4 — Guild Bank Raid · region: Guild Bank
Both of us mutually attack **Tuek's Sietch** and each put "1 to the conflict zone." Dice:
me [5,6,4,3] = 3 hits/1 shield, aggressive [4,4,3,4,2,1] = 2 hits. Losses 1/1 — a **tie**.
Combat strengths 2–2. On the tie, **I keep my committed troop and aggressive loses one**, and I hold
the objective. (The keep tie-break sorts equal committers by combat strength, then by turn order
relative to the first player; I was first player that round.)
> *Live thought:* "A 2–2 tie cost aggressive a troop and handed me the objective. The tie-break is
> doing a lot of work here, and it's not obvious from the rulebook who wins a tie."

End R4: **Balanced 3 – Aggressive 0**. I'm quietly farming the objective loop.

### Round 5 — Machinations · region: Chapter House
Aggressive finally converts: rallies, marches, claims Funeral Plain, and — with the most strength in
the conflict — **holds Chapter House**. This is when the aggressive economy of "buy military,
out-strength the region" kicks in.
End R5 (awarded at R6 start): **Balanced 3 – Aggressive 1**.

### Round 6 — Terrible Purpose · region: Cielago North
Aggressive pays 4 solari to Rally Troops (→4 home troops), which is a *lot* of board pressure. I
answer with Conspire + Hall of Oratory. Combat: aggressive attacks Chapter House and wins
**+1 VP**, trashing Dagger; plus he holds Cielago North into R7.
> *Live thought:* "The economy/politics on the Imperium board feeds the hex war. Whoever can chain
> Rally Troops + orbital deploys dominates the conflict, and then the conflict pays the VP."

End R6/R7: **Balanced 3 – Aggressive 3**.

### Round 7 — Battle for Imperial Basin (III) · region: Imperial Basin
The mid-game flips. Aggressive marches, claims Arrakeen, and commits **3 to the conflict zone**
against my 2. Combat strengths **7 vs 4** — he wins **+2 VP** and takes Imperial Basin.
He also starts stacking influence. I fortify Wind Pass to stop the bleeding.
End R7: **Balanced 3 – Aggressive 5**.

### Round 8 — Grand Vision (III) · region: Arrakeen
This is aggressive's peak. He reaches **2 Emperor influence (+1 VP)** in the conflict while I'm
starved (my Great Flat harvest of 10 spice goes into 2 orbital deploys). Combat strengths 6–4 to
him. Aggressive: **6**, me still **3**.
> *Live thought:* "I'm down 3 with two rounds left and the influence channel is completely closed
> to me — every time I try to touch influence the presence cap reads 'cap 0/1'. I have to win it
> purely on the board now."

### Round 9 — Battle for Carthag (III) · region: Carthag
The turn. I rally (Piter, +4 home) and orbital 2 into the conflict. We both attack Arrakeen
Outskirts; I commit **2 to the conflict zone**, aggressive only **1**. He even plays **Tiebreaker
(+2 strength)** to drag the combat to 4–4 — but because I was the **highest committer (2 vs 1)**, I
**keep both troops** and he loses one, and I **hold Carthag**.
> *Live thought:* "Highest-committer-keeps again. The Tiebreaker card got him level on strength but
> couldn't touch the keep rule. This one secret-commit number is worth a VP."

End R9 (R10 start): **Balanced 4 – Aggressive 6**.

### Round 10 — Battle for Arrakeen (III) · region: Arrakeen
Final shop. I go all-in on the board: orbital 2 (4 spice), march 3→Tuek's Sietch, 3→Sietch Tabr.
Aggressive marches into Carthag and Spaceport. Combat: I attack **Sietch Tabr** with 2 to the
conflict zone and my luck finally turns — **[4,6,2,3,6,6,5] = 7 hits**. **+2 VP**, and I take
control of Arrakeen.
> Endgame scoring:
> * "balanced controls Arrakeen (+1 VP at game end)" → **7**
> * "balanced controls the most faction seats (2) (+1 VP at game end)" → **8**
>
> **GAME OVER — Balanced 8, Aggressive 6.**

> *Final live thought:* "I won this game *without ever scoring a single influence VP*. I held four
> objectives (the real engine), stole the last two conflicts with dice and a commit number, and then
> the two endgame bonuses finished it. If those bonuses didn't exist it's **6–6**. That should not be
> how a duel ends."

**Was the duel tense or a snowball?** This one was genuinely tense — a 2-VP margin, a lead that
changed hands at R7, and a photo finish. But the *mechanism* of the finish (administrative endgame
bonuses on an exhausted deck) felt anticlimactic, and the entire political/influence half of the
design was inert the whole game. Other games (e.g. `bve|2|duel|2`, economic 9–4 at round 7, and the
requested run's `test|2|duel|3`, aggressive **11–0** at round 7) *do* snowball when the conflict
region lands next to one player's power base.

---

## 2. The influence cap in practice

The rule ("your influence ≤ number of that faction's regions where you have troops; max 4") fires
constantly and in a way that feels bad:

```
balanced cannot gain more Emperor influence (cap 0, needs more presence).
balanced cannot gain more Fremen  influence (cap 1, needs more presence).
aggressive cannot gain more Fremen influence (cap 0, needs more presence).
```

- **99 occurrences across 23 games.** Because every duel faction has exactly **3 regions**
  (emperor: Imperial Basin/Arrakeen Outskirts/Carthag; guild: Spaceport/Guild Bank/Heighliner
  Landing; fremen: Sietch Tabr/Tuek's Sietch/Cielago North; BG: Chapter House/Funeral Plain/Sihaya
  Ridge), and because you start with **1** troop in one region of each faction, **everyone starts at
  cap 1 for every faction**, and losing that one troop drops you to **cap 0**.
- Reaching **2 influence** (the +1 VP threshold) requires occupying a *second* region of that
  faction — i.e. spending scarce military AP on political presence instead of the conflict. Result:
  influence VP is nearly dead (~0.8 scored per game across 23 games).

**The alliance channel is mathematically impossible on duel.** Alliance requires **4** influence
(`engine.js:673`), but with the presence cap and only **3 regions per faction**, the maximum any
player can reach on duel is **3**. I recorded **0 alliances and 0 reaches-4** in 23 games. The
alliance token, which the rules advertise as a VP source, is **dead content on the 2-player map**.

---

## 3. Why games end by deck exhaustion, not at 8 VP

The conflict deck is built as **1× Level I + 5× Level II + 4× Level III = 10 conflicts**
(`engine.js:139`), so a game is hard-capped at ~10 rounds. Meanwhile VP throughput is low because:

1. The **objective-hold** (+1/round) is the only reliable tap, and it can only fire if one player is
   *alone* controlling the named region — frequently the region is contested and **nobody scores**.
2. **Conflict-reward VP** (+1/+2) is dice-dependent.
3. **Influence VP** is choked by the presence cap.
4. **Alliance VP** is unreachable (§2). "The Spice Must Flow"/7-solari and lose-3-troops VP buys are
   slow.

So a player banks roughly 1 VP/round at best. Across my 23 games, **~30 % ended by deck exhaustion
with nobody at 8**; the winner was then decided by the endgame bonuses (Arrakkeen +1, most faction
seats +1). In the representative game those two bonuses turned a **6–6 tie into an 8–6 win**. The
deck ending is therefore not "a race that ran out" so much as "the board ran out of cards before the
scoreboard filled up."

Endgame-bonus frequency across the runs: **37 endgame bonus events in 23 games** (~1.6/game) — these
are heavy hitters relative to the ~1 VP/round pace.

---

## 4. END REVIEW — axis scores (1–10)

| Axis | Score | One-line judgement |
|---|---|---|
| **Balanced** | **6.5** | Most games are close (spread 2–6; seat wins 11/12), but one whole VP channel is dead and endgame bonuses over-decide. |
| **Logical** | **6** | Core loops are coherent; three seams: unreachable alliance, `tieNoLosses` never used, and opaque "cap 0" messaging. |
| **Strategic** | **7** | Real decisions (where to march, when to hold vs contest, orbital vs claim). Commitment decision is shallow (see flags). |
| **Practical** | **7** | 23/23 games ran clean, no errors/anomalies; but 10-round games + noisy logs + a fiddly presence bookkeeping. |
| **Enjoyable** | **6** | Tense mid-game duels, but deck-out/administrative finishes and an inert politics half dull the payoff. |
| **Intriguing** | **7** | Hex battleground over a worker-placement game is evocative; the alliance hook is tantalizing but currently unreachable. |
| **Challenging** | **6** | The dominant line (commit-max + hold-the-objective) is easy to find; difficulty comes from dice variance, not depth. |

---

## 5. Prioritized, implementable suggestions

### P0 — Make the alliance reachable on duel (currently dead content)
The threshold `p.influence[f] >= 4` (`engine.js:673`) cannot be met on a map whose factions have 3
regions.
**Fix:** define the alliance threshold as *the faction's region count on the map* (cap-aware), i.e.
take the Alliance at **3 influence on duel** (and at 4+ on larger maps). Concretely, in the
influence handler use `>= Math.min(4, FACTION_REGION_COUNT[f])`, or add
`RULES.influence.allianceAt: { duel: 3, default: 4 }`.
*Rule wording:* **"You take a faction's Alliance token when your influence with it equals that
faction's region count on the current board (3 on Duel)."**

### P0 — Un-choke the influence VP channel
Give a **+1 grace** on the presence cap so the starting presence already supports the first threshold:
**`cap = 1 + (number of that faction's regions you occupy)`**, clamped to `influence.max`.
Effect: everyone starts at cap 2 → the "+1 VP at 2 influence" is reachable with normal play, without
forcing a military detour. (Empirical basis: 99 cap-blocks, ~0.8 influence VP/game today.) Re-test
target: influence VP should fire **≥2–3×/game**.

### P1 — Lengthen or accelerate the VP race so deck-out is rare
A 10-card deck = 10 rounds, but ~1 VP/round throughput makes 8 hard.
**Fix (pick one):** add **2 additional Level-II conflicts** (deck → `1×I + 7×II + 4×III = 12`) so
there is runway to reach 8; **or** keep the deck and drop `vpTarget` to **7**. Re-run and target
**≤15 % deck endings** (currently ~30 %).

### P1 — Stop endgame bonuses from deciding the game
Currently up to **+2 VP** at game end, which flipped a 6–6 tie to 8–6 in the representative game.
**Fix:** make only **one** of the two bonuses worth VP and demote the other to a tiebreak:
- Arrakkeen: **+1 VP** (keep).
- "Most faction seats": **remove the +1 VP**; instead it wins ties for the victory if scores are
  equal at game end (`state.scoring.seatInfluence:false` already hints at this direction).
Alternatively raise `vpTarget` to 9 so bonuses rarely convert a loss into a win.

### P1 — Give the secret commitment a real gamble
"Highest committer keeps *all* committed troops, others keep 50 %" (`engine-ultimate.js:970–999`)
means committing more is **double-value (more dice + guaranteed survival)** with little downside, so
the "secret" choice has low tension.
**Fix:** keep survivors only if you **win/control** the conflict region this round; otherwise keep
50 %. Concretely, gate the `highest` survivor bonus on `cr.control === winner.idx` after combat.
This makes over-committing a genuine risk and restores bluff value.

### P2 — Fix the dead `tieNoLosses` config
`RULES.battle.tieNoLosses: true` is set but **never read** — ties always apply `lossesA=1,
lossesD=1` (`engine-ultimate.js:1156`). Either wire it up (no losses on a tie) or delete it so the
config and behaviour agree. The comment "defender wins ties" also contradicts "both lose 1".

### P2 — Clarify the tie / keep rules in the rulebook
Two separate tie systems are invisible to players: (a) **battle** ties → both lose 1; (b)
**keep-committed** ties → sort by combat strength, then by turn order relative to first player
(`engine-ultimate.js:975–979`). Document both, with the "highest committer keeps" rule front and
centre — it silently decided two rounds in the sample game.

### P2 — Better presence-cap feedback
Log the player's actual presence, e.g.
`"cannot gain more Emperor influence (occupies 1 of 3 Emperor regions, cap 1 — claim another region)"`.
Today's `cap 0` reads like a bug to a new player.

### P2 — Take pressure off one-player conflict lock-in (anti-snowball)
When the conflict region sits next to a single player's power base, that player can lock the hold
repeatedly (e.g. `bve|2|duel|2`, economic 9–4). **Fix:** when a player has held the objective two
rounds running, give the trailing player **+1 spice** (or a free march) that round. Keeps duels
tense without hard rubber-banding.

### P3 — Reduce dice swing
One lucky roll (**[4,6,2,3,6,6,5] = 7 hits**) decided the representative game's final conflict.
Consider: cap damage, or let a **Tiebreaker**-style intrigue also grant a shield. Optional — randomness
is part of the feel — but it is the single largest variance source.

---

## 6. Flags

- 🚩 **DEGENERATE / DEAD CONTENT:** Alliance token is unreachable on duel (max influence 3 < 4). 0/23.
- 🚩 **STARVED:** Influence VP reacts ~0.8×/game; presence cap blocks 99 times / 23 games.
- 🚩 **SNOWBALL (conditional):** when the conflict region hugs one player's base, they can lock the
  hold and run away (11–0 and 9–4 games observed). Otherwise duels are close.
- ⚠️ **RANDOM:** dice decide closes; a single high roll swung the sample game's final VP.
- ⚠️ **BORING EDGE:** secret commitment is "commit as much as you can" because highest committer
  keeps all — low tension. Also 30 % of games fizzle into deck-out + endgame math rather than a
  contested 8th VP.
- ⚠️ **LOGIC SEAM:** `tieNoLosses` config unused; "defender wins ties" comment contradicts "both lose 1".
- ✅ **STABLE:** 0 errors, 0 anomalies, 0 failures across 23 games; battles always occurred.

---

## 7. Appendix — raw per-game stats

**Requested run (`/tmp/opencode/balanced.json`; aggressive vs economic):**

| g | round | winner | vps | spread | endedBy | battles |
|---|---|---|---|---|---|---|
| 0 | 10 | aggressive | [7,4] | 3 | deck | 11 |
| 1 | 10 | aggressive | [6,8] | 2 | deck | 12 |
| 2 | 9 | aggressive | [8,6] | 2 | vp | 8 |
| 3 | 7 | aggressive | [0,11] | 11 | vp | 4 |
| 4 | 9 | economic | [6,9] | 3 | vp | 10 |

**Balanced matchups:** balanced 3–3 vs aggressive · 2–4 vs economic · 1–5 vs political
(see §0 table). Representative game fully narrated: `bva|2|duel|3` — Balanced 8, Aggressive 6, deck
ending, 4 objective holds + last-round +2 VP + 2 endgame bonuses.

**Reproduced tallies (23 games):** presence-cap blocks 99 · alliances 0 · reaches-4 0 · battle ties 33 ·
objective holds 113 · endgame bonus events 37.

---

*Method note:* Engine/data/rulebook/tools were read but **not modified**. Balanced matchups were run
via a scratch copy of the harness at `/tmp/opencode/tester-balanced.js` (absolute `ROOT` + `PERSONAS`
env override) because the 2-player harness otherwise cannot seat the balanced persona.
