# Dune: Ultimate

**A fan-made expansion for Dune: Imperium**  
Version 0.1 — playtest draft

> The policy board is the war of knives.  
> The Battleground is the war of armies.

**Naming:** *Dune: Ultimate* is the name of the expansion. *The Battleground* is the name of its map-and-battle subsystem. File names keep the `battleground` prefix for compatibility with existing map data and images.

**Dune: Ultimate** adds a hex map of Arrakis beside the normal policy board. You still build a deck, place agents, court influence, and fight the conflict. But now the conflict has a location, the location has a defending force, and that force has to get there first.

Dune: Ultimate is not a replacement for Dune: Imperium. It is a military layer wrapped around the base game:

- **The policy board remains the engine.** You still use agents, cards, influence, intrigue, and the Imperium row exactly as before.
- **The map is the military theater.** Troops are recruited at your home base, staged through captured bases, marched across Arrakis, and only then committed to the conflict.
- **Territory gates politics.** Controlling regions raises your influence cap and determines who can claim a faction alliance.
- **Ground and conflict are separate.** Troops in the conflict region can be committed to add policy strength; troops in every other region fight for the ground. A troop can do only one.
- **No player elimination.** Losing every troop on the map is a setback, not the end of the game.

Dune: Ultimate is designed for 2–6 players. The standard game is 3–4 players on the 37-hex map. The 19-hex map is a tight two-player duel, and the 61-hex map is an epic 5–6 player campaign.

**Complexity: high.** Dune: Ultimate is an expansion for players who already know the base game. It adds a second board, a troop pipeline, a secret commitment, and a battle sub-system. Teach the base game first; add Dune: Ultimate in your second session.

**Manual scope.** This README is the complete rules manual for Dune: Ultimate. It assumes every player already knows the base game. It covers setup, the full round, map actions, battles, policy combat, influence and alliances, economy, scoring, map variants, optional modules, expansion compatibility, strategy, FAQ, quick reference, and the complete region appendix. For play, this manual is the authority on rules; the map JSON is the authority on geometry and adjacency.

> **First game?** Use the **37-hex map**, **4 players**, and **10 VP**. Draft bases, put 3 troops at your home base, place 2 neutral defenders on each faction seat, and skip all optional modules. Read sections 5, 6, 8, 9, and 19 first. The full quick-start checklist is at the end of this document.

---

## Contents

