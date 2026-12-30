set -eu
cd ../bublaxy-claw
npm ci
npm run build
cd ../bublaxy-home
mkdir -p docs/claw
rsync -a --delete ../bublaxy-claw/dist/ docs/claw/
