import { readFileSync } from 'fs';
import { join } from 'path';
import { pool } from '../db/pool';
import { config } from '../config';

export async function ensurePlatformData(): Promise<void> {
  const { rows } = await pool.query<{ n: number }>(
    'SELECT COUNT(*)::int AS n FROM buildings',
  );
  const buildingCount = rows[0]?.n ?? 0;

  if (buildingCount > 0 && !config.seedPlatformData) {
    return;
  }

  const sqlPath = join(__dirname, '../db/seed-platform.sql');
  const sql = readFileSync(sqlPath, 'utf8');
  await pool.query(sql);

  console.log('[seed] platform data ensured (buildings, metrics, work orders, alerts, agent feed)');
}
