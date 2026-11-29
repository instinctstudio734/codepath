#!/bin/sh
set -e
cd ~/codepath
npm run build
rm -rf /tmp/ghp
mkdir -p /tmp/ghp
cp -r dist/. /tmp/ghp/
cd /tmp/ghp
touch .nojekyll
if [ ! -d .git ]; then git init -q; git config user.email "codepath@instinct.local"; git config user.name "CodePath"; fi
git add -A
git commit -qm "Deploy built app $(date -u +%H:%M)"
TOKEN=$(cat ~/.ghtoken2)
git push -f "https://x-access-token:${TOKEN}@github.com/instinctstudio734/codepath.git" HEAD:gh-pages
