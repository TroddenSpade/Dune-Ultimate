import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
readme = (ROOT / 'README.md').read_text()
lines = readme.splitlines()
issues = []

# 1. Markdown table column counts.
i = 0
while i < len(lines):
    if lines[i].startswith('|') and i + 1 < len(lines) and re.match(r'^\|[\s:\-|]+\|$', lines[i + 1]):
        header = lines[i]

        def ncols(s):
            return len(re.findall(r'(?<!\\)\|', s)) - 1

        n = ncols(header)
        j = i
        while j < len(lines) and lines[j].startswith('|'):
            if ncols(lines[j]) != n:
                issues.append(f'table cols at line {j + 1}: expected {n}, got {ncols(lines[j])}: {lines[j][:100]}')
            j += 1
        i = j
    else:
        i += 1

# 2. Internal anchors.
def slug(h):
    s = h.strip().lower()
    s = re.sub(r'[^\w\- ]', '', s)
    return s.replace(' ', '-')

anchors = set()
for line in lines:
    m = re.match(r'^(#{1,6})\s+(.*)$', line)
    if m:
        anchors.add(slug(m.group(2)))
for m in re.finditer(r'\]\(#([^)]+)\)', readme):
    if m.group(1) not in anchors:
        issues.append(f'missing anchor: #{m.group(1)}')

# 3. Local image paths.
for m in re.finditer(r'!\[[^\]]*\]\(([^)]+)\)', readme):
    p = m.group(1)
    if not p.startswith(('http://', 'https://')) and not (ROOT / p).exists():
        issues.append(f'missing image: {p}')

# 4. FAQ numbering.
faq = [int(x) for x in re.findall(r'^### 18\.(\d+)\b', readme, re.M)]
if faq != list(range(1, len(faq) + 1)):
    issues.append(f'FAQ numbering not sequential: {faq}')

# 5. Main section numbering.
secs = [int(x) for x in re.findall(r'^## (\d+)\.\s', readme, re.M)]
if secs != list(range(1, len(secs) + 1)):
    issues.append(f'main section numbering not sequential: {secs}')

# 6. Placeholders.
for pat in ['TODO', 'TBD', 'FIXME', 'XXX', r'\?\?\?', 'lorem ipsum']:
    if re.search(pat, readme, re.I):
        issues.append(f'placeholder found: {pat}')

# 7. Region coverage.
for f in ['battleground_map_19.json', 'battleground_map_37.json', 'battleground_map_61.json']:
    d = json.loads((ROOT / f).read_text())
    for r in d['regions']:
        name = r['name']
        if name.startswith('Deep Desert '):
            continue
        if name not in readme:
            issues.append(f'{f}: region name missing in README: {name}')
    print(f, 'regions', len(d['regions']), 'named map', d['map']['named_regions'])

# 8. Reciprocal adjacency.
for f in ['battleground_map_19.json', 'battleground_map_37.json', 'battleground_map_61.json']:
    d = json.loads((ROOT / f).read_text())
    ids = {r['id']: r for r in d['regions']}
    for r in d['regions']:
        for a in r.get('adjacent', []):
            if a not in ids:
                issues.append(f'{f}: {r["id"]} has unknown adjacent {a}')
            elif r['id'] not in ids[a].get('adjacent', []):
                issues.append(f'{f}: adjacency not reciprocal {r["id"]} -> {a}')

# 9. Alias files.
for a, b in [
    ('battleground_map.json', 'battleground_map_37.json'),
    ('battleground_map.svg', 'battleground_map_37.svg'),
    ('battleground_map.png', 'battleground_map_37.png'),
]:
    if (ROOT / a).read_bytes() != (ROOT / b).read_bytes():
        issues.append(f'alias differs: {a} vs {b}')

# 10. Appendix heading duplicates.
h20 = re.findall(r'^### (20\.\d+)\s', readme, re.M)
if len(h20) != len(set(h20)):
    issues.append(f'duplicate 20.x headings: {h20}')

print('\nISSUES:', len(issues))
for x in issues:
    print('-', x)

raise SystemExit(1 if issues else 0)
