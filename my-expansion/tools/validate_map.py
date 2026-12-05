import json
from collections import Counter, deque
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ['battleground_map_19.json', 'battleground_map_37.json', 'battleground_map_61.json']
EXPECTED = {
    'battleground_map_19.json': dict(hexes=19, named=19, deep=0, bases=2, seats=4, radius=2),
    'battleground_map_37.json': dict(hexes=37, named=32, deep=5, bases=4, seats=4, radius=3),
    'battleground_map_61.json': dict(hexes=61, named=48, deep=13, bases=6, seats=4, radius=4),
}
REQUIRED_RULE_SECTIONS = {'influence', 'movement', 'control', 'battle', 'income_upkeep', 'scoring'}
issues = []
data = {}


def err(msg):
    issues.append(msg)


def axial_neighbors(q, r):
    return {(q + 1, r), (q + 1, r - 1), (q, r - 1), (q - 1, r), (q - 1, r + 1), (q, r + 1)}


for filename in FILES:
    p = ROOT / filename
    d = json.loads(p.read_text())
    data[filename] = d
    regions = d['regions']
    ids = [r['id'] for r in regions]
    names = [r['name'] for r in regions]
    coords = [(r['q'], r['r']) for r in regions]

    for label, values in [('region id', ids), ('region name', names), ('coordinate', coords)]:
        dupes = [v for v, n in Counter(values).items() if n > 1]
        if dupes:
            err(f'{filename}: duplicate {label}: {dupes}')

    exp = EXPECTED[filename]
    counts = dict(
        hexes=len(regions),
        named=sum(bool(r.get('is_named')) for r in regions),
        deep=sum(bool(r.get('is_deep_desert')) for r in regions),
        bases=sum(bool(r.get('is_home_base')) for r in regions),
        seats=sum(bool(r.get('is_seat')) for r in regions),
    )
    for k, v in counts.items():
        if v != exp[k]:
            err(f'{filename}: {k}={v}, expected {exp[k]}')
    if d['map'].get('total_hexes') != exp['hexes']:
        err(f'{filename}: map.total_hexes != {exp["hexes"]}')
    if d['map'].get('named_regions') != exp['named']:
        err(f'{filename}: map.named_regions != {exp["named"]}')
    if d['map'].get('deep_desert_hexes') != exp['deep']:
        err(f'{filename}: map.deep_desert_hexes != {exp["deep"]}')
    if d['map'].get('radius') != exp['radius']:
        err(f'{filename}: map.radius != {exp["radius"]}')

    by_id = {r['id']: r for r in regions}
    grid = set(coords)
    for r in regions:
        q, rcoord = r['q'], r['r']
        adj = r.get('adjacent') or []
        if len(adj) != len(set(adj)):
            err(f'{filename}: {r["id"]}: duplicate adjacency')
        if r['id'] in adj:
            err(f'{filename}: {r["id"]}: self-adjacent')
        for a in adj:
            if a not in by_id:
                err(f'{filename}: {r["id"]}: unknown adjacent id {a}')
                continue
            ar = by_id[a]
            if r['id'] not in (ar.get('adjacent') or []):
                err(f'{filename}: adjacency not reciprocal: {r["id"]} -> {a}')
            if (ar['q'], ar['r']) not in axial_neighbors(q, rcoord):
                err(f'{filename}: adjacency not edge-neighbor: {r["id"]} ({q},{rcoord}) -> {a} ({ar["q"]},{ar["r"]})')
        for nb in axial_neighbors(q, rcoord):
            if nb in grid:
                nid = next(x['id'] for x in regions if (x['q'], x['r']) == nb)
                if nid not in adj:
                    err(f'{filename}: missing adjacency: {r["id"]} -> {nid}')

    # Connected map.
    seen = {regions[0]['id']}
    queue = deque(seen)
    while queue:
        cur = queue.popleft()
        for a in by_id[cur].get('adjacent') or []:
            if a not in seen:
                seen.add(a)
                queue.append(a)
    if len(seen) != len(regions):
        err(f'{filename}: map not connected; component size {len(seen)} of {len(regions)}')

    # Region field sanity.
    for r in regions:
        if r['is_seat'] and not r.get('bloc'):
            err(f'{filename}: seat without bloc: {r["id"]}')
        if r['is_home_base'] and r.get('bloc'):
            err(f'{filename}: home base has faction bloc: {r["id"]}')
        if r['is_deep_desert']:
            if r.get('is_named'):
                err(f'{filename}: deep desert marked named: {r["id"]}')
            if r.get('income'):
                err(f'{filename}: deep desert has income: {r["id"]}')
        if r.get('is_named') is False and not r.get('is_deep_desert'):
            err(f'{filename}: unnamed non-deep region: {r["id"]}')
        if r.get('is_home_base') and r.get('is_conflict_region'):
            err(f'{filename}: home base is conflict region: {r["id"]}')
        if r.get('is_seat') and r.get('max_stack') is None:
            err(f'{filename}: seat missing max_stack: {r["id"]}')

    # Setup/home bases.
    setup = d.get('setup', {})
    home_bases = setup.get('home_bases', {})
    if len(home_bases) != exp['bases']:
        err(f'{filename}: setup.home_bases count {len(home_bases)} != {exp["bases"]}')
    for slot, info in home_bases.items():
        rid = info.get('region')
        if rid not in by_id:
            err(f'{filename}: setup home base missing region {rid}')
        elif not by_id[rid].get('is_home_base'):
            err(f'{filename}: setup region not marked home base {rid}')
    if {info.get('region') for info in home_bases.values()} != {r['id'] for r in regions if r.get('is_home_base')}:
        err(f'{filename}: setup home bases do not match is_home_base regions')

    # Seats/factions.
    faction_ids = set(d.get('factions', {}))
    seat_blocs = [r.get('bloc') for r in regions if r.get('is_seat')]
    if set(seat_blocs) != faction_ids:
        err(f'{filename}: seat blocs {set(seat_blocs)} do not match factions {faction_ids}')
    for fid in faction_ids:
        if sum(1 for r in regions if r.get('is_seat') and r.get('bloc') == fid) != 1:
            err(f'{filename}: faction {fid} does not have exactly one seat')

    # Conflict mapping.
    cmap = d.get('conflict_region_mapping', {})
    locations = cmap.get('locations', {})
    if not isinstance(locations, dict) or not locations:
        err(f'{filename}: missing/empty conflict_region_mapping.locations')
    for title, rid in locations.items():
        if rid not in by_id:
            err(f'{filename}: conflict {title!r} maps to unknown region {rid!r}')

    # Rule constants.
    rc = d.get('rules_constants', {})
    missing = REQUIRED_RULE_SECTIONS - set(rc)
    if missing:
        err(f'{filename}: missing rule sections {sorted(missing)}')
    battle = rc.get('battle', {})
    expected_battle = {
        'dice_per_troop': 1,
        'max_troop_dice': 5,
        'dice_per_card_combat_icon': 1,
        'max_card_dice': 3,
        'max_total_dice': 8,
    }
    for k, v in expected_battle.items():
        if battle.get(k) != v:
            err(f'{filename}: battle.{k}={battle.get(k)!r}, expected {v}')
    influence = rc.get('influence', {})
    if influence.get('alliance_influence') != (3 if exp['hexes'] == 19 else 4):
        err(f'{filename}: alliance_influence={influence.get("alliance_influence")!r} unexpected')
    if influence.get('alliance_min_regions') != (2 if exp['hexes'] == 19 else (3 if exp['hexes'] == 37 else 4)):
        err(f'{filename}: alliance_min_regions={influence.get("alliance_min_regions")!r} unexpected')
    movement = rc.get('movement', {})
    expected_hexes = 2 if exp['hexes'] == 61 else 1
    if movement.get('free_march_hexes') != expected_hexes:
        err(f'{filename}: free_march_hexes={movement.get("free_march_hexes")!r}, expected {expected_hexes}')
    if movement.get('free_march_troops') != 3:
        err(f'{filename}: free_march_troops != 3')

# Alias byte identity.
if (ROOT / 'battleground_map.json').read_bytes() != (ROOT / 'battleground_map_37.json').read_bytes():
    err('battleground_map.json is not byte-identical to battleground_map_37.json')

print(f'Checked {len(FILES)} map files.')
for filename, d in data.items():
    print(
        f'  {filename}: {len(d["regions"])} hexes, '
        f'{sum(bool(r.get("is_named")) for r in d["regions"])} named, '
        f'{sum(bool(r.get("is_home_base")) for r in d["regions"])} bases, '
        f'{sum(bool(r.get("is_seat")) for r in d["regions"])} seats'
    )
print(f'ISSUES: {len(issues)}')
for issue in issues:
    print(' -', issue)

raise SystemExit(1 if issues else 0)
