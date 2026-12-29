#!/usr/bin/env bash
set -euo pipefail

WEB_DIR="/var/www/triserge"
LIVE="$WEB_DIR/dist"
BACKUP="$WEB_DIR/dist.backup"
TMP="$WEB_DIR/dist.rollback"

if [ ! -f "$BACKUP/index.html" ]; then
  echo "No backup build found at $BACKUP" >&2
  exit 1
fi

rm -rf "$TMP"
if [ -d "$LIVE" ]; then
  mv "$LIVE" "$TMP"
fi
mv "$BACKUP" "$LIVE"
if [ -d "$TMP" ]; then
  mv "$TMP" "$BACKUP"
fi

echo "Rolled back at $(date)"