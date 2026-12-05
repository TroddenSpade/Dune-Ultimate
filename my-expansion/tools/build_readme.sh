#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

# README.part6.md is generated from the map JSON.
python3 generate_appendix.py

# Keep the unsuffixed standard-map aliases synchronized.
cp battleground_map_37.json battleground_map.json
cp battleground_map_37.svg battleground_map.svg
cp battleground_map_37.png battleground_map.png

cat \
  README.part1.md \
  README.part2.md \
  README.part3.md \
  README.part4.md \
  README.part5.md \
  README.part6.md \
  README.part7.md > README.md

python3 tools/audit_readme.py
python3 tools/validate_map.py