1. [What you need](#1-what-you-need)
2. [Map variants and files](#2-map-variants-and-files)
3. [Components](#3-components)
4. [Map anatomy](#4-map-anatomy)
5. [Setup](#5-setup)
6. [Round sequence](#6-round-sequence)
7. [Battleground actions](#7-battleground-actions)
8. [Secret commitment](#8-secret-commitment)
9. [Battleground battles](#9-battleground-battles)
10. [Policy combat](#10-policy-combat)
11. [Influence, seats, and alliances](#11-influence-seats-and-alliances)
12. [Economy and upkeep](#12-economy-and-upkeep)
13. [Scoring and victory](#13-scoring-and-victory)
14. [Player counts and map variants](#14-player-counts-and-map-variants)
15. [Optional modules](#15-optional-modules)
16. [Using other Dune: Imperium expansions](#16-using-other-dune-imperium-expansions)
17. [Strategy guide](#17-strategy-guide)
18. [FAQ and edge cases](#18-faq-and-edge-cases)
19. [Quick reference](#19-quick-reference)
20. [Region appendix](#20-region-appendix)
21. [Playtest notes and credits](#21-playtest-notes-and-credits)

---

## 1. What you need

### Required

- A copy of **Dune: Imperium** (base game). For 5–6 players, you also need extra player components: a second copy, expansion player sets, or proxies for troops, markers, and leaders.
- One Battleground map: the 19-, 37-, or 61-hex board.
- **3 troops** and **1 control marker** per player at the start, plus extra control markers from your spare components; 8–10 control markers per player is ideal.
- **2+ outpost markers** per player (or spare coins/cubes). You may capture more than two bases; use extras if needed.
- **4 faction seat markers** (or labeled coins) to mark the four faction seats.
- **8–10 neutral defender troops** in a neutral color: 2 per faction seat, plus 2 for an unused home base in a 3- or 5-player game. Add **2–4 spare neutral markers** for hired neutrals; a hired neutral is removed after its battle.
- **16 six-sided dice** (d6), shared by the table. Two players can each roll up to 8 dice in a normal battle; if you only have 10, roll in two batches. Add extra dice for formal alliance battles, where an allied side can roll more than 8 dice.
- A **region flag** or spare token to mark the conflict region each round.
- A **dial, screen, or facedown card** for each player to make a secret commitment. A small piece of paper and a pencil works.

### Recommended

- A player aid for each player (the quick reference at the end of this document).
- A way to mark fortified regions: spare coins, cubes, or fortification tokens.
- A way to mark controlled bases: use the outpost markers from the base game or spare cubes.

### Component substitution

The expansion deliberately uses the base game's components:

| Battleground component | Use this |
|---|---|
| Troops | Base game troop cubes, or spare cubes in your player color |
| Control marker | Base game control marker, or a spare cube/coin |
| Home base tile | Any labeled token; the map already names the base |
| Faction seat tile | Any labeled token; the map already names the seat |
| Outpost marker | Spare cube or coin |
| Neutral defenders and hired neutrals | Spare cubes or coins in a neutral color |
| Battle dice | Any d6; the chart is printed below |
| Region flag | Spare token, coin, or a small sticky note |
| Secret commitment | Dial, screen, or folded paper |

You do **not** need new cards to play the core game. The base game's Imperium and Intrigue decks do all the card work. Optional modules add objectives, events, and battle keywords, but the core rules are complete without them.

---

## 2. Map variants and files

Three maps are included. Use the one that matches your player count and the length you want.

| Players | Map | Hexes | Named regions | Deep desert | Recommended VP | File prefix |
|---|---:|---:|---:|---:|---:|---|
| 2 | **Tight** | 19 | 19 | 0 | 8 fast / 10 full | `battleground_map_19` |
| 3–4 | **Standard** | 37 | 32 | 5 | 10 | `battleground_map_37` |
| 5–6 | **Epic** | 61 | 48 | 13 | 10 / 12 epic | `battleground_map_61` |

Each map comes with:

- a **JSON data file** containing every region's adjacency, faction, type, income, defense, water cost, stack limit, and special text;
- an **SVG vector file** for printing at any size;
- a **PNG preview** for quick reading and online play.

The original standard map is also available without the `_37` suffix:

- `battleground_map.json`
- `battleground_map.svg`
- `battleground_map.png`

The `_37` files are identical copies with the player-count suffix.

### Map gallery

**19-hex Tight map (2 players)**

![19-hex tight map](battleground_map_19.png)

**37-hex Standard map (3–4 players)**

![37-hex standard map](battleground_map_37.png)

**61-hex Epic map (5–6 players)**

![61-hex epic map](battleground_map_61.png)

### Map shape study (TI4-style)

The three boards above are the canonical maps. The expansion also ships a
**Twilight Imperium IV–style map toolkit** for players who want a different
board silhouette without changing the rules:

- The galaxy is built ring by ring — one centre hex, then 6, 12, 18, 24
  hexes — and only the *contents* of each ring are shuffled.
- **Thematic dealing is the default.** Seats stay on ring 1, home bases stay
  on the outer rim near their own faction's seat, and faction blocs stay
  balanced, so no player wins the map lottery at setup.
- Different shapes are provided for different player counts: **triangle** for
  three players, **standard hexagon** for four, **diamond** and **cross** as
  sharper alternates, **rounded hexagon** for shorter supply lines, and
  **hourglass/crescent** for asymmetric, chokepoint-heavy scenarios.

The full study — the shape catalogue, ASCII gallery, per-shape Monte-Carlo
balance tables (250 deals × 2 dealing modes), topology findings and
recommendations by player count — is in **[MAP_DESIGN.md](MAP_DESIGN.md)**.

The generated boards and previews live in **[`maps/`](maps/)**:

- `maps/shape_<name>.json` — one schema-compatible thematic map per shape;
- `maps/shape_<name>.svg` / `.png` — printable previews;
- `maps/battleground_map_{19,37,61}_ti.json` — drop-in TI4 safe defaults
  (duel / standard / epic) that use the same schema as the canonical maps;
- `maps/balance_results.csv` — the raw Monte-Carlo means, minima and maxima.

Regenerate every shape, preview, CSV and the design report with:

```bash
python3 tools/ti_map.py
```

The canonical `battleground_map_19/37/61` files are unchanged; the TI4 boards
are additive drop-ins.

### Printing

The suggested print sizes are:

- **19-hex:** 14 × 12 in (1.0 in hexes)
- **37-hex:** 24 × 21 in (1.15 in hexes)
- **61-hex:** 30 × 27 in (1.15 in hexes)

You can print smaller for a tabletop test, but leave enough room in each hex for 3–5 troop cubes and a control marker. If space is tight, use smaller cubes and write region control on a separate tracking sheet.

### Digital play

For Tabletop Simulator, Roll20, or a shared screen, use the PNG as the board and the JSON as the rules reference. The JSON's `regions` array includes each region's `adjacent` list, so you can trace movement without counting hexes by eye.

---

## 3. Components

### The map

The map is a pointy-top hex grid. Each hex is one **region**. Two regions are adjacent if they share an edge. The JSON `adjacent` array is authoritative if the printed map is ambiguous.

Each region has:

- a **name**;
- a **faction bloc** (Emperor, Spacing Guild, Fremen, Bene Gesserit, or neutral);
- a **type** (city, desert, sietch, fortress, and so on);
- **income** (Solari, Spice, Water, troops, intrigue, or influence);
- a **defense bonus**;
- a **water cost**;
- a **maximum stack per player**;
- optional **special text**.

### Home bases

Each player starts with one **home base**, marked by a square on the map. A home base is a safe region:

- It cannot be captured.
- Enemy troops cannot enter it.
- It projects deployment and supply.
- An enemy player's troops in adjacent regions can **blockade** it, reducing your total income.

Home bases are the start of the troop pipeline. Everything you recruit arrives here first.

An unused base in a 3- or 5-player game is a **neutral outpost**, not a player's home base. It is capturable, gives no seat ability, and does not grant the printed home base bonus. See [Setup](#5-setup).

### Troops and supply

Each player uses their **12 troop cubes**. At setup, **3 troops** are at your home base and the rest are in your **supply** (the off-map pool of unused troops). This replaces the base game's starting garrison; do not also place a separate garrison.

- When you **gain** a troop, take it from your supply and place it at your home base unless the effect names another region.
- Troop gains are limited by the destination's stack limit and your supply. If the destination cannot hold all gained troops, the excess is not gained and stays in your supply; if your supply is empty, you cannot gain more.
- When a troop is **removed** from the map for any reason, return it to its owner's supply, unless it is a hired neutral or a neutral defender (return those to the box).
- If your supply is empty, you cannot gain more troops until some return.
- Troops sent to policy combat do not all return to supply: base troops and the highest committer's committed troops return to the conflict region; other committed troops are eliminated. See [10.2](#102-sending-troops-to-the-conflict).

### Faction seats

Each of the four factions has one **seat**, marked by a circle:

- **Emperor:** Imperial Basin
- **Spacing Guild:** Spaceport
- **Fremen:** Sietch Tabr
- **Bene Gesserit:** Chapter House

Faction seats start neutral with **2 neutral defenders**. A player who wins a battle in a seat captures it only if no other player's troops or neutral defenders remain there and at least one of the winner's own troops survives; that player places a control marker and gains the **seat ability**. A seat also counts as a controlled region in its bloc and grants **+1 influence cap** in that faction (to a maximum of 4).

**Faction shorthand.** In these rules, "Emperor," "Guild," "Fremen," and "Bene Gesserit" mean the player who controls that faction's seat. "Fremen alliance" means the player holding the Fremen alliance token, who may be a different player. A player can control a seat without holding its alliance, and vice versa. A player has **Fremen support** if they control Sietch Tabr or hold the Fremen alliance token. A **desert battle** is any battle in a region with a water cost greater than 0; deep desert counts.

If you hold a faction's **alliance token**, that faction's neutral defenders stand down when you enter the seat. Remove them. If no other player has troops there, claim the seat peacefully with a normal claim (free first claim, or 1 Solari if the free claim is already used). If another player has troops there, the region is shared between players; if a battle is declared, resolve it normally, with the other player as the defender. If you gain the token while your troops are already in the seat, the defenders stand down at the start of the next round's Command phase; you may claim the seat then if no other player's troops remain. This is one of the benefits of winning the political game before the military one.

Seats are the military key to political power. You do not need the seat to hold an alliance, but the seat makes an alliance much easier to reach and gives you a concrete ability while you hold it.

### Neutral regions

Neutral regions are the strategic terrain between the four blocs. They have no faction allegiance, but they have income, defense, water costs, and sometimes special rules. They do **not** count for faction dominance or influence caps. They can be controlled for income and board position, and a neutral region that is a base or an outpost can support and deploy troops. Other neutral regions are only staging ground.

Some neutral regions are marked as **strategic** and have a special ability: Arrakeen, Shield Wall, Wind Pass, The Sink, Habbanya Ridge, and others. Their rules are in the region appendix.

### Deep desert

Deep desert hexes are generic, numbered spaces rather than named regions, and they are hazardous and passable only to the bold:

- A player who does **not** control Sietch Tabr must spend **1 Water per troop per deep desert hex entered**.
- The player who controls Sietch Tabr ignores this entry cost.
- At the end of the round, pay the region's water cost or lose 1 troop there. The Sietch Tabr controller ignores this cost as well.
- Deep desert regions have high worm risk. The optional worm rules are in [Optional modules](#15-optional-modules).

Deep desert hexes are neutral regions: they can be occupied and controlled as staging ground, but they produce no income and never count for faction dominance or influence. A control marker there is still a control marker for combat and retreat, not a political claim.

Deep desert is not a shortcut for most armies. It is a route for the Fremen seat holder, a flank for a desperate player, and a place where battles are expensive.

### Control markers, presence, and outposts

A **control marker** claims a region. A region is **controlled** by the player whose marker is there. Only one player can control a region.

- **Control is a marker, not a troop count.** Enemy troops do not remove or suppress the marker.
- **Presence** means you have at least one of your own troops in the region. Presence alone gives no income, influence, dominance, seat ability, alliance credit, or conflict bonus.
- A region can hold troops from at most **two players** (or two teams, in team mode; a team counts as one player for this limit). A third player cannot enter until one of the two leaves or is eliminated. The two may be controller + challenger, or two players who neither controls.
- **Neutral defenders count as one occupant.** A region with neutral defenders can hold only one player's troops until the defenders are removed. This prevents a three-sided battle.
- A controller may have no troops in the region.
- A controlled region produces its income and counts for dominance, influence cap, seat ability, and alliance requirements **even if another player has troops there**. The controller keeps those benefits until control changes.
- A control marker with no friendly troops is **unprotected**. An enemy with at least one troop there can claim or liberate it without a battle, because the region contains no other player's troops.
- To place a marker (claim or liberate), you need at least one own troop, **no other player's troops**, and no neutral defenders. You cannot claim a region that already contains another player's troops; you must fight them or wait them out.
- Control changes only by claim, liberation, capture, or the conflict-region resolution. It is not re-decided every round.

An **outpost marker** is a control marker used for a captured base that is not a faction seat: an unused home base in a 3- or 5-player game, or a neutral region whose special rule makes it a supply base. It claims the region and also marks the base as a supply base. Outposts are supply bases, not political seats. They support troops and extend deployment, but give no seat ability and no influence. You do not need a separate control marker on the same base.

---

## 4. Map anatomy

### The four blocs

The map is divided into four faction **blocs**, one per major faction. Each bloc contains:

- the faction **seat**;
- several **faction regions**;
- a path toward the center and the outer ring.

A faction's regions are the only regions that count for that faction's **dominance** and **influence cap**. Neutral regions and other factions' regions do not.

The standard 37-hex map has 5 regions per bloc. The 19-hex map has 3 per bloc. The 61-hex map has 6 per bloc.

### The center

**Arrakeen** is the center of all three maps. It is a neutral capital region:

- It is not part of any bloc.
- It gives **+1 VP at the end of the game** to the player who controls it.
- Its controller gets **+1 combat strength in policy combat** when Arrakeen is the conflict region.
- It is a strong staging point for the conflict region.
- It has a high stack limit and no water cost.

Arrakeen is not a faction seat. You cannot use it to satisfy an alliance requirement. It is a prize of position, not politics.

### Region types

The type sets the default terrain. Individual regions can have special text that overrides the default.

| Type | Default income | Def | Water | Max stack (per player) | Notes |
|---|---|---:|---:|---:|---|
| Capital | 1 Solari + 1 Spice | 0 | 0 | 5 | Arrakeen; +1 combat strength in policy combat when it is the conflict region, and +1 VP at game end |
| Seat | Listed resource | 0 | 0 | 4 | Imperial Basin; +1 influence cap; seat ability |
| Home base | — (see 12.2) | +2 | 0 | 5 | Cannot be captured; projects supply; its only yield is the base bonus |
| City | 1 Solari | +1 | 0 | 4 | Urban cover |
| Desert | 1 Spice | 0 | 1 | 3 | Worm risk |
| Sietch | 1 Water | +1 | 0 | 3 | Fremen settlement |
| Spaceport | 1 Solari | 0 | 0 | 4 | Orbital hub; see region text |
| Fortress | 1 Solari | +2 | 0 | 5 | Strong defense |
| Ridge | 1 Spice | +1 | 1 | 3 | Rocky cover |
| Plain | 1 Spice | 0 | 1 | 3 | Open ground |
| Basin | 1 Spice | 0 | 1 | 3 | Valuable and exposed |
| Depression | 1 Spice | 0 | 1 | 3 | High worm risk |
| Erg | 1 Spice | 0 | 1 | 3 | Open sand |
| Sink | 1 Spice | −1 | 1 | 3 | Defender penalty |
| Pass | — | +1 | 0 | 3 | Blocks orbital deployment |
| Outskirts | 1 Solari | 0 | 0 | 4 | Staging area |
| Garrison | 1 Troop | +1 | 0 | 4 | Fortified military post; some garrisons recruit locally (see region text) |
| Chapter house | 1 Water | +1 | 0 | 3 | Bene Gesserit chapter-house terrain |
| Craggy | 1 Solari | +1 | 0 | 3 | Rough terrain |
| Great flat | 2 Spice | 0 | 2 | 3 | High risk, high reward |
| Deep desert | 0 | 0 | 1 | 3 | Generic/numbered; water to enter |

**Reading the table:** "1 Solari" means gain 1 Solari when you collect that region's income. "Listed resource" for a seat means use the income in the region appendix. The exact income, defense, and stack limit for every named region is in the [region appendix](#20-region-appendix); the stack limit is **per player**, and neutral defenders are a separate force. A named region can override the type default. When a named region's special repeats a terrain bonus (for example, Sihaya Ridge's ridge cover), use the ability once, not twice.

**All faction seats**, regardless of type, start with 2 neutral defenders, grant +1 influence cap while controlled, and have a seat ability. Spaceport, Sietch Tabr, and Chapter House are seats with their own terrain types.

### Control and presence

These words have precise meanings:

- **Presence:** you have at least one of your own troops in the region.
- **Controlled:** you have a control marker in the region. Exactly one player can control a region.
- **Shared:** two players have troops in the region. Shared regions are legal and stable; they do not automatically fight.
- **Uncontrolled:** no player has a control marker.

Presence does not suppress control. A controller keeps income, dominance, influence cap, seat ability, alliance credit, and the conflict bonus even while enemy troops are present. Presence alone gives none of those benefits.

A region can be controlled without troops, but it is unprotected. A region with your troops but no marker is not controlled. You must claim it. A region with an enemy marker and no enemy troops can be liberated by a claim if you have at least one own troop and no other player's troops there.

A **shared** region does not automatically produce a battle. Battles happen only where a player chooses an **Attack** order in the Secret commitment. If nobody attacks, both players' troops remain, the controller keeps control, and the shared region simply stays shared.

**Controller for battle setup.** The controller is the player whose marker is in the region, whether or not they have troops there. If no marker is present, there is no controller.

### The conflict region

Each round, the revealed conflict card names a location. Use the **Conflict card** table in [20.2](#202-conflict-region-mapping) to place the region flag. Every core conflict card has a designed region; no fallback is needed for the 18 core cards. An expansion card not in the table uses the nearest thematic region.

The conflict region is where the two games meet:

- Troops there do not fight a Battleground battle. At the start of Combat they move off the map to their owner's **policy base**.
- Each player secretly commits any number of those troops to the **conflict zone**; the rest stay in the base.
- Committed troops add **2 strength each** to the base-game conflict. Base troops add nothing.
- After the conflict, all base troops survive. Among committed troops, only the player with the highest committed count keeps theirs; every other committed troop is eliminated. Survivors return to the conflict region.
- The controller of the conflict region gets **+1 combat strength** in the policy combat if they commit at least one troop.
- A conflict card's "control this region" reward is resolved after survivors return, using the normal claim requirements.

This is the only place troops leave the map for policy combat. A troop in any other region stays on the Battleground. The full sequence is in [10.2](#102-sending-troops-to-the-conflict).

**Policy base and conflict zone.** Your **policy base** is an off-map holding area for your conflict-region troops during Combat. The **conflict zone** is the part of that base whose troops count for the base-game conflict. Troops in the policy base are safe; troops in the conflict zone are the ones that fight and risk elimination.

### Deployment network

You do not trace supply lines hex by hex. Instead, the map uses a **base network**:

- Your **home base** is always a supply source.
- Each **captured base** you control is a supply base: a faction seat, an unused home base, or a neutral region whose special explicitly says it counts as a captured base. Arrakeen Outskirts is not a supply base.
- You may deploy troops from your home base to any supply base you control.
- From a supply base, troops march normally.

This keeps the logistics game readable. The cost is in Solari, Spice, and turns, not in tracing a path through every hex.

### Home base blockade

An enemy player's troops adjacent to your home base can **blockade** it:

- Each adjacent region containing at least one enemy player's troop reduces your **total income** by **1** that round, no matter how many enemy troops or enemy players are there. Neutral defenders do not blockade. Teammates do not blockade each other.
- You choose which resource (Solari, Spice, or Water) is reduced.
- A blockade does not stop deployment; it reduces income, not deployment.
- Enemy troops still cannot enter the home base.

A blockade is a cheap way to pressure a leader without wiping out their army. It also means you should keep at least one region adjacent to your home base under control.

