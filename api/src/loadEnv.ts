import fs from 'fs';
import path from 'path';

function loadEnvFile(filePath: string, override = false): void {
  if (!fs.existsSync(filePath)) return;

  for (const line of fs.readFileSync(filePath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;

    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (override || process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

const repoRoot = path.resolve(__dirname, '../..');
loadEnvFile(path.join(repoRoot, '.env'));
loadEnvFile(path.join(repoRoot, '.env.local'), true);

// `npm run dev` runs on the host; Docker Compose sets db/redis explicitly in-container.
const inDocker = fs.existsSync('/.dockerenv');
if (!inDocker) {
  if (!process.env.POSTGRES_HOST || process.env.POSTGRES_HOST === 'db') {
    process.env.POSTGRES_HOST = 'localhost';
  }
  if (process.env.REDIS_URL?.includes('//redis:')) {
    process.env.REDIS_URL = process.env.REDIS_URL.replace('//redis:', '//localhost:');
  }
}
