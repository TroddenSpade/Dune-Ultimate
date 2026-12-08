#!/usr/bin/env python3
"""Generate data-ultimate.js from the fan-expansion map shapes.

The generated file layers the Battleground (hex map) data on top of the base
Dune: Imperium catalog, exposing it as the `ultimate` variant. Every shape in
my-expansion/maps/shape_*.json becomes a selectable map, with a per-player-count
default. Re-run after editing or adding shapes:

    python3 tools/gen_ultimate_data.py
"""
import csv
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPS_DIR = os.path.join(ROOT, 'my-expansion', 'maps')
OUT = os.path.join(ROOT, 'data-ultimate.js')

# Slim region schema: only what the engine, server and UI need.
REGION_FIELDS = [
    'id', 'name', 'type', 'x', 'y', 'q', 'r', 'ring', 'adjacent', 'income',
    'defense_bonus', 'max_stack', 'is_seat', 'bloc', 'is_home_base',
    'base_bonus', 'neutral_defenders', 'starting_defenders',
    'is_deep_desert', 'is_named', 'tags',
]

# Default playtest dials. Every field is overridable per game so LLM agents can
# tune the rules and re-play without code changes.
RULES = {
    'map': 'auto',                 # 'auto' | shape key (e.g. 'cross4')
    'vpTarget': 8,
    # Victory target per player count. The conflict deck is the clock; see
    # conflictExtra for the extra rounds.
    'vpTargetByCount': {'2': 8, '3': 7, '4': 7, '5': 8, '6': 8},
    # Add unused level-II conflicts to the deck so games get ~2 more rounds to
    # reach the target instead of always ending on deck exhaustion.
    'conflictExtra': 2,
    'commitKeep': {'highest': 1, 'others': 0},  # committed survivors: only the highest committer keeps theirs
    'scoring': {
        'objectiveVP': False,   # optional dial: +1 VP per round for sole control of the conflict region
        'objectiveMinTroops': 2, # ...but only with a real garrison, not one parked troop
        'territorialAlliance': True, # alliance needs dominance + regions, not just influence 4
        'mostSeatsMin': 2,      # "most faction seats" needs at least this many seats
        'seatInfluence': False, # optional: +1 influence per held faction seat each round
    },
    'income': {
        'regionsByCount': {'2': 2, '3': 3, '4': 3, '5': 4, '6': 4},
        'homeBaseBonus': True,
        'blockade': True,
    },
    # Influence is gated by presence on the map: you cannot raise a faction's
    # influence above the number of its regions where you have troops.
    'influence': {
        'presenceCap': True,
        'countControl': True,   # a control marker also counts toward the cap (it persists)
        'max': 4,
    },
    'military': {
        'actionPoints': 3,         # military actions per round (playtest dial 1-6)
        'apMode': 'round',
        'freeMarchPerRound': 1,
        'marchTroops': 3,
        'marchHexes': 1,
        'extraMarchSpice': 1,
        'deploySolariPerTroop': 1,
        'orbitalSpicePerTroop': 2,
        'spaceportOrbitalDiscount': 1,
        'orbitalMinSpice': 1,
        'claimFreePerRound': 1,
        'claimSolariAfter': 1,
        'fortifySolari': 1,
    },
    'battle': {
        'hitOn': 4,
        'dicePerTroop': 1,
        'maxDice': 5,
        'terrainAddsDefense': True,
        'fortifyDefense': 1,
        'dice': 'random',          # 'random' or 'deck'
        'tieNoLosses': True,
    },
    'secret': {'enabled': True, 'allowFinalMarch': True},
    'conflictPolicyOnly': True,
    'attackOnly': True,
    'maxPlayersPerRegion': 2,
    # Board placement: the Battleground is built ring by ring at setup. Every
    # level's tiles are shuffled and dealt clockwise around the levels already
    # placed (see the rulebook, "Build the Battleground"). 'shuffle' re-deals
    # each level every game; 'fixed' uses the shape's canonical layout.
    'placement': {
        'mode': 'shuffle',       # 'shuffle' | 'fixed'
        'clockwiseFrom': 'north', # the cell a level starts dealing from
    },
    # Setup drafts run in REVERSE turn order (last player first): first the
    # home-base draft, then one starting troop in a region of each faction bloc.
    'setup': {
        'baseDraft': 'reverse',   # 'reverse' | 'random'
        'startingPresence': True, # each player seeds presence in every faction
        'startingInfluence': 0,   # no automatic influence; presence gates the cap instead
    },
}

FACTION_SEATS = {
    'emperor': 'imperial_basin',
    'guild': 'spaceport',
    'fremen': 'sietch_tabr',
    'bg': 'chapter_house',
}


def parse_players(text):
    text = str(text)
    m = re.match(r'^(\d+)\s*-\s*(\d+)$', text)
    if m:
        return int(m.group(1)), int(m.group(2))
    m = re.match(r'^(\d+)$', text)
    if m:
        return int(m.group(1)), int(m.group(1))
    return 2, 6


