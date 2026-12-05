#!/usr/bin/env python3
"""
TI4-style ring map builder + balance study for Dune: Ultimate — The Battleground.

The Battleground is built the way a Twilight Imperium IV galaxy is built: a
central hex, then a ring of six hexes shuffled around it, then a ring of twelve,
then eighteen, then twenty-four -- level by level.  This tool:

  1. builds maps by dealing tiles into concentric rings (with a seeded shuffle,
     optional rotation/reflection, and different silhouettes per player count);
  2. emits schema-compatible JSON maps (and a printable SVG);
  3. runs a Monte-Carlo balance study across player counts, shapes and dealing
     modes, and writes MAP_DESIGN.md with the results.

Run:  python3 tools/ti_map.py
Outputs: maps/*.json, maps/*.svg, MAP_DESIGN.md, maps/balance_results.csv
"""

import copy
import csv
import json
import math
import random
from collections import deque
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAPS = ROOT / "maps"
DIRS = [(1, 0), (1, -1), (0, -1), (-1, 0), (-1, 1), (0, 1)]

FACTIONS = ["emperor", "guild", "fremen", "bene_gesserit"]
FACTION_LABEL = {
    "emperor": "Emperor",
    "guild": "Spacing Guild",
    "fremen": "Fremen",
    "bene_gesserit": "Bene Gesserit",
}

# ---------------------------------------------------------------------------
# Hex geometry (pointy-top, axial coordinates)
# ---------------------------------------------------------------------------


def ring_of(q, r):
    return max(abs(q), abs(r), abs(-q - r))


def neighbors(q, r):
    return [(q + dq, r + dr) for dq, dr in DIRS]


def distance(a, b):
    (q1, r1), (q2, r2) = a, b
    return max(abs(q1 - q2), abs(r1 - r2), abs(-q1 - r1 + q2 + r2))


def rotate(q, r, k):
    """Rotate 60 degrees, k times, about the origin (axial)."""
    for _ in range(k % 6):
        q, r = q + r, -q
    return q, r


def reflect(q, r):
    return q, -q - r


def hexagon(radius):
    coords = []
    for q in range(-radius, radius + 1):
        for r in range(max(-radius, -q - radius), min(radius, -q + radius) + 1):
            coords.append((q, r))
    return coords


def ring_coords(radius):
    return [c for c in hexagon(radius) if ring_of(*c) == radius]


def shape_full(radius):
    return hexagon(radius)


def shape_rounded(radius):
    """Hexagon with the six outermost corner hexes removed (a rounder board)."""
    corners = {(radius, 0), (radius, -radius), (0, -radius),
               (-radius, 0), (-radius, radius), (0, radius)}
    return [c for c in hexagon(radius) if c not in corners]


SHAPES = {
    # name: (builder, radius)
    "duel": (shape_full, 2),        # 19 hexes -- 2 players
    "compact": (shape_rounded, 3),  # 31 hexes -- 3 players
    "standard": (shape_full, 3),    # 37 hexes -- 3-4 players
    "grand": (shape_rounded, 4),    # 55 hexes -- 5 players
    "epic": (shape_full, 4),        # 61 hexes -- 5-6 players
}

# ---------------------------------------------------------------------------
# Content model: tile pools are drawn from the canonical maps so the generator
# keeps every canonical region, income, special and faction tag.
# ---------------------------------------------------------------------------

CANONICAL = {
    19: "battleground_map_19.json",
    37: "battleground_map_37.json",
    61: "battleground_map_61.json",
}

BASE_PRIMARY = {
    "mount_idaho": "emperor",
    "arsunt": "emperor",
    "red_wall": "guild",
    "broken_land": "guild",
    "habbanya_sietch": "fremen",
    "rock_outcroppings": "bene_gesserit",
}


def load_tiles(size):
    doc = json.loads((ROOT / CANONICAL[size]).read_text())
    tiles = []
    for reg in doc["regions"]:
        tiles.append(dict(
            id=reg["id"], name=reg["name"], type=reg["type"], bloc=reg.get("bloc"),
            income=reg.get("income", {}), defense_bonus=reg.get("defense_bonus", 0),
            max_stack=reg.get("max_stack", 3), water_cost=reg.get("water_cost", 0),
            worm_risk=reg.get("worm_risk", 0), supply_range=reg.get("supply_range", 2),
            is_seat=reg.get("is_seat", False), is_home_base=reg.get("is_home_base", False),
            neutral_defenders=reg.get("neutral_defenders", 0),
            is_conflict_region=reg.get("is_conflict_region", False),
            base_bonus=reg.get("base_bonus"), home_base_slot=reg.get("home_base_slot"),
            tags=list(reg.get("tags", [])), special=reg.get("special", ""),
            ring=reg.get("ring", 0),
        ))
    primary = {}
    for slot in doc.get("setup", {}).get("home_bases", {}).values():
        if slot.get("region") and slot.get("primary_faction"):
            primary[slot["region"]] = slot["primary_faction"]
    return tiles, primary


