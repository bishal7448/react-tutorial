#!/usr/bin/env bash
# Builds the gallery and every app into _site/, ready for GitHub Pages.
set -euo pipefail
export BASE="${BASE:-/react-tutorial}"
# Stop Git Bash on Windows from rewriting the URL paths below. No effect elsewhere.
export MSYS_NO_PATHCONV=1 MSYS2_ENV_CONV_EXCL="*"
rm -rf _site && mkdir -p _site
cp -r website/. _site/
cp -r customReact _site/customReact

build() {
  cd "$1"
  [ -d node_modules ] || npm ci --no-audit --no-fund
  if [ "$1" = basicreact ]; then
    PUBLIC_URL="$BASE/$1" BUILD_PATH=../_site/basicreact npm run build
  else
    npx vite build --base="$BASE/$1/" --outDir "../_site/$1" --emptyOutDir
  fi
}
export -f build

printf '%s\n' vitereact counter bgChanger passwordGenerator currencyConvertor miniContext \
  theamSwitcher reactRouter redux todolist tailwindcss_props basicreact \
  | xargs -P 4 -I{} bash -euo pipefail -c 'build "$1"' _ {}

# React Router deep links are served by the 404 page.
cp _site/reactRouter/index.html _site/404.html
