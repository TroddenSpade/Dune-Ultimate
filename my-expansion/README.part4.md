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
