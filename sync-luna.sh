set -eu
cd ../bublaxy-luna
npm ci
npm run build
cd ../bublaxy-home
mkdir -p docs/luna
rsync -a --delete ../bublaxy-luna/dist/ docs/luna/
