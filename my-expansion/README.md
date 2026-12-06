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

---

## 5. Setup

Setup uses the base game's setup, plus Dune: Ultimate. The standard setup below is for **3–4 players on the 37-hex map**. Variant setup notes are in [Player counts and map variants](#14-player-counts-and-map-variants).

### 5.1 Choose the map

- **2 players:** 19-hex Tight map.
- **3–4 players:** 37-hex Standard map.
- **5–6 players:** 61-hex Epic map.

Place the map beside the policy board, within reach of every player. The policy board is still the main player-facing board; the map is the shared military theater.

### 5.2 Place the faction seats

Place the four faction seat markers on their regions:

- **Imperial Basin** — Emperor
- **Spaceport** — Spacing Guild
- **Sietch Tabr** — Fremen
- **Chapter House** — Bene Gesserit

Put **2 neutral defender troops** on each seat. These defenders belong to no player. They roll as defenders when attacked and use the seat's terrain defense.

### 5.3 Draft home bases

Each player needs a home base. The standard 37-hex map has four bases:

| Base | Start-of-round bonus | Primary faction | Secondary faction |
|---|---|---|---|
| **Mount Idaho** | 1 Water | Emperor | Bene Gesserit |
| **Arsunt** | 1 Solari | Spacing Guild | Fremen |
| **Broken Land** | 1 Spice | Fremen | Spacing Guild |
| **Rock Outcroppings** | 1 Troop | Bene Gesserit | Emperor |

**19-hex bases (2 players):**

| Base | Bonus | Primary | Secondary |
|---|---|---|---|
| **Mount Idaho** | 1 Spice | Emperor | Spacing Guild |
| **Broken Land** | 1 Spice | Fremen | Bene Gesserit |

**61-hex bases (5–6 players):**

| Base | Bonus | Primary | Secondary |
|---|---|---|---|
| **Mount Idaho** | 1 Water | Emperor | Bene Gesserit |
| **Arsunt** | 1 Solari | Emperor | Spacing Guild |
| **Red Wall** | 1 Troop | Spacing Guild | Emperor |
| **Broken Land** | 1 Spice | Spacing Guild | Fremen |
| **Habbanya Sietch** | 1 Water | Fremen | Bene Gesserit |
| **Rock Outcroppings** | 1 Solari | Bene Gesserit | Emperor |

The 61-hex map has **six bases but four factions**. The Emperor and the Spacing Guild each have two bases with primary access, while the Fremen and Bene Gesserit each have one. This is deliberate: the epic map is a crowded coalition war, not a clean four-corner symmetry.

Draft **one base per player**:

- **37-hex, 4 players:** all four bases are drafted; use player order 1-2-3-4.
- **37-hex, 3 players:** draft three bases in player order; the unused base becomes a neutral outpost.
- **61-hex, 6 players:** all six bases are drafted.
- **61-hex, 5 players:** draft five of the six bases; the unused base becomes a neutral outpost.
- **19-hex, 2 players:** use the two mirrored bases and assign one to each player at random or by agreement; no draft is needed.

For a balanced draft, draft in player order and rotate the first pick between games. For a quicker game, assign bases randomly; the bonuses are not perfectly symmetric, so use the draft for competitive play.

The **primary** and **secondary** factions are a guide to which blocs your base can reach easily. They do not restrict you. You can fight anywhere.

#### Unused bases in 3- and 5-player games

If a base is not drafted, it becomes a **neutral outpost**:

- Place **2 neutral defenders** on it. They use the base's terrain defense (+2).
- It is a capturable supply base.
- It does **not** count as a faction seat and gives **no seat ability**.
- It does **not** count for influence or dominance.
- It does **not** grant the printed home base bonus; that bonus belongs only to a drafted home base.
- Once captured, it supports troops and extends deployment like any captured base. While neutral, it has no support capacity.

Treat the neutral outpost as a neutral stronghold for combat: entering it does not start a battle by itself, and you must choose **Attack** there in the Secret commitment and defeat its 2 defenders to capture it. If you win, no other player's troops remain, and at least one of your own troops survives, claim it and use an outpost marker. It is not a faction seat, so no alliance token makes its defenders stand down.

This keeps the map's geography intact without leaving a player-sized hole.

### 5.4 Place starting forces

Each player takes:

