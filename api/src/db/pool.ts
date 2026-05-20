import { Pool } from 'pg';
import { config } from '../config';

export const pool = new Pool({
  host:               config.POSTGRES_HOST,
  port:               config.POSTGRES_PORT,
  user:               config.POSTGRES_USER,
  password:           config.POSTGRES_PASSWORD,
  database:           config.POSTGRES_DB,
  max:                10,
  idleTimeoutMillis:  30_000,
  connectionTimeoutMillis: 2_000,
});

pool.on('error', (err) => {
  console.error('[pg] unexpected pool error:', err.message);
});
