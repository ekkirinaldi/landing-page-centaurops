# CentaurOps Platform

AI-native Building Management & Asset Intelligence platform (MVP).

Implements the CentaurOps platform spec on the CentaurOps Design System: dark HUD aesthetic, cyan/navy palette, Chakra Petch / Saira / JetBrains Mono.

## Stack

- React 18 + TypeScript + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`) + `--co-*` CSS custom properties
- React Router v6 (SpatialTwin lazy-loaded)
- Mapbox GL JS v3
- Apache ECharts (`echarts-for-react`) with custom `centaurops` theme
- D3 / d3-sankey
- lucide-react

## Routes

| Route | Access | Module |
| --- | --- | --- |
| `/` | Public | Marketing landing page |
| `/login` | Public | Demo sign-in |
| `/command-center` | Auth required | 3-col executive dashboard (KPIs, briefing, anomalies) |
| `/spatial-twin` | Auth required | Full-bleed Mapbox GL JS 3D twin |
| `/portfolio` | Auth required | Building grid + filter/sort |
| `/portfolio/:id` | Auth required | Per-building detail with floor stack |
| `/energy` | Auth required | Demand chart + breakdown |
| `/work-orders` | Auth required | Table + slide-in drawer |

## Sign in access

Dashboard routes (`/command-center`, `/spatial-twin`, `/portfolio`, `/energy`, `/work-orders`) require a signed-in session. Unauthenticated visits redirect to `/login` and return to the original URL after a successful sign-in.

### Where to sign in

| Environment | Login URL |
| --- | --- |
| Docker (default) | http://localhost:8080/login |
| Production | https://centaurops.com/login |
| Vite dev server | http://localhost:5173/login |

From the public landing page (`/`), use **Sign in** in the header or **Launch platform** in the hero — both go to `/login`.

### Credentials

Set these in `.env` (Docker) or export for `api` dev. **Production** (`NODE_ENV=production`) rejects default/weak values.

| Variable | Purpose |
| --- | --- |
| `ADMIN_EMAIL` | Seeded admin login email |
| `ADMIN_PASSWORD` | Min 8 chars; must not be `changeme` in production |
| `JWT_SECRET` | Min 32 chars in production; unique per environment |
| `SYNC_ADMIN_PASSWORD` | `true` to push `ADMIN_PASSWORD` into DB on startup (dev only; use once when rotating) |
| `CORS_ORIGINS` | Comma-separated origins (defaults include localhost or `https://centaurops.com`) |
| `SEED_PLATFORM_DATA` | `true` to refresh buildings, metrics, work orders, alerts, and agent feed (idempotent) |

### Session behavior

- Login: `POST /api/auth/login` sets an HTTP-only JWT cookie.
- Session check: `GET /api/auth/me` (used on app load).
- Logout: **Sign out** in the dashboard top bar (`POST /api/auth/logout`), then redirect to `/`.
- Portfolio data and live SSE (`/api/live/stream`) require `credentials: 'include'` — they only work when signed in.

### Local development with sign-in

`npm run dev` proxies `/api` to `http://localhost:3001`. Start the API alongside the frontend:

```bash
# Postgres + Redis (Docker), API + web (local)
docker compose up -d db redis

# terminal 1 — API (loads repo root .env / .env.local automatically)
cd api && npm install && npm run dev

# terminal 2 — web
npm install
npm run dev
```

Or run the full stack with Docker (`docker compose up -d --build`) and sign in at http://localhost:8080/login.

If login fails after changing `.env`, reset local auth + seed:

```bash
./scripts/local-reset-auth.sh
```

## Local development

```bash
npm install
# Edit .env.local with your real Mapbox token
npm run dev          # localhost:5173
npm run build        # production build to dist/
npm run preview      # preview prod build
```

### Environment

`.env.local` (gitignored):

```
WEB_BIND=127.0.0.1
WEB_HOST_PORT=8080
VITE_MAPBOX_TOKEN=pk.your_real_token_here
JWT_SECRET=local-dev-only-secret-min-32-chars!!
ADMIN_EMAIL=admin@centaurops.local
ADMIN_PASSWORD=localdev12
CORS_ORIGINS=http://localhost:5173,http://localhost:8080
SYNC_ADMIN_PASSWORD=true
```

On a shared host, set `WEB_HOST_PORT` to any free port (e.g. `29184`) and point nginx at `WEB_BIND:WEB_HOST_PORT`.

