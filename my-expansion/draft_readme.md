# Dune: Ultimate — Turn-Structure Design Record

> **Status: superseded and integrated.** This file is kept as the design record
> for the turn-structure revision. The rules now live in the assembled manual
> (`README.md`, built from `README.partN.md`); the manual is the authority.
> The old seven-phase model and the Policy/Battleground troop split described in
> earlier revisions of this file are **no longer part of the game**.

---

## 1. Final decisions

| Decision | Choice |
|---|---|
| Round structure | **5 phases:** Start → Command → Secret commitment → Combat → End of round |
| Command turn | One agent/reveal action **plus up to 2 military action points** (playtest dial, 1–3) |
| Turn order | Players alternate until every player passes |
| Reveal | At the end of any turn; after reveal no more agents, but military turns continue; must reveal before passing |
| Battleground actions | March, deploy, orbital deploy, claim, fortify, special, region special — **1 point each** |
| Secret commitment | Once per round, after Command: hidden simultaneous **Battleground orders**, revealed together |
| Battles | Every **contested non-conflict region** fights; the conflict region never hosts a Battleground battle |
| Conflict region | **Policy-only.** Troops there go to policy combat; a control marker gives **+1 policy strength** |
| Troop split | **Removed.** No Policy/Battleground allocation; position on the map decides the role |
| Immediate deploy | Once per turn, troops just gained at the home base may be deployed as a **reaction**, not an action |
| Acquired cards | **Playable now:** a card bought on Reveal joins the revealed hand, resolves its Reveal effect immediately, and stays for combat |

---

## 2. The five phases

| # | Phase | What happens |
|---:|---|---|
| 1 | **Start** | Reveal the conflict, place the flag, collect income, resolve start-of-round abilities |
| 2 | **Command** | Agents, Reveal turns, and Battleground actions, interleaved; alternate until all pass |
| 3 | **Secret commitment** | Secret Battleground orders and battle spends; reveal together; every contested non-conflict region fights |
| 4 | **Combat** | Policy combat only: conflict-region troops add 2 strength each, then resolve the base-game conflict |
| 5 | **End of round** | Upkeep, desert water, hazards, influence caps, alliances, VP check, first player |

---

## 3. Command phase

On your turn you may do both of the following, in either order:

- **One agent/reveal action:** place one agent and resolve its space, or take your Reveal turn.
- **Up to 2 military action points:** spend each point on a Battleground action.

You may skip either part. The 2-point allowance is a playtest dial, not a final
number: use 3 if the map feels slow, 1 if turns drag. Per-round limits (one free
march, one free claim) and stack limits still apply.

**Reveal timing.** Reveal at the end of any Command turn. After revealing you may
not place agents, but you may keep taking Command turns to spend military points.
You must reveal before you pass.

**Immediate deployment.** Once per turn, troops just gained at your home base may
be deployed at the normal costs as a reaction. This does not spend an action point.

**Acquired cards.** A card acquired during Reveal goes into the revealed hand, not
the discard pile. Resolve its Reveal effect immediately and keep it for combat.
This deliberately changes base-game acquisition timing so a bought card can pay
off the same round.

---

## 4. Secret commitment

After every player has passed in Command, the Secret commitment happens once per
round:

1. Every **contested non-conflict region** will fight.
2. Each player secretly records one **Battleground order**: attack a region
   (optionally with a final march), or hold / do nothing.
3. Each player also secretly chooses battle spends (card, Combat Intrigue, leader
   ability, one resource, hire neutral, retreat).
4. Reveal all orders and spends simultaneously.
5. Resolve a battle in every contested non-conflict region.

The conflict region is **policy-only** and is never a Battleground battle. Troops
there leave the map at the start of Combat and join the policy conflict at 2
strength each; its control marker gives +1 policy strength.

---

## 5. What changed from the old draft

- Seven phases → five phases. The March phase is folded into Command.
- Policy/Battleground troop split → removed. The map position decides the role.
- The conflict-region Battleground battle → removed. The conflict region is policy-only.
- Battleground battles → resolved in the Secret commitment, not a separate phase.
- Acquired cards → playable immediately instead of going to the discard pile.
- Immediate deployment → once per turn, as a reaction.

---

## 6. Where this lives in the manual

| Topic | Manual section |
|---|---|
| Round sequence and phase text | `README.part2.md` §6 |
| Command and Battleground actions | `README.part2.md` §7 |
| Secret commitment | `README.part3.md` §8 |
| Battleground battles | `README.part3.md` §9 |
| Policy combat | `README.part3.md` §10 |
| Strategy, FAQ, quick reference | `README.part5.md` §17–19 |

Rebuild with `bash tools/build_readme.sh`; both validators must print `ISSUES: 0`.
