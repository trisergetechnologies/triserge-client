#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEB_DIR="/var/www/triserge"
LIVE="$WEB_DIR/dist"
NEW="$WEB_DIR/dist.new"
BACKUP="$WEB_DIR/dist.backup"

cd "$REPO_DIR"

npm ci --no-audit --no-fund
npm run build

if [ ! -f dist/index.html ]; then
  echo "Build failed: dist/index.html not found" >&2
  exit 1
fi

mkdir -p "$WEB_DIR"
rm -rf "$NEW"
cp -a dist "$NEW"
chmod -R a+rX "$NEW"

if [ -d "$LIVE" ]; then
  rm -rf "$BACKUP"
  mv "$LIVE" "$BACKUP"
fi
mv "$NEW" "$LIVE"

echo "Deployed at $(date)"