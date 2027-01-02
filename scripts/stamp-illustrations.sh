#!/usr/bin/env bash
# Odtworzenie wszystkich własnych grafik; źródła i pliki publiczne oddzielone.
set -euo pipefail
src=${1:?Podaj katalog ilustracji z prywatnego archiwum poza repozytorium}
logo=${2:-media/brand/sunrise-logo-color.png}
[[ -d "$src" ]] || { echo "Nie znaleziono katalogu źródłowego ilustracji" >&2; exit 1; }
out=public/sunrise-media
for dir in "$src"/*/; do
  name=$(basename "$dir")
  percent=10
  [[ "$name" != batumi-ai ]] || percent=11
  bash scripts/stamp-gallery.sh "$dir" "$out/$name" "$logo" "$percent"
done
bash scripts/stamp-gallery.sh "$src" "$out" "$logo" 10