Get a Mapbox token at https://account.mapbox.com.

If you add the `users` table after an existing Postgres volume was created, reset the database:

```bash
docker compose down -v && docker compose up -d --build
```

## Docker

Multi-stage build: Node 20 alpine compiles the Vite bundle, nginx alpine serves the static `dist/`.

```bash
# build + run with compose (recommended)
VITE_MAPBOX_TOKEN=pk.xxx docker compose up -d --build
# → http://localhost:8080

# stop
docker compose down

# raw docker
docker build --build-arg VITE_MAPBOX_TOKEN=pk.xxx -t centaurops/platform .
docker run -d --name centaurops -p 8080:8080 centaurops/platform
```

The nginx config (`docker/nginx.conf`) listens on **8080** (non-root), adds security headers + CSP, rate-limits `/api/auth/login`, and proxies API routes to the Fastify service.

## Security

- **Dependencies:** run `npm audit --audit-level=high` in repo root and `api/` before deploy. CI runs the same on every push to `main`.
- **Secrets:** never commit `.env`. Production requires strong `JWT_SECRET` (32+ chars) and non-default `ADMIN_PASSWORD`. Do not rsync `.env` over a server `.env` during deploy.
- **Auth:** bcrypt password hashes, HTTP-only JWT cookie, login rate limit (5 / 15 min per IP), global API rate limit, Zod-validated login body.
- **Headers:** `@fastify/helmet` on API; CSP and frame/options headers on nginx.
- **Mapbox:** `VITE_MAPBOX_TOKEN` is embedded in the client bundle — restrict by URL in the Mapbox dashboard.
- **VPS edge:** optional login rate limit snippet in [`deploy/vps-nginx-login-limit.conf`](deploy/vps-nginx-login-limit.conf).

### Production deploy checklist

1. Rsync code **excluding** `.env`, `node_modules`, and `api/node_modules`.
2. On the server `.env`, set `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `WEB_HOST_PORT`, and `CORS_ORIGINS=https://centaurops.com,https://www.centaurops.com`.
3. To apply a new admin password to an existing DB once: `SYNC_ADMIN_PASSWORD=true` then `docker compose up -d --force-recreate api`, then set back to `false`.
4. `docker compose build --no-cache && docker compose up -d`
5. Confirm `/etc/nginx/sites-enabled/centaurops` proxies to `127.0.0.1:$WEB_HOST_PORT` (container port **8080**).
6. Verify `curl -I https://centaurops.com` shows security headers and login works.

## Services

Standalone backend services live under `services/`. Each has its own
README with a quickstart.

### space-reader

WiFi CSI presence-detection mesh. 5× ESP32-WROOM-32U boards send CSI
amplitude data over UDP to a FastAPI backend that computes per-node motion
scores and streams them to the React dashboard at `/operations/space-reader`.

```bash
# With Docker Compose (recommended)
docker compose up -d space-reader

# Or run the backend locally (boards must be on WiFi)
cd services/space-reader/backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn server:app --host 0.0.0.0 --port 8000

# Then start the frontend as normal (npm run dev)
# Dashboard: http://localhost:5173/operations/space-reader
```

Point ESP32 firmware at your host IP on UDP port **5566** (default). With
Compose, UDP is published on `0.0.0.0:5566`; override with
`SPACE_READER_UDP_BIND` / `SPACE_READER_UDP_PORT` in `.env`.

Full setup, flashing instructions, and node inventory:
[`services/space-reader/README.md`](services/space-reader/README.md)

---

## Project layout

```
src/
├── main.tsx                  entry (registers ECharts theme)
├── App.tsx                   BrowserRouter + AuthProvider + AppProvider
├── router/routes.tsx         public landing/login + protected AppShell routes
├── context/AuthContext.tsx   session (JWT cookie)
├── pages/Landing/            public marketing site
├── pages/Login/              sign-in form
├── design-system/
│   ├── tokens.css            --co-* CSS variables
│   └── data.ts               mock data + types
├── context/AppContext.tsx    scenario / severity / selection
├── hooks/                    useLiveTick, usePortfolioData, useMapbox
├── components/
│   ├── layout/               AppShell, TopBar, LeftNav, AgentSidebar
│   ├── ui/                   Panel, KPI, Badge, Dot, Sev, Bar, Spark, ...
│   └── charts/               echartsTheme + chart components
└── pages/                    one folder per module
```
