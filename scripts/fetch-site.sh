#!/usr/bin/env bash
# Materializa o site completo (414 páginas + css/js/data/e-book) a partir
# do build publicado. Mesma fonte que o CI usa para o GitHub Pages.
set -euo pipefail
SRC="https://pwrxc7n2.qwenwork.page"
DEST="${1:-site-completo}"
mkdir -p "$DEST"
cd "$DEST"
wget -q -r -np -nH --cut-dirs=0 -R "index.html?*" \
  --accept-regex "pwrxc7n2\.qwenwork\.page" "$SRC/" || true
curl -sf "$SRC/" -o index.html
echo "páginas: $(find . -name '*.html' | wc -l)"
echo "site completo em: $DEST"
