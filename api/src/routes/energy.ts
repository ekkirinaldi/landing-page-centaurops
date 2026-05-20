import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

const scenarioSchema = z.enum(['dawn', 'day', 'peak', 'dusk', 'night']).default('day');

const SCENARIOS: Record<z.infer<typeof scenarioSchema>, { eMul: number }> = {
  dawn: { eMul: 0.55 },
  day: { eMul: 1.00 },
  peak: { eMul: 1.18 },
  dusk: { eMul: 0.78 },
  night: { eMul: 0.34 },
};

const SHAPE = [0.28,0.26,0.25,0.25,0.27,0.32,0.48,0.74,0.92,1.00,1.04,1.06,1.04,1.08,1.10,1.08,1.04,0.95,0.78,0.62,0.50,0.42,0.36,0.32];

export async function energyRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get<{ Querystring: { scenario?: string } }>('/energy-curve', async (req, reply) => {
    const scenario = scenarioSchema.safeParse(req.query.scenario ?? 'day');
    if (!scenario.success) {
      return reply.status(400).send({ error: 'Invalid scenario' });
    }
    const { eMul } = SCENARIOS[scenario.data];
    const curve = SHAPE.map((v, h) => ({ h, kw: Math.round(28400 * v * (0.85 + eMul * 0.2)) }));
    return reply.send(curve);
  });
}
