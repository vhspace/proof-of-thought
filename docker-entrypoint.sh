#!/bin/sh
set -e

echo "Starting PoT API server on :3001..."
npx tsx src/server/api.ts &

echo "Starting PoT Dashboard on :3000..."
cd dashboard && npx next start -p 3000 -H 0.0.0.0 &

wait
