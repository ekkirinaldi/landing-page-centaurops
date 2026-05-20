import Fastify from 'fastify';
import cors from '@fastify/cors';
import cookie from '@fastify/cookie';
import jwt from '@fastify/jwt';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { config, AUTH_COOKIE } from './config';
import { redis, redisSub } from './redis/client';
import { pool } from './db/pool';
import { buildingRoutes } from './routes/buildings';
import { liveRoutes } from './routes/live';
import { workOrderRoutes } from './routes/workorders';
import { alertRoutes } from './routes/alerts';
import { agentRoutes } from './routes/agents';
import { energyRoutes } from './routes/energy';
import { authRoutes } from './routes/auth';
import { startTickService } from './services/tickService';
import { ensureAdminUser } from './services/seedAdmin';
import { ensurePlatformData } from './services/seedPlatformData';

const app = Fastify({
  logger: { level: config.NODE_ENV === 'production' ? 'info' : 'debug' },
  bodyLimit: 1_048_576,
});

function isPublicApiRoute(method: string, url: string): boolean {
  const path = url.split('?')[0];
  if (path === '/health') return true;
  if (method === 'POST' && path === '/api/auth/login') return true;
  if (method === 'POST' && path === '/api/auth/logout') return true;
  return false;
}

async function main() {
  await app.register(helmet, {
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  });

  await app.register(rateLimit, {
    global: true,
    max: 200,
    timeWindow: '1 minute',
  });

  await app.register(cors, {
    origin: config.corsOrigins,
    credentials: true,
  });

  await app.register(cookie);
  await app.register(jwt, {
    secret: config.JWT_SECRET,
    cookie: {
      cookieName: AUTH_COOKIE,
      signed: false,
    },
  });

  app.addHook('onRequest', async (req, reply) => {
    const path = req.url.split('?')[0];
    if (!path.startsWith('/api/')) return;
    if (isPublicApiRoute(req.method, path)) return;

    try {
      await req.jwtVerify();
    } catch {
      return reply.status(401).send({ error: 'Unauthorized' });
    }
  });

  await ensureAdminUser();
  await ensurePlatformData();

  await app.register(authRoutes, { prefix: '/api' });
  await app.register(buildingRoutes, { prefix: '/api' });
  await app.register(liveRoutes, { prefix: '/api' });
  await app.register(workOrderRoutes, { prefix: '/api' });
  await app.register(alertRoutes, { prefix: '/api' });
  await app.register(agentRoutes, { prefix: '/api' });
  await app.register(energyRoutes, { prefix: '/api' });

  app.get('/health', async () => ({ status: 'ok' }));

  await app.listen({ port: config.PORT, host: '0.0.0.0' });
  console.log(`[api] listening on :${config.PORT}`);

  startTickService();
}

async function shutdown() {
  console.log('[api] shutting down...');
  await app.close();
  await pool.end();
  redis.quit();
  redisSub.quit();
  process.exit(0);
}

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());

main().catch(e => {
  console.error('[api] startup error:', e);
  process.exit(1);
});
