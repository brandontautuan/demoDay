#!/bin/bash
# reset-demo.sh
#
# Restores the repository to the intentionally defective Demo Day starting
# state. After running this script, the heart-rate alert will incorrectly
# use > 120 instead of >= 120, so 120 BPM will remain NORMAL.

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SNAPSHOT="$SCRIPT_DIR/demo/snapshots/alert-engine.defective.js"
TARGET="$SCRIPT_DIR/src/alert-engine.js"

if [ ! -f "$SNAPSHOT" ]; then
  echo "Error: Defective snapshot not found at $SNAPSHOT" >&2
  exit 1
fi

cp "$SNAPSHOT" "$TARGET"

echo "Demo reset complete."
echo "The heart-rate alert now uses > 120, so 120 BPM incorrectly remains NORMAL."
echo "Run 'npm run test:boundary' to confirm the boundary test fails."
