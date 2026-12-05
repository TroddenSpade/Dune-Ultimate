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


def shape_triangle(k):
    """Equilateral triangle centred on the origin.

    k=1 -> 10 hexes, k=2 -> 28, k=3 -> 55.  The three 120-degree corners each
    hold a faction seat, which is how the classic TI4 3-player triangle works.
    """
    return [(q, r) for q in range(-k, 2 * k + 1) for r in range(-k, 2 * k + 1)
            if q >= -k and r >= -k and q + r <= k]


def shape_diamond(a):
    """Rhombus / diamond of side 2a+1.

    a=1 -> 9, a=2 -> 25, a=3 -> 49.  A 60-degree diamond has four sharp
    corners, so it reads as a four-player map.
    """
    return [(q, r) for q in range(-a, a + 1) for r in range(-a, a + 1)]


def shape_cross(length, half_width=1):
    """Plus / cross of two bars (a wide 'X' of routes)."""
    cells = set()
    for q in range(-length, length + 1):
        for r in range(-half_width, half_width + 1):
            cells.add((q, r))
    for r in range(-length, length + 1):
        for q in range(-half_width, half_width + 1):
            cells.add((q, r))
    return sorted(cells)


def shape_hourglass(radius):
    """Two radius-r hexes joined by a two-hex waist, recentred near the origin.

    The two waist hexes are articulation points, so the capital sits on one of
    them and the board really does have a single gate between the lobes."""
    cells = set(hexagon(radius)) | {(q + 2 * radius + 1, r) for q, r in hexagon(radius)}
    return sorted((q - radius, r) for q, r in cells)


def shape_crescent(radius, cut_radius, offset):
    """Hexagon with a hexagon-shaped bite taken out of one side: a crescent."""
    cells = set(hexagon(radius)) - {(q + offset[0], r + offset[1])
                                    for q, r in hexagon(cut_radius)}
    if (0, 0) not in cells:
        cells = {(q + 1, r) for q, r in cells}
    return sorted(cells)


def fit_shape(coords, max_cells):
    """Trim an oversized shape from its outer rim until it fits the tile pool.

    Only cells strictly farther from the centre are removed, so the board stays
    connected and the capital cell is never dropped.
    """
    cells = list(dict.fromkeys(coords))
    if len(cells) <= max_cells:
        return cells
    keep = set(cells)
    while len(keep) > max_cells:
        victim = max((c for c in keep if c != (0, 0)),
                     key=lambda c: (ring_of(*c), abs(c[0]) + abs(c[1]), c))
        keep.remove(victim)
    return sorted(keep)


