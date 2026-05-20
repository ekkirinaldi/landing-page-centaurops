import type { FastifyInstance } from 'fastify';
import { pool } from '../db/pool';

function buildQuery(whereClause = '') {
  return `
    SELECT
      b.id, b.code, b.name, b.location, b.type, b.floors, b.built_year AS "builtYear",
      b.gross_area AS "grossArea", b.silhouette, b.lng, b.lat, b.grp AS "group",
      b.base_occupancy, b.base_energy, b.base_water, b.base_hvac,
      b.base_co2, b.base_alerts, b.base_wo, b.base_tenants, b.base_lease_exp_days,
      bm.energy, bm.occ, bm.co2, bm.water,
      bm.alerts, bm.wo, bm.tenants, bm.lease_exp_days AS "leaseExpDays",
      COALESCE(
        json_agg(json_build_object('floor', fa.floor, 'kind', fa.kind))
          FILTER (WHERE fa.id IS NOT NULL),
        '[]'::json
      ) AS "floorAlerts"
    FROM buildings b
    LEFT JOIN building_metrics bm ON bm.building_id = b.id
    LEFT JOIN floor_alerts fa ON fa.building_id = b.id
    ${whereClause}
    GROUP BY
      b.id, b.code, b.name, b.location, b.type, b.floors, b.built_year,
      b.gross_area, b.silhouette, b.lng, b.lat, b.grp,
      b.base_occupancy, b.base_energy, b.base_water, b.base_hvac,
      b.base_co2, b.base_alerts, b.base_wo, b.base_tenants, b.base_lease_exp_days,
      bm.energy, bm.occ, bm.co2, bm.water, bm.alerts, bm.wo, bm.tenants, bm.lease_exp_days
    ORDER BY b.id
  `;
}

function rowToBuilding(r: Record<string, unknown>) {
  return {
    id:         r.id,
    code:       r.code,
    name:       r.name,
    location:   r.location,
    type:       r.type,
    floors:     r.floors,
    builtYear:  r.builtYear,
    grossArea:  r.grossArea,
    silhouette: r.silhouette,
    base: {
      occupancy:    r.base_occupancy,
      energy:       r.base_energy,
      water:        r.base_water,
      hvac:         r.base_hvac,
      co2:          r.base_co2,
      alerts:       r.base_alerts,
      wo:           r.base_wo,
      tenants:      r.base_tenants,
      leaseExpDays: r.base_lease_exp_days,
    },
    live: {
      occ:          r.occ,
      energy:       r.energy,
      water:        r.water,
      co2:          r.co2,
      alerts:       r.alerts,
      wo:           r.wo,
      tenants:      r.tenants,
      leaseExpDays: r.leaseExpDays,
    },
    floorAlerts: r.floorAlerts,
    group:      r.group ?? undefined,
    coords: { lng: r.lng, lat: r.lat },
  };
}

export async function buildingRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/buildings', async (_req, reply) => {
    const { rows } = await pool.query(buildQuery());
    return reply.send(rows.map(rowToBuilding));
  });

  fastify.get<{ Params: { id: string } }>('/buildings/:id', async (req, reply) => {
    const { rows } = await pool.query(buildQuery('WHERE b.id = $1'), [req.params.id]);
    if (!rows.length) return reply.status(404).send({ error: 'Not found' });
    return reply.send(rowToBuilding(rows[0]));
  });
}
