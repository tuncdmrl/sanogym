#!/bin/bash
# kaynak/ içindeki asıl fotoğraflardan sitede kullanılan boyları üretir (public/foto/).
# Gerekenler: macOS (sips) ve cwebp (brew install webp). Çıktıda konum / cihaz bilgisi kalmaz.
#
# Kullanım: betikler/foto-uret.sh <asıl.jpg> <ad> [x y genişlik yükseklik]
#   betikler/foto-uret.sh                 hepsini yeniden üretir
#   betikler/foto-uret.sh yeni.jpg boks   tek fotoğraf üretir
set -euo pipefail
cd "$(dirname "$0")/.."
hedef=public/foto
gecici=$(mktemp -d)
trap 'rm -rf "$gecici"' EXIT

uret() {
  local asil=$1 ad=$2 kirp=() gen boy
  gen=$(sips -g pixelWidth "$asil" | awk '/pixelWidth/{print $2}')
  if [ $# -ge 6 ]; then
    kirp=(-crop "$3" "$4" "$5" "$6")
    gen=$5
  fi
  for boy in 640 1080 1600; do
    [ "$boy" -le "$gen" ] || continue
    cwebp -quiet -q 76 ${kirp[@]+"${kirp[@]}"} -resize "$boy" 0 "$asil" -o "$hedef/$ad-$boy.webp"
  done
  # WebP açamayan eski tarayıcılar için tek boy JPEG
  cwebp -quiet -q 95 ${kirp[@]+"${kirp[@]}"} -resize 1080 0 "$asil" -o "$gecici/y.webp"
  sips -s format jpeg -s formatOptions 70 "$gecici/y.webp" --out "$hedef/$ad.jpg" >/dev/null
  echo "$ad tamam"
}

if [ $# -ge 2 ]; then
  uret "$@"
  exit
fi

k=kaynak/instagram
for n in 01 02 03 04 05 06 07 08 09 10 11 12 13 14; do
  uret "$k/gonderi1-$n.jpg" "salon-$n"
done
# Tavandaki neonların yakın karesi, 01'den kırpılır
uret "$k/gonderi1-01.jpg" tavan 613 0 1840 1840