# name -> pool size, intended players, family, human label, builder
SHAPE_VARIANTS = {
    # --- 19-tile pool (two-player boards) --------------------------------
    "duel": dict(pool=19, players="2", family="hexagon",
                 label="Duel hexagon", build=lambda: shape_full(2)),
    "dumbbell": dict(pool=19, players="2", family="hourglass",
                     label="Dumbbell", build=lambda: shape_hourglass(1)),
    # --- 37-tile pool (three/four-player boards) ------------------------
    "compact": dict(pool=37, players="3-4", family="rounded",
                    label="Rounded hexagon", build=lambda: shape_rounded(3)),
    "triangle3": dict(pool=37, players="3-4", family="triangle",
                      label="Triangle", build=lambda: shape_triangle(2)),
    "crescent3": dict(pool=37, players="3-4", family="crescent",
                      label="Crescent", build=lambda: shape_crescent(3, 2, (2, 0))),
    "diamond4": dict(pool=37, players="3-4", family="diamond",
                     label="Diamond", build=lambda: shape_diamond(2)),
    "cross4": dict(pool=37, players="3-4", family="cross",
                   label="Cross", build=lambda: shape_cross(3)),
    "hourglass4": dict(pool=37, players="3-4", family="hourglass",
                       label="Hourglass", build=lambda: shape_hourglass(2)),
    "standard": dict(pool=37, players="3-4", family="hexagon",
                     label="Standard hexagon", build=lambda: shape_full(3)),
    # --- 61-tile pool (five/six-player boards) --------------------------
    "crescent5": dict(pool=61, players="5-6", family="crescent",
                      label="Wide crescent", build=lambda: shape_crescent(4, 3, (3, 0))),
    "diamond5": dict(pool=61, players="5-6", family="diamond",
                     label="Grand diamond", build=lambda: shape_diamond(3)),
    "grand": dict(pool=61, players="5-6", family="rounded",
                  label="Rounded hexagon", build=lambda: shape_rounded(4)),
    "triangle5": dict(pool=61, players="5-6", family="triangle",
                      label="Grand triangle", build=lambda: shape_triangle(3)),
    "cross6": dict(pool=61, players="5-6", family="cross",
                   label="Grand cross", build=lambda: shape_cross(5)),
    "epic": dict(pool=61, players="5-6", family="hexagon",
                 label="Epic hexagon", build=lambda: shape_full(4)),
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

BASE_SLOTS = {
    2: ["north", "south"],
    4: ["north", "east", "south", "west"],
    6: ["north", "northeast", "east", "south", "southwest", "west"],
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


def _choose_filler(filler, capacity):
    """Pick exactly `capacity` filler tiles.

    Neutral outposts are dropped first, then deep desert, then faction regions
    are dropped evenly across the four blocs.  This keeps shapes that are
    smaller than their tile pool from silently unbalancing a faction, and keeps
    the Fremen deep-desert terrain on the board for as long as possible."""
    if capacity >= len(filler):
        return list(filler)
    drop_n = len(filler) - capacity
    drop = set()
    for bucket in ("neutral", "deep"):
        for t in filler:
            if len(drop) >= drop_n:
                return [t for t in filler if id(t) not in drop]
            if classify(t) == bucket and id(t) not in drop:
                drop.add(id(t))
    by_bloc = {}
    for t in filler:
        if classify(t) == "bloc" and id(t) not in drop:
            by_bloc.setdefault(t["bloc"], []).append(t)
    order = []
    while any(by_bloc.values()):
        for f in FACTIONS:
            if by_bloc.get(f):
                order.append(by_bloc[f].pop(0))
    for t in order:
        if len(drop) >= drop_n:
            break
        drop.add(id(t))
    return [t for t in filler if id(t) not in drop]


def deal(shape_coords, pool, mode, rng, primary):
    """Return {coord: tile}.  mode is 'thematic' or 'random'.

    Critical tiles (capital, seats, bases) are always placed; when the shape is
    smaller than the pool, only neutral outposts, deep desert and balanced
    faction tiles are dropped."""
    coords = list(shape_coords)
    shape_set = set(coords)
    rings = {}
    for c in coords:
        rings.setdefault(ring_of(*c), []).append(c)
    radius = max(rings)
    center = min(coords, key=lambda c: (ring_of(*c), abs(c[0]) + abs(c[1]), c))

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

    # Seats -> ring 1 (exactly six cells, so four seats always fit).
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

    # Fill remaining cells with a balanced subset of the filler tiles.
    capacity = len(coords) - len(used)
    chosen = _choose_filler(filler, capacity)
    remaining = [c for c in coords if c not in used]

    if mode == "random":
        rng.shuffle(remaining)
        for c, t in zip(remaining, chosen):
            placement[c] = t
    else:
        # Thematic: match each tile to a cell of its canonical ring where possible.
        for t in chosen:
            want = t.get("ring", radius)
            cand = min(remaining, key=lambda c: (abs(ring_of(*c) - want), rng.random()))
            placement[cand] = t
            remaining.remove(cand)

    # Orientation: only use transforms that map the shape onto itself, so no
    # tile ever leaves the board and the thematic constraints survive.
    transforms = []
    for k in range(6):
        for flip in (False, True):
            img = set()
            for q, r in coords:
                if flip:
                    q, r = reflect(q, r)
                q, r = rotate(q, r, k)
                img.add((q, r))
            if img == shape_set:
                transforms.append((k, flip))
    k, flip = rng.choice(transforms)
    final = {}
    for (q, r), t in placement.items():
        if flip:
            q, r = reflect(q, r)
        q, r = rotate(q, r, k)
        final[(q, r)] = t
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

    # Rebuild the canonical setup/conflict shapes so these boards are genuine
    # drop-ins: base slots stay compass-named objects and conflict cards still
    # resolve to the regions that survived onto this shape.
    slot_names = BASE_SLOTS.get(len(bases), [])
    canon_size = {2: 19, 4: 37, 6: 61}.get(len(bases))
    canon = json.loads((ROOT / CANONICAL[canon_size]).read_text()) if canon_size else {}
    canon_slots = canon.get("setup", {}).get("home_bases", {})
    home_bases = {}
    placed = set()
    for slot in slot_names:
        entry = canon_slots.get(slot, {})
        rid = entry.get("region")
        if rid not in bases or rid in placed:
            rid = next((b for b in bases if b not in placed), None)
        if rid is None:
            break
        placed.add(rid)
        home_bases[slot] = {
            "region": rid,
            "primary_faction": primary.get(rid),
            "secondary_faction": entry.get("secondary_faction"),
            "bonus": entry.get("bonus", {}),
        }
    present = {r["id"] for r in regions}
    canon_conflicts = canon.get("conflict_region_mapping", {})
    locations = {title: rid for title, rid in canon_conflicts.get("locations", {}).items()
                 if rid in present}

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
            "home_bases": home_bases,
            "starting_forces": {"per_player": {"troops_at_home_base": 3}},
        },
        "balance": {"base_to_key_nodes": base_dist, "notes": "Graph distances."},
        "conflict_region_mapping": {
            "note": canon_conflicts.get("note", ""),
            "locations": locations,
        },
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
    # diameter + topology
    diam = 0
    for s in (seats + bases + ([capital] if capital else [])):
        d = distances(regions, s)
        diam = max(diam, max(v for v in d.values()))
    m["graph_diameter"] = diam
    m["articulation_points"] = articulation_count(regions)
    degrees = {k: len(v["adjacent"]) for k, v in by_id.items()}
    m["leaf_cells"] = sum(1 for d in degrees.values() if d == 1)
    m["min_degree"] = min(degrees.values()) if degrees else None
    m["max_degree"] = max(degrees.values()) if degrees else None
    m["base_on_leaf"] = sum(1 for b in bases if degrees.get(b) == 1)
    m["seat_pair_spread"] = (m["seat_pair_max"] - m["seat_pair_min"]) \
        if m["seat_pair_max"] is not None else None
    m["total_income"] = sum(sum(r["income"].values()) for r in regions)
    m["base_center_min"] = min([v for v in base_center if v is not None], default=None)
    m["base_center_max"] = max([v for v in base_center if v is not None], default=None)
    return m


# ---------------------------------------------------------------------------
# Scenarios
# ---------------------------------------------------------------------------


def rules_for_players(pcount):
    """Rules overrides scaled to the smallest player count a board supports."""
    if str(pcount) == "2":
        return dict(alliance=3, min_regions=2, income=2, march=1, target=10)
    if str(pcount) in ("3", "4"):
        return dict(alliance=4, min_regions=3, income=3, march=1, target=10)
    return dict(alliance=4, min_regions=4, income=4, march=2, target=10)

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

GENERATED_PATTERNS = (
    "ti_*.json", "ti_*.svg", "ti_*.png",
    "shape_*.json", "shape_*.svg", "shape_*.png",
    "battleground_map_*_ti.json", "battleground_map_*_ti.svg",
    "battleground_map_*_ti.png",
)

DEFAULT_SHAPES = {19: "duel", 37: "standard", 61: "epic"}


def shape_score(m):
    """Lower is better.  Weighted spreads plus small penalties for dead ends
    and long supply lines."""
    return (
        (m.get("base_primary_seat_spread") or 0) * 2.0
        + (m.get("base_bloc_access_spread") or 0) * 1.0
        + (m.get("base_pair_spread") or 0) * 0.5
        + (m.get("base_center_spread") or 0) * 0.5
        + (m.get("leaf_cells") or 0) * 0.25
        + max(0, (m.get("graph_diameter") or 0) - 7) * 0.1
    )


def ascii_map(coords, marks=None):
    """Render a compact ASCII picture of a hex shape."""
    marks = marks or {}
    cells = set(coords)
    col_of = {(q, r): 2 * q + r for q, r in cells}
    minc = min(col_of.values())
    maxc = max(col_of.values())
    rows = []
    for r in sorted({r for _, r in cells}):
        line = [" "] * (maxc - minc + 1)
        for q in sorted(q for q, rr in cells if rr == r):
            line[col_of[(q, r)] - minc] = marks.get((q, r), "#")
        rows.append("".join(line).rstrip())
    pad = min((len(x) - len(x.lstrip(" ")) for x in rows if x.strip()), default=0)
    return "\n".join(x[pad:] for x in rows)


def ascii_marks(regions):
    marks = {}
    for reg in regions:
        key = (reg["q"], reg["r"])
        if reg.get("type") == "capital":
            marks[key] = "C"
        elif reg.get("is_seat"):
            marks[key] = "S"
        elif reg.get("is_home_base"):
            marks[key] = "B"
        elif reg.get("is_deep_desert"):
            marks[key] = "~"
    return marks


def main():
    MAPS.mkdir(exist_ok=True)
    for pattern in GENERATED_PATTERNS:
        for path in MAPS.glob(pattern):
            path.unlink()

    rows = []
    shape_rows = []
    canonical_rows = []

    for name, spec in SHAPE_VARIANTS.items():
        pool_size = spec["pool"]
        pool, primary = load_tiles(pool_size)
        coords = fit_shape(spec["build"](), len(pool))
        ring_counts = {}
        for c in coords:
            ring_counts[ring_of(*c)] = ring_counts.get(ring_of(*c), 0) + 1
        rings = [ring_counts.get(i, 0) for i in range(max(ring_counts) + 1)]
        override = rules_for_players(str(spec["players"]).split("-")[0])
        meta = {"ring_sizes": rings, "rules": rules_for(override)}
        print(f"\n=== {name}: {spec['label']} ({len(coords)} hexes, rings {rings}, "
              f"{spec['players']}p, pool {pool_size}) ===")

        best_thematic = None
        for mode in ("thematic", "random"):
            agg = {}
            best = None
            for seed in range(SEEDS):
                rng = random.Random(seed * 7919 + pool_size + len(coords))
                coord_tiles = deal(coords, copy.deepcopy(pool), mode, rng, primary)
                regions = enrich(coord_tiles)
                m = metrics(regions, primary)
                if best is None or shape_score(m) < shape_score(best["m"]):
                    best = {"m": m, "regions": regions, "seed": seed}
                for k, v in m.items():
                    if v is not None:
                        agg.setdefault(k, []).append(v)
            summary = {k: (sum(v) / len(v), min(v), max(v)) for k, v in agg.items()}
            rows.append(dict(name=name, label=spec["label"], family=spec["family"],
                             players=spec["players"], pool=pool_size, mode=mode,
                             hexes=len(coords), summary=summary))
            print(f"  [{mode:8}] base->own-seat {summary['base_primary_seat_spread'][0]:.2f} "
                  f"(worst {summary['base_primary_seat_spread'][2]}), "
                  f"bloc-access {summary['base_bloc_access_spread'][0]:.2f}, "
                  f"diameter {summary['graph_diameter'][0]:.1f}, "
                  f"articulation {summary['articulation_points'][0]:.1f}, "
                  f"leaves {summary['leaf_cells'][0]:.1f}")
            if mode == "thematic":
                best_thematic = best

        # Representative thematic board + gallery.
        regions = best_thematic["regions"]
        doc = build_document(
            f"Arrakis Battleground — {spec['label']} ({len(coords)} hexes)",
            name, spec["players"], name, regions, meta, primary)
        (MAPS / f"shape_{name}.json").write_text(
            json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
        render_svg(regions, MAPS / f"shape_{name}.svg",
                   f"{spec['label']} — {len(coords)} hexes")
        render_png(regions, MAPS / f"shape_{name}.png",
                   f"{spec['label']} — {len(coords)} hexes")

        shape_rows.append(dict(
            name=name, label=spec["label"], family=spec["family"], players=spec["players"],
            pool=pool_size, hexes=len(coords), rings=rings, regions=regions,
            metrics=best_thematic["m"], seed=best_thematic["seed"],
        ))

    # Canonical reference metrics.
    for size in (19, 37, 61):
        pool, primary = load_tiles(size)
        canonical = json.loads((ROOT / CANONICAL[size]).read_text())["regions"]
        canonical_rows.append((f"canonical {size}-hex", metrics(canonical, primary)))

    # Drop-in "safe default" maps at the canonical sizes.
    for size, shape_name in DEFAULT_SHAPES.items():
        row = next(r for r in shape_rows if r["name"] == shape_name)
        pool, primary = load_tiles(size)
        override = rules_for_players(str(row["players"]).split("-")[0])
        doc = build_document(
            f"Arrakis Battleground — TI4 {row['label']} ({row['hexes']} hexes)",
            "ti", "2-6", shape_name, row["regions"],
            {"ring_sizes": row["rings"], "rules": rules_for(override)}, primary)
        (MAPS / f"battleground_map_{size}_ti.json").write_text(
            json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
        render_svg(row["regions"], MAPS / f"battleground_map_{size}_ti.svg",
                   f"TI4 {row['label']} ({row['hexes']})")
        render_png(row["regions"], MAPS / f"battleground_map_{size}_ti.png",
                   f"TI4 {row['label']} ({row['hexes']})")

    # CSV of the Monte-Carlo summaries.
    keys = sorted({k for r in rows for k in r["summary"]})
    with (MAPS / "balance_results.csv").open("w", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["shape", "family", "players", "pool", "hexes", "mode"]
                   + [f"{k}_mean" for k in keys] + [f"{k}_min" for k in keys]
                   + [f"{k}_max" for k in keys])
        for r in rows:
            s = r["summary"]
            w.writerow([r["name"], r["family"], r["players"], r["pool"], r["hexes"], r["mode"]]
                       + [round(s[k][0], 3) if k in s else "" for k in keys]
                       + [round(s[k][1], 3) if k in s else "" for k in keys]
                       + [round(s[k][2], 3) if k in s else "" for k in keys])

    write_report(rows, shape_rows, canonical_rows)
    print("\nWrote maps/, maps/balance_results.csv, MAP_DESIGN.md")


def fmt_canon(cm):
    return (f"base->center {cm['base_center_min']}–{cm['base_center_max']}, "
            f"base->own-seat spread {cm['base_primary_seat_spread']}, "
            f"base->nearest-seat spread {cm['base_nearest_seat_spread']}, "
            f"base-pair {cm['base_pair_min']}–{cm['base_pair_max']}, "
            f"bloc-access spread {cm['base_bloc_access_spread']}, "
            f"diameter {cm['graph_diameter']}, articulation {cm['articulation_points']}")


def write_report(rows, shape_rows, canonical_rows):
    lines = []
    A = lines.append

    def row_of(name, mode):
        return next(r for r in rows if r["name"] == name and r["mode"] == mode)

    def mean_of(name, mode, key):
        s = row_of(name, mode)["summary"].get(key)
        return s[0] if s else None

    def gv(row, key, idx=0, fmt="{:.2f}"):
        s = row["summary"]
        if key not in s or s[key][idx] is None:
            return "—"
        return fmt.format(s[key][idx])

    def score_of(name, mode="thematic"):
        row = row_of(name, mode)
        return shape_score({k: v[0] for k, v in row["summary"].items()})

    A("# Dune: Ultimate — The Battleground: TI4-style maps & balance study")
    A("")
    A("_Generated by `tools/ti_map.py`. This file is produced automatically; "
      "edit the generator, not this report._")
    A("")
    A("## 1. The building rule (Twilight Imperium IV style)")
    A("")
    A("The Battleground is assembled ring by ring, exactly like a TI4 galaxy: "
      "one centre hex, then a ring of six, then twelve, then eighteen, then "
      "twenty-four. The shuffle changes *which tile sits where* inside a ring, "
      "never the size of the ring.")
    A("")
    A("| Ring | Hexes | Running total | Contents |")
    A("|---:|---:|---:|---|")
    A("| 0 (centre) | 1 | 1 | **Arrakeen** (capital) |")
    A("| 1 | 6 | 7 | 4 faction **seats** + 2 neutral landmarks |")
    A("| 2 | 12 | 19 | inner faction regions + neutral strategic |")
    A("| 3 | 18 | 37 | outer faction regions + home bases + deep desert |")
    A("| 4 | 24 | 61 | home bases + frontier neutrals + deep desert |")
    A("")
    A("A shape is simply a set of cells taken from that lattice. The generator "
      "supports the classic flower **and** the other silhouettes TI4 players "
      "actually build: triangle, diamond, cross, hourglass, crescent, and the "
      "corner-cut rounded hexagon.")
    A("")
    A("## 2. The shape library")
    A("")
    A("Every shape is centred on Arrakeen, keeps four faction seats on ring 1, "
      "and keeps the home bases on (or near) the outer rim. `Pool` is the "
      "canonical tile set it was dealt from (19 / 37 / 61 hexes); when a shape "
      "is smaller than its pool the surplus comes out of neutral outposts first, "
      "then deep desert, then faction tiles split evenly across the four "
      "blocs — so a smaller board never silently starves one faction.")
    A("")
    A("The pool sets how many home bases are drafted: **2** on the 19-hex pool "
      "(2 players), **4** on the 37-hex pool (3–4 players) and **6** on the "
      "61-hex pool (5–6 players). For a 3- or 5-player game, draft that many "
      "bases and turn the unused base into a neutral outpost, exactly as the "
      "expansion's setup rules say.")
    A("")
    A("| Shape | Family | Pool | Hexes | Rings | Players | Preview |")
    A("|---|---|---:|---:|---|---|---|")
    for r in sorted(shape_rows, key=lambda x: (x["pool"], x["family"], -x["hexes"])):
        rings = "-".join(str(x) for x in r["rings"])
        A(f"| {r['label']} (`{r['name']}`) | {r['family']} | {r['pool']} | "
          f"{r['hexes']} | {rings} | {r['players']} | "
          f"[png](maps/shape_{r['name']}.png) |")
    A("")
    A("### 2.1 What the silhouettes do")
    A("")
    A("- **Hexagon** — the familiar TI4 flower; six-fold symmetry, the most "
      "routes and the safest default.")
    A("- **Rounded hexagon** — the same flower with the six outermost corner "
      "hexes cut off. It shortens the longest routes and removes the extreme "
      "corner starts at the cost of a few frontier tiles.")
    A("- **Triangle** — three-fold symmetry; the natural three-player board, "
      "with each seat facing the other two across the centre.")
    A("- **Diamond** — a rhombus with four sharp corners; a true four-player "
      "board where every player has one near neighbour and one far one.")
    A("- **Cross** — four arms meeting at the centre; every route funnels "
      "through the middle, so it is the most confrontational shape.")
    A("- **Hourglass** — two lobes joined by a two-hex waist; the capital sits "
      "on one of the waist hexes, so the gate decides the game. Dramatic, but "
      "easy to stall.")
    A("- **Crescent** — a C-shaped rim with the centre pushed to one side; "
      "asymmetric and longer to cross, best for a change of pace.")
    A("")
    A("### 2.2 Shape gallery")
    A("")
    A("`C` = Arrakeen, `S` = faction seat, `B` = home base, `~` = deep desert.")
    A("")
    gallery = ["standard", "triangle3", "diamond4", "cross4", "hourglass4",
               "crescent3", "triangle5", "cross6"]
    for name in gallery:
        if not any(r["name"] == name for r in shape_rows):
            continue
        r = next(x for x in shape_rows if x["name"] == name)
        A(f"**{r['label']}** — {r['hexes']} hexes, rings "
          f"{'-'.join(str(x) for x in r['rings'])}.")
        A("")
        A("```")
        A(ascii_map([(reg["q"], reg["r"]) for reg in r["regions"]],
                    ascii_marks(r["regions"])))
        A("```")
        A("")

    A("## 3. How tiles are dealt")
    A("")
    A(f"Each shape/mode was run for **{SEEDS} seeds**; the maps in `maps/` are "
      "the best-balanced thematic deal of each shape.")
    A("")
    A("- **thematic** — every tile keeps its canonical ring (seats on ring 1, "
      "bases on the outer rim, deep desert on the frontier); only the position "
      "inside a ring is shuffled. This is the recommended mode.")
    A("- **random** — seats still land on ring 1 and bases on the outer rim, "
      "but faction regions, neutrals and deep desert are dealt freely among the "
      "remaining cells. This is the TI4-pure control, and it is what the balance "
      "tables compare against.")
    A("")
    A("The whole deal is rotated and mirrored only by symmetries of the shape "
      "itself, so tiles can never fall off an asymmetric crescent or hourglass.")
    A("")
    A("## 4. Monte-Carlo balance results")
    A("")
    A("Lower spreads are better. `base→own-seat` is the distance from a home "
      "base to the seat of its primary faction (the spread is worst minus best "
      "across the table). `bloc-access` counts the base's own faction regions "
      "within three hexes. `dead ends` are cells with only one neighbour, and "
      "`chokepoints` are articulation cells whose removal disconnects the board.")
    A("")
    A("### 4.1 Thematic dealing (recommended)")
    A("")
    A("| Shape | Pool | Hexes | base→centre spread | base→own-seat spread | worst base→seat | base→nearest-seat spread | base-pair spread | bloc-access spread | diameter | chokepoints | dead ends | score |")
    A("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for r in sorted(shape_rows, key=lambda x: (x["pool"], score_of(x["name"]))):
        row = row_of(r["name"], "thematic")
        A(f"| {r['label']} (`{r['name']}`) | {r['pool']} | {r['hexes']} | "
          f"{gv(row, 'base_center_spread')} | "
          f"{gv(row, 'base_primary_seat_spread')} | "
          f"{gv(row, 'base_primary_seat_max', 2, '{:.0f}')} | "
          f"{gv(row, 'base_nearest_seat_spread')} | "
          f"{gv(row, 'base_pair_spread')} | "
          f"{gv(row, 'base_bloc_access_spread')} | "
          f"{gv(row, 'graph_diameter', 0, '{:.0f}')} | "
          f"{gv(row, 'articulation_points', 0, '{:.1f}')} | "
          f"{gv(row, 'leaf_cells', 0, '{:.1f}')} | "
          f"{score_of(r['name']):.2f} |")
    A("")
    A("`score` = 2×base→own-seat + bloc-access + 0.5×(base-pair + "
      "base→centre) + 0.25×dead ends + 0.1×max(0, diameter−7); lower is better "
      "and it is only meant to rank shapes **within the same tile pool**.")
    A("")
    A("### 4.2 Thematic vs random dealing")
    A("")
    A("| Shape | base→own-seat (thematic → random) | worst (thematic → random) | bloc-access (thematic → random) | base-pair (thematic → random) |")
    A("|---|---:|---:|---:|---:|")
    for r in sorted(shape_rows, key=lambda x: (x["pool"], x["family"])):
        t, rd = row_of(r["name"], "thematic"), row_of(r["name"], "random")
        A(f"| {r['label']} (`{r['name']}`) | "
          f"{gv(t, 'base_primary_seat_spread')} → {gv(rd, 'base_primary_seat_spread')} | "
          f"{gv(t, 'base_primary_seat_max', 2, '{:.0f}')} → "
          f"{gv(rd, 'base_primary_seat_max', 2, '{:.0f}')} | "
          f"{gv(t, 'base_bloc_access_spread')} → {gv(rd, 'base_bloc_access_spread')} | "
          f"{gv(t, 'base_pair_spread')} → {gv(rd, 'base_pair_spread')} |")
    A("")
    A("### 4.3 Canonical maps (reference)")
    A("")
    A("| Board | Metrics |")
    A("|---|---|")
    for label, cm in canonical_rows:
        A(f"| {label} | {fmt_canon(cm)} |")
    A("")

    # ------------------------------------------------------------------
    # Findings, derived from the numbers so the prose cannot drift.
    # ------------------------------------------------------------------
    A("## 5. Findings")
    A("")
    A("### 5.1 Thematic dealing removes the seat lottery")
    A("")
    zero, nonzero = [], []
    for r in shape_rows:
        v = mean_of(r["name"], "thematic", "base_primary_seat_spread") or 0
        (zero if v < 1e-9 else nonzero).append((r, v))
    rand_vals = [(r, mean_of(r["name"], "random", "base_primary_seat_spread") or 0)
                 for r in shape_rows]
    rand_mean = sum(v for _, v in rand_vals) / len(rand_vals)
    rand_worst = max(rand_vals, key=lambda x: x[1])
    them_mean = sum(v for _, v in [(r, mean_of(r["name"], "thematic", "base_primary_seat_spread") or 0)
                                   for r in shape_rows]) / len(shape_rows)
    worst_seat = max(
        shape_rows,
        key=lambda r: (row_of(r["name"], "random")["summary"]
                       .get("base_primary_seat_max", (0, 0, 0))[2] or 0))
    worst_seat_v = (row_of(worst_seat["name"], "random")["summary"]
                    .get("base_primary_seat_max", (0, 0, 0))[2] or 0)
    bloc_spreads = [mean_of(r["name"], "thematic", "bloc_size_spread") or 0
                    for r in shape_rows]
    bloc_zero = sum(1 for v in bloc_spreads if v < 1e-9)
    A(f"- On **{len(zero)} of {len(shape_rows)} shapes** thematic dealing gives a "
      f"base→own-seat spread of exactly **0.00**: every player starts the same "
      f"distance from their own faction seat. Across all shapes the thematic mean "
      f"is **{them_mean:.2f}**, versus **{rand_mean:.2f}** for free dealing.")
    if nonzero:
        worst_thematic = max(nonzero, key=lambda x: x[1])
        A(f"- The exceptions are the shapes whose rim is short or asymmetric "
          f"({', '.join(sorted({r['label'] for r, _ in nonzero}))}), so not every "
          f"base can sit at the same distance from its seat. The worst is "
          f"**{worst_thematic[0]['label']}** at **{worst_thematic[1]:.2f}** — a "
          f"geometry effect, not an unfair deal: each base still gets the best "
          f"available rim cell for its faction.")
    A(f"- Free (TI4-pure) random dealing is much less fair: the mean "
      f"base→own-seat spread across all shapes is **{rand_mean:.2f}** and the "
      f"worst shape is **{rand_worst[0]['label']}** at **{rand_worst[1]:.2f}**. "
      f"One player can be handed a seat on their doorstep while another is up "
      f"to **{worst_seat_v:.0f}** hexes away.")
    A(f"- **Faction tiles stay even.** The balanced drop rule keeps the four "
      f"blocs within one region of one another on every shape "
      f"({bloc_zero} of {len(shape_rows)} at exactly 0, the rest at 1), so a "
      f"smaller board never starves a faction.")
    A(f"- The bloc-access spread behaves the same way: thematic dealing keeps "
      f"the board's faction regions evenly reachable, while free dealing lets "
      f"one base start next to three of its own regions and another next to none.")
    A("")
    A("### 5.2 Topology: what each silhouette does to play")
    A("")
    chokepoint = max(shape_rows, key=lambda r: mean_of(r["name"], "thematic", "articulation_points") or -1)
    choke_v = mean_of(chokepoint["name"], "thematic", "articulation_points")
    chokey = sorted({r["label"] for r in shape_rows
                     if (mean_of(r["name"], "thematic", "articulation_points") or 0) > 0})
    leaf = max(shape_rows, key=lambda r: mean_of(r["name"], "thematic", "leaf_cells") or -1)
    leaf_v = mean_of(leaf["name"], "thematic", "leaf_cells")
    diam_lo = min(shape_rows, key=lambda r: mean_of(r["name"], "thematic", "graph_diameter") or 99)
    diam_hi = max(shape_rows, key=lambda r: mean_of(r["name"], "thematic", "graph_diameter") or -1)
    A(f"- **Chokepoints.** Only the lobed and crescent shapes have articulation "
      f"cells: {', '.join(chokey)} (mean **{choke_v:.1f}**). A single waist or "
      f"crescent tip is a real gate, which produces decisive blocks and longer "
      f"standoffs. Crosses and hexagons show **0** because every arm is wide "
      f"enough to route around a lost cell — they feel centralised without a "
      f"single-cell choke.")
    A(f"- **Dead ends.** {leaf['label']} (`{leaf['name']}`) has the most "
      f"one-neighbour cells (mean **{leaf_v:.1f}**): the tips of the C. "
      f"Triangles and diamonds have **0** because their corners are 120° "
      f"corners with two neighbours, not dead ends. Thematic dealing keeps home "
      f"bases off the few leaves that do exist.")
    A(f"- **Travel.** The shortest graph diameter is **{diam_lo['label']}** at "
      f"**{mean_of(diam_lo['name'], 'thematic', 'graph_diameter'):.1f}** and the "
      f"longest is **{diam_hi['label']}** at "
      f"**{mean_of(diam_hi['name'], 'thematic', 'graph_diameter'):.1f}**. The "
      f"corner-cut rounded boards sit between the two, which is their whole "
      f"point: same hex politics, shorter supply lines.")
    A(f"- **Triangles are not small hexagons.** The 28-hex triangle has only "
      f"three natural approaches, so a three-player game is more about the "
      f"centre than about flanking. That is a feature for 3 players and a "
      f"liability for 4.")
    A(f"- **Diamonds reward a 4-player game.** Four sharp corners give each "
      f"player one close neighbour and one distant one, which is exactly the "
      f"political geometry a four-player free-for-all wants.")
    A("")
    fams = {}
    for r in shape_rows:
        fams.setdefault(r["family"], []).append(score_of(r["name"]))
    fam_mean = sorted((sum(v) / len(v), k) for k, v in fams.items())
    A("### 5.3 Family ranking (mean score, lower is better)")
    A("")
    A("| Family | Mean score | Shapes |")
    A("|---|---:|---:|")
    for score, fam in fam_mean:
        n = len(fams[fam])
        A(f"| {fam} | {score:.2f} | {n} |")
    A("")
    A(f"**{fam_mean[0][1].capitalize()}** and rounded boards score best on raw "
      f"fairness. Diamonds score worst on this index because a 49-hex board with "
      f"six bases has too little rim for them all; that same cramped rim is what "
      f"makes a diamond a tight four-player knife-fight. Treat the score as a "
      f"fairness/topology index, not a verdict.")
    A("")

    A("## 6. Recommendation by player count")
    A("")
    A("The score in 4.1 is a fairness/topology index; these picks also weigh "
      "player-count fit and table feel. The alternative is the same pool with a "
      "different pace.")
    A("")
    A("| Players | Recommended | Alternative | Why |")
    A("|---|---|---|---|")
    preferred = {
        "2": ("duel", "dumbbell",
              "classic 19-hex duel; two bases race for one centre",
              "14-hex dumbbell; a single waist gate turns it into a knife-fight ⚠"),
        "3": ("triangle3", "compact",
              "three-fold triangle; each seat faces the other two, the purest 3-player board",
              "31-hex rounded flower; more open and shorter-routed, but less distinctive"),
        "4": ("standard", "diamond4",
              "the full 37-hex flower; four seats and four bases, the proven default",
              "25-hex diamond; four sharp corners and no room to hide ⚠"),
        "5": ("triangle5", "grand",
              "55-hex triangle; five players share three fronts, so diplomacy matters",
              "55-hex rounded flower; safer starts and shorter supply lines"),
        "6": ("epic", "cross6",
              "61-hex flower; room for six bases and a long campaign",
              "57-hex cross; four arms meet at the centre, the most confrontational board ⚠"),
    }
    by_name = {r["name"]: r for r in shape_rows}
    for pc in ("2", "3", "4", "5", "6"):
        names = preferred.get(pc)
        if not names:
            continue
        best = by_name.get(names[0])
        alt = by_name.get(names[1])
        if best is None:
            cands = sorted([r for r in shape_rows if pc in r["players"].split("-")],
                           key=lambda r: score_of(r["name"]))
            if not cands:
                continue
            best = cands[0]
            alt = cands[1] if len(cands) > 1 else None
        best_s = f"**{best['label']}** ({best['hexes']} hex)"
        alt_s = (f"**{alt['label']}** ({alt['hexes']} hex)" if alt else "—")
        A(f"| {pc} | {best_s} | {alt_s} | {names[2]} |")
    A("")
    A("### 6.1 Practical advice")
    A("")
    A("1. **Keep the ring build.** It is legible, quick to set up and easy to teach.")
    A("2. **Deal thematically, not freely.** Constrain each base to the rim near its "
      "primary faction seat and keep faction regions in their canonical rings. "
      "This is what turns the seat lottery into a fair start.")
    A("3. **Use the shape as a scenario dial.** Hexagon for the standard game, "
      "triangle for three players, diamond for four, cross or hourglass when you "
      "want a knife-fight over the centre, crescent for an asymmetric change.")
    A("4. **Do not shrink a pool blindly.** The generator drops neutral outposts "
      "first, then deep desert, then splits faction losses evenly; keep that rule "
      "if you hand-build a small board.")
    A("5. **Re-run after any change.** `python3 tools/ti_map.py` regenerates every "
      "map, the PNG/SVG previews, the CSV and this report.")
    A("")
    A("## 7. Files")
    A("")
    A("- `tools/ti_map.py` — shape library, ring dealer, Monte-Carlo study and renderers.")
    A("- `maps/shape_<name>.json` — one schema-compatible thematic map per shape.")
    A("- `maps/shape_<name>.svg` / `.png` — printable preview.")
    A("- `maps/battleground_map_{19,37,61}_ti.json` — drop-in safe-default maps "
      "(duel / standard / epic).")
    A("- `maps/balance_results.csv` — raw Monte-Carlo means/min/max for every "
      "shape and mode.")
    A("")
    (ROOT / "MAP_DESIGN.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
