import Redis from 'ioredis';
import { config } from '../config';

export const redis    = new Redis(config.REDIS_URL);
export const redisSub = new Redis(config.REDIS_URL);

export const TICK_CHANNEL = 'building:tick';

redis.on('error',    (e: Error) => console.error('[redis]     error:', e.message));
redisSub.on('error', (e: Error) => console.error('[redisSub]  error:', e.message));