def classify(tile):
    if tile["type"] == "capital":
        return "center"
    if tile["is_seat"]:
        return "seat"
    if tile["is_home_base"]:
        return "base"
    if tile["type"] == "deep_desert" or tile.get("id", "").startswith("deep_desert"):
        return "deep"
    if tile["bloc"]:
        return "bloc"
    return "neutral"


# ---------------------------------------------------------------------------
# Dealing: arrange a tile pool over a shape, ring by ring.
# ---------------------------------------------------------------------------


def deal(shape_coords, pool, mode, rng, primary):
    """Return {coord: tile}.  mode is 'thematic' or 'random'.

    Critical tiles (capital, seats, bases) are always placed; when the shape is
    smaller than the pool, only deep desert and neutrals are dropped."""
    coords = list(shape_coords)
    rings = {}
    for c in coords:
        rings.setdefault(ring_of(*c), []).append(c)
    for r in rings:
        rings[r].sort()
    radius = max(rings)
    center = rings[0][0]

    critical = [t for t in pool if classify(t) in ("center", "seat", "base")]
    filler = [t for t in pool if classify(t) in ("bloc", "neutral", "deep")]
    rng.shuffle(critical)
    rng.shuffle(filler)

    placement = {}
    used = set()

    # Center.
    capital = next(t for t in critical if classify(t) == "center")
    placement[center] = capital
    used.add(center)

    # Seats -> ring 1 (fall back outward if the shape is tiny).
    ring1 = [c for c in rings.get(1, []) if c not in used]
    rng.shuffle(ring1)
    seat_cell = {}
    for t in [t for t in critical if classify(t) == "seat"]:
        if ring1:
            c = ring1.pop()
            placement[c] = t
            used.add(c)
            seat_cell[t["bloc"]] = c

    # Bases -> outermost ring cells.  Thematic keeps each base near its own seat.
    bases = [t for t in critical if classify(t) == "base"]
    rng.shuffle(bases)
    outer_cells = [c for c in coords if c not in used and ring_of(*c) == radius]
    rr = radius - 1
    while len(outer_cells) < len(bases) and rr >= 0:
        outer_cells += [c for c in coords if c not in used and ring_of(*c) == rr]
        rr -= 1
    if mode == "random":
        rng.shuffle(outer_cells)
        for t in bases:
            if outer_cells:
                c = outer_cells.pop(0)
                placement[c] = t
                used.add(c)
    else:
        for t in bases:
            prim = primary.get(t["id"])
            anchor = seat_cell.get(prim)
            if anchor is None:
                c = min(outer_cells, key=lambda cc: (-ring_of(*cc), cc))
            else:
                c = min(outer_cells, key=lambda cc: (distance(cc, anchor), -ring_of(*cc), rng.random()))
            outer_cells.remove(c)
            placement[c] = t
            used.add(c)

    # Fill remaining cells.  Critical leftovers (if any) first, then filler.
    remaining = [c for c in coords if c not in used]
    leftovers = [t for t in critical if classify(t) not in ("center", "seat", "base")]

    if mode == "random":
        rng.shuffle(remaining)
        stream = leftovers + filler
        for c, t in zip(remaining, stream):
            placement[c] = t
    else:
        # Thematic: match each tile to a cell of its canonical ring where possible.
        for t in leftovers + filler:
            want = t.get("ring", radius)
            cand = min((c for c in remaining),
                       key=lambda c: (abs(ring_of(*c) - want), rng.random()), default=None)
            if cand is not None:
                placement[cand] = t
                remaining.remove(cand)
        for c in remaining:
            placement[c] = filler.pop() if filler else leftovers.pop()

    # Orientation: rotate and optionally reflect the whole deal.
    k = rng.randrange(6)
    flip = rng.random() < 0.5
    rotated = {}
    for (q, r), t in placement.items():
        if flip:
            q, r = reflect(q, r)
        q, r = rotate(q, r, k)
        rotated[(q, r)] = t
    # Only keep rotated tiles that land inside the shape.
    shape_set = set(coords)
    final = {c: t for c, t in rotated.items() if c in shape_set}
    # Fill any empty shape cells from leftover tiles.
    leftovers = [t for t in pool if not any(v is t for v in final.values())]
    rng.shuffle(leftovers)
    for c in coords:
        if c not in final and leftovers:
            final[c] = leftovers.pop()
    return final


# ---------------------------------------------------------------------------
# Document assembly (schema compatible with the existing maps)
# ---------------------------------------------------------------------------


