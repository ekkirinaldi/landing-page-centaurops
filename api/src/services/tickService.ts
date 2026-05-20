import { pool } from '../db/pool';
import { redis, TICK_CHANNEL } from '../redis/client';

interface BuildingTick {
  building_id: string;
  energy: number;
  occ: number;
  co2: number;
}

function noise(value: number, pct: number): number {
  return Math.round(value * (1 - pct + Math.random() * pct * 2));
}

async function tick(): Promise<void> {
  const { rows } = await pool.query<{
    building_id: string;
    occ: number;
    co2: number;
    base_energy: number;
  }>(
    `SELECT bm.building_id, bm.occ, bm.co2, b.base_energy
     FROM building_metrics bm
     JOIN buildings b ON b.id = bm.building_id`
  );

  const updates: BuildingTick[] = rows.map(r => ({
    building_id: r.building_id,
    energy: noise(r.base_energy, 0.02),
    occ:    Math.max(2, Math.min(99, r.occ + Math.round((Math.random() - 0.5) * 2))),
    co2:    Math.max(380, r.co2 + Math.round((Math.random() - 0.5) * 10)),
  }));

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const u of updates) {
      await client.query(
        `UPDATE building_metrics SET energy=$1, occ=$2, co2=$3, updated_at=NOW() WHERE building_id=$4`,
        [u.energy, u.occ, u.co2, u.building_id]
      );
    }
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }

  await redis.publish(TICK_CHANNEL, JSON.stringify(updates));
}

export function startTickService(): void {
  tick().catch(e => console.error('[tick] initial error:', e));
  setInterval(() => {
    tick().catch(e => console.error('[tick] error:', e));
  }, 5000);
  console.log('[tick] started — 5s interval');
}
