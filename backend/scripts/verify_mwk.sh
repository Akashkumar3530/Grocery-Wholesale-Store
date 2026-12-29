#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="$ROOT/src/main/resources/static"
TGT="$ROOT/target/classes/static"

echo "1) Checking /products API..."
curl -sf http://localhost:8080/products | python3 -c '
import sys, json
d = json.load(sys.stdin)
print("SKUs:", len(d), "Total units:", sum(x.get("quantity") or 0 for x in d), "Low<=15:", sum(1 for x in d if (x.get("quantity") or 0) <= 15))
assert len(d) >= 33, "Expected at least 33 SKUs"
'

echo "2) Checking image files in static/images..."
img_count=$(find "$SRC/images" -type f | wc -l | tr -d ' ')
echo "Image files: $img_count"
test "$img_count" -ge 20

echo "3) Checking core routes..."
for route in "/" "/categories.html" "/aisle.html?slug=dairy-eggs"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:8080${route}")
  echo "$route -> HTTP $code"
  test "$code" -eq 200
done

echo "4) Checking target/classes/static sync..."
for f in index.html aisle.html categories.html store.js; do
  if [ -f "$SRC/$f" ] && [ -d "$TGT" ]; then
    cmp -s "$SRC/$f" "$TGT/$f" && echo "SYNC OK: $f" || echo "DIFF: $f (run cp to sync)"
  fi
done