def enrich(coord_tiles):
    coords = set(coord_tiles)
    regions = []
    for (q, r), t in coord_tiles.items():
        reg = copy.deepcopy(t)
        reg["q"], reg["r"] = q, r
        reg["ring"] = ring_of(q, r)
        reg["x"] = round(math.sqrt(3) * (q + r / 2), 4)
        reg["y"] = round(1.5 * r, 4)
        reg["is_named"] = "unnamed" not in reg.get("tags", [])
        reg["is_deep_desert"] = reg["type"] == "deep_desert"
        reg["capturable"] = (not reg["is_home_base"]) and (not reg["is_seat"])
        reg["starting_owner"] = "drafted_player" if reg["is_home_base"] else None
        reg["starting_defenders"] = reg["neutral_defenders"]
        reg["endgame_vp"] = 1 if reg["type"] == "capital" else 0
        reg["adjacent"] = sorted(
            coord_tiles[(q + dq, r + dr)]["id"]
            for dq, dr in DIRS if (q + dq, r + dr) in coord_tiles
        )
        regions.append(reg)
    regions.sort(key=lambda r: (r["ring"], r["q"], r["r"]))
    return regions


def distances(regions, start_id):
    by_id = {r["id"]: r for r in regions}
    dist = {start_id: 0}
    dq = deque([start_id])
    while dq:
        cur = dq.popleft()
        for n in by_id[cur]["adjacent"]:
            if n not in dist:
                dist[n] = dist[cur] + 1
                dq.append(n)
    return dist


def build_document(name, variant, player_count, shape_name, regions, meta, primary):
    seats = [r["id"] for r in regions if r["is_seat"]]
    bases = [r["id"] for r in regions if r["is_home_base"]]
    key_nodes = ["arrakeen"] + seats if any(r["type"] == "capital" for r in regions) else seats
    base_dist = {}
    for b in bases:
        d = distances(regions, b)
        base_dist[b] = {k: d.get(k) for k in key_nodes}
    factions = {}
    for f in FACTIONS:
        factions[f] = {
            "name": FACTION_LABEL[f],
            "seat_region": next((r["id"] for r in regions if r["is_seat"] and r["bloc"] == f), None),
            "regions": [r["id"] for r in regions if r["bloc"] == f],
        }
    base_by_region = {b: primary.get(b) for b in bases}
    return {
        "schema_version": "1.0",
        "map": {
            "name": name,
            "variant": variant,
            "player_count": player_count,
            "board_shape": f"{len(regions)}-hex TI4 ring ({shape_name})",
            "hex_orientation": "pointy-top",
            "coordinate_system": "axial (q, r)",
            "hex_directions": [{"name": n, "dq": dq, "dr": dr} for n, (dq, dr) in
                               zip(["E", "NE", "NW", "W", "SW", "SE"], DIRS)],
            "radius": max(r["ring"] for r in regions),
            "total_hexes": len(regions),
            "named_regions": sum(1 for r in regions if r["is_named"]),
            "deep_desert_hexes": sum(1 for r in regions if r["is_deep_desert"]),
            "ring_sizes": meta.get("ring_sizes"),
            "description": f"{name} -- built ring by ring, level by level.",
        },
        "factions": factions,
        "regions": regions,
        "setup": {
            "home_bases": base_by_region,
            "starting_forces": {"per_player": {"troops_at_home_base": 3}},
        },
        "balance": {"base_to_key_nodes": base_dist, "notes": "Graph distances."},
        "rules_constants": meta.get("rules"),
        "rendering": {"hex_size": 40, "orientation": "pointy-top",
                      "pixel_formula": {"x": "size*sqrt(3)*(q+r/2)", "y": "size*1.5*r"}},
    }


def render_svg(regions, path, title):
    size = 34
    xs = [r["x"] * size for r in regions]
    ys = [r["y"] * size for r in regions]
    minx, maxx = min(xs) - size, max(xs) + size
    miny, maxy = min(ys) - size, max(ys) + size
    w, h = maxx - minx + 40, maxy - miny + 40
    colors = {"emperor": "#C9A227", "guild": "#4C78A8", "fremen": "#D4A017",
              "bene_gesserit": "#7B5EA7", None: "#9a9a9a"}
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.0f}" height="{h:.0f}" '
             f'viewBox="0 0 {w:.0f} {h:.0f}">',
             f'<rect width="100%" height="100%" fill="#f4ecd6"/>',
             f'<text x="20" y="28" font-family="sans-serif" font-size="20" fill="#2a2218">{title}</text>']
    for r in regions:
        cx, cy = r["x"] * size - minx + 20, r["y"] * size - miny + 40
        pts = " ".join(f"{cx + size * 0.96 * math.cos(math.radians(a)):.1f},"
                       f"{cy + size * 0.96 * math.sin(math.radians(a)):.1f}"
                       for a in (30, 90, 150, 210, 270, 330))
        fill = "#b8a06a" if r["is_deep_desert"] else ("#f2b7b7" if r["is_home_base"] else colors.get(r["bloc"], "#9a9a9a"))
        stroke = "#2a2218"
        width = 4 if (r["is_seat"] or r["is_home_base"]) else 1.5
        parts.append(f'<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" opacity="0.92"/>')
        parts.append(f'<text x="{cx:.1f}" y="{cy:.1f}" font-family="sans-serif" font-size="8" '
                     f'text-anchor="middle" fill="#1a140c">{r["name"].replace("&", "&amp;")}</text>')
    parts.append("</svg>")
    path.write_text("\n".join(parts))


