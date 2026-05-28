#!/usr/bin/env bash
# Idempotent ESP-IDF v5.1.2 installer for macOS (Apple Silicon or Intel).
# Re-running is safe: skips already-installed steps.
set -euo pipefail

ESP_DIR="${HOME}/esp"
IDF_DIR="${ESP_DIR}/esp-idf"
IDF_VERSION="v5.1.2"

echo "==> Installing brew prerequisites (cmake, ninja, dfu-util, python3)"
if ! command -v brew >/dev/null 2>&1; then
  echo "error: Homebrew not found. Install from https://brew.sh first." >&2
  exit 1
fi
brew install cmake ninja dfu-util python3 || true

mkdir -p "$ESP_DIR"

if [[ -d "$IDF_DIR/.git" ]]; then
  echo "==> ESP-IDF already cloned at $IDF_DIR"
  current_tag="$(git -C "$IDF_DIR" describe --tags --exact-match 2>/dev/null || echo unknown)"
  echo "    current ref: $current_tag"
  if [[ "$current_tag" != "$IDF_VERSION" ]]; then
    echo "==> Checking out $IDF_VERSION"
    git -C "$IDF_DIR" fetch --tags
    git -C "$IDF_DIR" checkout "$IDF_VERSION"
    git -C "$IDF_DIR" submodule update --init --recursive
  fi
else
  echo "==> Cloning ESP-IDF $IDF_VERSION into $IDF_DIR"
  git clone -b "$IDF_VERSION" --recursive https://github.com/espressif/esp-idf.git "$IDF_DIR"
fi

echo "==> Running ESP-IDF install.sh for esp32 target"
cd "$IDF_DIR"
./install.sh esp32

ALIAS_LINE='alias get_idf=". $HOME/esp/esp-idf/export.sh"'
if ! grep -Fxq "$ALIAS_LINE" "${HOME}/.zshrc" 2>/dev/null; then
  echo "==> Adding get_idf alias to ~/.zshrc"
  echo "" >> "${HOME}/.zshrc"
  echo "# ESP-IDF (added by space-reader/scripts/setup-esp-idf.sh)" >> "${HOME}/.zshrc"
  echo "$ALIAS_LINE" >> "${HOME}/.zshrc"
else
  echo "==> get_idf alias already in ~/.zshrc"
fi

cat <<EOF

ESP-IDF $IDF_VERSION installed.

Next steps:
  1. Open a NEW terminal (or run: source ~/.zshrc)
  2. Activate the toolchain: get_idf
  3. Verify: idf.py --version   (should print "ESP-IDF v5.1.2")
EOF
