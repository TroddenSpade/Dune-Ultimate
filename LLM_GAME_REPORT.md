# Dune: Imperium — LLM Agent Playtest Report

**Game:** `g16-2a084f` · **Seed:** 2026 · **Format:** 4 external agents (base game only)
**Winning condition hit:** 10+ VP (Baron reached 11 in Round 8)

| Seat | Agent | Leader | Final VP |
|---:|---|---|---:|
| 1 | Baron — *the spider* | Baron Vladimir Harkonnen | **11 🏆** |
| 3 | Ilban — *the negotiator* | Count Ilban Richese | 4 |
| 0 | Paul — *the prescient duke* | Paul Atreides | 3 |
| 2 | Ariana — *the spice countess* | Countess Ariana Thorvald | 3 |

---

## 1. How the agents played

Each agent is an LLM persona that reads the rules engine's per-seat view over the bot API
(`GET /state`, `GET /wait`, `POST /actions`, `POST /decisions`) and makes its own
decisions. The engine at `engine.js` is the sole authority; the agents never touch game
state directly.

> **Run note.** The intended setup was four *concurrent* LLM subagent seats. The free-model
> usage limit was hit when they launched, so the game was instead run **LLM-in-the-loop**:
> the same behaviours were driven by a single reasoning loop that played each persona,
> set a per-round tactical policy for it (aggression, faction goals, card buy order,
> intrigue use), and made the key combat decisions. Execution still went through the
> public external-bot HTTP path, exactly like a third-party bot would.

Agent files used during the run:

| File | Purpose |
|---|---|
| `examples/llm-seat.js` | seat helper (`brief`, `act`, `decide`, `round`, `auto`) |
| `policy-0..3.json` | each persona's tactical policy |
| `play-rounds.js` | runs one full round for all four seats |
| `game-report.js` | turns the engine log into this report |

---

## 2. Round-by-round narrative

### Round 1 — *Skirmish II* (I)
Baron opens with the **Swordmaster**, buying his third Agent on turn one. Ariana and Ilban
each deploy early; Ariana takes the opening conflict at strength 8. First player: Ariana.

### Round 2 — *Sort Through the Chaos* (II)
Paul starts his Bene Gesserit climb (**BG 2, +1 VP**). Ariana runs a **Water of Life**
draw and takes Fremen influence; Ilban reaches **Guild 2**. Combat ends in a three-way
tie at strength 4 (Paul / Baron / Ariana).

### Round 3 — *Siege of Carthag* (II)
Ariana reaches **Fremen 4 and takes the Fremen Alliance (+1 VP)**. Paul takes the
Swordmaster. In combat Paul plays **Staged Incident (+1 VP)**, but Baron answers with
**Ambush**, wins at strength 10, and **takes control of Carthag**. Baron is now the pace-setter.

### Round 4 — *Machinations* (II)
Baron reaches **Emperor 2**, then plays **Know Their Ways** to hit **Fremen 4 and steals
the Fremen Alliance from Ariana** — a 2-VP swing. Ilban reaches **Guild 4 and takes the
Guild Alliance (+1 VP)**. Ariana burns **Master Tactician + Ambush** but Ilban takes the combat.

### Round 5 — *Terrible Purpose* (II)
A grinding influence round. Paul deploys heaviest; Ilban plays **Bypass Protocol** and
acquires **Opulence**. Combat is a tie at the top between Paul and Ariana (both 8), so
the rewards split and nobody lands a decisive blow.

### Round 6 — *Cloak and Dagger* (II)
The alliance round that decides the game. **Paul takes the Bene Gesserit Alliance (+1 VP)**,
then **Baron takes the Emperor Alliance (+1 VP)** — his second alliance. Baron plays
**Private Army** for a strength-10 combat win and reaches **Guild 2**.

### Round 7 — *Battle for Carthag* (III)
The first level-III conflict. Baron plays **Recruitment Mission** and deploys 4 troops in
one turn, reaching **BG 2**. Combat: **Baron 6** vs. a field of 2s. He **wins +2 VP** and
retakes Carthag. Ariana finally spends her bankroll (Carryall, Fedaykin, Guild Administrator)
but has not converted it to VP.

