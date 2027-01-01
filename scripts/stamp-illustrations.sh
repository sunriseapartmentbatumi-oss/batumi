#!/usr/bin/env bash
# Odtworzenie wszystkich własnych grafik D154; źródła i pliki publiczne oddzielone.
set -euo pipefail
src=${1:?Podaj katalog ilustracji z prywatnego archiwum poza repozytorium}
[[ -d "$src" ]] || { echo "Nie znaleziono katalogu źródłowego ilustracji" >&2; exit 1; }
out=public/sunrise-media
for dir in "$src"/*/; do
  bash scripts/stamp-gallery.sh "$dir" "$out/$(basename "$dir")"
done
bash scripts/stamp-gallery.sh "$src" "$out"
