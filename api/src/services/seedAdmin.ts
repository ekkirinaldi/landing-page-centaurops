import bcrypt from 'bcryptjs';
import { pool } from '../db/pool';
import { config } from '../config';

export async function ensureAdminUser(): Promise<void> {
  const { rows } = await pool.query<{ n: number }>(
    'SELECT COUNT(*)::int AS n FROM users WHERE id = $1',
    ['admin'],
  );
  const exists = (rows[0]?.n ?? 0) > 0;

  if (!exists) {
    const passwordHash = await bcrypt.hash(config.ADMIN_PASSWORD, 10);
    await pool.query(
      `INSERT INTO users (id, email, password_hash, name, role)
       VALUES ($1, $2, $3, $4, 'admin')`,
      ['admin', config.ADMIN_EMAIL, passwordHash, 'Administrator'],
    );
    console.log('[auth] seeded demo admin user:', config.ADMIN_EMAIL);
    return;
  }

  if (config.syncAdminPassword) {
    const passwordHash = await bcrypt.hash(config.ADMIN_PASSWORD, 10);
    await pool.query(
      `UPDATE users SET email = $2, password_hash = $3, name = $4 WHERE id = $1`,
      ['admin', config.ADMIN_EMAIL, passwordHash, 'Administrator'],
    );
    console.log('[auth] synced admin credentials from env:', config.ADMIN_EMAIL);
  }
}
