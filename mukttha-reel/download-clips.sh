#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# download-clips.sh
# Downloads all 13 iPhone clips from Google Drive into ./public/
# Usage: bash download-clips.sh
#
# Requires: you must be logged in to gdown  OR  use your browser to download.
# Easiest option: install gdown →  pip install gdown
# ─────────────────────────────────────────────────────────────────────────────

set -e
mkdir -p public

declare -A FILES
FILES["IMG_6665.MOV"]="1TsnvX12uZTF0kbRP2eYRhdF4b9bOPXGU"
FILES["IMG_6666.MOV"]="187tDeMjcB-oWVVdOjWgKWRwm3alOdp0P"
FILES["IMG_6667.MOV"]="1t42XFU3b0FnX_55IoEp7ESinJ21fLi4t"
FILES["IMG_6668.MOV"]="1juy7ChU6keyhBjO9mVWX55NGh-YxGowq"
FILES["IMG_6669.MOV"]="1wZa3e4GG3VCQJ0N-wPuFNZaIr9k1mfQJ"
FILES["IMG_6670.MOV"]="1gmV7XrBpnFuceGBYDjLaYNRhbev5SW_f"
FILES["IMG_6671.MOV"]="1b4ema9FohlMZb0C0glYasxJmtolnfKbJ"
FILES["IMG_6672.MOV"]="1zzsfoEV6nOnjQnzkCpTopFmQKLe1Aa3A"
FILES["IMG_6673.MOV"]="1O-XmQnDDDmVBApSWN9_MCQTycONkhNii"
FILES["IMG_6674.MOV"]="1AXY473fQzHOR0GaM-NbEZB9VGov24KV2"
FILES["IMG_6675.MOV"]="1TEShdbInJQJMa40fM6NpqrZhukyB7qig"
FILES["IMG_6676.MOV"]="1Ra_1495KLoy_dZjBv3w_8LpGoZYVt4ne"
FILES["IMG_6677.MOV"]="1idwzupuPHboayWRbDCcHljfvVFS9SN-M"

for name in "${!FILES[@]}"; do
  id="${FILES[$name]}"
  dest="public/$name"
  if [ -f "$dest" ]; then
    echo "✓ $name already exists, skipping"
  else
    echo "⬇ Downloading $name ..."
    gdown "https://drive.google.com/uc?id=$id" -O "$dest"
    echo "✓ Saved $dest"
  fi
done

echo ""
echo "All clips downloaded! Now run:  npm run studio"