- **3 troops** at their home base, with the rest of their 12 troop cubes in their supply;
- **1 control marker** in their home base region;
- **8–10 spare control markers** in their supply, or a written control sheet (you may control many regions; the base game's three policy-board markers are not enough on their own);
- **2+ outpost markers** (or spare markers) for captured bases;
- their leader, starting deck, and starting resources as normal for the base game.

Use separate markers for the map and for the base game's policy-board control spaces (Arrakeen, Carthag, and Imperial Basin), or use coins/cubes for the map. If markers are scarce, write region control on a tracking sheet; the marker is a memory aid, not a resource.

**Do not also place the base game's starting garrison troops.** The 3 troops at your home base replace them; the rest of your troops stay in your supply. Troops kept in a policy base after combat return to the conflict region; committed troops survive only if their owner had the highest committed count, and the rest are eliminated. Survivors can be committed again in a later round.

Your home base region starts controlled by you. It does not count as a faction region for dominance, but it does count as a supply base and supports troops.

### 5.5 Set up the policy board

Set up the policy board, Imperium row, conflict deck, intrigue deck, and starting player as normal for Dune: Imperium. Use the base game's starting resources and starting decks.

Do **not** change the base game's starting VP. Use the normal starting position for your player count. Dune: Ultimate adds VP sources at the end; it does not change the starting position.

### 5.6 Reveal the first conflict

Reveal the first conflict card and place the region flag on the region listed for that card in [20.2](#202-conflict-region-mapping). If the base game setup already revealed it, use that card. Every core conflict has a designed location; an expansion card not in the table uses the nearest thematic region.

The conflict region is now the focus of the round. Players may look at it before the first Command turn. This is intentional: the first round should already have a military objective.

### 5.7 Optional modules

If you are using House Objectives, War Events, or Battle Tactics, set them up now. For a first game, use none of them. The core expansion is already a lot to track.

### 5.8 First player

The first player is determined as normal for the base game. The first player marker does not move to the map; it stays on the policy board.

### 5.9 Setup checklist

- [ ] Map placed beside the policy board.
- [ ] Four faction seats have 2 neutral defenders each.
- [ ] Each player has a home base, 3 troops there, a control marker there, and enough spare control markers for claims.
- [ ] Unused bases, if any, are neutral outposts with 2 defenders.
- [ ] Policy board, Imperium row, conflict deck, and intrigue deck are set up.
- [ ] First conflict card is revealed and the region flag is placed.
- [ ] Each player has a secret-commitment dial or paper.
- [ ] Dice, spare markers, and player aids are within reach.

---

## 6. Round sequence

A Dune: Ultimate round has **five phases**. The old separate March phase is gone: its actions live inside the Command phase. Battleground battles resolve in the Secret commitment, and the conflict region is resolved in Combat as policy combat only.

| Phase | Name | What happens |
|---:|---|---|
| 1 | **Start** | Reveal the conflict, place the flag, collect region income, resolve start-of-round abilities |
| 2 | **Command** | Agents, Reveal turns, and Battleground actions, interleaved; players alternate until all pass |
| 3 | **Secret commitment** | Everyone secretly records one Battleground order and their conflict commitment, reveals simultaneously, then battles resolve only in attacked regions |
| 4 | **Combat** | Conflict-region troops move to policy bases, players commit to the conflict zone, and the base-game conflict resolves |
| 5 | **End of round** | Upkeep, desert water, hazards, influence caps, alliances, VP check, first player |

### Phase 1 — Start

1. **Reveal the conflict card.** In round 1, use the card revealed during setup. In later rounds, reveal the next conflict card and place the region flag on the region listed for that card in [20.2](#202-conflict-region-mapping). Every core conflict has a designed location; an expansion card not in the table uses the nearest thematic region.
2. **Reveal an optional War Event** if you are using that module.
3. **Determine blockades.** Count regions adjacent to your home base that contain at least one enemy player's troop. Each such region will reduce your total income this round by **1**, no matter how many enemy troops or enemy players are there. Neutral defenders and teammates do not blockade. These reductions are applied after you collect income in steps 4–5. If you have no Solari, Spice, or Water income to reduce, nothing happens.
4. **Collect region income.** Choose up to your map's income limit:

   - 19-hex: **2 regions**
   - 37-hex: **3 regions**
   - 61-hex: **4 regions**

   A region must be **controlled** to produce income. Enemy presence does **not** stop a controlled region from producing; control is a marker, not a troop count. You may choose fewer regions. You cannot collect from the same region twice. Home bases and captured neutral outposts produce no region income.
5. **Collect your home base bonus.** This is the bonus printed on your base: 1 Water, 1 Solari, 1 Spice, or 1 Troop. A troop bonus arrives at your home base. Then apply the blockade reductions from step 3 to your total income from steps 4–5. For each reduction, choose a Solari, Spice, or Water income you have at least 1 of and reduce it by 1. If you have none of those resources, the reduction is wasted. The reductions can be split among resources and include the home base bonus.
6. **Resolve start-of-round seat abilities.** If you control a faction seat, use its start-of-round ability. Examples: draw exactly 1 intrigue card at the Chapter House, gain 1 troop at your home base from the Imperial Basin, gain Water at Sietch Tabr.
7. **Resolve local recruitment.** For each of Carthag and Corrino Garrison you control, recruit 1 troop at that named region. This is a local levy and does not go to your home base. If the region is at its stack limit, the troop is not recruited; it stays in your supply.
8. **Resolve any other start-of-round effects** from cards, tech, or optional modules.

Income is collected **before** the Command phase. This lets you pay for deployments and marches in the same round. It also means a blockade hurts immediately.

### Phase 2 — Command

The Command phase replaces both the base game's agent phase and the old March phase. Starting with the first player and going clockwise, players take turns until every player has passed.

**On your turn you may do both of the following, in either order:**

- **One agent/reveal action:** place one agent and resolve its space, **or** take your Reveal turn (once per round).
- **Up to 2 military action points:** spend points on Battleground actions. March, deploy, orbital deploy, claim, fortify, special movement, and activated region specials each cost **1 point**. You can take two marches, or march and claim, or deploy and fortify, and so on.

You may skip either part. **2 points is a playtest dial, not a final number:** if the map feels slow, use 3; if turns drag, use 1. The per-round limits (one free march, one free claim) and stack limits still apply.

**Reveal timing.** You may take your Reveal turn at the end of any Command turn. After you reveal you may no longer place agents, but you may keep taking Command turns to spend military action points. You must reveal before you pass. Once you pass you are done for the round; the phase ends when every player has passed.

Dune: Ultimate changes how troops enter the map:

> **Whenever you gain troops, place them at your home base.**

This includes troops from the policy board, Imperium cards, intrigue cards, leader abilities, tech, conflict rewards, and start-of-round income. They reach the conflict region by marching, by deploying to a captured base and marching, or by orbital deployment, unless an effect explicitly places them in the conflict region (see below). If your supply is empty, you cannot gain more troops until some return.

**Deployment conversion (deliberate).** Dune: Ultimate replaces the base game's free combat-space deployment. Sending an Agent to a Combat space still resolves the space, and any troops it recruits arrive at your home base; you cannot use the space's deploy permission to send them straight to the Conflict. The only troops that enter the conflict region directly are those placed by an effect that explicitly names the conflict region (or another specific region) as its destination — including a base-game control bonus that explicitly says to deploy a troop to the Conflict — plus orbital deployment. A base-game effect that says only "deploy troops" recruits them at your home base. This is the expansion's main logistical change: the map, not the policy board, is the road to the front.

**Immediate deployment (reaction).** Once per turn, you may immediately deploy troops you just gained **at your home base**, at the normal deployment costs. This is a reaction, not a military action, so it does not spend an action point. For example, if you gain 2 troops from a space, you may pay 2 Solari to send both to a captured base, or 4 Spice to send both to the conflict region. You may use this reaction only once per turn, and only for troops gained during that turn.

**Acquired cards are playable now (deliberate timing change).** When you acquire a card during your Reveal, it does **not** go to your discard pile. Put it into your **revealed hand** face up, resolve its **Reveal** effect immediately, then keep it available for this round's combat. This is the one place where Dune: Ultimate deliberately changes base-game acquisition timing: a card bought on your Reveal can pay off the same round. A card without a Reveal effect still joins the revealed hand for its combat icons.

Influence gained during the Command phase is tracked normally. The influence cap is checked at the end of the round, not immediately.

#### Reveal turn

Take your Reveal turn when you choose to reveal, or at the latest when you pass. Reveal all cards remaining in your hand, resolve their Reveal effects, gain Persuasion, and acquire cards as normal, with the acquisition change above.

**Do not discard the revealed cards and do not finalize combat strength yet.** Keep the cards face up as your **revealed hand** until the end of Combat. A card spent in a Battleground battle is discarded; every other revealed card remains available for policy combat.

**Shared regions.** A region can contain troops from two players. This is a **shared** region: both players have presence, but only a control marker gives control. Shared regions do not fight automatically. A battle happens only where someone chooses **Attack** in the Secret commitment. No battle is fought during the Command phase.

### Phase 3 — Secret commitment

After every player has passed in the Command phase, the Secret commitment happens **once per round**. It replaces the old troop split: there is no Policy/Battleground allocation. The conflict region feeds policy combat, and every other region is Battleground.

- Each player secretly records one **Battleground order** on a dial, screen, or folded paper: **Attack [region]** (optionally with a final march of up to 3 troops into it), or **Hold**.
- Each player also secretly records a **conflict commitment** if they have troops in the conflict region: how many of those troops move to the **conflict zone**, and how many stay in the **policy base**. Record 0 if you have no troops there.
- Reveal all orders and commitments simultaneously.
- Resolve a battle **only in regions where at least one player chose Attack**. A region with two players' troops and no Attack order does not fight; it stays shared.
- Battle choices — the card, Combat Intrigue, leader battle ability, resource spend, and retreat — are also chosen in secret and revealed together before dice. Hire neutral is chosen publicly after that reveal. This is where the bluff lives.
- Resolve the Battleground battles first, then resolve the conflict-region commitment in Combat.

Troops in the **conflict region** do not fight a Battleground battle. They move to policy bases in Combat. Details are in [Secret commitment](#8-secret-commitment) and [Battleground battles](#9-battleground-battles).

A player who wins a battle may place a control marker for free if they have at least one of their own troops there, no other player has troops there, and no neutral defenders remain. Use a normal control marker on an ordinary region or faction seat, and an outpost marker on a non-seat base (an unused home base or a supply outpost). This does not use the normal claim limit. If the defender still has troops, the region stays shared and control does not change.

### Phase 4 — Combat

Combat is **policy combat only**. The Battleground battles already happened in the Secret commitment.

1. **Move to policy bases.** Every troop in the conflict region leaves the map and goes to its owner's **policy base**. Keep the counts separate by player.
2. **Commit to the conflict zone.** Use the commitment revealed in the Secret commitment. Each player places that many of their conflict-region troops in the **conflict zone**; the rest stay in the base.
3. **Resolve policy combat.** Committed troops add **2 strength per troop**. Resolve the base game conflict using the normal rules, with these changes:
   - Only committed troops add strength. Base troops and troops elsewhere on the map do not.
   - The player who **controls the conflict region** gets **+1 combat strength** if they committed at least one troop.
   - Use the **revealed hand** you kept from your Reveal turn. A card spent in a Battleground battle is gone; all other revealed cards add their combat icons to your policy strength as normal. Discard the revealed hand at the end of this phase.
   - A Combat Intrigue card used in a Battleground battle cannot be used again in policy combat.
   - All other base game combat rules apply: combat cards, Combat Intrigue, and conflict rewards. The Battleground leader battle ability is not used in policy combat; only the leader's normal printed ability applies.
   - **Base-game strength rule:** you must commit at least one troop to have nonzero troop strength. A player who commits 0 has 0 strength and cannot play Combat Intrigue; cards and Combat Intrigue cannot create strength from nothing.
4. **Resolve survival.** All troops kept in the policy base survive. Among the committed troops, only the player with the **highest committed count** keeps their committed troops; every other committed troop is eliminated and returns to its owner's supply. If two players tie for highest committed count, the player with the higher policy-combat rank keeps theirs; if still tied, the first player in turn order. Eliminated troops do not return.
5. **Return survivors.** Return every surviving troop to the conflict region. A player may now have presence there alongside another player.
6. **Resolve control.** The existing controller keeps control, even with no troops there; control is a marker, not a troop count. If the region had no controller and exactly one player has troops there after the return, that player may place a control marker for free. If two players have troops and no controller, the region stays uncontrolled and shared. If the region still has neutral defenders, see [10.7](#107-what-if-the-conflict-region-is-a-faction-seat).

The policy combat is the main source of conflict VP. The Battleground decides who holds the ground, which regions feed your influence and income, and who gets the conflict region's +1 strength.

### Phase 5 — End of round

1. **Pay army upkeep.** Total support = **3 × (your home base + each controlled captured base, including a controlled faction seat)**. If your troops on the map exceed support, divide the overage into sets of 3 (round up); for each set, pay **1 Spice** or remove **1 troop** of your choice.
2. **Pay desert water.** For each region with your troops and a water cost greater than 0, pay that much Water or lose **1 troop** in that region. The Sietch Tabr controller ignores this in any region with a water cost.
3. **Resolve end-of-round region hazards.** The Great Flat: after desert water, each player with troops there rolls 1d6. On 1–2, that player loses 1 troop unless they have Fremen support or spend 1 Water.
4. **Check influence caps.** For each faction, your influence cannot exceed **1 + controlled faction regions in that faction's bloc (+1 if you control its seat)**, maximum **4**. A controlled faction seat also counts as a controlled faction region. Reduce excess influence.
5. **Check alliances.** Resolve the alliance check in 11.3. The current holder keeps the token unless another player is the unique dominant player and also meets the influence and minimum-region requirements. If the token is unheld, the unique dominant player who meets those requirements takes it. A holder who loses the token loses its 1 VP.
6. **Check VP.** If any player has reached the target VP, do not start another round. Resolve the end-game bonuses in [13.3](#133-end-game-bonuses), then determine the winner in [13.1](#131-target-vp).
7. **Pass the first player token** as normal and begin the next round if the game did not end.

---

## 7. Battleground actions

**Command actions** are available during the **Command phase** and cost **military action points** (normally 2 per turn). **Battle actions** are available only during a battle in the **Secret commitment**. Neither kind is an agent placement. Command actions can be done in any order, subject to costs and limits.

### Action summary

| Action | When | Cost | Limit | Effect |
|---|---|---|---:|---|
| **March** | Command (1 AP) | Free, then 1 Spice each | 1 free + any paid | Move up to 3 troops 1 hex (2 hexes on epic) |
| **Deploy** | Command (1 AP) | 1 Solari per troop | Any | Home base → captured base |
| **Orbital deploy** | Command (1 AP) | 2 Spice per troop (1 with Spaceport; region discounts can reduce it, minimum 1) | Any | Home base → conflict region |
| **Claim** | Command (1 AP) | First free, then 1 Solari | 1 free per round | Place a control marker in a region with your troops, no other player's troops, and no neutral defenders |
| **Fortify** | Command (1 AP) | 1 Solari | 1 fortification per region | +1 defense die while its owner defends the region |
| **Raid** | Battle (Secret commitment), after winning the hit comparison as attacker | Free | Once per battle | Steal 1 resource of your choice instead of taking control; requires a surviving own troop; not neutral defenders |
| **Hire neutral** | Battle (Secret commitment), before dice | 1 Spice; requires 1 of your own troops in the battle, 2 influence, and not controlling the seat | Once per battle | Add 1 temporary neutral troop to a faction bloc battle |
| **Retreat** | Battle (Secret commitment), before cards | Free | Once per battle | Defender moves to an adjacent friendly/empty region |

### Command actions

#### March

- Move **up to 3 troops** from one region to an adjacent region.
- On the 61-hex epic map, a march may move **up to 2 hexes**. The troops must follow a connected path; they cannot jump.
- You may move fewer than 3 troops. You may leave troops behind.
- You may move into an empty region, a region with an enemy control marker, a region with enemy troops, or a region with neutral defenders.
- A region can hold troops from at most **two players** (or two teams; a team counts as one player for this limit). You may enter a region that already has one other player's troops, but not a region that already has two other players' troops. Neutral defenders count as one occupant, so a region with neutral defenders can hold only one player's troops until they are removed.
- Entering a region does not start a battle by itself. A battle happens only if someone chooses **Attack** there in the Secret commitment. **Exception:** neutral defenders in a faction seat stand down if you hold that faction's alliance token.
- You cannot move **through** a region containing enemy troops, or through a region controlled by another player unless that player permits it. The march stops there. You may always enter and stay. If the controller permits passage and no other player's troops are there, you may pass through.
- Troops that enter a region containing enemy troops or neutral defenders are **locked there until the Secret commitment**. Troops already in a shared region at the start of the Command phase are also locked. They cannot leave by a later march, special troop movement, or free march that round. A retreat in the battle can move defending troops out; no march or special movement can. You may still reinforce them.
- You cannot enter another player's home base.
- You cannot exceed the destination region's **maximum stack per player**. Excess troops stay behind or the march is not allowed.
- You may march out of a region with a control marker and leave the marker behind. The region remains controlled and becomes unprotected until an enemy claims it.

**Deep desert:** A player who does not control Sietch Tabr must pay **1 Water per troop per deep desert hex entered**. The Sietch Tabr controller ignores it.

#### Deploy

- Send any number of troops from your **home base** to any **captured base** you control.
- Cost: **1 Solari per troop**.
- The destination must be controlled by you. It may already contain one other player's troops; it cannot contain two other players' troops.
- The destination must have room under its stack limit; excess troops stay at your home base.
- Deployed troops may march later in the same Command phase.
- Deploying does not count as a march.

#### Orbital deploy

- Send any number of troops from your **home base** directly to the **conflict region**.
- Cost: **2 Spice per troop**, or **1 Spice per troop** if you control the **Spaceport**. Region specials such as Shipping Lanes and Heighliner Landing can also reduce this cost; the cost never drops below **1 Spice per troop**.
- The conflict region does not need to be controlled. You can orbital-drop into a region that already contains one other player's troops, but not into a region that already contains two other players' troops.
- The conflict region must have room under its stack limit; excess troops stay at your home base.
- Orbital deployment cannot target a region with a **pass** type (Wind Pass) or a region that explicitly blocks orbital deployment.
- Orbital deployment into a **deep desert** conflict region still requires the normal deep desert entry Water cost (1 Water per troop); the Spice cost is separate.
- Orbital deployment does not count as a march.
- Orbital deployment is the fast, expensive route. It is how you reinforce a conflict without walking across the map.

#### Claim

- Place a control marker in a region where you have at least **1 of your own troops**, **no other player's troops**, and **no neutral defenders**.
- If the region has an enemy control marker but no other player's troops and no neutral defenders, you may **liberate** it: remove the enemy marker and place yours. This is a claim, not a battle.
- Use a normal control marker on an ordinary region or faction seat. Use an **outpost marker** on a non-seat base (an unused home base or a supply outpost).
- Your **first claim each round is free**. Each additional claim costs **1 Solari**.
- You may claim a region you just marched into, if you have a claim available.
- You may claim your home base region only at setup; it is already controlled.
- The winner of a battle may place a marker **for free**, even if they have already used their free claim. This represents the blood price of conquest.
- You cannot claim a region that already contains another player's troops; you must defeat them, wait for them to leave, or win the conflict there.

#### Fortify

- Spend **1 Solari** to place a **fortification marker** in a region you control.
- A fortified region gives **its owner +1 defense die** while that player is the defender.
- Maximum **1 fortification per region**.
- The fortification belongs to the player who placed it. It does not help an enemy who defends the region against the fortification owner.
- The fortification remains until the region changes control (capture, claim, or liberation) or the fortification is removed. If another player's troops enter, the fortification still applies while its owner is the defender.
- You can fortify a controlled region even if another player's troops are there; the fortification helps only you when you defend.

### Battle actions

#### Raid

- When you win the **hit comparison as the attacker** and still have at least one of your **own** troops in the region, you may **raid instead of taking control**. This is allowed even if the defender still has troops; the region stays shared in that case.
- Steal **1 resource of your choice** (Solari, Spice, or Water) from among the resources the defender has. If the defender has none of those resources, no resource is stolen.
- The existing control marker remains. If the defender has no troops, the marker is unprotected; raiding does not remove it. If both sides still have troops, the region stays shared. Control does not change.
- You cannot both raid and claim the region. Raiding is an alternative to taking control.
- You cannot raid a home base or **neutral defenders**; neutral defenders have no resource pool.
- Raiding is useful when you want to hurt an opponent's economy without stretching your own supply line.

#### Hire neutral

- If you have at least one of your own troops in the battle, at least **2 influence** in a faction, and do **not** control that faction's seat, you may spend **1 Spice** to add **1 neutral faction troop** to a battle in that faction's bloc. The 2 influence is a **requirement, not a cost**; you do not spend it.
- The neutral troop fights on your side for that battle only, then is removed after the battle, even if it survives. It does not count against the region's stack limit.
- The hired troop **does not count for control or post-battle occupation**. If it is the only troop left on your side, you do not capture the region.
- Limit: once per battle.
- You cannot hire neutral troops in a battle against that faction's neutral defenders. Those defenders are already the faction's forces.
- This represents bribing local forces or calling in a favor. It is a way to contest a bloc without committing your own army.

#### Retreat

- At the start of the battle, before cards or other battle choices are committed, the **defender** may retreat.
- Move all defending troops to an adjacent **friendly region** or an **empty region**. Friendly and empty are defined in 9.10. The destination must be able to hold them (stack limit).
- Retreating into deep desert requires the normal Water entry cost unless the retreating player controls Sietch Tabr.
- **Exception:** Habbanya Ridge is a legal retreat destination even if another player's troops are there, provided you have at least one of your own troops there. Normal retreat timing and stack limits apply.
- Retreating cedes the defender's claim: remove the retreating defender's control marker. The attacker may claim the vacated region for free **if no other player's troops remain there and the attacker still has at least one of their own troops there**. Remove any remaining control marker and place the attacker's marker.
- The attacker cannot pursue in the same battle.
- If there is no legal retreat destination, the defender cannot retreat.
- The attacker cannot retreat before rolling. Once you attack, you fight.

### Harvest (not an action)

Region income is automatic in Phase 1 (Start). There is no separate harvest action. A region with a spice icon gives spice; a region with a water icon gives water; a region with a troop icon gives a troop at your home base.

### Stack limits

Each region has a maximum stack. The standard range is 3–5 troops **per player**. If a march or deployment would exceed the limit, the excess cannot enter. A retreat must fit entirely; if it cannot, it is not a legal destination. Neutral defenders are a separate defending force and do not count against a player's limit. Plan your staging regions accordingly.

Stack limits are the map's natural brake on doom stacks. A region with a max stack of 3 cannot hold an army of 8, no matter how much Spice you have.
---

## 8. Secret commitment

The Secret commitment is the once-per-round moment when every player reveals their military intent at the same time. It replaces the old troop split. There is no Policy/Battleground allocation: the **conflict region feeds policy combat**, and **every other region is Battleground**.

Battles are **attack-only**. Two players may share a region indefinitely; nothing fights unless someone chooses **Attack** there. This is how control and presence coexist without constant bloodshed.

### 8.1 Who takes part

Every player records one Battleground order, even if they have no troops. A battle involves only the region named in an Attack order. A player with troops in the conflict region does not fight a Battleground battle; those troops go to policy combat in the Combat phase.

A region can involve at most **two players** total (or two teams; a team counts as one player for this limit): its controller (if any) and at most one other player. If the controller has no troops, only one other player may have troops there. A third player cannot enter. **Neutral defenders count as one occupant**, so a region with neutral defenders can hold only one player's troops until the defenders are removed; this keeps every battle two-sided.

### 8.2 How to commit

1. Each player takes a dial, screen, or folded paper.
2. Secretly record one **Battleground order**:
   - **Attack [region]:** press the attack in a region where you have at least one own troop and there is at least one other player's troop or neutral defender. You may include a final march of up to 3 troops into that region, following normal march rules. If the region has only an enemy marker and no troops or neutral defenders, Attack resolves as a free liberation instead of a battle.
   - **Hold:** defend where you stand, or do nothing.
3. Secretly record your **conflict commitment**: if you have troops in the conflict region, write how many move to the **conflict zone** and how many stay in the **policy base**. Write 0 if you have no troops there.
4. For each battle you are in, secretly choose your battle spends: 1 card from your revealed hand, 1 Combat Intrigue, 1 leader battle ability, 1 resource, and whether to retreat. Hire neutral is chosen publicly after the reveal.
5. Reveal all orders, commitments, and battle spends simultaneously.

### 8.3 What the commitment means

| Situation | Result |
|---|---|
| A region has troops from two players, or troops and neutral defenders, and **no Attack order** | No battle. The region stays shared; control does not change |
| One player chose **Attack** in a region with another player's troops or neutral defenders | That player is the attacker; the other player (or the neutral defenders) defends |
| Both players in a shared region chose Attack | One battle. The player with the most troops there attacks; ties: the controller defends if they are one of the two, otherwise the first player in turn order attacks |
| The attacked region has only an enemy control marker | No dice; the attacker liberates it for free if they have at least one own troop |
| Only one player has troops and no neutral defenders | No battle; that player may claim the region normally |
| The region is the **conflict region** | No Battleground battle; troops go to policy combat |

You do not need to predict which regions will be shared; you only hide where you will press and what you will spend.

### 8.4 Timing

The commitment happens **after** every player has passed in the Command phase and **before** the Combat phase. You know:

- which conflict card is active;
- which region is the conflict region;
- where every player's troops are on the map;
- which regions are shared;
- who controls each region;
- what cards and resources you have.

You do **not** know your opponents' orders, conflict commitments, or battle spends. That is the bluff.

### 8.5 If only one player is in a region

If only one player has troops in a non-conflict region and there are no neutral defenders, there is no battle. That player may claim or liberate the region with a normal claim during the Command phase. If they did not, they may claim it for free at the end of the Secret commitment if they still have at least one own troop there and no other player has troops there.

If the region has no enemy troops but an enemy control marker, the occupying player may claim/liberate it during the Command phase or under the same free-claim rule. No dice are needed.

### 8.6 The conflict region feeds policy combat

Troops that enter the **conflict region** do not fight a Battleground battle. At the start of the Combat phase they move to their owner's **policy base**. The region can still be controlled:

- Claim it normally during the Command phase if you have at least one own troop there, no other player's troops, and no neutral defenders.
- Its controller gets **+1 policy strength** in the Combat phase if they commit at least one troop.
- If another player has troops there, the region can be shared; control stays with the marker holder.
- The conflict card's control reward is resolved after the conflict, using the normal claim requirements.

This is the key simplification of the expansion: you never split a troop between the conflict and the ground. A troop either goes to the conflict region (and then to policy combat) or stays in a Battleground region (and fights there).

### 8.7 Example

You and an opponent both have troops in two non-conflict regions, and you both have troops in the conflict region.

- In the **conflict region**, neither side fights a Battleground battle. Both players secretly commit some troops to the conflict zone and keep the rest in their policy base.
- In the first **non-conflict region**, you choose Attack; your opponent chooses Hold. You are the attacker, battle spends are revealed, dice are rolled, and control is resolved.
- In the second **non-conflict region**, both of you choose Hold. Nobody fights. The region stays shared and control does not change.
- In the Combat phase, only the committed conflict-region troops and the revealed hand matter for the policy conflict. After the conflict, base troops survive; only the highest committed count keeps its committed troops.

That is the shape of a round: fight only where you choose to press, then send the conflict-region troops to the political battle.

---

## 9. Battleground battles

Battleground battles use dice, Imperium cards, Combat Intrigue, leader abilities, terrain, and resources. They are resolved in the **Secret commitment**, before the policy combat. Only **attacked non-conflict regions** fight; the conflict region never hosts a Battleground battle, and its troops go to policy combat instead.

### 9.1 Battle sequence

For battle setup, the **controller** is the player whose control marker is in the region. A controller with no troops is still the controller, but has no battle force. If no control marker is present, there is no controller.

1. **Identify the battle.** Resolve only regions named in an **Attack** order. A region can involve at most two players: its controller (if any) and at most one other player. The attacker is the player who chose Attack. If both players in a shared region chose Attack, the one with the most troops there is the attacker (ties: the controller defends if they are one of the two; otherwise the first player in turn order attacks). The defender is the other player with troops, or the neutral defenders. If the region has only an enemy control marker, no dice are rolled: the attacker liberates it for free if they have at least one own troop.
2. **No multi-player battle.** Because a region can involve at most two players (or two teams), there are no bystanders. If a third player somehow has troops there, the position is illegal; return the excess to supply before the battle.
3. **Retreat or fight.** The defender may choose to retreat as part of their secret order; it is revealed with the other orders, before cards and other battle choices are applied (neutral defenders never retreat); see 9.10 for destinations, including the Habbanya Ridge exception and the deep desert entry cost. Retreating cedes the defender's claim: remove the retreating defender's control marker. If no other player's troops remain and the attacker still has at least one of their own troops there, the attacker may claim the region for free; remove any remaining control marker and place the attacker's marker.
4. **Commit cards.** Each side may discard **1 card from its revealed hand**. The card's combat strength adds dice (maximum 3).
5. **Use Combat Intrigue.** Each side may discard **1 Combat Intrigue card** to add 1 die or cancel 1 hit.
6. **Use a leader battle ability.** Each side may use its leader's battle ability once per battle.
7. **Spend one resource.** Each side may spend **one** of: 1 Spice for +1 die, 1 Water to cancel 1 hit, or 1 Solari to reroll 1 die.
8. **Hire neutral troops (optional).** If you meet the requirements in [Hire neutral](#hire-neutral), you may spend 1 Spice to add 1 neutral faction troop to your side. This is in addition to the resource spend in step 7, is public, and does not count for control.

   **Simultaneous choices.** Steps 4–7 are chosen in secret and revealed together before rolling. Hire neutral (step 8) happens after that reveal. A leader ability that triggers after the roll (such as Paul's *Prescience*, Gurney's reroll, Helena's reroll, or Countess Ariana's hit cancellation) is used at that time.

9. **Apply terrain.** Add the defender's terrain defense and any battle specials that apply to the defender. Add fortification only if the defender is the player who placed it.
10. **Roll simultaneously.** Roll all dice and apply the dice chart.
11. **Resolve rerolls, cancel shields, apply hit cancellation, compare hits, and remove casualties.** Resolve post-roll rerolls first (attacker, then defender; each die can be rerolled only once). Shields cancel first. After shields, apply any effects that cancel hits (Water, Combat Intrigue, Countess Ariana, or the Emperor alliance ability's cancel option). Then compare hits and remove casualties.
12. **Resolve control.** Follow the control rules in [section 9.9](#99-resolution). If both sides keep troops, the region stays shared and control does not change.

**Neutral defenders.** Neutral defenders are not a player. They never commit troops, use cards, Combat Intrigue, leader abilities, or resources. They defend with their remaining troops and the region's terrain. When a neutral seat or outpost is attacked, the neutral defenders are the defender and the player who attacked is the attacker, **unless the region is a faction seat and the attacker holds that faction's alliance token**. In that case the defenders stand down and are removed. Stand-down happens as soon as the token holder enters the seat, not only at battle resolution; remove the defenders then, and the token holder may claim the seat normally during that Command phase. If no other player has troops there, the attacker may claim it normally. If the neutral defenders are eliminated, the attacker controls only if the attacker still has at least one **own** troop and no other player has troops there. If both sides are eliminated, the region remains uncontrolled (or keeps its existing marker, unprotected). If you gain the token while your troops are already in the seat, the defenders stand down at the start of the next round's Command phase; you may claim the seat then if no other player's troops remain.

### 9.2 Dice chart

| Die result | Result |
|---:|---|
| 1–3 | Blank |
| 4 | 1 hit |
| 5 | 1 hit + 1 shield (cancels 1 enemy hit) |
| 6 | 2 hits |

Roll all dice at once. Shields cancel enemy hits **after** all dice are rolled. A shield does not generate a hit; it only cancels one.

### 9.3 Dice pool

| Source | Dice | Limit |
|---|---:|---|
| Troops in the battle | 1 per troop | Max 5 |
| Imperium card combat icons | 1 per icon | Max 3 |
| Leader battle ability | Varies | Once per battle |
| Terrain (defender) | Defense bonus | Once |
| Fortification | +1 | Max 1 per region; only when its owner defends |
| Resource spend | +1 die / cancel 1 hit / reroll 1 | Once per battle |
| Combat Intrigue | +1 die or cancel 1 hit | Once per battle |
| Hired neutral | +1 die | Once per battle; only while you have fewer than 5 own troops and are under the 8-die cap |
| **Total** | | **Max 8 dice** |

The cap is 8 dice. If you have 5 troops, 3 card icons, a +1 leader ability, and a +1 resource, you cap at 8. Extra modifiers beyond 8 are lost; choose the best combination.

**Terrain defense is read once.** The `Def` value in the region appendix is the terrain's defense dice. A special rule that restates that value (for example, ridge cover, pass, sink, sietch, craggy, fortress, or Shield Wall) is a reminder, not an additional modifier. Only a source that explicitly says it is additional, such as a fortification, card, leader, or resource, adds more dice. Shield Wall's printed +2 is its existing defense; do not add a second +2.

**Who fights.** In a Battleground battle, every troop on each side fights; there is no reserve. Only a side with at least one troop in the battle can use cards, Combat Intrigue, leader abilities, or resources. A hired neutral troop (see [Hire neutral](#hire-neutral)) is a troop on your side: it adds 1 die while you have fewer than 5 own troops in the battle (and you are under the 8-die cap), can absorb losses, does not count against the region's stack limit, and does not count for control. Remove it after the battle.

### 9.4 Card use

- You **may** discard **1 card from your revealed hand**. Playing a card is optional; save it for policy combat if it is more valuable there.
- In this expansion, a card's **combat icons** are its printed **combat strength** (the crossed-swords value). Each point adds **1 die**, to a maximum of **3 dice**.
- A card with no combat icons adds no dice. If it has a Battle keyword, apply that text; otherwise there is no benefit.
- The card is discarded after the battle. It cannot be used in policy combat this round.
- If you have a card with a **Battle** keyword from an optional module, apply its text. The core game uses combat icons only.

### 9.5 Combat Intrigue use

- Discard **1 Combat Intrigue card** to either add **1 die** or cancel **1 enemy hit**.
- Only cards of the **Combat Intrigue** type can be spent this way. Plot and other non-combat intrigue cards cannot be used as a battle spend.
- This is a Battleground abstraction: ignore the Combat Intrigue card's printed text for this battle. It is a generic combat spend.
- This is in addition to the Imperium card.
- The Combat Intrigue card is spent; it cannot be used in policy combat.
- You cannot use Combat Intrigue in a Battleground battle if you have no troops in that battle; there is no side to support. If you have at least one of your own troops in the battle, you may use one Combat Intrigue card.

### 9.6 Resource spend

Once per battle, choose **one**:

- **1 Spice:** +1 die.
- **1 Water:** cancel 1 enemy hit.
- **1 Solari:** reroll 1 of your dice.

You cannot spend all three in the same battle. The choice matters: Spice is offense, Water is defense, Solari is luck. A Solari reroll is committed before the roll but resolved after it: choose the die to reroll once you see the result.

### 9.7 Terrain

| Terrain | Effect |
|---|---|
| **Defense bonus +1** | Defender rolls +1 die |
| **Defense bonus +2** | Defender rolls +2 dice |
| **Defense bonus −1** | Defender rolls −1 die (minimum 0) |
| **Fortified** | Its owner gains +1 die while defending (max 1 fortification per region) |
| **Deep desert** | No defense bonus. Entry and upkeep cost Water; see 12.5 |
| **Pass** | Blocks orbital deployment; defender +1 die |
| **Shield Wall** | Defender +2 dice; attacker may spend 2 Spice to ignore. This terrain cost is separate from the one-resource battle spend |
| **The Sink** | Defender −1 die (already in the type) |
| **Home base** | Cannot be attacked; blockade only |

Terrain defense is applied to the defender only. All terrain modifiers are applied before the 8-dice cap. Fortification belongs to the player who placed it: it adds its die only when that player is the defender, not when an enemy defends the region against them. Remove the fortification when the region changes control (capture, claim, or liberation).

### 9.8 Leader battle abilities

Each leader has a **battle ability** for Battleground battles. It can be used **once per battle**. In a Battleground battle, use the battle ability **instead of** the leader's printed base-game ability; do not use both. The printed base-game ability remains available on the policy board and in policy combat, as described in 10.4.

| Leader | Battle ability |
|---|---|
| **Paul Atreides** | *Prescience:* after dice are rolled, reroll one of your dice or force one enemy die to be rerolled. |
| **Lady Jessica** | *The Voice:* before dice are rolled, choose one enemy troop; that troop does not roll (remove one enemy die). |
| **Duke Leto Atreides** | *Tactical Command:* add 2 dice when defending. |
| **Baron Vladimir Harkonnen** | *Ruthless:* before rolling, remove 1 of your own troops to add 2 dice (you must have at least 2 troops in the battle). |
| **Glossu Rabban** | *Brutality:* add 2 dice when attacking; if you lose the battle, lose 1 additional troop. |
| **Gurney Halleck** | *Warlord:* add 1 die before rolling; after rolling, reroll one of your dice. |
| **Helena Richese** | *Technocrat:* reroll up to 2 of your dice. |
| **Countess Ariana Thorvald** | *Political Operative:* cancel 1 enemy hit; if you win and the region belongs to a faction, gain 1 influence in that faction. |

**Using an expansion leader:** give them a battle ability tied to their printed theme. A simple default is "once per battle, add 1 die or cancel 1 hit." Unique abilities are better, but the default keeps expansion leaders playable.

### 9.9 Resolution

Player troops removed as casualties return to their owner's supply, as in the base game. After casualties are removed, return any surviving hired neutral troops to the neutral supply (or box); they never remain on the map. For the control checks below, only your own troops count.

**Choosing losses.** The owning player chooses which of their troops are removed. A hired neutral counts as one of that side's troops for losses and can be chosen to absorb one; it is removed after the battle even if it survives.

1. Roll all dice.
2. **Resolve rerolls.** Resolve any post-roll rerolls (Solari, Paul Atreides, Gurney Halleck, Helena Richese, and the Bene Gesserit alliance's *The Voice*) before counting hits. The attacker resolves all rerolls first, then the defender. A die can be rerolled only once.
3. Count hits and shields.
4. Cancel one enemy hit per shield. Then apply any effects that cancel hits (Water, Combat Intrigue, Countess Ariana, or the Emperor alliance ability's cancel option).
5. Compare remaining hits.
6. **Loser removes troops equal to the difference, minimum 1.**
7. **Winner removes 1 troop.**
8. **Ties:** the defender wins; both sides remove 1 troop.
9. If the loser has fewer troops than the losses, remove all of them.
10. If **both sides have no troops left**, no one captures. Any existing control marker remains in place, unprotected. If there is no marker, the region is uncontrolled.
11. Otherwise, if the defender has no troops left, the attacker **captures** the region if the attacker still has at least one **own** troop and no other player has troops there and no neutral defenders remain: remove any existing control marker, then place the attacker's marker. If neutral defenders remain, the attacker does not capture.
12. Otherwise, if the attacker has no troops left:
    - If the defender is neutral and has at least one surviving troop, the region remains neutral with its surviving defenders and no player marker.
    - If the defender is a player with at least one **own** troop and no other player has troops there, the defender **retains or captures** the region: remove any existing control marker, then place or keep the defender's marker.
    - If the defender is a controller who still has a marker, that marker remains.
13. Otherwise, both sides still have troops. The region stays **shared**. Control does not change. The attacker may choose to raid.

A capture under step 11 or 12 is a battle reward. It is free and does not use the normal claim limit.

**Raid instead of control.** If the attacker won the hit comparison and still has at least one **own** troop in the region, they may choose to **raid** instead of capturing (see [Raid](#raid)). A raid steals 1 resource of the attacker's choice from among the resources the defender has. It cannot target neutral defenders. The attacker does not place a marker, and any existing control marker remains in place. If the defender still has troops there, the region stays shared. If only the attacker's own troops remain and no marker remains, the region is uncontrolled and may be claimed later; if another player's marker remains, that player still controls it. A player cannot raid and capture in the same battle.

**Important:** A battle can be indecisive. If the attacker wins the hit comparison but the defender still has troops, the attacker does not control the region. The defender's marker remains in place. The attacker must win again, force a retreat, or wait for the defender to leave.

### 9.10 Retreat

The defender may retreat as part of their secret order, **before** cards and other battle choices are revealed. Neutral defenders never retreat:

- Move all of the defender's own troops to an adjacent **friendly region** or an **empty region**. A **friendly region** is one you control with no other player's troops or neutral defenders, or one that contains only your own troops and no other player's marker. **Empty** means no troops and no control marker. A region with another player's troops, neutral defenders, or another player's marker is not friendly.
- Hired neutral troops are removed after the battle; they do not retreat and are not part of the moving stack.
- **Exception:** an adjacent **Habbanya Ridge** is a legal retreat destination even if another player's troops are there, provided you have at least one of your own troops there. Normal retreat timing and stack limits apply.
- Retreating into deep desert requires the normal Water entry cost unless the retreating player controls Sietch Tabr.
- The destination must have room under its stack limit, and you must be able to pay any entry cost.
- Retreating cedes the defender's claim: remove the retreating defender's control marker, even if another player's troops remain. If no other player's troops remain and the attacker still has at least one of their own troops there, the attacker may claim the region for free; remove any remaining control marker and place the attacker's marker.
- The attacker cannot pursue in the same battle.
- If no legal destination exists, the defender must fight.

Retreating is not cowardice; it preserves troops for the next round. Retreating troops do not join this round's policy combat; only troops in the conflict region count. A defender who is outnumbered should strongly consider it.

### 9.11 Battle example

**Attacker:** Gurney Halleck, 4 troops, 1 Imperium card with 2 combat icons, 1 Spice spent for +1 die. Gurney's *Warlord* ability adds another die. Total: 4 + 2 + 1 + 1 = 8 dice.

**Defender:** Baron Harkonnen, 3 troops, fortified region (+1 die), terrain +1 die. The defender chooses not to play an Imperium card, saving it for policy combat, so the card contributes 0 dice. Total: 3 + 1 + 1 = 5 dice. The Baron uses *Ruthless*: removes 1 of his own troops (now 2 troops) to add 2 dice. His pool is now 2 + 1 + 1 + 2 = 6 dice. (He chose to sacrifice a troop for dice.)

**Rolls:**

- Attacker: 6, 5, 5, 4, 2, 2, 1, 1 → 2 + 1 + 1 + 1 + 0 + 0 + 0 + 0 = **5 hits**, plus **2 shields**.
- Defender: 6, 5, 4, 4, 2, 1 → 2 + 1 + 1 + 1 + 0 + 0 = **5 hits**, plus **1 shield**.

Cancel shields: attacker's 2 shields cancel 2 defender hits (defender 5 → 3). Defender's 1 shield cancels 1 attacker hit (attacker 5 → 4). Attacker wins by 1.

- Defender: 3 troops, sacrifices 1 to *Ruthless* (2 left), then loses 1 to the battle (1 left). The region stays shared.
- Attacker: loses 1 troop (3 left).

The attacker won the exchange but did not take the region. Next round, the defender may reinforce, retreat, or choose not to attack; the attacker must attack again to finish the job. This is a good example of why stack size and follow-up matter.

### 9.12 Low-luck variant

For players who prefer deterministic combat:

- Each troop = **1 hit**.
- Each **2 combat icons** = **1 hit** (round down).
- Dice modifiers from terrain, fortification, and leaders become hit modifiers of the same size (+1 die = +1 hit, −1 die = −1 hit).
- A reroll ability instead adds **1 hit** or cancels **1 enemy hit** (choose when used).
- **Resource spend:** 1 Spice adds 1 hit; 1 Water cancels 1 enemy hit; 1 Solari adds 1 hit (there is no die to reroll).
- **Combat Intrigue:** add 1 hit or cancel 1 enemy hit.
- **The 8-dice cap becomes an 8-hit cap.** Apply it after all modifiers.
- Compare totals. The loser loses the difference in troops (minimum 1). The winner loses 1 troop. Defender wins ties.
- No dice are rolled.

This variant is faster and more strategic, but it removes the drama of a lucky shield. Use it for competitive playtesting.

### 9.13 Battle limits

- **Only attacked regions fight.** A shared region with no Attack order does not fight, even if two players have troops there.
- **The conflict region never fights a Battleground battle.** Its troops go to policy combat in the Combat phase.
- A region can be the target of only **one battle** per round. If both players in a shared region attack, it is still one battle.
- You cannot attack in a region where you have no troops.
- You cannot fight a player who has no troops there. If the region has only an enemy control marker, claim/liberate it instead.
- If you have troops in a region with an enemy control marker but no enemy troops or neutral defenders, you can claim/liberate it without a battle.
- A region can involve at most **two players**. A third player cannot enter or attack there.

---

## 10. Policy combat

The policy combat is the normal Dune: Imperium conflict. Dune: Ultimate changes where your troops come from and what control is worth.

### 10.1 What changes

| Normal rule | Dune: Ultimate rule |
|---|---|
| Troops are deployed from your garrison to the Conflict | Troops must march, deploy to a captured base, or orbital-deploy to the conflict region; base-game Combat-space deployment is replaced (see Phase 2) |
| Every troop in the Conflict adds 2 strength | Only troops committed from the conflict region add 2 strength; base troops and troops elsewhere do not |
| Troops in the Conflict return to your supply after combat | Base troops survive; only the highest committed count keeps its committed troops |
| Control of the conflict region is irrelevant | Controller gets **+1 combat strength** if they commit at least one troop |
| Cards and Combat Intrigue are used normally | Cards/Combat Intrigue used in a Battleground battle are unavailable |
| At least one troop in the Conflict is needed for any strength | At least one committed troop is needed for any troop strength |

### 10.2 Sending troops to the conflict

- During the Command phase, move troops into the conflict region by march, by deploy to a captured base and then march, or by orbital deployment.
- In the Secret commitment, record how many of your conflict-region troops move to the **conflict zone** and how many stay in your **policy base**.
- At the start of the Combat phase, every troop in the conflict region leaves the map and goes to its owner's policy base. Place the committed number in the conflict zone; the rest remain in the base.
- Committed troops add **2 strength per troop** (plus any card/leader modifiers). Base troops add nothing.
- After the policy combat, all base troops survive. Among committed troops, only the player with the **highest committed count** keeps theirs; every other committed troop is eliminated and returns to supply. On a tie for highest committed count, the player with the higher policy-combat rank keeps theirs; if still tied, the first player in turn order. Survivors return to the conflict region.
- There is no separate **Policy** allocation at movement: being in the conflict region puts you in line for the commitment. Troops in any other region do not add strength to the policy combat.

### 10.3 Conflict region bonus

- At the start of the Combat phase, determine who controls the conflict region.
- If you control it and commit at least one troop, you get **+1 combat strength** in the policy combat.
- If the region is shared, the controller still gets the bonus; presence does not suppress control.
- If you have no control marker, you do not get the bonus even if you have troops there.
- If the conflict region is **Arrakeen**, its controller also gets Arrakeen's **+1 combat strength in policy combat**; this stacks with the +1 for controlling the conflict region.
- The bonus is applied before comparing strength.

### 10.4 Cards and Combat Intrigue

- You may play combat cards and Combat Intrigue as normal, but only if you committed at least one troop to the conflict zone. With 0 committed troops you have 0 troop strength, cannot play Combat Intrigue, and cannot win the conflict with cards alone.
- A card used in the Battleground battle was discarded and cannot be used.
- A Combat Intrigue card used in the Battleground battle was discarded and cannot be used.
- You may use a **different** card and a **different** Combat Intrigue card in policy combat.
- Leader abilities: the leader's **normal** ability can be used as printed. Its **battle ability** is only for Battleground battles; it is not a policy combat ability.

### 10.5 Conflict rewards

Resolve the conflict card's rewards normally:

- The highest-strength player gains the top reward and the second-highest gains the second reward. In a 4-, 5-, or 6-player game, the third-highest also gains the third reward; in a 2- or 3-player game there is no third reward. A player with 0 strength receives nothing. In a 5–6 player crowded-council game, use the same top/second/third structure as a 4-player game; the fourth-highest and lower players receive nothing. Use the base game's tie rules.
- **Control rewards.** Resolve a control reward **after** the conflict survivors return. If the card grants control of its named region, treat it as a **free claim** of this round's **conflict region**; it does not use your normal claim limit. You must still have at least one own troop there, no other player's troops, and no neutral defenders. If you do not meet those requirements, the control portion does nothing; the card's other rewards still apply. **Deliberate conversion:** in Dune: Ultimate, political control still requires ground, so a base-game control reward becomes a free claim rather than an unconditional marker.
- **Influence rewards in a bloc conflict.** If the conflict region belongs to a faction bloc, any reward that lets the winner choose a faction is locked to that bloc's faction. For example, a Fremen-region conflict that awards "1 influence with any faction" must give Fremen influence. Neutral conflicts keep a free choice.
- The first player token is not a conflict reward; it passes at the end of the round as normal (Phase 5).
- The Spice Must Flow **Reserve** card is acquired from the Reserve as normal; it is not a Battleground battle reward. Each copy in your deck is worth 1 VP under the base card's rules. If a base-game conflict card awards one, take it from the Reserve as that card says.
- Influence rewards are tracked normally, subject to the end-of-round cap.

### 10.6 What if no one has troops in the conflict region?

Policy combat still happens, but no player has a troop there, so every player commits **0** and has **0 strength**. No one can play Combat Intrigue or win the conflict with cards alone, and no conflict rewards are awarded. The region bonus has no effect because no one has strength to increase.

### 10.7 What if the conflict region is a faction seat?

The seat is still **policy-only**; no Battleground battle is fought there. Claim it normally during the Command phase if you have at least one own troop there, no other player's troops, and no neutral defenders. Its controller gains the seat ability and +1 influence cap as usual; start-of-round abilities begin next round, and the cap bonus applies at this round's influence-cap check.

If the seat still has neutral defenders at the end of policy combat, the **winner of the conflict** may remove them and claim the seat for free if they have at least one own troop there and no other player's troops. This is the one way a policy victory can clear a seat garrison. If the conflict winner is not present in the seat, the defenders remain and the seat stays neutral.

### 10.8 What if the conflict card's reward includes troops?

Troops gained from the conflict reward arrive at your **home base**, not the conflict region, unless the reward explicitly says to place or deploy them in a specific region. You may deploy them in a later Command phase.

### 10.9 What if the conflict card's reward includes deployment?

Some cards or effects may say "deploy troops." Under the deployment conversion in Phase 2 (Command), if the effect explicitly names the conflict region (or another specific region) as its destination, place them there. If it says only "deploy troops" or "deploy 2 troops" without a destination, recruit them at your home base; base-game Combat-space deployment is replaced and does not send troops directly to the Conflict. You may move the troops later at the normal deployment costs. This is deliberate.

---

## 11. Influence, seats, and alliances

Influence is the political scoreboard. Dune: Ultimate makes it territorial.

### 11.1 Influence cap

At the end of each round, your influence in a faction cannot exceed:

> **1 + controlled faction regions in that faction's bloc (+1 if you control its seat), maximum 4.**

A controlled **faction seat** counts as a controlled region **and** grants **+1** to the cap in that faction (still maximum 4).

Examples for the 37-hex map (5 regions per bloc):

| You control | Cap |
|---|---:|
| 0 regions | 1 |
| 1 region | 2 |
| 2 regions | 3 |
| 3 regions | 4 |
| Seat only | 3 |
| Seat + 1 region | 4 |
| Seat + 2 regions | 4 (cap) |
| 3 regions without seat | 4 |

If your influence is above the cap, reduce it to the cap. This does **not** by itself remove an alliance token (see 11.5), but it can drop you below 2 influence, which costs you the base game's 2-influence VP. The cap is checked **after** the end-of-round influence gains, so a late influence gain can be lost if you do not hold enough ground.

### 11.2 Dominance

You **dominate** a faction's bloc if you control more **faction** regions in that bloc than any other player. Neutral regions never count.

- A faction seat counts as a region.
- An uncontrolled region counts for no one, even if you have troops there.
- A region with your marker but no troops still counts, even if another player has troops there.
- Ties mean **no one** dominates.
- Regions outside the faction's bloc (Arrakeen, home bases, deep desert) and **neutral regions** do not count, even if you control them. Only regions belonging to that faction count. An uncontrolled faction region in the bloc counts for no one.
- Other factions' regions do not count.

Dominance is checked at the end of the round, after the influence cap is applied.

### 11.3 Alliance requirements

| Map | Influence | Dominance | Minimum controlled faction regions in that bloc |
|---|---:|---|---:|
| **19-hex Tight** | 3 | Yes | 2 |
| **37-hex Standard** | 4 | Yes | 3 |
| **61-hex Epic** | 4 | Yes | 4 |

At the end of the round, apply the influence cap in 11.1 first. A player who meets the requirements is eligible to take the token. The minimum-region requirement means controlled **faction** regions in that faction's bloc (a faction seat counts; neutral regions never count). The current holder keeps it unless another player becomes the **unique dominant player** and also meets the influence and minimum-region requirements. If the token is unheld, the unique dominant player who meets those requirements takes it. **Because dominance is unique, at most one player can normally qualify in a faction; if no one dominates, an unheld token stays unheld.**

If an effect or variant makes more than one player eligible, resolve the contest in this order: the eligible player with the **highest influence**; then the one with the **most controlled regions** in the bloc; then the current holder if still eligible; otherwise no one takes it this round.

**Base game replacement:** the printed base game rule that grants an alliance token and its 4-influence bonus is **replaced** by these requirements and by the alliance abilities in 11.8. Do not take the base game alliance token or its 4-influence bonus just because you reach 4 influence. The base game's 2-influence VP still applies, including its normal loss if influence drops below 2.

### 11.4 What an alliance gives you

- The faction's **alliance ability**.
- **1 VP** while you hold the token.
- A political stake that opponents must challenge by becoming the unique dominant player and meeting the influence and minimum-region requirements.

The alliance token does **not** give you the faction seat ability. The seat and the alliance are separate:

- **Seat:** military control of the faction's home region; gives the seat ability and +1 influence cap.
- **Alliance:** political control of the faction; gives the alliance ability and 1 VP.

You can hold the seat without the alliance, the alliance without the seat, or both. Holding both is powerful but requires defending both a region and a political position.

### 11.5 Losing an alliance

At the end of any round, you **keep** the token unless another player becomes the **unique dominant player** in that bloc and also meets the influence and minimum-region requirements. If that happens, the token passes immediately, and you lose:

- the alliance ability;
- the token's **1 VP**.

Influence alone does not take the token from a holder who is still the unique dominant player. You also do not lose the token merely because your influence falls below the threshold, as long as no rival becomes the unique dominant claimant who also meets the requirements. This makes an alliance sticky until a rival can actually take it.

You also lose the base game's **2-influence VP in that faction** if the cap or any other effect drops your influence below 2. That VP is not permanent; it is tied to your current influence in that faction. Only the alliance token's VP is conditional on the token itself.

If the token is taken, the new holder gains the alliance ability and its 1 VP; whether the ability can be used at that moment depends on its timing. If the token is unheld, the unique dominant player who meets the requirements takes it in the same end-of-round check; if no one qualifies, it stays neutral until someone does.

### 11.6 Multiple alliances

You can hold more than one alliance token. There is no hard limit, but the influence caps and the need to defend multiple blocs make it difficult. A player with two alliances is a threat; expect the table to coordinate against them.

### 11.7 Seat abilities

These abilities are active while you control the seat. They do not require the alliance.

| Faction | Seat | Seat ability |
|---|---|---|
| **Emperor** | Imperial Basin | *Sardaukar Garrison:* at the start of each round, gain 1 troop at your home base. |
| **Spacing Guild** | Spaceport | *Orbital Hub:* orbital deployment costs 1 less Spice per troop; once per round, during your Command phase, spend 1 military action point to move 1 troop between two controlled bases. This does not count as a march. |
| **Fremen** | Sietch Tabr | *Water Discipline:* gain 1 Water at the start of each round; your troops ignore region water costs and deep desert entry costs. |
| **Bene Gesserit** | Chapter House | *Chapter House:* draw 1 intrigue card at the start of each round. |

### 11.8 Alliance abilities

These abilities are active while you hold the alliance token. They do not require the seat.

| Faction | Alliance ability |
|---|---|
| **Emperor** | *Sardaukar:* once per battle, add 1 hit or cancel 1 enemy hit. This is separate from the optional Sardaukar keyword in 15.3. |
| **Spacing Guild** | *Heighliner:* once per round, during your Command phase, spend 1 military action point to move up to 2 troops between any two controlled bases. This does not count as a march. |
| **Fremen** | *Desert Power:* your troops gain +1 die in desert battles; once per game, during your Command phase, spend 1 military action point to ride a worm and move a stack up to 3 hexes through deep desert. This does not count as a march. The ride ignores deep desert entry costs for that move, but it does not grant ongoing water immunity. It cannot start in a region with another player's troops, cannot pass through enemy troops or neutral defenders, and must end in a legal region with room under its stack limit. |
| **Bene Gesserit** | *The Voice:* once per battle, force an enemy die to be rerolled; once per round, after the conflict card is revealed, look at the next conflict card. |

Unless stated otherwise, alliance abilities apply to **Battleground battles**, map movement, and political intelligence, never to policy combat. The Emperor's Sardaukar hit, the Bene Gesserit Voice reroll, and the Fremen Desert Power battle bonus are Battleground battle abilities. The Guild's Heighliner, the Fremen's worm ride, and the Bene Gesserit conflict peek are map or political abilities, not policy combat strength. Alliance and other teleport-style special troop movements must end in a legal region with room under its stack limit; they cannot enter a region containing enemy troops or neutral defenders, and they cannot move troops out of a region that contains another player's troops. A free march granted by an effect, such as Arrakeen Outskirts, follows normal march rules and may enter a region with enemy troops or neutral defenders, but it still cannot move troops out of a region that contains another player's troops. Commitment to Policy is not movement; it may still remove those troops from the map.

### 11.9 Influence strategy

Influence is not a passive track. It is a claim on territory:

- If you want a faction's alliance, you need **ground in that bloc**.
- If you want to deny an opponent's alliance, take their regions or sit in them to threaten the next battle.
- A faction seat is the fastest way to raise your cap, but it is also a target.
- The influence cap means you cannot bank influence indefinitely. You must keep territory to keep politics.
- The 2-influence VP lasts only while you keep at least 2 influence; the alliance token is also conditional. Do not assume either is safe just because you reached it once.

### 11.10 Hard mode (optional)

The default cap is a **soft cap**: 1 + controlled faction regions in the faction's bloc, plus 1 if you control its seat, maximum 4; neutral regions never count. It keeps the policy board's influence spaces useful even when you hold little territory.

If you want the original, harsher political game, use **hard mode**:

> To raise your influence in a faction to level **N**, you must control at least **N** regions in that faction.

This makes influence much more territorial and slows alliances dramatically. On the 19-hex map, hard mode effectively caps influence at 3, because each bloc has only 3 regions; the 3-influence alliance is still reachable. Use it only with experienced players who want a longer, more punishing game.
---

## 12. Economy and upkeep

Dune: Ultimate adds a second economy to Dune: Imperium. You still need Solari, Spice, Water, and cards, but now you also need to feed and supply an army.

### 12.1 Region income

At the start of each round, choose up to your income limit:

- **19-hex:** 2 regions
- **37-hex:** 3 regions
- **61-hex:** 4 regions

Each chosen region must be **controlled**. Enemy presence does not stop a controlled region from producing income. Collect its income:

- **Solari** goes to your Solari pool.
- **Spice** goes to your Spice pool.
- **Water** goes to your Water pool.
- **Troop** is placed at your **home base**.
- **Intrigue** means draw 1 intrigue card.
- **Influence** means gain influence on the faction track, subject to the end-of-round cap.

You may choose fewer regions. You cannot choose the same region twice. A region with a control marker but no troops still produces income, even if another player has troops there. Home bases and captured neutral outposts produce no region income.

### 12.2 Home base bonus

At the start of each round, gain your home base's bonus:

| Base | Bonus |
|---|---|
| Mount Idaho | 1 Water (1 Spice on the 19-hex map) |
| Arsunt | 1 Solari |
| Broken Land | 1 Spice |
| Rock Outcroppings | 1 Troop (1 Solari on the 61-hex map) |
| Red Wall | 1 Troop (61-hex map only) |
| Habbanya Sietch | 1 Water (61-hex map only) |

On the **19-hex map**, Mount Idaho and Broken Land both give **1 Spice** instead of the values above. The 19-hex bases are mirrored for the duel.

The bonus is your home base's only yield; home bases produce no region income. It is not affected by the conflict region or by influence. If the bonus produces Solari, Spice, or Water, it can be reduced by a blockade like other income; a troop bonus cannot. A captured neutral outpost produces no base bonus.

### 12.3 Seat income and abilities

A faction seat's **listed region income** is collected only if you choose the seat as one of your income regions. Its **seat ability** is separate and applies while you control the seat. For example, when chosen, the Imperial Basin produces 1 Spice; its ability gives a troop at your home base. The Spaceport produces 1 Solari when chosen; its ability reduces orbital costs and can move a troop. Sietch Tabr produces 1 Water when chosen, and its ability grants another Water at the start of the round. The Chapter House produces 1 Water when chosen, and its ability draws exactly 1 intrigue card (not an extra card).

The seat also counts as a controlled region for dominance and influence cap. That is its political value. Choosing the seat uses one of your income slots. Resolve the start-of-round portion of the seat ability at the start of the round; a seat ability with a different timing (such as the Spaceport's Command-phase move) is used at that timing.

### 12.4 Army support

Each home base and each controlled captured base supports **3 troops**. A captured base includes a controlled faction seat, a captured neutral outpost, a supply outpost, the Imperial Depot, and the Guild Waystation.

At the end of the round:

1. Count all your troops on the map.
2. Count your bases: 1 home base + each controlled captured base, including faction seats, supply outposts, and logistics bases.
3. Support = bases × 3.
4. If your troops exceed support, divide the overage into sets of 3 (round up). For each set, pay **1 Spice** or remove **1 troop** of your choice.
5. You may mix payment and removal by set, but every set must be resolved.

**Example:** You have 11 troops and 3 bases. Support = 9. You are 2 troops over support, which is 1 group of 3 (round up). Pay 1 Spice. If you do not pay, remove 1 troop.

Army support is intentionally generous enough that a normal army is free, but a giant army costs. It also rewards capturing bases: each captured base supports 3 more troops.

### 12.5 Desert water

At the end of the round, for each region with your troops and a **water cost** greater than 0:

- Pay that much Water, **or**
- Remove **1 troop** in that region.

The **Sietch Tabr controller** ignores water costs in any region with a water cost, including deep desert. For this ability, a **desert region** is any region with a water cost greater than 0; this includes erg, plain, basin, ridge, sink, and similar arid terrain, not only regions whose type is literally `desert`. This is a major faction advantage. The Fremen seat can camp in the deep desert; everyone else bleeds water.

Water is also used for:

- **Entering deep desert:** 1 Water per troop per deep desert hex entered (players who control Sietch Tabr, or who use a worm ride, ignore this cost for that move). This applies to any entry, including orbital deployment into a deep desert conflict region.
- **Paying desert upkeep:** the water cost shown for a region with your troops at the end of the round.
- **Cancelling 1 hit** in a battle (one of the three battle resource spends).

### 12.6 Blockade

At the start of the round, count regions adjacent to your home base that contain at least one enemy player's troop:

- Each such region reduces your **total income** by **1**, regardless of how many enemy troops or enemy players are there. Neutral defenders and teammates do not blockade.
- Multiple regions can each contribute a blockade, but each region contributes only once.
- Apply these reductions after you collect income in Phase 1. For each reduction, choose a Solari, Spice, or Water income you have at least 1 of and reduce it by 1. If you have none of those resources, the reduction is wasted.
- The reductions can be split among resources and include the home base bonus.

A blockade does not stop deployment. It reduces income, not deployment. If you have no Solari, Spice, or Water income to reduce, nothing happens.

### 12.7 Resource uses

| Resource | Battleground uses |
|---|---|
| **Solari** | Deploy 1 troop to a captured base; claim an extra region; fortify; reroll 1 battle die; buy cards/tech |
| **Spice** | Extra march; orbital deployment; +1 battle die; army upkeep; hire neutral troops (not if you control the seat); buy cards/tech |
| **Water** | Enter deep desert (1 per troop per hex); pay desert upkeep; cancel 1 battle hit |
| **Influence** | Alliance requirements; policy board spaces; faction abilities |

### 12.8 Raiding and harvesting

- **Harvest** is automatic region income. There is no separate action.
- **Raid** is an attacker's battle reward: win the hit comparison as the attacker, still have at least one of your own troops in the region, and steal 1 resource of your choice from those the defender has instead of taking control. If the defender has no Solari, Spice, or Water, you gain nothing.
- You cannot raid a home base or **neutral defenders**; neutral defenders have no resource pool.
- Raiding is a way to hurt an opponent without overextending. It is especially useful against a player who is winning the influence race but has few troops at home.

### 12.9 Stack limits and overstacking

Each region has a maximum stack, usually 3–5 **per player**. If a march, deployment, or retreat would exceed the limit:

- the excess troops cannot enter;
- for a march or deployment, the moving player chooses which troops stay behind;
- for a retreat, the destination is not legal unless all defending troops fit.

Stack limits are **per player**, not per region. Each player may have up to the region's maximum stack there, and neutral defenders are a separate force that does not count against a player's limit. A shared region can therefore contain up to twice the printed maximum in total, from at most two players.

Stack limits keep the map readable and prevent a single unbeatable doom stack. They also make staging bases valuable: you may need two adjacent regions to hold your army.

### 12.10 What happens when you run out of troops?

Nothing catastrophic. You can still:

- place agents on the policy board;
- gain influence;
- play cards;
- recruit new troops at your home base;
- deploy to captured bases;
- compete in policy combat once you have moved at least one troop into the conflict region and committed it to the conflict zone; committed troops are required to have strength, so cards alone cannot score a conflict.

You are never eliminated. A wiped-out army is a temporary setback, not a loss condition. This is deliberate: the expansion should add pressure, not player elimination.

---

## 13. Scoring and victory

### 13.1 Target VP

| Map | Standard target | Alternate target |
|---|---:|---:|
| 19-hex Tight | 10 | 8 fast |
| 37-hex Standard | 10 | — |
| 61-hex Epic | 10 | 12 for a longer epic |

The game ends at the end of the round in which any player reaches the target. Finish all end-of-round steps, including influence caps and alliance checks, then resolve the end-game bonuses in 13.3. The winner is the player with the most VP after all scoring; if players are tied, use 13.4.

### 13.2 VP sources

| Source | VP |
|---|---:|
| Conflict card rewards | As printed |
| The Spice Must Flow Reserve card | 1 per copy in your deck (not a Battleground-specific reward); lose it if the card is trashed |
| Influence track (2 influence, per faction) | 1, while you have at least 2 influence in that faction |
| Alliance token (per token) | 1, while held |
| Control Arrakeen at game end | +1 |
| Most faction seats at game end | +1 |
| House Objective (optional) | +1, max 1 scored |

**No VP for controlling ordinary regions in the core scoring.** Territory is a means to influence, troops, and conflict bonuses, not a parallel VP track. This is intentional: the map should not turn the game into a risk-style area-counting contest. Arrakeen and the faction-seat bonus in 13.3 are the only control-based VP sources in the core game; optional House Objectives may reward control separately.

The 2-influence VP is checked continuously, exactly as in the base game: if your influence in a faction drops below 2 for any reason, remove that VP for that faction. It is not a permanent trophy for having reached 2 once. The base game's 4-influence alliance bonus is **replaced** by the Dune: Ultimate alliance rules in 11.3–11.8; it is not a separate VP or resource in this expansion.

### 13.3 End-game bonuses

At the end of the game, after the final round:

- **Arrakeen:** the player who controls Arrakeen gains **+1 VP**. If no one controls it, no one gains it. Enemy presence does not take the bonus away from the controller.
- **Most faction seats:** the player who controls the most faction seats gains **+1 VP**. A faction seat is controlled if you have a control marker there; enemy presence does not remove control. If tied, no one gains it.
- **House Objective:** if you are using the optional module, score your objective. Maximum **1 VP** per player from House Objectives.

### 13.4 Tiebreakers

If two or more players are tied on VP:

1. Most controlled regions.
2. Most total influence across all factions.
3. Most troops on the map.
4. Shared victory.

### 13.5 Optional dominance victory

For a shorter, more aggressive game, add this victory condition:

> After all end-of-round steps in any round, if you control **3 of the 4 faction seats** and have at least **8 VP**, you win immediately.

This is a military-political knockout. It rewards a player who takes the seats and holds them, rather than only farming conflict VP. Use it only if all players agree; it can end a game abruptly.

For the 61-hex map, use the same condition: 3 of 4 seats and 8+ VP.

### 13.6 What counts as control at game end?

- A region is controlled if you have a control marker there. Enemy presence does not remove control.
- An uncontrolled region counts for no one.
- A region with your marker and no troops still counts, even if another player has troops there.
- A home base is always controlled by its owner, but it is not a faction region and does not count for most seats or Arrakeen.
- A captured neutral outpost is a base but not a faction seat.

---

## 14. Player counts and map variants

### 14.1 Two players — 19-hex Tight map

**Recommended:** 8 VP for a 45–60 minute duel; 10 VP for a 60–75 minute full game.

Setup:

- Use the 19-hex map.
- Each player takes one of the two mirrored home bases: **Mount Idaho** (north) or **Broken Land** (south). Assign them at random or by agreement.
- Both bases give **1 Spice**. This is deliberate mirror balance.
- Place 3 troops at your home base and 1 control marker there.
- Place 2 neutral defenders on each faction seat.
- No deep desert hexes.
- Income limit: **2 regions**.
- Alliance: **3 influence + dominance + at least 2 controlled faction regions**.
- Influence cap: 1 + controlled **faction** regions, plus 1 if you control the bloc seat, max 4.

The 19-hex map has 3 regions per bloc. Dominance usually means controlling 2 of 3. The game is fast and tense; every region matters. Do not use the 61-hex epic movement rule; the 19-hex map uses normal 1-hex marches.

### 14.2 Three players — 37-hex Standard map

**Recommended:** 10 VP.

Setup:

Use the standard setup in 5.2–5.4 for faction seats, starting troops, and neutral defenders, plus these map-specific changes:

- Use the 37-hex map.
- Draft 3 of the 4 home bases.
- The unused base becomes a **neutral outpost** with 2 neutral defenders and the base's **+2 terrain defense**.
- The neutral outpost is a capturable supply base, but it is **not** a faction seat, gives no seat ability, does **not** count for influence or dominance, and does **not** grant the printed home base bonus.
- Income limit: **3 regions**.
- Alliance: **4 influence + dominance + at least 3 controlled faction regions**.

With 3 players, the map has one more base than players. The neutral outpost is a valuable early target: once captured, it gives support and deployment without giving political influence or a home base bonus. It also prevents the map from feeling empty.

### 14.3 Four players — 37-hex Standard map

**Recommended:** 10 VP.

Setup:

Use the standard setup in 5.2–5.4 for faction seats, starting troops, and neutral defenders, plus these map-specific changes:

- Use the 37-hex map.
- Draft all 4 home bases.
- Income limit: **3 regions**.
- Alliance: **4 influence + dominance + at least 3 controlled faction regions**.

This is the intended standard experience. Four players, four bases, four faction seats, and a center that everyone wants. The map is tight enough that marches matter but large enough that there are multiple fronts.

### 14.4 Five players — 61-hex Epic map

**Recommended:** 10 VP for a shorter epic; 12 VP for a full campaign.

**Components:** The base game supports four players. For five players, use a second copy, expansion player sets, or proxies for the fifth player's leader, deck, troops, and markers.

Setup:

Use the standard setup in 5.2–5.4 for faction seats, starting troops, and neutral defenders, plus these map-specific changes:

- Use the 61-hex map.
- Draft 5 of the 6 home bases.
- The unused base becomes a **neutral outpost** with 2 neutral defenders and the base's **+2 terrain defense**.
- The neutral outpost is a capturable supply base, but it is **not** a faction seat, gives no seat ability, does **not** count for influence or dominance, and does **not** grant the printed home base bonus.
- Income limit: **4 regions**.
- Alliance: **4 influence + dominance + at least 4 controlled faction regions**.
- Epic movement: a march may move up to **2 hexes**.

Five players on the epic map is a good balance of space and tension. The neutral outpost gives the table an early target and a hotly disputed base on the outer ring. Five players also use the crowded-council policy-board note in 14.5; the base board is designed for four.

### 14.5 Six players — 61-hex Epic map

**Recommended:** 10 VP for a faster game; 12 VP for a full epic.

**Components:** For six players, you need two extra player sets beyond the base game. Use a second copy, expansion player sets, or proxies.

Setup:

Use the standard setup in 5.2–5.4 for faction seats, starting troops, and neutral defenders, plus these map-specific changes:

- Use the 61-hex map.
- Draft all 6 home bases.
- Income limit: **4 regions**.
- Alliance: **4 influence + dominance + at least 4 controlled faction regions**.
- Epic movement: a march may move up to **2 hexes**.

**Policy board with 5–6 players.** The base game's policy board is designed for up to four players. Dune: Ultimate does not add agent spaces or rescale the conflict deck, so 5–6 players use the same board as a crowded-council variant: actions are scarcer, rounds run longer, and the table is more political. Use additional components for the extra players, not a second policy board. For conflict rewards, use the 4-player top/second/third structure; fourth and lower receive nothing. For a more balanced large game, use team mode or split into two tables.

The 61-hex map has **six bases but four factions**. The Emperor and the Spacing Guild each have **two bases** with primary access, while the Fremen and Bene Gesserit each have one. This is deliberate: the map is a coalition war, not a clean four-corner symmetry. Draft bases carefully; a base with a primary faction that is already crowded may be less valuable.

For six players, consider:

- **Team mode:** 3 teams of 2. Teammates may coordinate but cannot attack each other's troops or regions, and do not share VP or resources. Add both teammates' VP at the end; the highest team total wins. On the Battleground, teammates never fight each other. A team counts as one side for the two-player limit: up to two teams may have troops in a region, and teammates coexist there. The team has one battle force and one control marker at a time; if another team fights it there, the team defends as one side under the formal alliance variant in 15.5. Their policy combat remains separate.
- **Two-board mode:** split into two 3-player groups, each on a 37-hex map, and compare VP at the end. This is faster than one six-player epic.

### 14.6 One player

Dune: Ultimate is not officially supported for solo play. The base game's solo mode is already a different design. If you want a solo test:

- Use the 19-hex map.
- Play the base game's solo bot on the policy board.
- Treat the bot as controlling neutral seats and one home base.
- Give the bot 2 troops per round at its home base and roll dice for its Battleground battles.

This is a playtest hack, not a balanced solo mode. A dedicated solo bot is a future project.

### 14.7 Variant summary

| Players | Map | Bases | Income limit | Alliance | VP |
|---:|---|---:|---:|---|---:|
| 2 | 19 Tight | 2 | 2 | 3 + dominance + 2 faction regions | 8/10 |
| 3 | 37 Standard | 3 + 1 outpost | 3 | 4 + dominance + 3 faction regions | 10 |
| 4 | 37 Standard | 4 | 3 | 4 + dominance + 3 faction regions | 10 |
| 5 | 61 Epic | 5 + 1 outpost | 4 | 4 + dominance + 4 faction regions | 10/12 |
| 6 | 61 Epic | 6 | 4 | 4 + dominance + 4 faction regions | 10/12 |

### 14.8 Map choice by time

Approximate playtimes with experienced Dune: Imperium players:

| Map | Players | Time |
|---|---:|---|
| 19 Tight | 2 | 45–75 minutes |
| 37 Standard | 3–4 | 90–150 minutes |
| 61 Epic | 5–6 | 150–240 minutes |

Add 20–30 minutes for the first game while players learn the troop pipeline and the battle chart. Dune: Ultimate does not add a lot of rules, but it adds a lot of decisions.

---

## 15. Optional modules

These modules are not required. Add one at a time, and only after the core game is familiar.

### 15.1 House Objectives

Give each player a secret objective. Draw 2, keep 1, discard the other. At the end of the game, score **1 VP** if you completed it. Maximum 1 objective per player.

Examples:

- Control **Arrakeen** at game end.
- Control **4 faction regions in one bloc** at game end.
- Control **2 faction seats** at game end.
- Win **3 Battleground battles** during the game.
- Hold **2 alliance tokens** at the same time.
- Control **3 regions with spice income** at game end.
- Have **4 influence in two different factions** at game end.
- Capture a faction seat from another player.
- Hold the **Spaceport** and **Arrakeen** at game end.
- Have **8 troops on the map** at game end.

House Objectives give players a direction beyond the current conflict. They also make the end game less predictable. Do not use more than one objective per player; stacking them turns the game into a checklist.

**Map scaling:** On the 19-hex map, reduce region-count objectives by 1 (so "control 4 regions in one bloc" becomes 3, and "control 3 regions with spice income" becomes 2). On the 61-hex map, you may increase region-count objectives by 1. Objectives that name a specific region or seat work on every map where that region exists.

### 15.2 War Events

At the start of each round, after revealing the conflict, roll 1d6 and apply the event. Or draw one event card per round if you prefer.

| d6 | Event | Effect |
|---:|---|---|
| 1 | **Sandstorm** | No orbital deployment this round. Water costs in regions with a water cost greater than 0 are doubled, including entry and upkeep. |
| 2 | **Spice Blow** | Regions with spice income produce double **Spice** this round; their other income is unchanged. If using the worm track, treat a worm roll of 3 as a 4–5 result this round (the worm attacks on 3–6). |
| 3 | **Guild Blockade** | No orbital deployment this round. The Spaceport produces +1 Solari for its controller. |
| 4 | **Sardaukar Patrol** | Neutral defenders roll +1 die. The Imperial Basin's neutral defenders roll +2 dice instead. |
| 5 | **Fremen Uprising** | Troops fighting in desert battles gain +1 die this round. Sietch Tabr produces +1 Water. |
| 6 | **Worm Sign** | In the first deep desert battle this round, move the worm to the battle region. If more than one deep desert battle occurs, resolve the worm only in that first battle. If not using the worm track, this event has no effect. If using it, resolve the worm's attack after the battle. The Sietch Tabr controller is immune. |

War Events add variety, but they also add chaos. Use them for a narrative campaign, not for a balanced tournament.

### 15.3 Battle Tactics and card keywords

If you want more battle texture, add a small set of keywords to a few Imperium cards. Use stickers, sleeves, or a printed reference; do not alter valuable cards.

| Keyword | Effect |
|---|---|
| **Ambush** | When used in a Battleground battle, add 1 die and cancel 1 enemy hit. |
| **Shield** | Cancel 1 enemy hit. |
| **Sardaukar** | Choose one of your dice: it hits on a 3+ instead of 4+. If you hold the Emperor alliance, choose two of your dice instead. |
| **Thopter** | If you lose, you may retreat 1 surviving **own** troop to an adjacent friendly region using the normal retreat destination rules (9.10), including stack limits and entry costs. That troop does not count as an additional loss. |
| **Worm** | In a desert battle (a region with water cost greater than 0), add 2 dice. If you lose, lose 1 additional troop. |
| **Deploy** | When you gain this card, you may place 1 troop at a captured base you control that has room under its stack limit. |
| **Spice** | Spend 1 Spice to add 1 die. This is in addition to the normal one-resource spend. |

Apply a keyword to no more than 6–8 cards in the deck. The core battle system is already complete; keywords are seasoning, not a new game.

### 15.4 Worm track

The worm is a moving hazard, not a unit.

- This module requires a map with deep desert hexes (37- or 61-hex maps).
- Place a worm token on a deep desert hex at the start of the game.
- At the end of each round, move the worm 1 hex to an adjacent deep desert hex, choosing the hex closest to the nearest stack of troops (any player's) if there is a choice. If there is no adjacent deep desert hex, it stays put.
- If a battle occurs in the worm's region, roll 1d6 after the battle:
  - 1–3: nothing.
  - 4–5: each side loses 1 troop.
  - 6: each side loses 2 troops.
- The Sietch Tabr controller ignores worm attacks.
- A player who holds the Fremen alliance may ride the worm: once per game, during their Command phase, spend 1 military action point to move a stack up to 3 hexes through deep desert. This does not count as a march, and the ride ignores deep desert entry costs for that move; it does not grant ongoing water immunity. The ride follows the normal movement restrictions: it cannot start in a region with another player's troops, cannot pass through enemy troops or neutral defenders, and the destination must be a legal region with room under its stack limit. This is the same once-per-game ride as the Fremen alliance ability; having both does not grant a second ride.

The worm track makes the deep desert feel alive and gives the Sietch Tabr controller another reason to fight there. It also adds bookkeeping; use it only if your group enjoys environmental hazards.

### 15.5 Player alliances and diplomacy

Players may make non-binding agreements:

- coordinate attacks;
- divide blocs;
- promise not to attack a region;
- trade resources (if your group allows table talk and trades).

Diplomacy is allowed, but betrayal is allowed too. The game does not enforce deals. A region can contain at most two players' troops, so a battle is always between the attacker and the other player in the region. There are no bystanders. If two players both have troops in the same region, a battle is fought only if one of them chooses **Attack** in the Secret commitment.

For team play, a team counts as **one side** for the two-player limit. Up to two teams may have troops in a region. If a team's members both have troops there, they coexist, and the team has one battle force and one control marker at a time. The formal alliance variant below intentionally overrides the two-player limit for one battle; use it only if your group wants larger battles.

For a more formal alliance variant within team mode, two teammates may agree to fight as a team in one battle:

- **Joining a side.** After the normal attacker and defender are chosen, one teammate with at least one own troop in the region may join their teammate's side, if the original attacker and defender agree. At most one ally may join each side, and a player may join at most one battle per round as an ally. You cannot join a side if doing so would leave the other side with no player. This variant is for **player-vs-player** battles only; neutral defenders neither join nor accept allies.
- Both allies on a side must be on the **same side** of the battle (both attackers or both defenders), and each must have at least one of their own troops in the battle.
- Each ally builds a separate Battleground side (troops, card, leader, resource) and rolls separately. The 8-die cap applies to each ally separately.
- Add the allies' hits and shields together. Apply the combined shields to cancel the opposing side's hits, then compare remaining hits as normal.
- Terrain applies only to the defending side, as in a normal battle. If the allied side is the defender, region terrain and fortification apply **once** to the allied side, not once per ally. Assign the bonus to one ally's pool before comparing hits. If the allied side is the attacker, the defending side's terrain applies to the defender as normal.
- If the allied side wins, the allied side removes 1 troop from an ally that still has one (the allies choose which), and the losing opposing side removes losses equal to the difference (minimum 1), as in a normal battle. If the opposing side also has a formal ally, divide its losses between those allies the same way. If the allied side loses, the allied side removes losses equal to the difference (minimum 1), divided as evenly as possible between the two allies; each ally chooses which of their own troops are removed, and any remainder beyond one ally's troops is removed from the other ally. The winning opposing side removes 1 troop as normal; if that side also has a formal ally, its allies choose which of them removes it.
- If the hit totals tie, the defending side wins and both sides remove 1 troop, as in a normal battle. If a side has a formal ally, that side's players choose which of them removes the troop. Resolve control under 9.9.
- If the allied side is the defender and retreats, both allies' surviving own troops must retreat to legal destinations; if either ally cannot retreat legally, the allied side cannot retreat.
- If the allied side wins and no enemy troops remain, the ally who contributed more hits controls the region, provided that ally still has at least one own troop there; otherwise the other ally controls it if they still have at least one own troop. On a tie in contributed hits, the first player among the allies who still has an own troop controls. If neither ally has an own troop, no ally controls the region; resolve control under 9.9.
- If the allied side controls the region afterward, the non-controlling ally gains 1 resource of their choice. If the region is not controlled by the allied side, no one gains the resource.
- This variant applies to **Battleground battles only**; policy combat remains individual.
- The alliance ends immediately after the battle.

This is optional and can be abused. Use it for narrative play, not competitive play.

### 15.6 Campaign mode

Link 3 games into a campaign:

- Reset the map each game; do not carry over seats, alliances, or troops.
- Keep a **campaign score**: total VP from each game, plus **1 campaign point** for each named non-deep-desert region you controlled at the end of a game. Campaign points are not game VP and do not affect the normal VP target.
- The player with the highest campaign score after 3 games wins.
- Optional: winners start with 1 fewer troop in the next game; losers start with 1 extra Solari.

Campaign mode is for groups that want a story arc. The base game is already a complete experience; the campaign is a bonus.

### 15.7 Draft variants

- **Base draft only:** draft bases, then choose leaders normally.
- **Leader draft:** deal each player 2 leaders, choose 1, then draft bases normally. This creates synergies (Fremen leader + a base near the Fremen bloc).
- **Random assignment:** assign bases randomly, but give every player the same starting resources. This is faster but less balanced.
- **Auction:** bid starting Solari for the right to choose a base first. The highest bid pays the bid and picks first; ties reroll. If every bid is 0, choose the first picker randomly. Bids are paid from starting resources, and no player may bid more than their starting Solari.

---

## 16. Using other Dune: Imperium expansions

Dune: Ultimate is designed to sit under the base game and to be compatible with other expansions. Use one expansion module at a time for your first games. If a rule conflicts, use the other expansion's rule **except where Dune: Ultimate explicitly converts it**—troop placement, deployment, map control, Battleground combat, and the influence/alliance system. In those cases, the Dune: Ultimate rule in this document wins.

### 16.1 Rise of Ix

**Shipping track:** When you ship troops, place them at your **home base** (or the Spaceport, if you control it). This is a special exception to the pipeline. They do not go directly to the conflict region.

**Dreadnoughts:** A dreadnought can bombard a region:

- Spend 1 Spice.
- Choose an enemy region adjacent to the Spaceport or a controlled base; it cannot be a home base.
- Roll 1d6: on 4+, destroy 1 enemy troop there. If more than one enemy player has troops there, choose which enemy loses the troop.
- Bombardment cannot capture a region. It only softens it.
- A region can be bombarded once per round.

**Tech tiles:** Use tech tiles as printed. If a tech gives troops, they arrive at your home base. If a tech modifies movement, deployment, or combat, apply it in Dune: Ultimate. Examples:

- +1 die in battles;
- cheaper orbital deployment;
- extra march;
- ignore terrain defense;
- draw a card when you capture a region.

**Leaders:** Give each Ix leader a battle ability using the guidelines in [Leader battle abilities](#98-leader-battle-abilities).

### 16.2 Immortality

**Research track:** Use the research track normally. Research unlocks battle upgrades, ghola returns, and genetic abilities. If a research effect gives troops, they arrive at your home base.

**Gholas:** When you lose troops in a Battleground battle, you may spend **1 specimen** to return **1 troop** to your home base. Limit: once per battle.

**Face Dancers:** Once per game, during your Command phase, spend 1 intrigue to remove an enemy control marker in a region where you have at least 1 of your own troops. The region becomes uncontrolled, even if other troops remain; no battle is fought. This is a political assassination of a claim, not a military conquest.

**Tleilaxu:** The Tleilaxu board is off-map. Its effects apply to your home base and battles; it does not add a region to the map.

### 16.3 Uprising

**Spies:** When you place a spy, choose a region and choose one mode for that spy:

- **Battle mode:** +1 die when you attack that region; or
- **Profit mode:** +1 Solari when you win a battle in that region.

The mode is fixed when the spy is placed; you cannot change it later. A spy is removed when the region is captured by anyone. Only one spy can be in a region at a time.

**Contracts:** Contract requirements can include "control 2 regions in a bloc" or "control a faction seat." Use the Dune: Ultimate control rules to satisfy them. Contracts that reward troops place them at your home base.

**Sandworms:** Use the worm track in [Optional modules](#154-worm-track). The Sietch Tabr controller is immune; a player holding the Fremen alliance may ride the worm.

**Shield Wall:** The Shield Wall region is a fortress. Use the region's existing **+2 defense** from its terrain; do not add a second +2. The attacker may spend **2 Spice** to ignore that bonus for one battle. It does not block orbital deployment by itself.

**Conflict cards:** Uprising conflict cards may name locations not on the map. Use the closest thematic region from the map's `conflict_region_mapping`, then Arrakeen.

### 16.4 Bloodlines

**Sardaukar:** Sardaukar troops are elite. In a Battleground battle, one of your dice hits on **3+** instead of 4+. Limit: one die per battle. If you have the Emperor alliance, you may apply this to two dice. This is separate from the Emperor alliance's Sardaukar ability and the optional Sardaukar keyword in 15.3; you may use them in the same battle, but a die can benefit from only one "hits on 3+" effect.

**CHOAM contracts:** CHOAM contracts can require control of a spaceport, city, or spice region. Use the Dune: Ultimate control rules. A contract that gives troops places them at your home base.

**Tech modules:** Use them as printed. If a module modifies deployment or combat, apply it in Dune: Ultimate. If it gives a region ability, use the region's special text.

**Bloodline abilities:** Treat each bloodline's signature ability as a **leader battle ability** if it fits combat. Otherwise, use it as a normal leader ability. If a bloodline grants a battle ability, choose **either** that ability **or** the leader's Battleground battle ability for a battle; do not use both. A leader uses only one battle ability per battle. The leader's printed base-game ability remains available for policy combat.

### 16.5 General compatibility rules

- **One expansion at a time** for the first game. Dune: Ultimate already adds a lot.
- **Base game effects still resolve.** If a card says "deploy 2 troops," the effect still happens, but under the deployment conversion the troops arrive at your home base unless the effect explicitly names a conflict or region, in which case they arrive there. Base-game Combat-space deployment is replaced; see Phase 2 (Command).
- **No new decks required.** Use the expansion's cards and the base game's cards. Dune: Ultimate only changes where troops are and how territory works.
- **Influence cap applies to all sources.** Expansion influence gains are subject to the same end-of-round cap.
- **Alliance tokens from expansions:** If an expansion adds a new faction or alliance track, use the Dune: Ultimate seat rules for the four core factions and treat the new faction as a neutral bloc with no seat. Or ignore the new alliance track for the first game.
---

## 17. Strategy guide

Dune: Ultimate rewards players who plan two rounds ahead. The base game rewards efficient agent placement; the map rewards efficient **positioning**. The best players do both.

### 17.1 The three bottlenecks

Every Dune: Ultimate game has three bottlenecks:

1. **Troops in the conflict region.** They are the only way to add troop strength to policy combat. Cards alone cannot score a conflict; you need at least one troop in the conflict region and must commit it. Recruiting is not enough; troops have to arrive. The Battleground is fought in the other regions, so you also need troops there to hold ground.
2. **Bases.** You cannot deploy forward without a captured base. Your home base is safe but slow.
3. **Influence cap.** You cannot bank political power without territory. A high influence track with no regions is a house of cards.

Spend your early game solving these bottlenecks. A player who has 4 influence but controls only one region is about to lose some of that influence at the end of the round.

### 17.2 Opening priorities

**Rounds 1–2:**

1. **Recruit 2–3 troops.** Troops are the map's currency. Do not ignore troop spaces just because they no longer go directly to combat.
2. **Take a nearby neutral region.** A region adjacent to your home base gives income, a staging point, and a buffer against blockade.
3. **Capture or threaten a supply base.** A faction seat is ideal; a neutral outpost (in 3- or 5-player games) is easier. A captured base extends your deployment.
4. **Do not overbuy cards.** The base game rewards deck efficiency; the map punishes a deck full of expensive cards and no troops.
5. **Keep 1 Water or 1 Spice for a battle.** A single resource can swing a close fight.

**Rounds 3–4:**

1. **Contest the conflict region.** The +1 strength bonus is worth more than most single cards.
2. **Choose a faction to court.** You do not need to dominate all four. Pick one bloc where you can reach the alliance threshold: 3 influence, dominance, and 2 regions on the 19-hex map; 4 influence, dominance, and 3 regions on the 37-hex map; or 4 influence, dominance, and 4 regions on the 61-hex map.
3. **Build a second staging base.** One base is a bottleneck; two bases are a front.
4. **Watch the influence caps.** On the 37-hex map, if you are at 4 influence with 2 regions and neither is the bloc seat, you will lose influence at the end of the round unless you take a third region or the seat.

### 17.3 The troop pipeline

Think of your troops in three layers:

| Layer | Where | What it does |
|---|---|---|
| **Recruitment** | Home base | Safe, but far from the front |
| **Staging** | Captured base | Forward, but capturable |
| **Commitment** | Conflict region | Ready for policy combat only; troops here leave the map at Combat |

A troop at your home base is worth less than a troop at a captured base, which is worth less than a troop in the conflict region. The entire game is about moving value up this pipeline without losing it.

**Fast route:** orbital deployment from home base to the conflict region. Expensive (2 Spice per troop, 1 with Spaceport, never below 1 after Shipping Lanes or Heighliner Landing discounts), but it arrives immediately.

**Cheap route:** deploy to a captured base (1 Solari per troop), then march. Slower, but affordable.

**Free route:** march from your home base. Slowest, but costs no Solari or Spice (desert water still applies). Use this when the conflict is not urgent.

### 17.4 The secret commitment

The commitment is a bluffing game, but it is no longer a troop split. You choose a **Battleground order** (attack a region, or hold) and your battle spends in secret, then everyone reveals together. Consider:

- **Attack where you can win the exchange.** Because battles are attack-only, the hidden part is *where you press* and *what you spend*, not how many troops you divide.
- **Hold when you are ahead.** If you already control a region and the opponent must come to you, defending gives you terrain and the tie. A shared region with no Attack order simply stays shared.
- **Keep a card for policy combat.** A card spent on the Battleground is gone; a card saved can win the conflict.
- **Do not take more ground than you can supply.** Troops in the conflict region can add policy strength but leave the map; troops on the Battleground hold ground but score no conflict.

A useful rule of thumb:

> Send enough troops to the conflict region to stay in the policy fight, and keep enough on the Battleground to hold the regions that feed your influence.

### 17.5 When to fight a Battleground region

Only regions you choose to attack fight in the Secret commitment. Use your attacks to:

- **Capture a seat** you need for influence.
- **Punish an overextended opponent** who left a region with 1 troop.
- **Open a supply base** near the next conflict region.
- **Raid** a resource-rich region instead of taking it.
- **Break a shared region** that blocks your claim or your line of march.

Do not attack a region just because you can. Every battle costs troops, cards, and resources. A battle that does not change control, influence, or the next conflict is usually a waste.

### 17.6 Faction strategies

#### Emperor

- **Strengths:** elite troops, central position, Sardaukar.
- **Plan:** take the Imperial Basin early, use the troop income to pressure Arrakeen, and use the Emperor alliance to win close battles.
- **Watch out:** everyone wants the Imperial Basin. Do not overcommit to holding it if it costs you the conflict.

#### Spacing Guild

- **Strengths:** mobility, Solari, cheaper orbital deployment, Heighliner.
- **Plan:** control the Spaceport, use orbital deployment to surprise the conflict region, and use Solari to deploy to captured bases while saving Spice for extra marches.
- **Watch out:** the Guild's army is expensive. Do not spread it across the map; concentrate on one or two fronts.

#### Fremen

- **Strengths:** water discipline, desert movement, worm riding, Fremen alliance.
- **Plan:** fight in the deep desert and the outer ring where other players do not want to go. Use water to outlast them.
- **Watch out:** the Fremen seat is far from the center. If you stay in the desert too long, you may miss the conflict VP.

#### Bene Gesserit

- **Strengths:** intrigue, prediction, influence, The Voice.
- **Plan:** use intrigue to win battles you should lose, keep your troops alive, and manipulate the influence track. You do not need the biggest army; you need the right alliances.
- **Watch out:** the Chapter House is a valuable seat, but it is not a fortress. Do not rely on it as your only base.

### 17.7 Leader synergies

| Leader | Best with | Why |
|---|---|---|
| **Paul Atreides** | Fremen, desert battles | Rerolls and prescience reward aggressive timing |
| **Lady Jessica** | Bene Gesserit, intrigue | The Voice and intrigue control the battle |
| **Duke Leto** | Emperor, defensive play | Tactical Command makes him hard to dislodge |
| **Baron Harkonnen** | Emperor, attrition | Ruthless turns troops into dice |
| **Glossu Rabban** | Aggression, early war | Brutality rewards attacking before the opponent is ready |
| **Gurney Halleck** | Balanced armies | Warlord is flexible in attack and defense |
| **Helena Richese** | Tech, Solari | Technocrat rerolls make expensive battles more reliable |
| **Countess Ariana Thorvald** | Influence, politics | Political Operative turns battle wins into influence |

### 17.8 Common mistakes

1. **Treating troops as free.** They cost actions, cards, Solari, Spice, and water. A troop is an investment.
2. **Ignoring the conflict region.** The map is not a separate game. If you win every battle but never score conflict VP, you lose.
3. **Overcommitting to the Battleground.** Winning a region with no troops left is a Pyrrhic victory, and troops on the Battleground score no conflict VP. Keep enough in the conflict region to stay in the policy fight.
4. **Forgetting the influence cap.** Do not celebrate 4 influence until you check how many regions you control.
5. **Spreading across all four blocs.** Pick one or two. A focused player beats a scattered one.
6. **Leaving home base naked.** A blockade is cheap and painful. Keep one adjacent region under control.
7. **Ignoring water.** Desert regions are cheap to enter and expensive to hold.
8. **Attacking every Battleground region.** Only attacked regions fight, so pick your battles carefully; one well-chosen attack is better than three pointless ones. Sitting in a shared region is a threat, not an obligation.
9. **Hoarding cards.** A card unused in a battle is a card that could have won the conflict.
10. **Forgetting the 8-dice cap.** Extra modifiers beyond 8 are wasted. Build a balanced pool.

### 17.9 Two-player vs. multiplayer

**Two players (19-hex):**

- The map is small; every region is on a front.
- The conflict region is usually close to both armies.
- Alliances are easier to reach (3 influence), so the political race is fast.
- Denying your opponent's second region is often more valuable than taking a third for yourself.

**Three to four players (37-hex):**

- The center is valuable, but the outer ring is where supply bases live.
- Negotiation and timing matter; attacking the leader is often correct.
- Do not ignore the player in last place; they can sell their position cheaply.

**Five to six players (61-hex):**

- The map is large; movement and staging matter more.
- Alliances require 4 regions, so a single token force cannot lock a bloc.
- The epic 2-hex march makes the outer ring relevant.
- In a six-player game, consider team mode or a split table to reduce downtime.

---

## 18. FAQ and edge cases

### 18.1 Do I have to use the Battleground map?

For Dune: Ultimate, yes. If you ignore the map, you are playing the base game. You can still use the base game's conflict deck; just skip the map, the troop pipeline, and the Battleground battles.

### 18.2 Can troops move directly from my home base to the conflict region?

Not by normal movement. You can reach it by **orbital deployment** (2 Spice per troop, or 1 with the Spaceport; Shipping Lanes or Heighliner Landing can reduce it further, to a minimum of 1 Spice per troop), by an effect that explicitly places troops in the conflict region (including a base-game control bonus that explicitly deploys to the Conflict), or by first deploying to a captured base and marching. Normal marching must move hex by hex through adjacent regions (up to 2 hexes per march on the 61-hex epic map); captured bases are deployment destinations, not teleporters. The base game's Combat-space deploy permission is replaced; see Phase 2.

### 18.3 Can I send troops from a captured base adjacent to the conflict region?

Not directly. The troops must be **in the conflict region** at the start of the Combat phase to add policy strength. Being adjacent is not enough. March them in during the Command phase, use orbital deployment, or use an effect that explicitly places troops in that region.

### 18.4 Can I use the same Imperium card in more than one battle?

No. A card used in a Battleground battle is discarded. It cannot be used in another Battleground battle or in policy combat that round. You may use a different card in each battle, as long as it is still in your revealed hand.

### 18.5 Can I use the same Combat Intrigue card in more than one battle?

No. A Combat Intrigue card used in a Battleground battle is spent. You may use a different Combat Intrigue card in another battle or in policy combat.

### 18.6 What if the conflict card names a region not on my map?

Use the map's `conflict_region_mapping`; if the named region is not on the map, use the nearest thematic equivalent on that map, then Arrakeen. Every conflict has a location; do not skip it.

### 18.7 Can I attack a home base?

No. A player's home base cannot be captured and enemy troops cannot enter it. You can **blockade** a home base by occupying adjacent regions, reducing its income by 1 for each adjacent region that contains at least one enemy player's troop. Neutral defenders do not blockade. A **neutral outpost** (such as an unused base in a 3- or 5-player game) is not a player's home base; it can be attacked and captured.

### 18.8 Can I capture a faction seat from another player?

Yes. Win a battle in the seat, or claim/liberate it if it has no other player's troops or neutral defenders and you have at least one own troop there. You capture it only if no other player's troops or neutral defenders remain and at least one of your own troops survives. The seat ability and the +1 influence cap transfer to the new controller immediately. Start-of-round abilities take effect next round; a once-per-round ability can be used later in the same phase if its timing has not passed. The +1 cap applies at this round's end-of-round check. The previous controller loses the ability as soon as the seat is captured. If another player's troops are in the seat, the controller keeps the seat and its ability until someone eliminates those troops and takes the marker.

### 18.9 Do neutral faction seats respawn?

No. Once the 2 neutral defenders are defeated, the attacker can capture the seat if no other player's troops remain there and the attacker still has at least one of their own troops; otherwise it stays uncontrolled or shared. Neutral defenders do not return. If the seat is later lost, it transfers to the new winner.

### 18.10 What happens if I lose all my troops?

You are not eliminated. You can still play the policy board, gain influence, recruit new troops at your home base, and compete in policy combat. To score a conflict, recruit and commit at least one troop; cards alone cannot score.

### 18.11 Do control markers count if I have no troops there?

Yes, for income, dominance, the influence cap, and alliance-region counts, even if another player has troops in the region. A controlled faction seat still grants its seat ability and its +1 influence cap. A marker with no troops is **unprotected**; an enemy can claim the region without a battle if they have at least one own troop there and no other player's troops are present.

### 18.12 Do shared regions count for dominance or income?

Yes, for the controller. A region is controlled by the player whose marker is there, even if another player has troops in it. The controller gets income, dominance, influence cap, seat ability, and alliance credit. The other player has **presence** only and gets none of those benefits.

If no one has a marker, the region is uncontrolled and counts for no one, no matter how many troops are there.

### 18.13 Does a faction seat count for dominance?

Yes. A faction seat is a region in its bloc. It counts for dominance, influence cap, and the minimum-region requirement. It also grants +1 influence cap.

### 18.14 Does my home base count for dominance?

No. A home base is not part of a faction bloc. It counts as a supply base and supports troops, but it does not count for faction dominance or influence.

### 18.15 When do I check the influence cap?

At the **end of the round**, after all influence gains and after battles. If your influence in a faction is above 1 + controlled faction regions in that bloc, plus 1 if you control its seat (max 4), reduce it. Losing influence does not by itself take an alliance token; resolve the alliance check in 11.5. If the reduction drops you below 2 influence in that faction, you lose the base game's 2-influence VP for that faction.

### 18.16 Do I lose VP if I lose an alliance?

You lose the alliance token's **1 VP**. You also lose the VP for reaching 2 influence in that faction if your influence there drops below 2. Neither is permanent; the alliance token is conditional on the token, and the track VP is conditional on staying at 2 or more influence in that faction.

### 18.17 Can I hold multiple alliance tokens?

Yes. There is no hard limit. The influence caps and the need to defend multiple blocs make it difficult, but it is legal.

### 18.18 Can I claim a region with an enemy control marker but no enemy troops?

Yes. Have at least 1 of your own troops there and spend a claim. This is a **liberation**, not a battle. The region must have no enemy troops and no neutral defenders. Remove the enemy marker and place yours. If you have already used your free claim, pay 1 Solari.

### 18.19 Can I move through deep desert?

You can move through deep desert only if your troops ignore the water cost (normally because you control Sietch Tabr), you use a worm ride, or you pay **1 Water per troop per deep desert hex entered**. The Sietch Tabr controller also ignores the end-of-round water cost. The deep desert has high worm risk. It is not a normal shortcut.

### 18.20 Can I move through a neutral faction seat?

A neutral faction seat has 2 defenders. Treat it as enemy-occupied: you may enter, but you must choose **Attack** there in the Secret commitment to fight the defenders. If you hold that faction's **alliance token**, the neutral defenders stand down and are removed. If no other player has troops there, you may enter and claim the seat peacefully with a normal claim; if another player has troops there, the region is shared and the battle is resolved normally in the Secret commitment. If you gain the token while your troops are already in the seat, the defenders stand down at the start of the next round's Command phase; you may claim the seat then if no other player's troops remain. A neutral outpost has no faction, so no alliance token makes its defenders stand down. If another player controls the seat, it is a normal enemy region.

### 18.21 Can I deploy to a captured base and march in the same round?

Yes. Deployment costs 1 military action point during the Command phase, and deployed troops may march later in the same Command phase. This is the main reason to capture a base near the conflict region.

### 18.22 Can I use orbital deployment if I do not control the Spaceport?

Yes, at the normal cost of **2 Spice per troop**. If you control the Spaceport, the cost is **1 Spice per troop**. Shipping Lanes and Heighliner Landing can reduce it further, but the cost never drops below **1 Spice per troop**. You do not need the Spaceport to use orbital deployment; it is a discount, not a requirement. Orbital deployment into a deep desert conflict region still pays the normal deep desert entry Water cost.

### 18.23 What if a march or deployment would exceed a region's stack limit?

The excess cannot enter. Each region has a maximum stack (usually 3–5) **per player**. For a march or deployment, send only as many troops as fit; the excess stays behind. A retreat must fit entirely; if it cannot, that destination is not legal. Neutral defenders are a separate force and do not count against a player's limit. A region can contain at most two players' troops (or two teams; a team counts as one player for this limit), so a max stack of 3 holds at most 6 troops in total (3 from each of two players). A third player cannot enter. Neutral defenders count as one occupant, so a region with neutral defenders can hold only one player's troops until the defenders are removed. The 8-dice battle cap is separate and does not limit stack size.

### 18.24 Do troops in the conflict region count for region control?

They can claim the conflict region during the Command phase, but at the start of Combat they leave the map for their owner's policy base. They do not defend any other region, and they cannot hold ground while scoring the conflict. Troops in non-conflict regions are the ones that defend and hold ground.

### 18.25 Can the defender retreat after seeing the dice?

No. Retreat is chosen as part of your secret order, **before** battle spends are revealed. Once dice are rolled, the battle is resolved. The defender can retreat at that step, ceding their claim and preserving their own troops; remove the retreating defender's control marker. Hired neutral troops are removed rather than retreating. If another player's troops remain, the region stays shared rather than passing automatically to the attacker.

### 18.26 What if both sides are wiped out?

If both sides are wiped out, no one captures. Any existing control marker stays in place, unprotected. If there is no marker, the region is uncontrolled. A wiped-out controller keeps the marker and its benefits until an enemy claims or captures the region. A sole surviving occupant may claim an uncontrolled region normally in a later round.

### 18.27 What if both players reach the VP target in the same round?

Finish the end-of-round steps and the end-game bonuses in 13.3, then compare VP. The higher VP wins. If tied, use the tiebreakers: most controlled regions, most influence, most troops, shared victory.

### 18.28 Does Arrakeen count for a faction bloc?

No. Arrakeen is neutral. It does not count for Emperor, Guild, Fremen, or Bene Gesserit dominance. It gives +1 VP at game end to its controller.

### 18.29 Do neutral regions count for influence?

No. Neutral regions never count for a faction's dominance or influence cap, even if they sit near that faction's bloc or you control them. Arrakeen, home bases, and deep desert are also outside every faction bloc. An uncontrolled faction region in a bloc, including that faction's seat, counts for no one until someone controls it. Arrakeen and neutral named regions can still give income and position to whoever controls them; deep desert gives no income.

### 18.30 Can I use a faction seat ability without the alliance?

Yes. The seat ability is tied to **control of the seat**. The alliance ability is tied to the **alliance token**. You can have one without the other.

### 18.31 Can I use an alliance ability without the seat?

Yes. The alliance token gives the alliance ability. You do not need the seat. This is why a player can be politically powerful without holding the faction's home region.

### 18.32 What happens to my seat ability if I lose the seat?

You lose the ability immediately. The new controller gains it. If another player has troops in the seat but you still hold the marker, you keep the seat ability until someone takes the marker.

### 18.33 Can I fortify a region I do not control?

No. You must control the region (have a marker there) to fortify it. You may fortify a controlled region even if another player's troops are there; the fortification helps only you when you defend.

### 18.34 Can I fortify a region with no troops?

Yes, if you control it, but a fortification only matters when its owner has troops there and is the defender. A fortification marker gives its owner +1 die. It does not help an enemy who defends the region against the owner. If an enemy enters an undefended fortified region, they can claim/liberate it without a battle; the fortification does not stop them. Remove it when the region changes control. Fortify regions you intend to hold, not empty claims.

### 18.35 Can I raid a region and then claim it?

No. Raid is an alternative to taking control. If you won the hit comparison as the attacker and still have at least one of your own troops in the region, you either raid (steal 1 resource, any marker remains) or, if eligible, capture (remove the existing marker, place yours). You cannot do both in the same battle. You may raid even if the defender still has troops; in that case the region stays shared. If only your own troops remain and no marker remains, the region is uncontrolled and you may claim it later. If a marker remains, its owner still controls the region. You also cannot raid neutral defenders; they have no resource pool.

### 18.36 Can I hire neutral troops if I control the faction seat?

No. Hire Neutral requires at least one of your own troops in the battle, **2 influence**, and **not controlling** the faction's seat. The influence is a requirement, not a cost, so it is not spent. The hired troop also does not count for control or post-battle occupation. If you control the seat, use your own troops.

### 18.37 What if a Battleground region has three or more players' troops?

A region can involve at most **two players** (or two teams), so there is no three-player battle. If a third player's troops are there, the position is illegal; return the extra player's troops to supply before resolving anything. In a shared region, the attacker is the player who chose Attack; if both chose Attack, the player with the most troops attacks (ties: the controller defends if they are one of the two; otherwise first player in turn order). The other player is the defender. If the attacker wins and the defender has no troops, the attacker controls only if no other player has troops there and the attacker still has at least one of their own troops; otherwise the region stays shared or uncontrolled.

### 18.38 Can I fight a Battleground battle in the conflict region?

No. The conflict region is **policy-only**. It never hosts a Battleground battle. Troops there move to policy bases at the start of Combat; committed troops add 2 strength each, and its control marker gives +1 policy strength if the controller commits at least one troop. All Battleground battles happen only in attacked non-conflict regions during the Secret commitment.

### 18.39 What if no one has troops in the conflict region?

The policy combat still happens, but no player has a troop there, so every player has **0 strength**. No one can play Combat Intrigue or win the conflict with cards alone, and no conflict rewards are awarded. The region bonus has no effect because no one has strength to increase.

### 18.40 Do I have to choose between Policy and Battleground for each troop?

No. There is no split at the movement stage. A troop in the conflict region can be committed to the conflict zone for 2 policy strength; troops kept in the policy base and troops in any other region are Battleground or reserve troops. You decide by where you move the troop, then by how many you commit.

### 18.41 Can I send all my troops to the conflict region, or keep them all on the map?

Yes. You can put every troop into the conflict region and score the policy conflict, or keep every troop on the Battleground and hold ground, or do both. Sending none to the conflict region forfeits the conflict; keeping none on the map leaves your regions undefended.

### 18.42 Can I lose an alliance while I still meet the requirements?

Yes, if another player becomes the **unique dominant player** in that bloc and also meets the influence and minimum-region requirements. Influence alone does not take the token from a holder who is still the unique dominant player. If no one dominates, a held token remains held and an unheld token stays unheld.

---

## 19. Quick reference

### 19.1 Round sequence

1. **Start**
   - Reveal conflict; place flag.
   - Determine blockades: each adjacent region with at least one enemy player's troop will reduce income by 1. Neutral defenders do not blockade.
   - Collect income from up to 2/3/4 controlled regions.
   - Gain home base bonus, then apply blockade reductions to total income (reduce a resource you actually gained; if none of Solari/Spice/Water, the reduction is wasted).
   - Resolve seat start-of-round abilities and local recruitment (Carthag, Corrino Garrison).
2. **Command**
   - Players alternate turns until all pass. On your turn: one agent/reveal action **plus up to 2 military action points** (playtest dial: 1–3).
   - Military actions: march, deploy, orbital deploy, claim, fortify, special, or region special; each costs 1 point.
   - Troop gains go to home base (unless an effect names a conflict or region). Base-game Combat-space deployment is replaced.
   - Once per turn, you may immediately deploy troops just gained at your home base, as a reaction.
   - Reveal at the end of any turn; after reveal you may not place agents but may keep taking military turns. You must reveal before passing.
   - Acquired cards join your revealed hand, resolve their Reveal effect immediately, and stay for combat.
3. **Secret commitment**
   - Once per round, after all Command turns.
   - Secretly choose a Battleground order: attack a region (with an optional final march) or hold.
   - Secretly record your conflict commitment: how many conflict-region troops move to the conflict zone, and how many stay in the policy base.
   - Reveal all orders, commitments, and battle spends simultaneously.
   - Resolve battles only in attacked regions. A shared region with no Attack order does not fight.
4. **Combat**
   - Policy combat only. Conflict-region troops move to policy bases; committed troops add 2 strength each.
   - Base game conflict with the remaining revealed hand.
   - You need at least one committed troop to have strength and score the conflict.
   - Controller of the conflict region gets +1 strength if they committed at least one troop.
   - After combat, base troops survive; only the highest committed count keeps its committed troops. Survivors return to the conflict region.
   - Discard the revealed hand at the end of the phase.
5. **End of round**
   - Army upkeep: pay 1 Spice or remove 1 troop per set of 3 troops over support (3 per home base or controlled captured base, including faction seats).
   - Desert water: pay or lose 1 troop per region.
   - End-of-round hazards (The Great Flat).
   - Influence cap: 1 + controlled **faction** regions, plus 1 for the bloc seat, max 4.
   - Alliance checks.
   - VP check; if the target is reached, resolve end-game bonuses (13.3) and end the game.
   - First player token passes clockwise if the game continues.

### 19.2 Battle checklist

1. Determine attacker and defender in each **attacked** non-conflict region (after the secret commitment reveal). A shared region with no Attack order does not fight.
2. Defender may retreat (not neutral defenders; see 9.10 for the Habbanya Ridge exception).
3. Each side **may** discard 1 card from its revealed hand (printed combat strength = dice, max 3).
4. Each side may use 1 Combat Intrigue (1 die or cancel 1 hit).
5. Each side may use 1 leader battle ability.
6. Each side may spend 1 resource (Spice +1 die, Water cancel 1 hit, Solari reroll 1 die).
7. Each side may hire 1 neutral troop for 1 Spice if eligible (1 of your own troops in the battle, 2 influence, not controlling that faction's seat).
8. Add terrain, applicable battle specials, and fortification only if the defender is its owner.
9. Roll, max 8 dice.
10. Resolve rerolls first (attacker, then defender; each die only once), then cancel shields, then apply hit cancellation (Water, Combat Intrigue, Countess Ariana, Emperor alliance).
11. Compare hits; loser loses difference (min 1); winner loses 1.
12. Defender wins ties.
13. If both sides have 0 troops, no one captures. Any existing control marker stays in place, unprotected. If there is no marker, the region is uncontrolled.
14. If the defender has 0 troops, the attacker captures the region if the attacker still has at least one of their own troops, no other player has troops there, and no neutral defenders remain: remove any existing control marker and place the attacker's. Instead of capturing, the attacker may raid a player defender if the attacker still has at least one own troop: steal 1 resource of the attacker's choice from among those the defender has and leave any existing control marker in place. Neutral defenders cannot be raided.
15. If the attacker has 0 troops, the defender retains or captures the region if the defender still has at least one of their own troops and no other player has troops there: remove any existing control marker, then place or keep the defender's control marker. If the defender is neutral, place no marker; the region remains neutral with its surviving defenders.
16. Otherwise, both sides still have troops. The region stays **shared**; control does not change. If the attacker won the hit comparison but did not capture and still has at least one own troop, they may raid a player defender instead: steal 1 resource of the attacker's choice from among those the defender has and leave any existing control marker. Neutral defenders cannot be raided.

**Neutral defenders:** they defend with their remaining troops and terrain. They use no cards, Combat Intrigue, leaders, or resources, never retreat, and in a **faction seat** stand down if the token holder enters the seat, or if the token holder has an own troop there at commitment in the conflict region and held the token at the start of the round. If they stand down and another player has troops there, the region is shared between players. Neutral outposts have no faction and never stand down.

### 19.3 Dice chart

| d6 | Result |
|---:|---|
| 1–3 | Blank |
| 4 | 1 hit |
| 5 | 1 hit + 1 shield |
| 6 | 2 hits |

### 19.4 Costs

| Action | Cost |
|---|---|
| Extra march | 1 Spice |
| Deploy to captured base | 1 Solari per troop |
| Orbital deploy to conflict | 2 Spice per troop (1 with Spaceport; Shipping Lanes/Heighliner can reduce it further, minimum 1) |
| Claim after first | 1 Solari |
| Fortify | 1 Solari |
| Battle die | 1 Spice |
| Cancel hit | 1 Water |
| Reroll die | 1 Solari |
| Hire neutral | 1 Spice; requires 1 of your own troops in the battle, 2 influence, and not controlling the seat |
| Deep desert entry | 1 Water per troop per deep desert hex (unless you control Sietch Tabr or use a worm ride); also applies to orbital deployment into deep desert |
| Army upkeep | 1 Spice per set of 3 troops over support, or remove 1 troop per set |
| Desert upkeep | Region water cost, or lose 1 troop |

You may use only **one** of the three battle resource spends (Spice, Water, or Solari) per battle. Hiring a neutral troop and optional keyword costs (such as the Spice keyword or Shield Wall's 2 Spice) are separate from that limit.

### 19.5 Influence and alliances

| Map | Cap | Alliance |
|---|---|---|
| 19 Tight | 1 + faction regions + seat, max 4 | 3 influence + dominance + 2 faction regions |
| 37 Standard | 1 + faction regions + seat, max 4 | 4 influence + dominance + 3 faction regions |
| 61 Epic | 1 + faction regions + seat, max 4 | 4 influence + dominance + 4 faction regions |

**Seat:** counts as a controlled faction region and gives +1 cap in that faction (max 4).  
**Dominance:** most controlled faction regions in the bloc; ties = no one.  
**Presence:** troops without a marker give no income, dominance, influence cap, seat ability, or alliance credit.  
**Uncontrolled:** counts for no one.  
**Alliance token:** 1 VP while held; a holder keeps it unless another player becomes the unique dominant claimant and also meets the influence and minimum-region requirements. An unheld token goes to the unique dominant player who meets those requirements.

### 19.6 VP checklist

- [ ] Conflict card rewards.
- [ ] The Spice Must Flow Reserve cards in your deck (1 VP each; not a Battleground-specific reward).
- [ ] Influence track VP (per faction, while at 2 or more influence in that faction).
- [ ] Alliance token VP (conditional).
- [ ] Arrakeen at game end (+1).
- [ ] Most faction seats at game end (+1).
- [ ] House Objective (+1, optional, max 1).
- [ ] No VP for ordinary regions.

### 19.7 Setup checklist

- [ ] Map chosen and placed.
- [ ] Faction seats have 2 neutral defenders.
- [ ] Bases assigned (19-hex) or drafted (37/61-hex); unused bases, if any, are neutral outposts.
- [ ] Each player has 3 troops at home base, the rest of their troops in supply, 1 control marker on the home base, and 8–10 spare control markers or a tracking sheet.
- [ ] Policy board, decks, and Imperium row set up.
- [ ] First conflict revealed and flag placed.
- [ ] Secret commitment materials ready.
- [ ] Dice and spare markers ready.
---

## 20. Region appendix

This appendix lists every named region, its type, income, defense bonus, water cost, stack limit, and special rule. The JSON files are authoritative if a printed map and this table disagree.

**Reading the tables:** `Def` is the defender's bonus dice. `Water` is the end-of-round water cost. `Max` is the maximum troop stack **per player**; neutral defenders are a separate force and do not count against it. `VP` is an end-game bonus, not income. A dash means none. The same named region can have different income, terrain, or special rules on different maps; use the table for the map you are playing.

### 20.1 Special rulings

Region special text overrides the general rules. These rulings cover the specials that use a term not defined elsewhere.

- **Who can use a special.** Unless the text says otherwise, a region special is available to the player who controls the region. Terrain, defense, and battle specials apply to the battle as written even if the region is uncontrolled, and one-time effects on capture apply to the capturer.
- **Activated region specials.** Guild Bank, Tuek's Sietch, Smuggler's Den, and similar once-per-round specials are used during the controller's Command phase and cost 1 military action point. They do not count as a march. You must control the region. If a special states its own timing, follow that text.
- **Terrain restatements.** Some specials repeat the terrain bonus already in the `Def` column (ridge cover, pass, sink, sietch, craggy, fortress). Do not add it twice; `Def` is the final defense bonus.
- **Sardaukar Barracks.** The Barracks special applies to **all** your defending dice in a battle there. It is a region special, not the optional Sardaukar keyword in section 15.3, which affects one die (two with the Emperor alliance). The two are separate abilities.
- **Fremen support.** A player has "Fremen support" if they control Sietch Tabr or hold the Fremen alliance token. An attacker without Fremen support loses 1 die in Cielago North, Cielago South, and Meridian. The Great Flat's end-of-round hazard also spares a player with Fremen support.
- **Control and presence.** A region is controlled by the player whose control marker is there. Presence (troops without a marker) gives no income, influence, dominance, seat ability, or conflict bonus. Enemy troops do not remove or suppress a marker. A region can involve at most two players: its controller (if any) and at most one other player. A third player cannot enter. See section 4.
- **Local recruitment.** Carthag and Corrino Garrison recruit at the named region at the start of the round; the Imperial Basin recruits at your home base. These are deliberate local levies; they do not change the general pipeline for other troop gains. If the local region is at its stack limit, the recruited troop is lost.
- **Special deployment.** While you control **Imperial Depot**, it counts as a captured base for supply and deployment, and you place 1 additional troop there when you deploy to it. While you control **Guild Waystation**, it counts as a captured base for supply, and you may deploy to it from any controlled base for 1 Solari per troop. **Shipping Lanes** is not a supply base. A region that "counts as a captured base for supply" counts for army support and deployment while controlled, but it does not grant the printed home base bonus. Regions that count as a captured base for supply (supply outposts, Imperial Depot, Guild Waystation) do not place neutral defenders; claim them normally unless another rule does. An unused home base is different: it is a neutral outpost with 2 neutral defenders, and it becomes a supply base only after capture.
- **Forward orbital deployment.** While you control **Shipping Lanes**, your orbital deployments cost 1 Spice per troop (minimum 1). **Heighliner Landing** reduces orbital deployment to 1 Spice per troop when it is the conflict region; this applies to any player deploying there. The Spaceport's discount also applies. These discounts do not reduce the cost below 1 Spice per troop. Orbital deployment into a deep desert conflict region also pays the normal deep desert entry Water cost; the Spice cost is separate.
- **Retreat and control.** A retreating defender cedes the region: remove that defender's control marker. If no other player's troops remain and the attacker still has at least one own troop there, the attacker may claim the vacated region for free. Habbanya Ridge changes only the destination rules, not this control result.
- **Habbanya Ridge.** On the 37-hex map it is a smuggler water cache: it produces 1 Water and has no water cost. On the 19- and 61-hex maps it is a spice ridge with water cost 1. On every map it is a legal retreat destination even if another player's troops are there, as long as you have at least one of your own troops there. Normal retreat timing and stack limits apply.
- **The Emperor's Road.** A march whose path includes The Emperor's Road may move one additional hex, even on a map with normal 1-hex marches. No control of the road is required. The extra hex must continue along a legal connected path, cannot pass through enemy troops or neutral defenders, and cannot exceed the destination's stack limit. On the 61-hex map this can make a 3-hex march.
- **Arrakeen Outskirts.** Its free march applies when a card or special effect places troops there; a normal march does not trigger it. It is an additional free march and does not use the round's normal free march. It follows normal movement restrictions and cannot move troops out of a region containing another player's troops by this free march.
- **The Great Flat hazard.** Resolve it in Phase 5 (End of round) after desert water and before influence caps. Each player with troops there rolls separately; a player with Fremen support or who spends 1 Water ignores the result. The hazard can remove the last troop from the region.
- **Worm risk.** Worm risk is a scenario tag. The core worm track (section 15.4) uses only deep desert hexes and does not require a check in named regions. If a War Event or scenario calls for a worm risk check, roll 1d6: the worm attacks on a result less than or equal to the rating (risk 1 on a 1; risk 2 on a 1–2).
- **Troop movement specials.** Effects that move troops between controlled bases (Spaceport seat, Navigator's Keep, and the Guild alliance's Heighliner ability) are used during the Command phase and cost 1 military action point. They do not count as a march. They cannot move troops out of a region containing another player's troops by special movement; sending troops to the conflict region is not movement and does not unlock a region.
- **Arrakeen.** Its +1 combat strength applies in **policy combat** only, and only when Arrakeen is the conflict region. It stacks with the +1 for controlling the conflict region.

### 20.2 Conflict region mapping

Every core conflict card has a designed region on all three maps. The region's bloc, terrain, income, defense, water cost, and special rules apply to that round's conflict. Use the card table first; use the location table only for an expansion card that names a place not in the card table.

| Conflict card | Region | Bloc |
|---|---|---|
| Skirmish IIII | **Shield Wall** (`shield_wall`) | Neutral |
| Skirmish III | **Heighliner Landing** (`heighliner_landing`) | Spacing Guild |
| Skirmish II | **Tuek's Sietch** (`tueks_sietch`) | Fremen |
| Skirmish I | **Funeral Plain** (`funeral_plain`) | Bene Gesserit |
| Desert Power | **Cielago North** (`cielago_north`) | Fremen |
| Raid Stockpiles | **Arrakeen Outskirts** (`arrakeen_outskirts`) | Emperor |
| Cloak and Dagger | **Sihaya Ridge** (`sihaya_ridge`) | Bene Gesserit |
| Machinations | **Chapter House** (`chapter_house`) | Bene Gesserit |
| Sort Through the Chaos | **The Sink** (`the_sink`) | Neutral |
| Terrible Purpose | **Cielago North** (`cielago_north`) | Fremen |
| Guild Bank Raid | **Guild Bank** (`guild_bank`) | Spacing Guild |
| Siege of Arrakeen | **Arrakeen** (`arrakeen`) | Neutral |
| Siege of Carthag | **Carthag** (`carthag`) | Emperor |
| Secure Imperial Basin | **Imperial Basin** (`imperial_basin`) | Emperor |
| Battle for Imperial Basin | **Imperial Basin** (`imperial_basin`) | Emperor |
| Grand Vision | **Arrakeen** (`arrakeen`) | Neutral |
| Battle for Carthag | **Carthag** (`carthag`) | Emperor |
| Battle for Arrakeen | **Arrakeen** (`arrakeen`) | Neutral |

If a conflict region belongs to a faction bloc, any reward that lets the winner choose a faction is locked to that bloc's faction. Neutral conflicts keep a free choice.

**Expansion cards.** If a card names a location not in the card table, use this location mapping, then the nearest thematic region.

| Conflict card location | Region id |
|---|---|
| Arrakeen | `arrakeen` |
| Carthag | `carthag` |
| Imperial Basin | `imperial_basin` |
| Shield Wall | `shield_wall` |
| Sietch Tabr | `sietch_tabr` |
| Tuek's Sietch | `tueks_sietch` |
| Habbanya Ridge | `habbanya_ridge` |
| Cielago North | `cielago_north` |
| Cielago South | `cielago_south` |
| The Great Flat | `the_great_flat` |
| Spaceport | `spaceport` |
| Chapter House | `chapter_house` |
| Wind Pass | `wind_pass` |
| The Sink | `the_sink` |

The 19-, 37-, and 61-hex maps use the card assignments above. Optional shape maps use the location table; if a card has no matching region there, use the nearest thematic region, then Arrakeen. On the 19-hex map, use **Cielago North** for both **Cielago South** and **The Great Flat** if an expansion card names them.

### 20.3 19-hex Tight map (2 players)

**Arrakis Battleground — Tight (19 Hexes)** — 19 hexes, 19 named regions, 0 deep desert. Income limit: **2** regions.

#### Emperor (3 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Imperial Basin** | Seat | 1 Spice | +0 | 0 | 4 | — |
| **Carthag** | City | 1 Solari | +1 | 0 | 4 | — |
| **Arrakeen Outskirts** | Outskirts | 1 Solari | +0 | 0 | 4 | — |

| Region | Special rule |
|---|---|
| **Imperial Basin** | Emperor seat. +1 Emperor influence cap while controlled. At the start of each round, gain 1 troop at your home base. |
| **Carthag** | Recruit 1 troop here at the start of each round if you control it. |
| **Arrakeen Outskirts** | Urban supply: when a card or effect (not a normal march) places troops here, they may immediately make one free march. |

#### Spacing Guild (3 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Spaceport** | Seat | 1 Solari | +0 | 0 | 4 | — |
| **Guild Bank** | City | 1 Solari | +1 | 0 | 4 | — |
| **Heighliner Landing** | Spaceport | 1 Solari | +0 | 0 | 4 | — |

| Region | Special rule |
|---|---|
| **Spaceport** | Guild seat. +1 Guild influence cap while controlled. Orbital deployment costs 1 less Spice. Once per round, move 1 troop between two controlled bases. |
| **Guild Bank** | Banking: once per round, spend 1 Spice here to gain 1 Solari. |
| **Heighliner Landing** | Orbital deployment to this region costs 1 Spice per troop. |

#### Fremen (3 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Sietch Tabr** | Seat | 1 Water | +1 | 0 | 3 | — |
| **Tuek's Sietch** | Sietch | 1 Water | +1 | 0 | 3 | — |
| **Cielago North** | Desert | 1 Spice | +0 | 1 | 3 | — |

| Region | Special rule |
|---|---|
| **Sietch Tabr** | Fremen seat. +1 Fremen influence cap while controlled. Gain 1 Water at the start of each round; your troops ignore region water costs and deep desert entry costs. |
| **Tuek's Sietch** | Smuggler market: buy 1 intrigue card for 2 Solari once per round while controlled. |
| **Cielago North** | Open desert: attacker without Fremen support loses 1 die. |

#### Bene Gesserit (3 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Chapter House** | Seat | 1 Water | +1 | 0 | 3 | — |
| **Sihaya Ridge** | Ridge | 1 Spice | +1 | 1 | 3 | — |
| **Funeral Plain** | Plain | 1 Spice | +0 | 1 | 3 | — |

| Region | Special rule |
|---|---|
| **Chapter House** | Bene Gesserit seat. +1 Bene Gesserit influence cap while controlled. Draw 1 intrigue card at the start of each round. |
| **Sihaya Ridge** | Ridge cover: defender +1 die. |
| **Funeral Plain** | Bleak terrain: no special bonus. |

#### Neutral and strategic (5 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Arrakeen** | Capital | 1 Solari + 1 Spice | +0 | 0 | 5 | +1 |
| **Shield Wall** | Fortress | — | +2 | 0 | 5 | — |
| **Habbanya Ridge** | Ridge | 1 Spice | +1 | 1 | 3 | — |
| **Wind Pass** | Pass | — | +1 | 0 | 3 | — |
| **The Sink** | Sink | 1 Spice | -1 | 1 | 3 | — |

| Region | Special rule |
|---|---|
| **Arrakeen** | The Imperial capital. The player controlling Arrakeen gets +1 combat strength in policy combat when Arrakeen is the conflict region. |
| **Shield Wall** | Defender rolls +2 dice. Attacker may spend 2 Spice to ignore the bonus for one battle. |
| **Habbanya Ridge** | Smuggler routes: you may retreat into this region even if another player's troops are there, as long as you have at least one of your own troops there. The retreating troops must fit the stack limit. |
| **Wind Pass** | Chokepoint: no orbital deployment into or out of Wind Pass; defender +1 die. |
| **The Sink** | Exposed depression: defender -1 die (minimum 0). |

#### Home bases (2)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Mount Idaho** | Home base | — | +2 | 0 | 5 | — |
| **Broken Land** | Home base | — | +2 | 0 | 5 | — |

| Region | Special rule |
|---|---|
| **Mount Idaho** | Northern duel base. +1 Spice each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Broken Land** | Southern duel base. +1 Spice each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |

### 20.4 37-hex Standard map (3–4 players)

**Arrakis Battleground** — 37 hexes, 32 named regions, 5 deep desert. Income limit: **3** regions.

Deep desert hexes are summarized at the end of this map. The exact adjacency for every hex is in the JSON.

#### Emperor (5 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Imperial Basin** | Seat | 1 Spice | +0 | 0 | 4 | — |
| **Arrakeen Outskirts** | Outskirts | 1 Solari | +0 | 0 | 4 | — |
| **Corrino Garrison** | Garrison | 1 Troop | +1 | 0 | 4 | — |
| **Carthag** | City | 1 Solari | +1 | 0 | 4 | — |
| **Sardaukar Barracks** | Garrison | 1 Troop | +1 | 0 | 4 | — |

| Region | Special rule |
|---|---|
| **Imperial Basin** | Emperor seat. +1 Emperor influence cap while controlled. At the start of each round, gain 1 troop at your home base. |
| **Arrakeen Outskirts** | Urban supply: when a card or effect (not a normal march) places troops here, they may immediately make one free march. |
| **Corrino Garrison** | Recruit 1 troop here at the start of each round if you control it. |
| **Carthag** | Recruit 1 troop here at the start of each round if you control it. |
| **Sardaukar Barracks** | While you control this region, your defending dice hit on 3+. |

#### Spacing Guild (5 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Spaceport** | Seat | 1 Solari | +0 | 0 | 4 | — |
| **Guild Bank** | City | 1 Solari | +1 | 0 | 4 | — |
| **Heighliner Landing** | Spaceport | 1 Solari | +0 | 0 | 4 | — |
| **Navigator's Keep** | Fortress | 1 Solari | +2 | 0 | 4 | — |
| **Shipping Lanes** | Spaceport | 1 Solari | +0 | 0 | 4 | — |

| Region | Special rule |
|---|---|
| **Spaceport** | Guild seat. +1 Guild influence cap while controlled. Orbital deployment costs 1 less Spice. Once per round, move 1 troop between two controlled bases. |
| **Guild Bank** | Banking: once per round, spend 1 Spice here to gain 1 Solari. |
| **Heighliner Landing** | Orbital deployment to this region costs 1 Spice per troop. |
| **Navigator's Keep** | Guild navigation: once per round, teleport 1 troop between two controlled bases. |
| **Shipping Lanes** | While you control this region, your orbital deployments cost 1 Spice per troop (minimum 1). |

#### Fremen (5 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Sietch Tabr** | Seat | 1 Water | +1 | 0 | 3 | — |
| **Tuek's Sietch** | Sietch | 1 Water | +1 | 0 | 3 | — |
| **Cielago North** | Desert | 1 Spice | +0 | 1 | 3 | — |
| **Cielago South** | Desert | 1 Spice | +0 | 1 | 3 | — |
| **The Great Flat** | Great Flat | 2 Spice | +0 | 2 | 3 | — |

| Region | Special rule |
|---|---|
| **Sietch Tabr** | Fremen seat. +1 Fremen influence cap while controlled. Gain 1 Water at the start of each round; your troops ignore region water costs and deep desert entry costs. |
| **Tuek's Sietch** | Smuggler market: while you control this region, you may buy 1 intrigue card for 2 Solari once per round. |
| **Cielago North** | Open desert: attacker without Fremen support loses 1 die. |
| **Cielago South** | Open desert: attacker without Fremen support loses 1 die. |
| **The Great Flat** | Spice harvest: this region produces 2 Spice. At the end of the round, each player with troops here rolls 1d6: on 1–2, that player loses 1 troop unless they have Fremen support or spend 1 Water. |

#### Bene Gesserit (5 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Chapter House** | Seat | 1 Water | +1 | 0 | 3 | — |
| **Sihaya Ridge** | Ridge | 1 Spice | +1 | 1 | 3 | — |
| **Funeral Plain** | Plain | 1 Spice | +0 | 1 | 3 | — |
| **Meridian** | Desert | 1 Spice | +0 | 1 | 3 | — |
| **Hagga Basin** | Basin | 1 Spice | +0 | 1 | 3 | — |

| Region | Special rule |
|---|---|
| **Chapter House** | Bene Gesserit seat. +1 Bene Gesserit influence cap while controlled. Draw 1 intrigue card at the start of each round. |
| **Sihaya Ridge** | Ridge cover: defender +1 die. |
| **Funeral Plain** | Bleak terrain: no special bonus. |
| **Meridian** | Open desert: attacker without Fremen support loses 1 die. |
| **Hagga Basin** | Basin: spice-rich, no cover. |

#### Neutral and strategic (8 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Arrakeen** | Capital | 1 Solari + 1 Spice | +0 | 0 | 5 | +1 |
| **Shield Wall** | Fortress | — | +2 | 0 | 5 | — |
| **Habbanya Ridge** | Ridge | 1 Water | +1 | 0 | 3 | — |
| **Wind Pass** | Pass | — | +1 | 0 | 3 | — |
| **Cielago Depression** | Depression | 1 Spice | +0 | 1 | 3 | — |
| **The Minor Erg** | Erg | 1 Spice | +0 | 1 | 3 | — |
| **The Sink** | Sink | 1 Spice | -1 | 1 | 3 | — |
| **The Craggy Bottom** | Craggy | 1 Solari | +1 | 0 | 3 | — |

| Region | Special rule |
|---|---|
| **Arrakeen** | The Imperial capital. The player controlling Arrakeen gets +1 combat strength in policy combat when Arrakeen is the conflict region. |
| **Shield Wall** | Defender rolls +2 dice. Attacker may spend 2 Spice to ignore this bonus for one battle. |
| **Habbanya Ridge** | Smuggler water cache: produces 1 Water and has no water cost. Smuggler routes: you may retreat into this region even if another player's troops are there, as long as you have at least one of your own troops there. The retreating troops must fit the stack limit. |
| **Wind Pass** | Chokepoint: troops cannot use orbital deployment into or out of Wind Pass; defender +1 die. |
| **Cielago Depression** | Deep desert depression: worm risk 2. |
| **The Minor Erg** | Erg: open sand, no cover. |
| **The Sink** | Exposed depression: defender -1 die (minimum 0). |
| **The Craggy Bottom** | Supply outpost: while controlled, counts as a captured base for supply. |

#### Home bases (4)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Mount Idaho** | Home base | — | +2 | 0 | 5 | — |
| **Arsunt** | Home base | — | +2 | 0 | 5 | — |
| **Broken Land** | Home base | — | +2 | 0 | 5 | — |
| **Rock Outcroppings** | Home base | — | +2 | 0 | 5 | — |

| Region | Special rule |
|---|---|
| **Mount Idaho** | Northern home base. +1 Water at the start of each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Arsunt** | Eastern home base. +1 Solari at the start of each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Broken Land** | Southern home base. +1 Spice at the start of each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Rock Outcroppings** | Western home base. +1 Troop at the start of each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |

#### Deep desert (5 hexes)

All deep desert hexes have **water cost 1**, **max stack 3 per player**, **worm risk 2**, and no income. Players who do not control Sietch Tabr must pay 1 Water per troop per deep desert hex entered. The Sietch Tabr controller ignores the entry cost and the end-of-round water cost. At the end of the round, other players pay 1 Water per region with troops or lose 1 troop there.

| Hexes | Water | Worm risk | Max |
|---|---:|---:|---:|
| Deep Desert 1–5 | 1 | 2 | 3 |

### 20.5 61-hex Epic map (5–6 players)

**Arrakis Battleground — Epic (61 Hexes)** — 61 hexes, 48 named regions, 13 deep desert. Income limit: **4** regions.

Deep desert hexes are summarized at the end of this map. The exact adjacency for every hex is in the JSON.

#### Emperor (6 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Imperial Basin** | Seat | 1 Spice | +0 | 0 | 4 | — |
| **Arrakeen Outskirts** | Outskirts | 1 Solari | +0 | 0 | 4 | — |
| **Corrino Garrison** | Garrison | 1 Troop | +1 | 0 | 4 | — |
| **Carthag** | City | 1 Solari | +1 | 0 | 4 | — |
| **Sardaukar Barracks** | Garrison | 1 Troop | +1 | 0 | 4 | — |
| **Imperial Depot** | Garrison | 1 Troop | +1 | 0 | 4 | — |

| Region | Special rule |
|---|---|
| **Imperial Basin** | Emperor seat. +1 Emperor influence cap while controlled. At the start of each round, gain 1 troop at your home base. |
| **Arrakeen Outskirts** | Urban supply: when a card or effect (not a normal march) places troops here, they may immediately make one free march. |
| **Corrino Garrison** | Recruit 1 troop here at the start of each round if you control it. |
| **Carthag** | Recruit 1 troop here at the start of each round if you control it. |
| **Sardaukar Barracks** | While you control this region, your defending dice hit on 3+. |
| **Imperial Depot** | Imperial logistics: counts as a captured base for supply while controlled. +1 troop when you deploy here. |

#### Spacing Guild (6 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Spaceport** | Seat | 1 Solari | +0 | 0 | 4 | — |
| **Guild Bank** | City | 1 Solari | +1 | 0 | 4 | — |
| **Heighliner Landing** | Spaceport | 1 Solari | +0 | 0 | 4 | — |
| **Navigator's Keep** | Fortress | — | +2 | 0 | 5 | — |
| **Shipping Lanes** | Spaceport | 1 Solari | +0 | 0 | 4 | — |
| **Guild Waystation** | Spaceport | 1 Solari | +0 | 0 | 4 | — |

| Region | Special rule |
|---|---|
| **Spaceport** | Guild seat. +1 Guild influence cap while controlled. Orbital deployment costs 1 less Spice. Once per round, move 1 troop between two controlled bases. |
| **Guild Bank** | Banking: once per round, spend 1 Spice here to gain 1 Solari. |
| **Heighliner Landing** | Orbital deployment to this region costs 1 Spice per troop. |
| **Navigator's Keep** | Guild navigation: teleport 1 troop between controlled bases once per round. |
| **Shipping Lanes** | While you control this region, your orbital deployments cost 1 Spice per troop (minimum 1). |
| **Guild Waystation** | Waystation: counts as a captured base for supply while controlled. Troops may deploy here from any controlled base for 1 Solari. |

#### Fremen (6 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Sietch Tabr** | Seat | 1 Water | +1 | 0 | 3 | — |
| **Tuek's Sietch** | Sietch | 1 Water | +1 | 0 | 3 | — |
| **Cielago North** | Desert | 1 Spice | +0 | 1 | 3 | — |
| **Cielago South** | Desert | 1 Spice | +0 | 1 | 3 | — |
| **The Great Flat** | Great Flat | 2 Spice | +0 | 2 | 3 | — |
| **Sietch Makab** | Sietch | 1 Water | +1 | 0 | 3 | — |

| Region | Special rule |
|---|---|
| **Sietch Tabr** | Fremen seat. +1 Fremen influence cap while controlled. Gain 1 Water at the start of each round; your troops ignore region water costs and deep desert entry costs. |
| **Tuek's Sietch** | Smuggler market: buy 1 intrigue card for 2 Solari once per round while controlled. |
| **Cielago North** | Open desert: attacker without Fremen support loses 1 die. |
| **Cielago South** | Open desert: attacker without Fremen support loses 1 die. |
| **The Great Flat** | Spice harvest: this region produces 2 Spice. At the end of the round, each player with troops here rolls 1d6: on 1–2, that player loses 1 troop unless they have Fremen support or spend 1 Water. |
| **Sietch Makab** | Hidden sietch: defender +1 die. |

#### Bene Gesserit (6 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Chapter House** | Seat | 1 Water | +1 | 0 | 3 | — |
| **Sihaya Ridge** | Ridge | 1 Spice | +1 | 1 | 3 | — |
| **Funeral Plain** | Plain | 1 Spice | +0 | 1 | 3 | — |
| **Meridian** | Desert | 1 Spice | +0 | 1 | 3 | — |
| **Hagga Basin** | Basin | 1 Spice | +0 | 1 | 3 | — |
| **Reverend Mother's Retreat** | Chapter House | 1 Water | +1 | 0 | 3 | — |

| Region | Special rule |
|---|---|
| **Chapter House** | Bene Gesserit seat. +1 Bene Gesserit influence cap while controlled. Draw 1 intrigue card at the start of each round. |
| **Sihaya Ridge** | Ridge cover: defender +1 die. |
| **Funeral Plain** | Bleak terrain: no special bonus. |
| **Meridian** | Open desert: attacker without Fremen support loses 1 die. |
| **Hagga Basin** | Basin: spice-rich, no cover. |
| **Reverend Mother's Retreat** | Retreat: draw 1 intrigue card when you win a battle here. |

#### Neutral and strategic (18 regions)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Arrakeen** | Capital | 1 Solari + 1 Spice | +0 | 0 | 5 | +1 |
| **Shield Wall** | Fortress | — | +2 | 0 | 5 | — |
| **Habbanya Ridge** | Ridge | 1 Spice | +1 | 1 | 3 | — |
| **Cielago Depression** | Depression | 1 Spice | +0 | 1 | 3 | — |
| **The Sink** | Sink | 1 Spice | -1 | 1 | 3 | — |
| **Wind Pass** | Pass | — | +1 | 0 | 3 | — |
| **The Minor Erg** | Erg | 1 Spice | +0 | 1 | 3 | — |
| **Arsunt Outskirts** | Craggy | 1 Solari | +1 | 0 | 3 | — |
| **The Craggy Bottom** | Craggy | 1 Solari | +1 | 0 | 3 | — |
| **Broken Shield** | Plain | — | +0 | 1 | 3 | — |
| **Oxtyn** | Outskirts | 2 Solari | +0 | 0 | 4 | — |
| **Smuggler's Den** | Craggy | 1 Solari | +1 | 0 | 3 | — |
| **The Belly of the Worm** | Depression | 1 Spice | +0 | 1 | 3 | — |
| **The Great Erg** | Erg | 1 Spice | +0 | 1 | 3 | — |
| **Habbanya Erg** | Erg | 1 Spice | +0 | 1 | 3 | — |
| **The Emperor's Road** | Pass | — | +1 | 0 | 3 | — |
| **The Lost Harvester** | Craggy | 1 Solari | +1 | 0 | 3 | — |
| **The Worm's Mouth** | Depression | 1 Spice | +0 | 1 | 3 | — |

| Region | Special rule |
|---|---|
| **Arrakeen** | The Imperial capital. The player controlling Arrakeen gets +1 combat strength in policy combat when Arrakeen is the conflict region. |
| **Shield Wall** | Defender rolls +2 dice. Attacker may spend 2 Spice to ignore the bonus for one battle. |
| **Habbanya Ridge** | Smuggler routes: you may retreat into this region even if another player's troops are there, as long as you have at least one of your own troops there. The retreating troops must fit the stack limit. |
| **Cielago Depression** | Deep desert depression: worm risk 2. |
| **The Sink** | Exposed depression: defender -1 die (minimum 0). |
| **Wind Pass** | Chokepoint: no orbital deployment into or out of Wind Pass; defender +1 die. |
| **The Minor Erg** | Erg: open sand, no cover. |
| **Arsunt Outskirts** | Supply outpost: while controlled, counts as a captured base for supply. |
| **The Craggy Bottom** | Rocky terrain: defender +1 die. |
| **Broken Shield** | Badlands: no cover, no income. |
| **Oxtyn** | Village: this region produces 2 Solari while controlled. |
| **Smuggler's Den** | Smuggler's Den: buy 1 intrigue card for 2 Solari once per round. |
| **The Belly of the Worm** | Worm country: worm risk 2. |
| **The Great Erg** | Great erg: open sand, spice-rich. |
| **Habbanya Erg** | Erg: open sand, no cover. |
| **The Emperor's Road** | Imperial road: +1 movement when marching along this route. |
| **The Lost Harvester** | Salvage: gain 1 Spice when you capture this region. |
| **The Worm's Mouth** | Worm country: worm risk 2. |

#### Home bases (6)

| Region | Type | Income | Def | Water | Max | VP |
|---|---|---|---:|---:|---:|---:|
| **Mount Idaho** | Home base | — | +2 | 0 | 5 | — |
| **Arsunt** | Home base | — | +2 | 0 | 5 | — |
| **Red Wall** | Home base | — | +2 | 0 | 5 | — |
| **Broken Land** | Home base | — | +2 | 0 | 5 | — |
| **Habbanya Sietch** | Home base | — | +2 | 0 | 5 | — |
| **Rock Outcroppings** | Home base | — | +2 | 0 | 5 | — |

| Region | Special rule |
|---|---|
| **Mount Idaho** | Northern home base. +1 Water each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Arsunt** | Northeastern home base. +1 Solari each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Red Wall** | Eastern home base. +1 Troop each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Broken Land** | Southern home base. +1 Spice each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Habbanya Sietch** | Southwestern home base. +1 Water each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |
| **Rock Outcroppings** | Western home base. +1 Solari each round. Cannot be captured; each adjacent region with at least one enemy player's troop reduces income by 1. |

#### Deep desert (13 hexes)

All deep desert hexes have **water cost 1**, **max stack 3 per player**, **worm risk 2**, and no income. Players who do not control Sietch Tabr must pay 1 Water per troop per deep desert hex entered. The Sietch Tabr controller ignores the entry cost and the end-of-round water cost. At the end of the round, other players pay 1 Water per region with troops or lose 1 troop there.

| Hexes | Water | Worm risk | Max |
|---|---:|---:|---:|
| Deep Desert 1–13 | 1 | 2 | 3 |

### 20.6 Adjacency and digital play

Every region's `adjacent` array is in the JSON. For digital play, use that array as the legal movement graph. For tabletop play, the printed hex edges are the graph. If an edge is unclear, the JSON wins.

The JSON also includes `q`/`r` axial coordinates, `x`/`y` pixel positions, `ring`, `tags`, `supply_range`, `starting_defenders`, and `endgame_vp`. Those fields are for map rendering and future app support; they are not needed during normal play.

---

## 21. Playtest notes and credits

### 21.1 What this version is

This is **Dune: Ultimate, version 0.1**, a playtest draft. The core loop is complete and playable, but the numbers are not final. The three maps, the troop pipeline, the secret commitment, and the battle chart are the stable parts. The optional modules, expansion conversions, and the 61-hex six-base overlap are the parts most likely to change.

The design goal was not to add a second game on top of Dune: Imperium. It was to make the existing conflict **physical**:

- the conflict card has a place;
- the place has a garrison;
- the garrison has a supply line;
- the supply line has a cost;
- the cost creates a choice.

If a rule does not serve that loop, cut it. If a rule makes the map feel like a spreadsheet, simplify it.

### 21.2 What to test first

**Game 1: the standard game.**

- 4 players, 37-hex map, 10 VP, no optional modules.
- Use the base game leaders.
- Play at least 6 rounds, even if the VP target is not reached. The point is to see the pipeline.

Watch for:

- How many rounds does it take for the first troop to reach the conflict region?
- Does anyone run out of things to do in the Command phase?
- Is the 3-troop support per base too tight or too generous?
- Does the influence cap feel like a constraint or a punishment?
- Are battles decisive enough, or do they stall?

**Game 2: the duel.**

- 2 players, 19-hex map, 8 VP.
- No deep desert.
- Test whether the 3-influence alliance is too easy or too hard.
- Test whether the mirrored bases are actually balanced.

**Game 3: the epic.**

- 5 or 6 players, 61-hex map, 10 VP.
- Test the 2-hex march.
- Test the six-base/four-faction overlap.
- Test downtime. If a round takes more than 15 minutes per player, the map is too big or the Secret commitment is too slow.

### 21.3 Known risks

1. **Complexity.** The expansion adds a second board, a troop pipeline, a secret commitment, and a battle sub-system. That is a lot for new players. Teach the base game first, then add the map in the second game.
2. **Length.** The 61-hex map can run long, especially with 6 players. Use the 10 VP target, or split into two 3-player tables.
3. **Supply bookkeeping.** Counting troops and bases at the end of each round is the least elegant part. A player aid with a support track helps. If it becomes tedious, drop army support and keep only desert water.
4. **Secret commitment paralysis.** Some players will agonize over their order and battle spends. Use a 30-second timer once everyone knows the rules. The bluff is fun; the analysis is not.
5. **Faction seat power.** The Chapter House (intrigue) and Imperial Basin (free troop) are strong. If one seat dominates your table, reduce its start-of-round ability to once every other round.
6. **Sietch Tabr water immunity.** The Sietch Tabr controller can camp in the deep desert for free. If that becomes oppressive, charge that player 1 Water per **two** troops in deep desert, or limit the immunity to desert regions adjacent to a region they control.
7. **Six bases, four factions.** The 61-hex map gives the Emperor and the Spacing Guild two bases each. This is deliberate, but it may create a kingmaker or a crowded bloc. Test drafting and base placement carefully.
8. **Alliance token VP loss.** Losing 1 VP at the end of a round can feel harsh. If your group dislikes it, make the alliance token worth 1 VP at game end only, not while held.
9. **Battle dice swing.** The d6 chart is swingy by design. If battles feel too random, use the low-luck variant.
10. **Map art.** The current maps are schematic. They are readable, not final production art. Use them for playtesting, not for a commercial product.

### 21.4 Feedback questions

If you playtest, note the answers to these:

1. How many rounds did the game last?
2. How many Battleground battles were fought per round, on average?
3. Did any player win without winning a single Battleground battle? (If yes, the map may be too optional.)
4. Did any player win without winning a single conflict? (If yes, the map may be too strong.)
5. Was the influence cap checked correctly every round?
6. Did the 8-dice cap ever bind?
7. Did anyone use orbital deployment? How often?
8. Did anyone use the deep desert? Why?
9. Did the 19-hex map feel too small or too big?
10. Did the 61-hex map feel too slow?

### 21.5 Design intent

The expansion is built on four principles:

- **The base game stays in charge.** The policy board is still the main engine. The map feeds it, taxes it, and sometimes denies it.
- **Territory is a means, not a score.** In the core game, ordinary regions do not give VP directly. They give influence capacity, troop access, and conflict bonuses. Only Arrakeen and the most-faction-seats bonus are control-based VP (campaign mode is the optional exception). This keeps the game from becoming a map-painting contest.
- **Every battle is a trade.** Troops sent to the conflict region score the conflict but leave the map. Troops held on the Battleground defend the ground but score no conflict. The Secret commitment makes that trade explicit: you choose where to attack, and how many conflict-region troops to commit.
- **No player elimination.** Losing a battle should hurt, not end the game. Rebuilding is part of the strategy.

The design borrows ideas from:

- **Scythe:** a contested map with a clear economic engine and a central objective.
- **Root:** asymmetric factions, territorial control, and a political layer that rewards positioning.
- **Burgundy:** route-building and spatial planning, but without the tile-laying.
- **Dune: Imperium:** deck-building, worker placement, influence, and conflict.

The goal is not to copy those games. It is to use their lessons to make Dune: Imperium's conflict feel like a war over Arrakis.

### 21.6 Version history

**v0.1 — playtest draft**

- Expansion name: **Dune: Ultimate** (formerly *The Battleground*). The map-and-battle subsystem remains **The Battleground**.
- Initial 37-hex standard map.
- 19-hex tight map for 2 players.
- 61-hex epic map for 5–6 players.
- Troop pipeline: home base → captured base → conflict region → policy combat.
- Secret commitment: simultaneous hidden Battleground orders; battles are attack-only; the conflict region feeds policy combat through policy bases.
- Dice combat with Imperium cards, intrigue, leaders, terrain, and resources.
- Influence cap, dominance, faction seats, and alliance tokens.
- Region income, army support, desert water, and blockades.
- Optional House Objectives, War Events, Battle Tactics, worm track, diplomacy, and campaign mode.
- Compatibility notes for Rise of Ix, Immortality, Uprising, and Bloodlines.

### 21.7 Credits

- **Design:** fan-made expansion for Dune: Imperium.
- **Base game:** Dune: Imperium, designed by Paul Dennen, published by Dire Wolf Digital.
- **Dune setting:** created by Frank Herbert; Dune rights are held by the Herbert estate and Legendary Pictures.
- **Map data and SVG/PNG files:** generated for this project, using canonical Dune place names from the base game's conflict deck.
- **Playtesting:** your table.

### 21.8 Legal

This is an unofficial, non-commercial fan expansion. It is not affiliated with Dire Wolf Digital, Legendary Pictures, or the Herbert estate. Do not sell it, print it for resale, or upload it to a commercial print-on-demand service. Use it for personal playtesting and home play.

Dune and Dune: Imperium are trademarks of their respective owners. All game rules and card text referenced here remain the property of their owners. This document only adds original fan-made rules and map data.

### 21.9 Maintaining and upgrading this manual

`README.md` is the assembled master manual. Do not edit it directly; edit the source parts and rebuild.

| File | Contents |
|---|---|
| `README.part1.md` | Introduction, components, map anatomy, factions, troops, control |
| `README.part2.md` | Setup, round sequence, Command and Battleground actions |
| `README.part3.md` | Secret commitment, battles, policy combat, influence and alliances |
| `README.part4.md` | Economy, scoring, player counts, optional modules, expansion compatibility |
| `README.part5.md` | Strategy, FAQ, quick reference |
| `README.part6.md` | Generated region appendix and special rulings; do not hand-edit |
| `README.part7.md` | Playtest notes, credits, legal, this maintenance section, quick start |

**Build and check:**

```bash
bash tools/build_readme.sh
```

The build script regenerates `README.part6.md` from the map JSON, synchronizes the unsuffixed 37-hex aliases, assembles `README.md`, and runs the structural and map validators. To run the checks without rebuilding:

```bash
python3 tools/audit_readme.py
python3 tools/validate_map.py
```

Both checks must print `ISSUES: 0`.

**Rules authority:**

1. This manual is the authority for play.
2. The map JSON files are the authority for region names, coordinates, adjacency, income, defense, water cost, and stack limits.
3. The SVG and PNG files are visual references; if a printed map disagrees with the JSON, the JSON wins.

**Upgrade guardrails:**

- Keep the base game's policy board, deck-building, worker placement, influence tracks, and conflict deck as the engine.
- Troops are recruited at home bases; do not restore the base game's free Combat-space deployment.
- A troop in the conflict region can be committed for policy strength; a troop in any other region fights on the Battleground. Do not let one troop do both.
- Control still requires an own troop and the absence of enemy troops and neutral defenders.
- Influence caps and alliances still depend on controlled faction regions.
- Update every affected section, FAQ entry, quick-reference row, and optional-module rule when changing a number or timing rule.
- Rebuild and rerun both validators after any rules or map change. Structural checks do not catch semantic contradictions, so review the changed passages manually.

---

## Quick start

If you are about to play your first game, do this:

1. Use the **37-hex map** with **4 players** and **10 VP**.
2. Draft bases; place 3 troops at your home base.
3. Put 2 neutral defenders on each faction seat.
4. Reveal the first conflict and place the flag.
5. Play the normal policy board.
6. In the Command phase, move troops from your home base toward the conflict region and other regions.
7. After Command, secretly choose your Battleground order and conflict commitment, reveal together, and fight only the regions you attacked.
8. In Combat, move conflict-region troops to policy bases, commit to the conflict zone, resolve the conflict, then return survivors.
9. Check influence caps and alliances at the end of the round.
10. Do not use optional modules until game 2.

If you only remember one rule, remember this:

> **A troop in the conflict region chooses how much to commit: win the conflict, or preserve troops in the base. Committed troops survive only for the highest committer; base troops always survive.**
