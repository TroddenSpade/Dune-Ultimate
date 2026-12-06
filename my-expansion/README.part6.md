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

