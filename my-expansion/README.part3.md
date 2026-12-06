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
