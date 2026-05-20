import type { FastifyInstance } from 'fastify';
import { pool } from '../db/pool';

export async function workOrderRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/work-orders', async (_req, reply) => {
    const { rows } = await pool.query(`
      SELECT w.id, b.code AS bld, w.subj, w.priority AS pri,
             w.age_label AS age, w.vendor, w.status AS stat
      FROM work_orders w
      JOIN buildings b ON b.id = w.building_id
      ORDER BY w.priority, w.created_at DESC
    `);
    return reply.send(rows);
  });
}
