#!/usr/bin/env bash
# Tworzy publikacyjne JPEG, WebP i PNG ze znakiem wodnym, nie zmienia plików źródłowych.
# Wymaga ImageMagick 7. Uruchom z katalogu głównego repozytorium.
set -euo pipefail

src=${1:?Podaj katalog źródłowy z prywatnego archiwum poza repozytorium}
out=${2:-public/galeria-logo}
logo=${3:-media/brand/sunrise-logo-color.png}
percent=${4:-10}
[[ "$percent" == 10 || "$percent" == 11 ]] || { echo "Dozwolone średnice: 10 lub 11%" >&2; exit 1; }
[[ -d "$src" ]] || { echo "Nie znaleziono źródeł w podanym katalogu" >&2; exit 1; }
mkdir -p "$out"
if [[ "$(realpath "$src")" == "$(realpath "$out")" ]]; then
  echo "Katalog wejścia i wyjścia muszą być różne" >&2
  exit 1
fi

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
# Zatwierdzony plik 1254x1254: tylko okrągłe godło, bez białych rogów.
read -r lw lh < <(magick identify -format '%w %h\n' "$logo")
[[ "$lw" == 1254 && "$lh" == 1254 ]] || { echo "Nieoczekiwany rozmiar logo" >&2; exit 1; }
magick "$logo" -alpha off \
  \( -size 1254x1254 xc:black -fill white -draw 'circle 627,627 627,15' -alpha off \) \
  -compose CopyOpacity -composite -channel A -evaluate multiply 0.50 +channel -define png:color-type=6 "$tmp/logo.png"

shopt -s nullglob
photos=("$src"/*.jpg "$src"/*.webp "$src"/*.png)
(( ${#photos[@]} > 0 )) || { echo "Brak obrazów JPEG, WebP lub PNG" >&2; exit 1; }
for photo in "${photos[@]}"; do
  read -r w h < <(magick identify -format '%w %h\n' "$photo")
  # Średnica 10% szerokości (11% dla głównych zdjęć).
  size=$(( (w * percent + 50) / 100 ))
  min=$(( w < h ? w : h ))
  inset=$(( (min * 2 + 50) / 100 ))
  file=$(basename "$photo")
  case "$file" in
    *.webp) encode=(-quality 91) ;;
    *.png) encode=(-define png:compression-level=9) ;;
    *) encode=(-sampling-factor 4:4:4 -quality 94) ;;
  esac
  magick "$photo" \( "$tmp/logo.png" -resize "${size}x${size}" \) \
    -gravity southeast -geometry "+${inset}+${inset}" -compose Over -composite \
    "${encode[@]}" "$out/$file"
  read -r ow oh < <(magick identify -format '%w %h\n' "$out/$file")
  [[ "$ow" == "$w" && "$oh" == "$h" ]] || { echo "Zmiana wymiarów: $file" >&2; exit 1; }
  printf '%s: %sx%s, logo %spx\n' "$file" "$w" "$h" "$size"
done
