import type { FastifyInstance } from 'fastify';
import type { ServerResponse } from 'http';
import { redisSub, TICK_CHANNEL } from '../redis/client';

const clients = new Set<ServerResponse>();

redisSub.subscribe(TICK_CHANNEL, (err) => {
  if (err) console.error('[live] Redis subscribe error:', err.message);
  else console.log('[live] subscribed to', TICK_CHANNEL);
});

redisSub.on('message', (_channel: string, message: string) => {
  const dead: ServerResponse[] = [];
  for (const client of clients) {
    try {
      client.write(`data: ${message}\n\n`);
    } catch {
      dead.push(client);
    }
  }
  dead.forEach(c => clients.delete(c));
});

export async function liveRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/live/stream', async (req, reply) => {
    const res = reply.raw;

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    clients.add(res);
    res.write(': heartbeat\n\n');

    req.raw.on('close', () => {
      clients.delete(res);
    });

    await new Promise<void>((resolve) => {
      req.raw.on('close', resolve);
    });
  });
}
