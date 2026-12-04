#!/bin/sh
set -e

echo "🏛️ [Aspire1] Starting production container launcher..."

if [ -n "$MONGODB_URI" ]; then
  echo "📦 [Aspire1] MONGODB_URI detected. MongoDB will connect on first request."
else
  echo "ℹ️ [Aspire1] No MONGODB_URI provided. Operating in JSON file storage fallback mode."
fi

echo "🚀 [Aspire1] Launching production server on port ${PORT:-3001}..."
exec npx tsx server/index.ts