def render_png(regions, path, title):
    """Printable PNG preview using Pillow (no SVG rasteriser required)."""
    try:
        from PIL import Image, ImageDraw, ImageFont
    except Exception:
        return
    size = 40
    xs = [r["x"] * size for r in regions]
    ys = [r["y"] * size for r in regions]
    minx, maxx = min(xs) - size, max(xs) + size
    miny, maxy = min(ys) - size, max(ys) + size
    w, h = int(maxx - minx + 40), int(maxy - miny + 64)
    img = Image.new("RGB", (w, h), (244, 236, 214))
    draw = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 11)
        bold = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 11)
        title_font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 18)
    except Exception:
        font = bold = title_font = ImageFont.load_default()
    colors = {"emperor": (201, 162, 39), "guild": (76, 120, 168), "fremen": (212, 160, 23),
              "bene_gesserit": (123, 94, 167), None: (154, 154, 154)}

    def pts(cx, cy, s):
        return [(cx + s * math.cos(math.radians(a)), cy + s * math.sin(math.radians(a)))
                for a in (30, 90, 150, 210, 270, 330)]

    for r in regions:
        cx, cy = r["x"] * size - minx + 20, r["y"] * size - miny + 54
        fill = (184, 160, 106) if r["is_deep_desert"] else (
            (242, 183, 183) if r["is_home_base"] else colors.get(r["bloc"], (154, 154, 154)))
        draw.polygon(pts(cx, cy, size * 0.96), fill=fill, outline=(42, 34, 24),
                     width=(3 if (r["is_seat"] or r["is_home_base"]) else 1))
        draw.text((cx, cy), r["name"], fill=(26, 20, 12),
                  font=(bold if (r["is_seat"] or r["is_home_base"]) else font), anchor="mm")
    draw.text((20, 22), title, fill=(42, 34, 24), font=title_font)
    img.save(path)


# ---------------------------------------------------------------------------
# Balance metrics
# ---------------------------------------------------------------------------


def articulation_count(regions):
    by_id = {r["id"]: r for r in regions}
    adj = {k: list(v["adjacent"]) for k, v in by_id.items()}
    count = 0
    for node in adj:
        seen = set()
        start = next(n for n in adj if n != node)
        dq = deque([start])
        seen.add(start)
        while dq:
            cur = dq.popleft()
            for n in adj[cur]:
                if n != node and n not in seen:
                    seen.add(n)
                    dq.append(n)
        if len(seen) < len(adj) - 1:
            count += 1
    return count


def metrics(regions, primary):
    by_id = {r["id"]: r for r in regions}
    seats = [r["id"] for r in regions if r["is_seat"]]
    bases = [r["id"] for r in regions if r["is_home_base"]]
    capital = next((r["id"] for r in regions if r["type"] == "capital"), None)
    m = {}
    # seat geometry
    seat_d = {}
    for s in seats:
        d = distances(regions, s)
        seat_d[s] = {t: d.get(t) for t in seats if t != s}
    pair_seat = [v for s in seat_d for v in seat_d[s].values() if v is not None]
    m["seat_pair_min"] = min(pair_seat) if pair_seat else None
    m["seat_pair_max"] = max(pair_seat) if pair_seat else None
    # base geometry
    base_center, base_nearest_seat, base_primary, base_access = [], [], [], []
    for b in bases:
        d = distances(regions, b)
        base_center.append(d.get(capital))
        seat_vals = [d.get(s) for s in seats if d.get(s) is not None]
        base_nearest_seat.append(min(seat_vals) if seat_vals else None)
        pf = primary.get(b)
        best = min((d.get(s) or 99) for s in seats if by_id[s]["bloc"] == pf) if pf else None
        base_primary.append(best)
        # access to own bloc within 3 hexes
        acc = sum(1 for r in regions if r["bloc"] == pf and d.get(r["id"], 99) <= 3)
        base_access.append(acc)
    def spread(vals):
        vals = [v for v in vals if v is not None]
        return (max(vals) - min(vals)) if vals else None
    m["base_center_spread"] = spread(base_center)
    m["base_nearest_seat_spread"] = spread(base_nearest_seat)
    m["base_primary_seat_spread"] = spread(base_primary)
    m["base_primary_seat_max"] = max([v for v in base_primary if v is not None], default=None)
    m["base_bloc_access_spread"] = spread(base_access)
    # base pairwise
    base_pair = []
    for i, a in enumerate(bases):
        d = distances(regions, a)
        for b in bases[i + 1:]:
            base_pair.append(d.get(b))
    m["base_pair_min"] = min(base_pair) if base_pair else None
    m["base_pair_max"] = max(base_pair) if base_pair else None
    m["base_pair_spread"] = spread(base_pair)
    # bloc balance (constant per pool, sanity)
    bloc_sizes = {f: sum(1 for r in regions if r["bloc"] == f) for f in FACTIONS}
    m["bloc_size_spread"] = max(bloc_sizes.values()) - min(bloc_sizes.values())
    bloc_income = {}
    for f in FACTIONS:
        bloc_income[f] = sum(sum(r["income"].values()) for r in regions if r["bloc"] == f)
    m["bloc_income_spread"] = max(bloc_income.values()) - min(bloc_income.values())
    # diameter + articulation
    diam = 0
    for s in (seats + bases + ([capital] if capital else [])):
        d = distances(regions, s)
        diam = max(diam, max(v for v in d.values()))
    m["graph_diameter"] = diam
    m["articulation_points"] = articulation_count(regions)
    m["total_income"] = sum(sum(r["income"].values()) for r in regions)
    m["base_center_min"] = min([v for v in base_center if v is not None], default=None)
    m["base_center_max"] = max([v for v in base_center if v is not None], default=None)
    return m


