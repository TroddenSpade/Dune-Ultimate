import json
import os

BASE = os.path.dirname(os.path.abspath(__file__))
DOCS = {
    "19": json.load(open(os.path.join(BASE, "battleground_map_19.json"))),
    "37": json.load(open(os.path.join(BASE, "battleground_map_37.json"))),
    "61": json.load(open(os.path.join(BASE, "battleground_map_61.json"))),
}

BLOCS = [
    ("emperor", "Emperor"),
    ("guild", "Spacing Guild"),
    ("fremen", "Fremen"),
    ("bene_gesserit", "Bene Gesserit"),
    (None, "Neutral and strategic"),
]


def esc(text):
    return (text or "").replace("|", "\\|").replace("\n", " ").strip()


def income_text(income):
    if not income:
        return "—"
    parts = []
    for key, label in [
        ("solari", "Solari"),
        ("spice", "Spice"),
        ("water", "Water"),
        ("troop", "Troop"),
        ("intrigue", "Intrigue"),
        ("influence", "Influence"),
    ]:
        value = income.get(key)
        if value:
            parts.append(f"{value} {label}")
    return " + ".join(parts) if parts else "—"


def type_text(region):
    if region.get("is_seat"):
        return "Seat"
    if region.get("is_home_base"):
        return "Home base"
    return region["type"].replace("_", " ").title()


def base_bonus_text(region):
    bonus = region.get("base_bonus") or {}
    if not bonus:
        return ""
    parts = []
    for key, label in [("solari", "Solari"), ("spice", "Spice"), ("water", "Water"), ("troop", "Troop")]:
        if bonus.get(key):
            parts.append(f"{bonus[key]} {label}")
    return "Base bonus: " + ", ".join(parts) + "."


def stats_table(regions):
    lines = [
        "| Region | Type | Income | Def | Water | Max | VP |",
        "|---|---|---|---:|---:|---:|---:|",
    ]
    for r in regions:
        vp = r.get("endgame_vp") or 0
        vp_text = f"+{vp}" if vp else "—"
        lines.append(
            f"| **{esc(r['name'])}** | {type_text(r)} | {income_text(r.get('income', {}))} | "
            f"{r.get('defense_bonus', 0):+d} | {r.get('water_cost', 0)} | {r.get('max_stack', 0)} | {vp_text} |"
        )
    return "\n".join(lines)


def specials_table(regions):
    rows = []
    for r in regions:
        special = esc(r.get("special", ""))
        if special:
            rows.append((r, special))
    if not rows:
        return ""
    lines = [
        "| Region | Special rule |",
        "|---|---|",
    ]
    for r, special in rows:
        lines.append(f"| **{esc(r['name'])}** | {special} |")
    return "\n".join(lines)


def group(doc, bloc):
    regions = []
    for r in doc["regions"]:
        if r.get("is_deep_desert"):
            continue
        if bloc is None:
            if r.get("bloc") is None and not r.get("is_home_base"):
                regions.append(r)
        elif r.get("bloc") == bloc and not r.get("is_home_base"):
            regions.append(r)
    return regions


def home_bases(doc):
    return [r for r in doc["regions"] if r.get("is_home_base")]


def deep_desert(doc):
    return [r for r in doc["regions"] if r.get("is_deep_desert")]


def map_section(key, title, doc):
    lines = []
    lines.append(f"### 20.{key} {title}")
    lines.append("")
    m = doc["map"]
    lines.append(
        f"**{m['name']}** — {m['total_hexes']} hexes, {m['named_regions']} named regions, "
        f"{m['deep_desert_hexes']} deep desert. Income limit: "
        f"**{doc['rules_constants']['income_upkeep']['max_income_regions']}** regions."
    )
    lines.append("")
    if deep_desert(doc):
        lines.append(
            "Deep desert hexes are summarized at the end of this map. The exact adjacency for every hex is in the JSON."
        )
        lines.append("")

    for bloc, label in BLOCS:
        regions = group(doc, bloc)
        if not regions:
            continue
        lines.append(f"#### {label} ({len(regions)} regions)")
        lines.append("")
        lines.append(stats_table(regions))
        lines.append("")
        specials = specials_table(regions)
        if specials:
            lines.append(specials)
            lines.append("")

    bases = home_bases(doc)
    if bases:
        lines.append(f"#### Home bases ({len(bases)})")
        lines.append("")
        lines.append(stats_table(bases))
        lines.append("")
        specials = specials_table(bases)
        if specials:
            lines.append(specials)
            lines.append("")

    deep = deep_desert(doc)
    if deep:
        lines.append(f"#### Deep desert ({len(deep)} hexes)")
        lines.append("")
        lines.append(
            "All deep desert hexes have **water cost 1**, **max stack 3 per player**, **worm risk 2**, and no income. "
            "Players who do not control Sietch Tabr must pay 1 Water per troop per deep desert hex entered. The Sietch Tabr controller "
            "ignores the entry cost and the end-of-round water cost. At the end of the round, other players pay "
            "1 Water per region with troops or lose 1 troop there."
        )
        lines.append("")
        lines.append("| Hexes | Water | Worm risk | Max |")
        lines.append("|---|---:|---:|---:|")
        lines.append(f"| Deep Desert 1–{len(deep)} | 1 | 2 | 3 |")
        lines.append("")

    return "\n".join(lines)


