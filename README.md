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

### Demo login

After `docker compose up`, sign in at http://localhost:8080/login with credentials from `.env`:

- Email: `ADMIN_EMAIL` (default `admin@centaurops.local`)
- Password: `ADMIN_PASSWORD` (default `changeme`)

API data and live SSE require a valid session cookie.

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
JWT_SECRET=change-me-in-production-min-16-chars
ADMIN_EMAIL=admin@centaurops.local
ADMIN_PASSWORD=changeme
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
docker run -d --name centaurops -p 8080:80 centaurops/platform
```

The nginx config (`docker/nginx.conf`) includes SPA fallback (`try_files ... /index.html`), gzip, and long-cache headers for `/assets/*`.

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
