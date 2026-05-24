#!/usr/bin/env bash
# Reset local Docker DB seed + admin password from repo .env
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ ! -f .env ]]; then
  echo "Missing .env in repo root"
  exit 1
fi

set -a
source .env
set +a

echo "Seeding platform data..."
docker exec -i centaurops-db psql -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" < api/src/db/seed-platform.sql

echo "Syncing admin user (${ADMIN_EMAIL})..."
docker exec \
  -e ADMIN_EMAIL="${ADMIN_EMAIL}" \
  -e ADMIN_PASSWORD="${ADMIN_PASSWORD}" \
  -e POSTGRES_USER="${POSTGRES_USER}" \
  -e POSTGRES_PASSWORD="${POSTGRES_PASSWORD}" \
  -e POSTGRES_DB="${POSTGRES_DB}" \
  centaurops-api node -e "
const bcrypt = require('bcryptjs');
const { Pool } = require('pg');
const email = process.env.ADMIN_EMAIL;
const hash = bcrypt.hashSync(process.env.ADMIN_PASSWORD, 10);
const pool = new Pool({
  host: 'db', port: 5432,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});
pool.query(
  \`INSERT INTO users (id, email, password_hash, name, role)
   VALUES ('admin', \$1, \$2, 'Administrator', 'admin')
   ON CONFLICT (id) DO UPDATE SET email = \$1, password_hash = \$2, name = 'Administrator'\`,
  [email, hash]
).then(() => pool.end()).then(() => console.log('Admin password synced.'));
"

docker compose up -d --force-recreate api

echo "Testing login on http://localhost:8080 ..."
sleep 5
curl -sf -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"${ADMIN_EMAIL}\",\"password\":\"${ADMIN_PASSWORD}\"}" \
  | head -c 120
echo ""
echo "Sign in at http://localhost:8080/login with ADMIN_EMAIL / ADMIN_PASSWORD from .env"
