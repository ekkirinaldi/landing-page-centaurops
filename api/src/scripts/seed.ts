import { pool } from '../db/pool';
import { readFileSync } from 'fs';
import { join } from 'path';

async function main() {
  const sql = readFileSync(join(__dirname, '../db/seed-platform.sql'), 'utf8');
  await pool.query(sql);
  const counts = await pool.query(`
    SELECT
      (SELECT COUNT(*)::int FROM buildings) AS buildings,
      (SELECT COUNT(*)::int FROM work_orders) AS work_orders,
      (SELECT COUNT(*)::int FROM alerts) AS alerts,
      (SELECT COUNT(*)::int FROM agent_feed) AS agent_feed
  `);
  console.log('[seed] done:', counts.rows[0]);
  await pool.end();
}

main().catch(err => {
  console.error('[seed] failed:', err);
  process.exit(1);
});