def load_balance():
    """Read the thematic-mode balance metrics per shape, keyed by shape name."""
    out = {}
    path = os.path.join(MAPS_DIR, 'balance_results.csv')
    if not os.path.exists(path):
        return out
    with open(path) as fh:
        for row in csv.DictReader(fh):
            if row.get('mode') != 'thematic':
                continue
            name = row.get('shape')
            def num(k):
                try:
                    return round(float(row[k]), 3)
                except (KeyError, ValueError, TypeError):
                    return None
            out[name] = {
                'hexes': int(float(row['hexes'])) if row.get('hexes') else None,
                'income': num('total_income_mean'),
                'baseSpread': num('base_pair_spread_mean'),
                'seatSpread': num('seat_pair_spread_mean'),
                'diameter': num('graph_diameter_mean'),
                'minDegree': num('min_degree_mean'),
                'maxDegree': num('max_degree_mean'),
            }
    return out


def slim_map(raw, key, family, balance):
    regions = []
    for r in raw['regions']:
        out = {}
        for k in REGION_FIELDS:
            if k in r and r[k] is not None:
                out[k] = r[k]
        regions.append(out)
    pc = raw['map'].get('player_count', '2-6')
    lo, hi = parse_players(pc)
    return {
        'key': key,
        'name': raw['map']['name'],
        'variant': raw['map'].get('variant', key),
        'family': family,
        'boardShape': raw['map'].get('board_shape', ''),
        'playerCount': pc,
        'minPlayers': lo,
        'maxPlayers': hi,
        'totalHexes': raw['map'].get('total_hexes', len(regions)),
        'namedCount': sum(1 for r in regions if r.get('is_named')),
        'bases': len(raw['setup']['home_bases']),
        'seats': sum(1 for r in regions if r.get('is_seat')),
        'factions': raw.get('factions', {}),
        'homeBases': raw['setup']['home_bases'],
        'regions': regions,
        'conflictMapping': raw['conflict_region_mapping']['locations'],
        'conflictCardMapping': raw['conflict_region_mapping'].get('cards', {}),
        'balance': balance or None,
    }


def main():
    balance = load_balance()
    maps = {}
    shapes = []
    for fname in sorted(os.listdir(MAPS_DIR)):
        if not fname.startswith('shape_') or not fname.endswith('.json'):
            continue
        key = fname[len('shape_'):-len('.json')]
        with open(os.path.join(MAPS_DIR, fname)) as fh:
            raw = json.load(fh)
        family = raw['map'].get('variant', key)
        slim = slim_map(raw, key, family, balance.get(key))
        maps[key] = slim
        shapes.append({
            'key': key,
            'name': slim['name'],
            'family': family,
            'playerCount': slim['playerCount'],
            'minPlayers': slim['minPlayers'],
            'maxPlayers': slim['maxPlayers'],
            'totalHexes': slim['totalHexes'],
            'namedCount': slim['namedCount'],
            'bases': slim['bases'],
            'seats': slim['seats'],
            'balance': slim['balance'],
        })

    defaults = {}
    for n in range(2, 7):
        pool = [s for s in shapes if s['minPlayers'] <= n <= s['maxPlayers']]
        if not pool:
            pool = shapes
        # Prefer the 'standard'/'epic' family default, else the smallest spread.
        pref = {2: 'duel', 3: 'standard', 4: 'standard', 5: 'epic', 6: 'epic'}
        chosen = None
        for s in pool:
            if s['key'] == pref[n]:
                chosen = s['key']
                break
        if not chosen:
            def spread(s):
                b = s.get('balance') or {}
                return (b.get('baseSpread') or 0) + (b.get('seatSpread') or 0)
            chosen = sorted(pool, key=spread)[0]['key']
        defaults[str(n)] = chosen

    payload = {
        'SHAPES': shapes,
        'MAPS': maps,
        'DEFAULT_BY_COUNT': defaults,
        'RULES': RULES,
        'FACTION_SEATS': FACTION_SEATS,
    }
    js = (
        '/* Auto-generated by tools/gen_ultimate_data.py - do not edit by hand.\n'
        ' * Dune: Imperium - Ultimate variant data: the base Imperium catalog plus\n'
        ' * the selectable Battleground shapes and the tunable rules object. */\n'
        '(function () {\n'
        '  if (typeof window === "undefined" || !window.DATA) return;\n'
        '  var BATTLEGROUND = ' + json.dumps(payload, separators=(',', ':')) + ';\n'
        '  window.DATA_ULTIMATE_BATTLEGROUND = BATTLEGROUND;\n'
        '  var base = window.DATA;\n'
        '  var U = {};\n'
        '  for (var k in base) { if (Object.prototype.hasOwnProperty.call(base, k)) U[k] = base[k]; }\n'
        '  U.VARIANT = "ultimate";\n'
        '  U.NAME = "Dune: Imperium - Ultimate";\n'
        '  U.BATTLEGROUND = BATTLEGROUND;\n'
        '  U.RULES = BATTLEGROUND.RULES;\n'
        '  window.DATA_ULTIMATE = U;\n'
        '  window.DATA_VARIANTS = window.DATA_VARIANTS || {};\n'
        '  window.DATA_VARIANTS.ultimate = U;\n'
        '})();\n'
    )
    with open(OUT, 'w') as fh:
        fh.write(js)
    print('Wrote', OUT, len(js), 'chars;', len(shapes), 'shapes')
    print('Defaults by player count:', defaults)


if __name__ == '__main__':
    main()
