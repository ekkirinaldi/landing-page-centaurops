import type { FastifyInstance } from 'fastify';
import { pool } from '../db/pool';

export async function agentRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/agents/feed', async (_req, reply) => {
    const { rows } = await pool.query(`
      SELECT t, agent, action, impact, sev
      FROM agent_feed
      ORDER BY created_at DESC
      LIMIT 20
    `);
    return reply.send(rows);
  });
}