def main():
    out = []
    out.append("---")
    out.append("")
    out.append("## 20. Region appendix")
    out.append("")
    out.append(
        "This appendix lists every named region, its type, income, defense bonus, water cost, stack limit, "
        "and special rule. The JSON files are authoritative if a printed map and this table disagree."
    )
    out.append("")
    out.append(
        "**Reading the tables:** `Def` is the defender's bonus dice. `Water` is the end-of-round water cost. "
        "`Max` is the maximum troop stack **per player**; neutral defenders are a separate force and do not count against it. "
        "`VP` is an end-game bonus, not income. A dash means none. "
        "The same named region can have different income, terrain, or special rules on different maps; use the table "
        "for the map you are playing."
    )
    out.append("")
    out.append("### 20.1 Special rulings")
    out.append("")
    out.append(
        "Region special text overrides the general rules. These rulings cover the specials that use a term "
        "not defined elsewhere."
    )
    out.append("")
    out.append(
        "- **Who can use a special.** Unless the text says otherwise, a region special is available to the player "
        "who controls the region. Terrain, defense, and battle specials apply to the battle as written even if the "
        "region is uncontrolled, and one-time effects on capture apply to the capturer."
    )
    out.append(
        "- **Activated region specials.** Guild Bank, Tuek's Sietch, Smuggler's Den, and similar once-per-round "
        "specials are used during the controller's Command phase and cost 1 military action point. They do not count "
        "as a march. You must control the region. If a special states its own timing, follow that text."
    )
    out.append(
        "- **Terrain restatements.** Some specials repeat the terrain bonus already in the `Def` column "
        "(ridge cover, pass, sink, sietch, craggy, fortress). Do not add it twice; `Def` is the final defense bonus."
    )
    out.append(
        "- **Sardaukar Barracks.** The Barracks special applies to **all** your defending dice in a battle there. "
        "It is a region special, not the optional Sardaukar keyword in section 15.3, which affects one die "
        "(two with the Emperor alliance). The two are separate abilities."
    )
    out.append(
        "- **Fremen support.** A player has \"Fremen support\" if they control Sietch Tabr or hold the Fremen "
        "alliance token. An attacker without Fremen support loses 1 die in Cielago North, Cielago South, and Meridian. "
        "The Great Flat's end-of-round hazard also spares a player with Fremen support."
    )
    out.append(
        "- **Control and presence.** A region is controlled by the player whose control marker is there. Presence "
        "(troops without a marker) gives no income, influence, dominance, seat ability, or conflict bonus. Enemy "
        "troops do not remove or suppress a marker. A region can involve at most two players: its controller (if any) "
        "and at most one other player. A third player cannot enter. See section 4."
    )
    out.append(
        "- **Local recruitment.** Carthag and Corrino Garrison recruit at the named region at the start of the round; "
        "the Imperial Basin recruits at your home base. These are deliberate local levies; they do not change the "
        "general pipeline for other troop gains. If the local region is at its stack limit, the recruited troop is lost."
    )
    out.append(
        "- **Special deployment.** While you control **Imperial Depot**, it counts as a captured base for supply and "
        "deployment, and you place 1 additional troop there when you deploy to it. While you control **Guild "
        "Waystation**, it counts as a captured base for supply, and you may deploy to it from any controlled base for "
        "1 Solari per troop. **Shipping Lanes** is not a supply base. A region that \"counts as a captured base for "
        "supply\" counts for army support and deployment while controlled, but it does not grant the printed home base "
        "bonus. Regions that count as a captured base for supply (supply outposts, Imperial Depot, Guild Waystation) "
        "do not place neutral defenders; claim them normally unless another rule does. An unused home base is different: "
        "it is a neutral outpost with 2 neutral defenders, and it becomes a supply base only after capture."
    )
    out.append(
        "- **Forward orbital deployment.** While you control **Shipping Lanes**, your orbital deployments cost "
        "1 Spice per troop (minimum 1). **Heighliner Landing** reduces orbital deployment to 1 Spice per troop when it "
        "is the conflict region; this applies to any player deploying there. The Spaceport's discount also applies. "
        "These discounts do not reduce the cost below 1 Spice per troop. Orbital deployment into a deep desert "
        "conflict region also pays the normal deep desert entry Water cost; the Spice cost is separate."
    )
    out.append(
        "- **Retreat and control.** A retreating defender cedes the region: remove that defender's control marker. "
        "If no other player's troops remain and the attacker still has at least one own troop there, the attacker may "
        "claim the vacated region for free. Habbanya Ridge changes only the destination rules, not this control result."
    )
    out.append(
        "- **Habbanya Ridge.** On the 37-hex map it is a smuggler water cache: it produces 1 Water and has no water "
        "cost. On the 19- and 61-hex maps it is a spice ridge with water cost 1. On every map it is a legal retreat "
        "destination even if another player's troops are there, as long as you have at least one of your own troops "
        "there. Normal retreat timing and stack limits apply."
    )
    out.append(
        "- **The Emperor's Road.** A march whose path includes The Emperor's Road may move one additional hex, even "
        "on a map with normal 1-hex marches. No control of the road is required. The extra hex must continue along a "
        "legal connected path, cannot pass through enemy troops or neutral defenders, and cannot exceed the destination's "
        "stack limit. On the 61-hex map this can make a 3-hex march."
    )
    out.append(
        "- **Arrakeen Outskirts.** Its free march applies when a card or special effect places troops there; a normal "
        "march does not trigger it. It is an additional free march and does not use the round's normal free march. It "
        "follows normal movement restrictions and cannot move troops out of a region containing another player's troops "
        "by this free march."
    )
    out.append(
        "- **The Great Flat hazard.** Resolve it in Phase 5 (End of round) after desert water and before influence caps. Each player "
        "with troops there rolls separately; a player with Fremen support or who spends 1 Water ignores the result. "
        "The hazard can remove the last troop from the region."
    )
    out.append(
        "- **Worm risk.** Worm risk is a scenario tag. The core worm track (section 15.4) uses only deep desert hexes "
        "and does not require a check in named regions. If a War Event or scenario calls for a worm risk check, roll "
        "1d6: the worm attacks on a result less than or equal to the rating (risk 1 on a 1; risk 2 on a 1–2)."
    )
    out.append(
        "- **Troop movement specials.** Effects that move troops between controlled bases (Spaceport seat, "
        "Navigator's Keep, and the Guild alliance's Heighliner ability) are used during the Command phase and cost 1 "
        "military action point. They do not count as a march. They cannot move troops out of a region containing "
        "another player's troops by special movement; sending troops to the conflict region is not movement and does "
        "not unlock a region."
    )
    out.append(
        "- **Arrakeen.** Its +1 combat strength applies in **policy combat** only, and only when Arrakeen is the "
        "conflict region. It stacks with the +1 for controlling the conflict region."
    )
    out.append("")
    out.append("### 20.2 Conflict region mapping")
    out.append("")
    out.append(
        "Every core conflict card has a designed region on all three maps. The region's bloc, terrain, income, "
        "defense, water cost, and special rules apply to that round's conflict. Use the card table first; use the "
        "location table only for an expansion card that names a place not in the card table."
    )
    out.append("")
    out.append("| Conflict card | Region | Bloc |")
    out.append("|---|---|---|")
    cards = DOCS["37"].get("conflict_region_mapping", {}).get("cards", {})
    regions = {r["id"]: r for r in DOCS["37"]["regions"]}
    bloc_labels = {
        "emperor": "Emperor",
        "guild": "Spacing Guild",
        "fremen": "Fremen",
        "bene_gesserit": "Bene Gesserit",
        None: "Neutral",
    }
    for card, rid in cards.items():
        r = regions.get(rid)
        if not r:
            continue
        out.append(f"| {esc(card)} | **{esc(r['name'])}** (`{rid}`) | {bloc_labels.get(r.get('bloc'), 'Neutral')} |")
    out.append("")
    out.append(
        "If a conflict region belongs to a faction bloc, any reward that lets the winner choose a faction is locked "
        "to that bloc's faction. Neutral conflicts keep a free choice."
    )
    out.append("")
    out.append("**Expansion cards.** If a card names a location not in the card table, use this location mapping, then the nearest thematic region.")
    out.append("")
    out.append("| Conflict card location | Region id |")
    out.append("|---|---|")
    mapping = DOCS["37"].get("conflict_region_mapping", {}).get("locations", {})
    for name, rid in mapping.items():
        out.append(f"| {esc(name)} | `{rid}` |")
    out.append("")
    out.append("The 19-, 37-, and 61-hex maps use the card assignments above. Optional shape maps use the location table; if a card has no matching region there, use the nearest thematic region, then Arrakeen. On the 19-hex map, use **Cielago North** for both **Cielago South** and **The Great Flat** if an expansion card names them.")
    out.append("")

    for num, key, title in [
        ("3", "19", "19-hex Tight map (2 players)"),
        ("4", "37", "37-hex Standard map (3–4 players)"),
        ("5", "61", "61-hex Epic map (5–6 players)"),
    ]:
        out.append(map_section(num, title, DOCS[key]))

    out.append("### 20.6 Adjacency and digital play")
    out.append("")
    out.append(
        "Every region's `adjacent` array is in the JSON. For digital play, use that array as the legal movement graph. "
        "For tabletop play, the printed hex edges are the graph. If an edge is unclear, the JSON wins."
    )
    out.append("")
    out.append(
        "The JSON also includes `q`/`r` axial coordinates, `x`/`y` pixel positions, `ring`, `tags`, `supply_range`, "
        "`starting_defenders`, and `endgame_vp`. Those fields are for map rendering and future app support; they are not "
        "needed during normal play."
    )
    out.append("")

    open(os.path.join(BASE, "README.part6.md"), "w").write("\n".join(out) + "\n")
    print("Wrote README.part6.md", len("\n".join(out)), "chars")


if __name__ == "__main__":
    main()