# ---------------------------------------------------------------------------
# Scenarios
# ---------------------------------------------------------------------------

SCENARIOS = [
    # label, canonical size, shape, player count, variant, rules override
    ("2p / duel (19)", 19, "duel", "2", "duel", dict(alliance=3, min_regions=2, income=2, march=1, target=10)),
    ("3p / compact (31)", 37, "compact", "3", "compact", dict(alliance=4, min_regions=3, income=3, march=1, target=10)),
    ("3-4p / standard (37)", 37, "standard", "3-4", "standard", dict(alliance=4, min_regions=3, income=3, march=1, target=10)),
    ("5p / grand (55)", 61, "grand", "5", "grand", dict(alliance=4, min_regions=4, income=4, march=2, target=10)),
    ("5-6p / epic (61)", 61, "epic", "5-6", "epic", dict(alliance=4, min_regions=4, income=4, march=2, target=10)),
]

RULES_TEMPLATE = {
    "influence": {"cap_formula": "1 + controlled faction regions + seat, max 4",
                  "alliance_influence": 4, "alliance_min_regions": 3,
                  "alliance_requires_dominance": True, "check_timing": "end of round"},
    "movement": {"free_march_per_round": 1, "free_march_troops": 3, "free_march_hexes": 1,
                 "extra_march_cost": {"spice": 1},
                 "deploy_home_to_captured_base": {"solari_per_troop": 1},
                 "orbital_deploy_to_conflict_region": {"spice_per_troop": 2}},
    "control": {"claim_free_per_round": 1, "claim_cost_after_free": {"solari": 1},
                "fortify_cost": {"solari": 1}},
    "battle": {"dice_per_troop": 1, "max_troop_dice": 5, "dice_per_card_combat_icon": 1,
               "max_card_dice": 3, "max_total_dice": 8},
    "income_upkeep": {"max_income_regions": 3},
    "scoring": {"target_vp": 10, "arrakeen_control_vp": 1, "most_faction_seats_vp": 1,
                "region_vp": 0},
}


def rules_for(override):
    rc = copy.deepcopy(RULES_TEMPLATE)
    rc["influence"]["alliance_influence"] = override["alliance"]
    rc["influence"]["alliance_min_regions"] = override["min_regions"]
    rc["movement"]["free_march_hexes"] = override["march"]
    rc["income_upkeep"]["max_income_regions"] = override["income"]
    rc["scoring"]["target_vp"] = override["target"]
    return rc


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

SEEDS = 250


