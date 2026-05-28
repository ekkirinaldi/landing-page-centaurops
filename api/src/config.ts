import './loadEnv';
import { z } from 'zod';

const DEFAULT_JWT_SECRET = 'change-me-in-production-min-16-chars';
const DEFAULT_ADMIN_PASSWORD = 'changeme';

const envSchema = z.object({
  NODE_ENV: z.string().default('development'),
  PORT: z.coerce.number().default(3001),
  POSTGRES_HOST: z.string().default('localhost'),
  POSTGRES_PORT: z.coerce.number().default(5432),
  POSTGRES_USER: z.string().min(1),
  POSTGRES_PASSWORD: z.string().min(1),
  POSTGRES_DB: z.string().min(1),
  REDIS_URL: z.string().default('redis://localhost:6379'),
  JWT_SECRET: z.string().min(16),
  ADMIN_EMAIL: z.string().email().or(z.string().min(3)),
  ADMIN_PASSWORD: z.string().min(8).max(128),
  CORS_ORIGINS: z.string().optional(),
  SYNC_ADMIN_PASSWORD: z
    .string()
    .optional()
    .transform(v => v === 'true' || v === '1'),
  SEED_PLATFORM_DATA: z
    .string()
    .optional()
    .transform(v => v === 'true' || v === '1'),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Missing required environment variables:');
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const data = parsed.data;
const isProduction = data.NODE_ENV === 'production';

if (isProduction) {
  if (data.JWT_SECRET.length < 32) {
    console.error('[config] JWT_SECRET must be at least 32 characters in production');
    process.exit(1);
  }
  if (data.JWT_SECRET === DEFAULT_JWT_SECRET) {
    console.error('[config] JWT_SECRET must not use the default placeholder in production');
    process.exit(1);
  }
  if (data.ADMIN_PASSWORD === DEFAULT_ADMIN_PASSWORD) {
    console.error('[config] ADMIN_PASSWORD must not use the default "changeme" in production');
    process.exit(1);
  }
}

const defaultCors = isProduction
  ? ['https://centaurops.com', 'https://www.centaurops.com']
  : ['http://localhost:5173', 'http://localhost:8080'];

export const config = {
  ...data,
  corsOrigins: data.CORS_ORIGINS
    ? data.CORS_ORIGINS.split(',').map(s => s.trim()).filter(Boolean)
    : defaultCors,
  syncAdminPassword: data.SYNC_ADMIN_PASSWORD ?? !isProduction,
  seedPlatformData: data.SEED_PLATFORM_DATA ?? false,
};

export const AUTH_COOKIE = 'centaur_token';
export const AUTH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days
