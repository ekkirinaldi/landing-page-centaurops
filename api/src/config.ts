import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV:          z.string().default('development'),
  PORT:              z.coerce.number().default(3001),
  POSTGRES_HOST:     z.string().default('db'),
  POSTGRES_PORT:     z.coerce.number().default(5432),
  POSTGRES_USER:     z.string().min(1),
  POSTGRES_PASSWORD: z.string().min(1),
  POSTGRES_DB:       z.string().min(1),
  REDIS_URL:         z.string().default('redis://redis:6379'),
  JWT_SECRET:        z.string().min(16),
  ADMIN_EMAIL:       z.string().min(3),
  ADMIN_PASSWORD:    z.string().min(6),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Missing required environment variables:');
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const config = parsed.data;

export const AUTH_COOKIE = 'centaur_token';
export const AUTH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days
