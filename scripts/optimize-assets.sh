#!/usr/bin/env bash
# Convert the extracted PNG asset pack into responsive WebP used by the site.
# Input:  assets_src/cinematic_portfolio_asset_pack/**   (git-ignored)
# Output: public/assets/{backgrounds,glass,overlays}/<name>-<width>.webp
set -euo pipefail

SRC="assets_src/cinematic_portfolio_asset_pack"
OUT="public/assets"
Q=80

emit() { # emit <src_png> <out_subdir> <space_separated_widths>
  local src="$1" dir="$2"; shift 2
  local base; base="$(basename "$src" .png)"
  mkdir -p "$OUT/$dir"
  for w in "$@"; do
    convert "$src" -resize "${w}x>" -quality "$Q" -define webp:method=6 \
      "$OUT/$dir/${base}-${w}.webp"
    echo "  $dir/${base}-${w}.webp"
  done
}

echo "Backgrounds:"
for f in "$SRC"/01_hero_backgrounds/*.png; do emit "$f" backgrounds 1280 1920 2560; done
echo "Glass:"
for f in "$SRC"/02_liquid_glass_objects/*.png; do emit "$f" glass 512 1024; done
echo "Overlays:"
for f in "$SRC"/03_engineering_overlays/*.png; do emit "$f" overlays 1024 1536; done
for f in "$SRC"/04_atmospheric_overlays/*.png; do emit "$f" overlays 1024 1536; done

echo "Done. Largest files:"
find "$OUT" -name '*.webp' -printf '%s\t%p\n' | sort -rn | head -5 | \
  awk '{printf "  %6.0f KB  %s\n", $1/1024, $2}'
