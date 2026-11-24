#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
destination=${1:-../garlicba-homepage}

# Clone first so the new worktree tracks the original projectpage history.
git clone --branch projectpage https://github.com/GarlicBa/garlicba.github.io.git "$destination"
for file in \
  .github/workflows/pages.yml .gitignore .nojekyll README.md docs/README-zh.md \
  package.json package-lock.json vite.config.js scripts/build.mjs scripts/connect.sh \
  run_server.sh index.html about.html about/index.html robots.txt sitemap.xml \
  assets/css/theme.min.css assets/css/homepage.css images/site.webmanifest
do
  mkdir -p "$destination/$(dirname "$file")"
  cp "$file" "$destination/$file"
done
git -C "$destination" status --short --branch
printf 'Working copy: %s\n' "$destination"