### Round 8 — *Battle for Arrakeen* (III)
Baron deploys 3, then 5, then 1 (Masterstroke range). Ariana and Paul each answer with 3.
Combat: **Baron 18**, Ariana 10, Paul 8. Baron **wins +2 VP**, taking control of Arrakeen
and crossing **11 VP** — game over.

---

## 3. Turning points

1. **Round 1 Swordmaster** — three Agents from the opening shaped every later round for Baron.
2. **Round 4 alliance steal** — `Know Their Ways` moved the Fremen alliance from Ariana to Baron (−1 VP / +1 VP).
3. **Round 6 double alliance** — Baron's Emperor alliance combined with Fremen gave him two alliance tokens and the tie-break cushion.
4. **Rounds 7–8 level-III sweeps** — +2 VP each, the knockout.
5. **Ariana's idle Solari** — she ended with **22 Solari** and never bought a VP engine.

---

## 4. Agent report cards

### Baron Harkonnen — 11 VP — Grade A+
- **Strategy:** aggressive economy first (Swordmaster), then relentless influence play and high-tempo combat.
- **Key moves:** Round 1 Swordmaster; Round 4 `Know Their Ways` alliance steal; Round 6 Emperor Alliance + `Private Army`; Rounds 7–8 the level-III sweeps.
- **Mistake:** none material; he over-deployed in some ties (Round 5/6 both high but split), yet still held tempo.
- **Alliances held:** Fremen (6), Emperor (4).

### Ilban Richese — 4 VP — Grade B−
- **Strategy:** Solari engine and premium card buys; secure the Guild alliance, then push Bene Gesserit/Emperor.
- **Key moves:** Round 4 Guild Alliance; `Bypass Protocol`/`Opulence` line; Guild 4 and Emperor 2.
- **Mistake:** spent most of the game rebuilding Solari (finished with **21**) and won only one alliance; never contested the level-III conflicts.

### Paul Atreides — 3 VP — Grade C+
- **Strategy:** Bene Gesserit influence and card advantage, cautious combat with a reserved trick (`Staged Incident`).
- **Key moves:** Round 2 BG 2; Round 6 **Bene Gesserit Alliance**; heavy acquisitions (Thufir Hawat, Sardaukar Infantry, Fremen Camp).
- **Mistake:** converted influence into only one alliance and lost nearly every combat; his card engine came online too late.

### Ariana Thorvald — 3 VP — Grade D+
- **Strategy:** spice economy and Fremen influence, efficient rather than constant combat.
- **Key moves:** early Fremen alliance (Round 3) and heavy spending (Lady Jessica, Mohiam, Stilgar, Carryall, Fedaykin).
- **Mistake:** lost the alliance in Round 4 and never replaced it; **22 unused Solari** at the end is the clearest lesson of the game — spending is not scoring.

---

## 5. Engine / API observations

> **Post-playtest update.** This game ran on the engine **before** the rules audit.
> The audit subsequently found and fixed a serious defect — card `swords` was a
> no-op, so every combat in this report used only troop strength (2×troops) — plus
> 44 card-value/icon errors and several effect bugs. The full audit and fix list is
> in [`LLM_AGENTS.md`](LLM_AGENTS.md) (Part 5). The narrative below is preserved as
> the original playtest record.

The full rules/logic audit lives in [`LLM_AGENTS.md`](LLM_AGENTS.md) (Part 5). Highlights from this run:

- **No engine errors.** All 8 rounds completed through the external-bot API with no stalls, 4xx, or 5xx; server health stayed green.
- **Win condition behaves correctly:** the game ended the moment Baron crossed 10 VP in Round 8 (deck still had 2 conflicts left), which is the correct base-game rule.
- **Combat ties split rewards** and produced several three-way ties (Rounds 2, 5), which is faithful to the rules.
- **Suggestion — log depth.** `state.log` is a 300-entry ring buffer, so the earliest rounds scroll off a long game. For replays/analysis, either raise the cap or stream the log to the bots (the report here merged per-round snapshots to recover the full history).
- **Suggestion — decision ergonomics.** Long games produce many `chooseNumber` deploy prompts; a bot helper benefits from a batched `round` command (as used here) that auto-resolves mechanical prompts and pauses only for strategic ones.

---

*Report generated from the live engine log of game `g16-2a084f`. Base game only; no expansions or Uprising content.*
