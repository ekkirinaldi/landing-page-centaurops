import type { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { pool } from '../db/pool';
import { AUTH_COOKIE, AUTH_COOKIE_MAX_AGE, config } from '../config';

interface UserRow {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  role: string;
}

interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  role: string;
}

function cookieOptions() {
  return {
    httpOnly: true,
    path: '/',
    sameSite: 'lax' as const,
    secure: config.NODE_ENV === 'production',
    maxAge: AUTH_COOKIE_MAX_AGE,
  };
}

export async function authRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.post<{ Body: { email?: string; password?: string } }>(
    '/auth/login',
    async (req, reply) => {
      const email = req.body?.email?.trim().toLowerCase();
      const password = req.body?.password;
      if (!email || !password) {
        return reply.status(400).send({ error: 'Email and password required' });
      }

      const { rows } = await pool.query<UserRow>(
        'SELECT id, email, password_hash, name, role FROM users WHERE email = $1',
        [email],
      );
      const user = rows[0];
      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return reply.status(401).send({ error: 'Invalid credentials' });
      }

      const token = await reply.jwtSign({
        sub: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      } satisfies JwtPayload);

      reply.setCookie(AUTH_COOKIE, token, cookieOptions());
      return reply.send({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      });
    },
  );

  fastify.post('/auth/logout', async (_req, reply) => {
    reply.clearCookie(AUTH_COOKIE, { path: '/' });
    return reply.send({ ok: true });
  });

  fastify.get('/auth/me', async (req, reply) => {
    try {
      const payload = await req.jwtVerify<JwtPayload>();
      return reply.send({
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        role: payload.role,
      });
    } catch {
      return reply.status(401).send({ error: 'Unauthorized' });
    }
  });
}
