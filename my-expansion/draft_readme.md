# Dune: Ultimate — Draft: Turn Structure and Battleground Actions

> **Status:** design draft, not assembled into `README.md`.
> This file captures the turn-structure discussion and the agreed rules text.
> The authoritative manual is still `README.md`, built from `README.partN.md`.
> Nothing here is final until it is patched into the part files, rebuilt with
> `bash tools/build_readme.sh`, and both validators print `ISSUES: 0`.

---

## 1. The problem

The expansion currently uses seven phases:

1. Reveal and income
2. Agent phase and Reveal turn
3. March phase
4. Secret commitment
5. Battleground battles
6. Policy combat
7. End of round

The goal was to **merge all battleground actions into the agent/reveal turn**, so a
player can act on the battleground before, during, or after their agent/reveal,
as much as they can afford, until they pass — instead of resolving a separate
march phase where every player takes a long military turn in sequence.

The open question was how to structure that merge:

- **(a)** agent/reveal **plus** a battleground action in the same turn, or
- **(b)** either an agent, a reveal, **or** a battleground action each turn, and
- where battles should resolve.

---

## 2. Decision summary

| Decision | Choice |
|---|---|
| Turn model | **(a)** — one agent/reveal action **plus one optional** battleground action per turn |
| Order within a turn | Either order: battleground action before or after the agent/reveal |
| Turns per round | Multiple; players alternate until every player passes |
| Battleground actions per turn | **One** (optional) |
| Reveal | Once per round; after revealing you may no longer place agents but may still take battleground-action turns |
| Passing | Ends your round; you must reveal before you pass |
| Secret commitment | Kept as a phase **after** the command phase |
| Battles | Resolved **inside the commitment phase, immediately after the reveal** — not as command-phase actions, and not a separate numbered phase |
| Round length | **5 phases** (down from 7) |

The short version:

> **One agent/reveal + one optional battleground action per turn, alternating
> until everyone passes. Then everyone secretly commits, and battles resolve
> right after the commitment reveal.**

---

## 3. Research basis

The pattern across area-control hybrids turns on one question: **is combat open
or secretly committed?**

| Game | Turn structure | Combat timing | Why |
|---|---|---|---|
| **Blood Rage** | One action per turn, clockwise, until all pass | Separate combat phase; each province resolves with a **hidden simultaneous card** | Hidden commitment needs everyone's actions finished first |
| **Rising Sun** | Mandate turns: one mandate at a time, all players perform it | Separate War phase; coins allocated **behind screens**, revealed simultaneously | Same reason |
| **Dune: Imperium** | One agent per turn or reveal | Separate Combat phase; Combat Intrigue committed secretly, then strength revealed | Same reason |
| **Scythe** | One top-row action per turn | Immediate, during your turn; open | No hidden commitment, so no separate phase |
| **Kemet** | One action per turn | Immediate, open card battle | No hidden commitment |
| **Game of Thrones 2e** | One order per turn | Combat resolves at end of round | Simultaneous-ish resolution after orders |

The rule of thumb:

> **Open combat → merge it into the action turn. Secret simultaneous
> commitment → resolve it in its own step after the action loop.**

*Dune: Ultimate* sits firmly on the second side. Its identity is the secret
Policy/Battleground split — a hidden, simultaneous, once-per-round decision
tied to the conflict card. That split cannot survive being resolved mid-loop.

This is why the design keeps **actions merged** and **battles after**.

---

## 4. Recommended round structure (5 phases)

| # | Phase | What happens |
|---:|---|---|
| 1 | **Round start** | Reveal conflict card, place region flag, collect region income, resolve start-of-round abilities |
| 2 | **Command phase** | Agent placements, reveal, and battleground actions, interleaved, until every player passes |
| 3 | **Commitment and battles** | Secretly split conflict-region troops Policy/Battleground, reveal simultaneously, then resolve battles |
| 4 | **Policy combat** | Base-game conflict using the revealed hand and committed Policy troops |
| 5 | **End of round** | Upkeep, desert water, hazards, influence caps, alliances, VP check, first player |

This is the previous seven phases with the March phase absorbed into the Command
phase and the Battleground battles folded into the Commitment phase. No rules
content is deleted; only the phase boundaries move.

---

## 5. Phase 2 — Command phase (rules text)

> Starting with the first player and proceeding clockwise, players take turns
> until every player has passed.
>
> **On your turn, you may do both of the following, in either order:**
>
> - **One agent/reveal action:** place one agent and resolve its space, **or**
>   reveal (once per round).
> - **One battleground action:** march, deploy, orbital deploy, claim, fortify,
>   special movement, or an activated region special.
>
> You may skip either part. Once you reveal, you may no longer place agents, but
> you may still take turns to perform battleground actions.
>
> **Pass:** you are done for the round. You must reveal before you pass. The
> phase ends when every player has passed.

### 5.1 Reveal in the command phase

Revealing is the same event as in the base game — turn your hand face up, gain
Persuasion, acquire cards — with the expansion's timing change retained:

