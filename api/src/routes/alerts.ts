import type { FastifyInstance } from 'fastify';
import { pool } from '../db/pool';

export async function alertRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/alerts', async (_req, reply) => {
    const { rows } = await pool.query(`
      SELECT a.sev, a.code, b.code AS bld, a.msg, a.t
      FROM alerts a
      JOIN buildings b ON b.id = a.building_id
      ORDER BY a.created_at DESC
    `);
    return reply.send(rows);
  });
}