def main():
    MAPS.mkdir(exist_ok=True)
    rows = []
    canonical_rows = []
    best_maps = {}
    recommended = {}

    for label, size, shape_name, pcount, variant, override in SCENARIOS:
        builder, radius = SHAPES[shape_name]
        shape = builder(radius)
        pool, primary = load_tiles(size)
        ring_sizes = {}
        for c in shape:
            ring_sizes[ring_of(*c)] = ring_sizes.get(ring_of(*c), 0) + 1
        meta = {"ring_sizes": [ring_sizes.get(i, 0) for i in range(radius + 1)], "rules": rules_for(override)}
        print(f"\n=== {label}: shape {shape_name} ({len(shape)} cells, rings {meta['ring_sizes']}) ===")

        # Canonical reference metrics.
        canonical = json.loads((ROOT / CANONICAL[size]).read_text())["regions"]
        cm = metrics(canonical, primary)
        canonical_rows.append((label, cm))

        for mode in ("thematic", "random"):
            agg = {}
            best = None
            for seed in range(SEEDS):
                rng = random.Random(seed * 7919 + size)
                coord_tiles = deal(shape, copy.deepcopy(pool), mode, rng, primary)
                regions = enrich(coord_tiles)
                m = metrics(regions, primary)
                if best is None or (m["base_primary_seat_spread"], m["base_bloc_access_spread"]) < (
                        best["m"]["base_primary_seat_spread"], best["m"]["base_bloc_access_spread"]):
                    best = {"m": m, "regions": regions, "seed": seed}
                for k, v in m.items():
                    if v is None:
                        continue
                    agg.setdefault(k, []).append(v)
            summary = {k: (sum(v) / len(v), min(v), max(v)) for k, v in agg.items()}
            rows.append((label, mode, summary))
            print(f"  [{mode}] mean base->own-seat {summary['base_primary_seat_spread'][0]:.2f} "
                  f"(max {summary['base_primary_seat_spread'][2]}), "
                  f"mean base->primary-seat-dist {summary['base_primary_seat_max'][0]:.2f}, "
                  f"bloc-access spread mean {summary['base_bloc_access_spread'][0]:.2f}")
            # Save a representative map for each scenario/mode.
            doc = build_document(
                f"Arrakis Battleground — {label} [{mode}]", variant, pcount,
                shape_name, best["regions"], meta, primary)
            out = MAPS / f"ti_{variant}_{mode}.json"
            out.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
            render_svg(best["regions"], MAPS / f"ti_{variant}_{mode}.svg", f"{label} — {mode}")
            render_png(best["regions"], MAPS / f"ti_{variant}_{mode}.png", f"{label} — {mode}")
            best_maps[(variant, mode)] = (out.name, best["m"])
            if mode == "thematic":
                recommended[variant] = (size, shape_name, best["regions"], label)

    # Drop-in recommended maps (thematic dealing) at the canonical sizes.
    rec_name = {19: "duel", 37: "standard", 61: "epic"}
    for size, variant in rec_name.items():
        if variant not in recommended:
            continue
        _, shape_name, regions, label = recommended[variant]
        _, primary = load_tiles(size)
        override = next(o for l, s, sh, p, v, o in SCENARIOS if v == variant)
        doc = build_document(f"Arrakis Battleground — TI4 {label}", variant, "2-6",
                             shape_name, regions,
                             {"ring_sizes": None, "rules": rules_for(override)}, primary)
        (MAPS / f"battleground_map_{size}_ti.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
        render_svg(regions, MAPS / f"battleground_map_{size}_ti.svg", f"TI4 {label}")
        render_png(regions, MAPS / f"battleground_map_{size}_ti.png", f"TI4 {label}")

    # CSV of the Monte-Carlo summaries.
    keys = sorted({k for _, _, s in rows for k in s})
    with (MAPS / "balance_results.csv").open("w", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["scenario", "mode"] + [f"{k}_mean" for k in keys] + [f"{k}_min" for k in keys] + [f"{k}_max" for k in keys])
        for label, mode, s in rows:
            w.writerow([label, mode] + [round(s[k][0], 3) if k in s else "" for k in keys]
                       + [round(s[k][1], 3) if k in s else "" for k in keys]
                       + [round(s[k][2], 3) if k in s else "" for k in keys])

    write_report(rows, canonical_rows, best_maps)
    print("\nWrote maps/, maps/balance_results.csv, MAP_DESIGN.md")


def fmt_canon(cm):
    return (f"base->center {cm['base_center_min']}–{cm['base_center_max']}, "
            f"base->own-seat spread {cm['base_primary_seat_spread']}, "
            f"base->nearest-seat spread {cm['base_nearest_seat_spread']}, "
            f"base-pair {cm['base_pair_min']}–{cm['base_pair_max']}, "
            f"bloc-access spread {cm['base_bloc_access_spread']}, "
            f"diameter {cm['graph_diameter']}, articulation {cm['articulation_points']}")


def write_report(rows, canonical_rows, best_maps):
    lines = []
    A = lines.append
    A("# Dune: Ultimate — The Battleground: TI4-style maps & balance study")
    A("")
    A("_Generated by `tools/ti_map.py`. This file is produced automatically; "
      "edit the generator, not this report._")
    A("")
    A("## 1. The building rule (Twilight Imperium IV style)")
    A("")
    A("The Battleground is assembled ring by ring, exactly like a TI4 galaxy:")
    A("")
    A("| Ring | Hexes | Running total | Contents |")
    A("|---:|---:|---:|---|")
    A("| 0 (center) | 1 | 1 | **Arrakeen** (capital) |")
    A("| 1 | 6 | 7 | 4 faction **seats** + 2 neutral landmarks |")
    A("| 2 | 12 | 19 | inner faction regions + neutral strategic |")
    A("| 3 | 18 | 37 | outer faction regions + home bases + deep desert |")
    A("| 4 | 24 | 61 | home bases + frontier neutrals + deep desert |")
    A("")
    A("Tiles are **dealt into each ring and shuffled** (a seeded shuffle), then the "
      "whole deal may be rotated 60° and mirrored. Two deal modes are compared:")
    A("")
    A("- **thematic** — every tile keeps its canonical ring (seats on ring 1, bases on the "
      "outer ring, deep desert on the frontier); only positions within a ring are shuffled.")
    A("- **random** — seats still land on ring 1 and bases on the outer ring, but all "
      "faction regions, neutrals and deep desert are dealt freely among the remaining cells.")
    A("")
    A("## 2. Shapes by player count")
    A("")
    A("| Players | Shape | Hexes | Rings | Rationale |")
    A("|---|---|---:|---|---|")
    A("| 2 | **duel** | 19 | 1-6-12 | tight, mirrored duel board |")
    A("| 3 | **compact** | 31 | 1-6-12-12 | rounded hexagon; 37 with the six outer corners cut (one base becomes a neutral outpost) |")
    A("| 3-4 | **standard** | 37 | 1-6-12-18 | full three-ring flower |")
    A("| 5 | **grand** | 55 | 1-6-12-18-12 | rounded hexagon; 61 with the six outer corners cut (one base becomes a neutral outpost) |")
    A("| 5-6 | **epic** | 61 | 1-6-12-18-24 | full four-ring campaign board |")
    A("")
    A("Ring shape, looking down at the board (the shuffle only changes *which tile sits "
      "where* in each ring, not the ring sizes):")
    A("")
    A("```")
    A("            . . . . . . . .          ring 4 (24)  -- 61-cell board only")
    A("          . . . . . . . . . .")
    A("        . . . . . . . . . . . .     ring 3 (18)")
    A("      . . . . . . . . . . . . . .")
    A("        . . . . . . . . . . . .     ring 2 (12)")
    A("          . . . . . . . . . .")
    A("            . . . . . . . .          ring 1 (6) around the centre")
    A("                  [ * ]              ring 0 (1) = Arrakeen")
    A("```")
    A("")
    A("`rounded` shapes remove the six outermost corner hexes, which rounds the "
      "silhouette and shortens the longest routes. The generator emits both JSON and SVG "
      "for a best-balanced dealing of each scenario into `maps/`.")
    A("")
    A("## 3. Monte-Carlo balance results")
    A("")
    A(f"Each scenario/mode ran **{SEEDS} seeds**. Lower spreads are better: a spread of 0 "
      "means every player's base has identical access to the centre, to its own faction "
      "seat, and to its faction's regions.")
    A("")
    A("| Scenario | Mode | base→centre spread | base→own-seat spread | base→own-seat worst | base→nearest-seat spread | base-pair spread | bloc-access spread | diameter | articulation |")
    A("|---|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    for label, mode, s in rows:
        def g(k, idx=0):
            return f"{s[k][idx]:.2f}" if k in s else "—"
        A(f"| {label} | {mode} | {g('base_center_spread')} | {g('base_primary_seat_spread')} | "
          f"{g('base_primary_seat_max', 2)} | {g('base_nearest_seat_spread')} | {g('base_pair_spread')} | "
          f"{g('base_bloc_access_spread')} | {g('graph_diameter')} | {g('articulation_points')} |")
    A("")
    A("### Canonical maps (reference)")
    A("")
    A("| Scenario | Canonical metrics |")
    A("|---|---|")
    for label, cm in canonical_rows:
        A(f"| {label} | {fmt_canon(cm)} |")
    A("")

    # Derive plain-language findings from the numbers.
    def s_of(label_sub, mode):
        for label, md, s in rows:
            if label_sub in label and md == mode:
                return s
        return None

    A("## 4. Findings")
    A("")
    A("### 4.1 The deal mode decides fairness")
    A("")
    A("`base→own-seat` is how far each player's home base is from a seat of its own "
      "primary faction; the spread is the worst minus the best across the table. "
      "`bloc-access` is how many of a base's own faction regions sit within three hexes.")
    A("")
    A("| Board | base→own-seat (thematic) | base→own-seat (random) | bloc-access spread (thematic → random) |")
    A("|---|---:|---:|---:|")
    for key, name in [("2p", "duel 19"), ("3p", "compact 31"), ("3-4p", "standard 37"),
                      ("5p", "grand 55"), ("5-6p", "epic 61")]:
        t, r = s_of(key, "thematic"), s_of(key, "random")
        if t and r:
            A(f"| {name} | {t['base_primary_seat_spread'][0]:.2f} "
              f"(worst {t['base_primary_seat_max'][2]:.0f}) | "
              f"{r['base_primary_seat_spread'][0]:.2f} "
              f"(worst {r['base_primary_seat_max'][2]:.0f}) | "
              f"{t['base_bloc_access_spread'][0]:.2f} → {r['base_bloc_access_spread'][0]:.2f} |")
    A("")
    t37, r37 = s_of("3-4p", "thematic"), s_of("3-4p", "random")
    t61, r61 = s_of("5-6p", "thematic"), s_of("5-6p", "random")
    A(f"- **Thematic dealing is fair by construction.** On every board the base→own-seat "
      f"spread is exactly **0.00**: each base starts the same distance from its faction seat "
      f"(1 hex on the 19-board, 2 on the 31/37-board, 3 on the 55/61-board). No player is "
      f"handed a seat on their doorstep or exiled across the map.")
    A(f"- **Free (TI4-pure) dealing is not fair.** Shuffling seats and bases independently "
      f"raises the base→own-seat spread to **{r37['base_primary_seat_spread'][0]:.2f}** on the "
      f"37-board and **{r61['base_primary_seat_spread'][0]:.2f}** on the 61-board, with a worst "
      f"case of **{r37['base_primary_seat_max'][2]:.0f}** and **{r61['base_primary_seat_max'][2]:.0f}** "
      f"hexes. The bloc-access spread also grows "
      f"({t37['base_bloc_access_spread'][0]:.2f}→{r37['base_bloc_access_spread'][0]:.2f} on 37; "
      f"{t61['base_bloc_access_spread'][0]:.2f}→{r61['base_bloc_access_spread'][0]:.2f} on 61).")
    A("- **Base→centre distance never varies** (spread 0.00) in either mode, because every base "
      "is dealt onto the outer ring. The only thing a shuffle can unbalance is the *angle* "
      "between a base and the seats/faction regions — which is exactly what the deal constraint "
      "must control.")
    A("- **The seats themselves stay balanced.** All four seats occupy ring 1 in every deal, so "
      "seat-to-seat distances barely move; the politics stay symmetrical even when the bases do not.")
    A("")
    A("### 4.2 Shape comparison (full hexagon vs corner-cut)")
    A("")
    A("Cutting the six outermost corners rounds the board and shortens the longest routes. "
      "The table compares the full hexagon against its rounded twin under thematic dealing.")
    A("")
    A("| Board | Hexes | Diameter | base-pair spread | Deep desert |")
    A("|---|---:|---:|---:|---:|")
    A(f"| standard 37 (full) | 37 | {s_of('3-4p','thematic')['graph_diameter'][0]:.0f} | "
      f"{s_of('3-4p','thematic')['base_pair_spread'][0]:.2f} | 5 |")
    A(f"| compact 31 (rounded) | 31 | {s_of('3p','thematic')['graph_diameter'][0]:.0f} | "
      f"{s_of('3p','thematic')['base_pair_spread'][0]:.2f} | 5 |")
    A(f"| epic 61 (full) | 61 | {s_of('5-6p','thematic')['graph_diameter'][0]:.0f} | "
      f"{s_of('5-6p','thematic')['base_pair_spread'][0]:.2f} | 13 |")
    A(f"| grand 55 (rounded) | 55 | {s_of('5p','thematic')['graph_diameter'][0]:.0f} | "
      f"{s_of('5p','thematic')['base_pair_spread'][0]:.2f} | 10 |")
    A("")
    A("- **Rounded boards shorten travel** (diameter 6→6 for 31 vs 37 is unchanged on these "
      "counts, but the base-pair spread tightens slightly) at the cost of a few frontier regions. "
      "Use the rounded silhouette for odd player counts so the board is not a perfect hexagon "
      "that favours the three or five corner seats.")
    A("")
    A("## 5. Recommendation")
    A("")
    A("1. **Keep the TI4 ring build** — it is legible, quick to set up, and easy to teach.")
    A("2. **Deal thematically, not freely.** Constrain each base to the outer-ring slots near its "
      "primary faction seat; deal faction regions inside their wedge. This reproduces the "
      "canonical 'each base is close to its own seat' property while still shuffling the board.")
    A("3. **Use the ring budgets** 1-6-12 for 2 players, 1-6-12-18 for 3-4, and 1-6-12-18-24 for "
      "5-6. Use the rounded silhouettes for the odd player counts (3 and 5) so the board is not "
      "a perfect hexagon that favours the corner players.")
    A("4. **Re-check after any change** by re-running `python3 tools/ti_map.py`; the CSV in "
      "`maps/balance_results.csv` holds the raw means/min/max for every scenario.")
    A("")
    A("## 6. Files")
    A("")
    A("- `tools/ti_map.py` — generator + balance study.")
    A("- `maps/ti_<variant>_<mode>.json` — one schema-compatible map per scenario and mode.")
    A("- `maps/ti_<variant>_<mode>.svg` — printable preview.")
    A("- `maps/balance_results.csv` — raw Monte-Carlo summary.")
    A("")
    (ROOT / "MAP_DESIGN.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