- Keep the revealed cards face up as your **revealed hand** until the end of
  Phase 4.
- A card spent in a battleground battle is discarded; every other revealed card
  is still available for policy combat.
- After revealing you may no longer place agents, but you may continue taking
  battleground-action turns until you pass.

This supports the signature combo: **reveal → gain Persuasion → buy a card →
the card gives you troops → deploy those troops**, all in one turn.

### 5.2 Troops gained during the command phase

> Whenever you gain troops, place them at your home base.

Troops gained from any source may be deployed immediately at the normal cost
(1 Solari per troop to a captured base, or the orbital cost to the conflict
region), as a reaction rather than an extra action. This replaces the old
"before the march phase" window, which no longer exists.

### 5.3 Why one agent per turn

Keeping agent placement at one per turn preserves the base game's interleaving:
every player sees each agent placement before making their own. Battleground
actions are the free-form part of the turn, and their costs — plus the
per-round free-march and free-claim limits and stack limits — are the brakes.

### 5.4 Why one battleground action per turn

The battleground action is capped at one so a turn stays readable and a player
cannot dump their whole economy in a single burst. A real maneuver (deploy,
march, claim) is chained across two or three turns, and opponents get to react
between steps. This is the dial to loosen if the battleground feels too slow,
or tighten to "one action total" if turns still drag.

---

## 6. Phase 3 — Commitment and battles (rules text)

> **Step 1 — Commit.** Every player with at least one own troop in the conflict
> region secretly splits those troops between **Policy** and **Battleground**
> using a dial, screen, or folded paper. Every troop must be assigned. Reveal
> simultaneously.
>
> **Step 2 — Fight.** Resolve the conflict-region battle first, then any
> declared war-region battles.

### 6.1 Why battles are not command-phase actions

The secret split decides *which troops are even in the Battleground battle*.
A battle cannot happen before the commitment, because the commitment is what
puts troops on that side of the line. The ordering is forced:

> **all movement → commitment → battles**

Making a battle a normal battleground action would require one of two broken
outcomes:

1. The commitment moves before the battle, so it is no longer "after everyone
   has acted" — players who have not committed yet watch earlier battles
   resolve before choosing their split.
2. The battle uses troops that have not been split, so the split stops
   meaning anything.

Two further reasons to keep battles at the end:

- **Simultaneity.** Battles are sequential. If they run during the command
  phase, the bluff collapses.
- **The lock rule.** Troops that enter a contested region are locked there
  until the battle step. If battles fire mid-phase, the lock has no meaning.

### 6.2 What the commitment means

| Allocation | Where the troop goes | What it does |
|---|---|---|
| **Policy** | Your policy combat area | Adds combat strength in the base-game conflict; returns to supply after combat |
| **Battleground** | Stays in the conflict region | Fights for control of the region; survivors stay on the map |

A troop cannot be in two places. A troop committed to Policy leaves the map when
revealed and is no longer in the conflict region for the battleground battle.
A player with zero Policy troops has zero strength and cannot play Combat
Intrigue; cards alone cannot score the conflict.

### 6.3 The one alternative, and why it is not recommended

The only coherent way to make battles command-phase actions is the **Blood Rage
trigger**:

- A player spends their battleground action to **trigger the conflict battle**.
- At that moment, everyone with troops there secretly commits and reveals,
  then fights.
- Late arrivals cannot join the policy combat.

This is a legitimate design, but it makes the split **reactive** instead of
planned, lets one player **dictate the timing** of everyone's commitment (a
kingmaking lever), and complicates policy combat with late arrivals. The
planned once-per-round split is the stronger mechanic.

**Possible exception:** war-region battles do not use the split, so they could
in principle be command-phase actions. But that creates two battle timings in
one game and muddies the lock rule. Keep all battles in one place — after the
commitment.

---

## 7. Battleground actions (complete list)

Under the merged turn, a player picks **one from Group A** as their battleground
action. **Group B only happens inside a battle**, not as a turn action.

### 7.1 Group A — Command-phase battleground actions (pick one per turn)

| Action | Cost | Limit | Effect |
|---|---|---|---|
| **March** | Free first march each round, then **1 Spice** each | 1 free + any paid | Move up to **3 troops** to an adjacent region (up to **2 hexes** on the 61-hex map). Deep desert costs **1 Water/troop** unless you control Sietch Tabr. The Emperor's Road adds +1 hex. |
| **Deploy** | **1 Solari** per troop | Any | Home base → a **captured base** you control (must be uncontested and under stack limit). |
| **Orbital deploy** | **2 Spice** per troop (**1** with Spaceport; Shipping Lanes/Heighliner can also reduce it; minimum 1) | Any | Home base → the **conflict region**, even if contested. Deep desert Water cost still applies. |
| **Claim** | Free first claim each round, then **1 Solari** | 1 free + any paid | Place a control marker where you have ≥1 own troop and no enemy troops or neutral defenders. Can **liberate** an undefended enemy marker. Use an outpost marker on non-seat bases. |
| **Fortify** | **1 Solari** | 1 per region | +1 defense die for the owner while defending that region. |
| **Special movement** | Free | Per effect | Move troops between controlled bases via the Spaceport seat, Navigator's Keep, or the Guild's Heighliner ability. Does **not** count as a march; cannot move troops out of a contested region. |
| **Activated region special** | Varies | Once per round (usually) | Guild Bank, Tuek's Sietch, Smuggler's Den, and similar. Must control the region; does **not** count as a march. |

### 7.2 Group B — Battle actions (resolved inside a battle, not a turn action)

| Action | Timing | Cost | Effect |
|---|---|---|---|
| **Raid** | After winning the hit comparison as attacker | Free | Steal **1 resource** of your choice instead of taking control. Requires a surviving own troop. Not vs. neutral defenders. |
| **Hire neutral** | Before dice | **1 Spice** + 2 influence (requirement, not spent) | Add **1 neutral troop** to your side for that battle only. Does not count for control. Once per battle. |
| **Retreat** | Before cards | Free | Defender moves all troops to an adjacent friendly or empty region; cedes the control marker. |

Plus the battle **choices** that are not "actions" but occur in the battle
sequence:

- commit **1 revealed card** (adds its combat icons, max 3 dice);
- discard **1 Combat Intrigue** (add 1 die or cancel 1 hit);
- use **1 leader battle ability**;
- spend **one** resource: 1 Spice = +1 die, 1 Water = cancel 1 hit,
  1 Solari = reroll 1 die.

### 7.3 Not an action

- **Harvest** — automatic during income in Phase 1. There is no harvest action.

### 7.4 Two consequences to watch

1. **Special movement and activated region specials compete for the same slot.**
   Using a region special or a Heighliner move costs the military action for
   that turn. This is probably correct, but it is a real cost.
2. **Battle actions never consume the battleground-action slot.** They are
   triggered by the battle sequence, so a player can march *and* still
   raid/hire/retreat when the battle resolves later.

---

## 8. Open decisions

These are not settled and should be decided before patching the manual:

1. **Reveal timing.** Recommended: reveal at the end of any turn; no agent
   placement after reveal; battleground actions still allowed. Alternative:
   reveal only when passing, so no post-reveal battleground actions.
2. **Battleground actions per turn.** Recommended: one. Fallback: unlimited,
   cost-limited (closer to the original "as much as they can" wording).
3. **Turn model fallback.** If turns drag in playtest, switch to one action
   total per turn (agent, reveal, **or** battleground action). This is the
   Blood Rage / Rising Sun cadence.
4. **Scope.** Rules only, or also update `engine.js` / `data.js` to match.
5. **First-player compensation.** With free-form military turns, the first
   player acts first every round. Decide whether the rotating first-player
   token is enough, or whether the last player needs a small compensation.

---

## 9. Integration notes (when approved)

- Edit `README.part2.md`:
  - Replace the seven-phase table (around lines 135–145) with the five-phase
    table in section 4 above.
  - Replace "Phase 2 — Agent phase and Reveal turn" and "Phase 3 — March phase"
    with the merged Command phase text (section 5).
  - Renumber Secret commitment → 3, Battleground battles → 4, Policy combat →
    5, End of round → 6, and fold battles into the commitment phase.
  - Update the "immediate deploy" note (line ~560) to say troops gained at any
    point may be deployed immediately.
  - Update the lock rule (line ~669) to say "locked until the commitment and
    battles step" instead of "until the battle phase."
- Edit `README.part3.md`:
  - Change the action-summary "When" column from "March phase" to "Command
    phase."
  - Update the activated-region-special ruling (line ~2224) from "during the
    controller's march phase" to "during the controller's command phase."
  - Update the special-movement ruling (line ~2238) the same way.
- Edit the round-sequence and battle-checklist sections (around lines 2087 and
  2128) for the new numbering.
- Rebuild with `bash tools/build_readme.sh`.
- Confirm `python3 tools/audit_readme.py` and `python3 tools/validate_map.py`
  both print `ISSUES: 0`.

> Do **not** edit `README.md` directly. It is assembled from the part files.

---

## 10. One-paragraph summary

A *Dune: Ultimate* round has five phases. In the **Command phase**, players
alternate turns; on your turn you take one agent action or your reveal, and one
optional battleground action, in either order. You may reveal at the end of any
turn, after which you can no longer place agents but can still take
battleground-action turns. When you pass, you are done for the round, and you
must have revealed. Once everyone has passed, the **Commitment and battles**
phase begins: every player with troops in the conflict region secretly splits
them between Policy and Battleground, reveals simultaneously, and then the
conflict-region battle and any declared war-region battles resolve. **Policy
combat** follows with the revealed hand and committed Policy troops, and the
**End of round** phase handles upkeep, influence, alliances, and victory. The
march phase is gone; its actions live inside the Command phase. Battles stay
after the commitment, because the secret split is what decides who is even
standing on the battleground.
