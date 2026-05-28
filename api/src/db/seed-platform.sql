-- Idempotent platform seed (safe to re-run on production)

INSERT INTO buildings (id, code, name, location, type, floors, built_year, gross_area, silhouette,
  base_occupancy, base_energy, base_water, base_hvac, base_co2, base_alerts, base_wo, base_tenants, base_lease_exp_days,
  lng, lat, grp)
VALUES
  ('agb', 'AGB-01', 'Artha Graha Building', 'SCBD Lot 26',    'OFFICE', 35, 1992, '64,200',  'office_slab',   92, 4180, 142, 'NOM', 612, 1,  7, 42, 14,  106.8110714, -6.2246294, 'artha-graha'),
  ('eqt', 'EQT-09', 'Equity Tower',          'SCBD Lot 9',     'OFFICE', 49, 2010, '128,000', 'office_spire',  88, 6240, 188, 'NOM', 698, 2, 11, 58, 33,  106.8084819, -6.2263056, NULL),
  ('pp',  'PPM-03', 'Pacific Place Mall',     'SCBD Lot 3–5',   'RETAIL',  6, 2007, '155,000', 'retail_podium', 78, 8920, 412, 'NOM', 740, 0, 14,312,  7,  106.8098547, -6.2247655, 'artha-graha'),
  ('ppo', 'PPO-04', 'Pacific Place Office',   'SCBD Lot 3–5',   'OFFICE', 39, 2008, '85,400',  'office_curve',  95, 5104, 165, 'NOM', 645, 1,  6, 31, 22,  106.8098275, -6.2237985, 'artha-graha'),
  ('rcj', 'RCJ-05', 'The Ritz-Carlton',       'Pacific Place',  'HOTEL',  25, 2008, '42,800',  'hotel_tower',   84, 3620, 528, 'NOM', 580, 0,  9,  1,  0,  106.8099079, -6.2242537, 'artha-graha'),
  ('trt', 'TRT-28', 'Treasury Tower',         'SCBD Lot 28',    'OFFICE', 56, 2018, '156,000', 'office_glass',  90, 7280, 215, 'NOM', 672, 3, 12, 64, 41,  106.8062975, -6.2279293, NULL),
  ('eng', 'ENG-14', 'The Energy Tower',       'SCBD Lot 11A',   'OFFICE', 42, 2012, '98,200',  'office_finned', 86, 5680, 178, 'NOM', 658, 1,  8, 39, 19,  106.8065681, -6.2257124, NULL),
  ('jwm', 'JWM-MK', 'JW Marriott',            'Mega Kuningan',  'HOTEL',  33, 2002, '58,700',  'hotel_round',   79, 3940, 612, 'NOM', 595, 0,  5,  1,  0,  106.8271706, -6.2270735, NULL)
ON CONFLICT (id) DO UPDATE SET
  code = EXCLUDED.code, name = EXCLUDED.name, location = EXCLUDED.location, type = EXCLUDED.type,
  floors = EXCLUDED.floors, built_year = EXCLUDED.built_year, gross_area = EXCLUDED.gross_area,
  silhouette = EXCLUDED.silhouette, base_occupancy = EXCLUDED.base_occupancy, base_energy = EXCLUDED.base_energy,
  base_water = EXCLUDED.base_water, base_hvac = EXCLUDED.base_hvac, base_co2 = EXCLUDED.base_co2,
  base_alerts = EXCLUDED.base_alerts, base_wo = EXCLUDED.base_wo, base_tenants = EXCLUDED.base_tenants,
  base_lease_exp_days = EXCLUDED.base_lease_exp_days, lng = EXCLUDED.lng, lat = EXCLUDED.lat, grp = EXCLUDED.grp;

INSERT INTO building_metrics (building_id, energy, occ, co2, water, alerts, wo, tenants, lease_exp_days)
VALUES
  ('agb', 4180, 92, 612, 142, 1,  7, 42, 14),
  ('eqt', 6240, 88, 698, 188, 2, 11, 58, 33),
  ('pp',  8920, 78, 740, 412, 0, 14,312,  7),
  ('ppo', 5104, 95, 645, 165, 1,  6, 31, 22),
  ('rcj', 3620, 84, 580, 528, 0,  9,  1,  0),
  ('trt', 7280, 90, 672, 215, 3, 12, 64, 41),
  ('eng', 5680, 86, 658, 178, 1,  8, 39, 19),
  ('jwm', 3940, 79, 595, 612, 0,  5,  1,  0)
ON CONFLICT (building_id) DO UPDATE SET
  energy = EXCLUDED.energy, occ = EXCLUDED.occ, co2 = EXCLUDED.co2, water = EXCLUDED.water,
  alerts = EXCLUDED.alerts, wo = EXCLUDED.wo, tenants = EXCLUDED.tenants,
  lease_exp_days = EXCLUDED.lease_exp_days, updated_at = NOW();

DELETE FROM floor_alerts;
INSERT INTO floor_alerts (building_id, floor, kind) VALUES
  ('agb', 24, 'hvac'),
  ('eqt', 38, 'sec'),
  ('eqt', 12, 'fire'),
  ('ppo', 30, 'elev'),
  ('trt', 44, 'hvac'),
  ('trt', 18, 'sec'),
  ('trt', 52, 'fire'),
  ('eng', 28, 'elev');

INSERT INTO work_orders (id, building_id, subj, priority, age_label, vendor, status) VALUES
  ('WO-2381', 'trt', 'Elevator #4 — vibration L30–42',  'P2', '38m', 'Otis Indonesia', 'IN_PROGRESS'),
  ('WO-2378', 'agb', 'AHU-2 belt slip — L24',           'P2', '2h',  'Trane Asia',     'DISPATCHED'),
  ('WO-2374', 'eqt', 'Cooling tower 3 — pH drift',      'P3', '6h',  'PT Triguna',     'OVERDUE'),
  ('WO-2371', 'ppo', 'Card reader fault — Gate B2',     'P3', '8h',  'HID Mitra',      'SCHEDULED'),
  ('WO-2369', 'trt', 'CCTV-118 offline — L52 lobby',    'P2', '11h', 'Axis Indonesia', 'IN_PROGRESS'),
  ('WO-2365', 'eng', 'BMS panel comms loss — Sub-2',    'P1', '14h', 'Siemens BT',     'OVERDUE')
ON CONFLICT (id) DO UPDATE SET
  building_id = EXCLUDED.building_id, subj = EXCLUDED.subj, priority = EXCLUDED.priority,
  age_label = EXCLUDED.age_label, vendor = EXCLUDED.vendor, status = EXCLUDED.status;

DELETE FROM alerts;
INSERT INTO alerts (sev, code, building_id, msg, t) VALUES
  ('alert', 'SEC-018', 'agb', 'Tailgating event Gate 3 — 2 unbadged ingress', '14:12'),
  ('warn',  'HVA-204', 'trt', 'CO₂ exceeding setpoint L44 — 1080 ppm',        '14:08'),
  ('warn',  'WTR-077', 'eqt', 'Cooling tower 3 pH drift — 8.9',               '13:54'),
  ('alert', 'ELV-031', 'trt', 'Elevator #4 vibration > threshold',             '13:42'),
  ('info',  'ENE-112', 'eng', 'PLN demand forecast +18% by 16:30',             '13:30');

DELETE FROM agent_feed;
INSERT INTO agent_feed (t, agent, action, impact, sev) VALUES
  ('14:31:08', 'HVAC_OPTIMIZER',  'Reduced chiller load on TRT-28 floors 30–42',               '−8.2% kW',       'ok'),
  ('14:28:44', 'INCIDENT_TRIAGE', 'Triaged smoke alarm EQT-09 L12 → false positive, IAQ flag', 'CLEARED',        'ok'),
  ('14:25:11', 'TENANT_OPS',      'Drafted renewal proposal for PT Astra Mitra (PPO-04 L18)',  'AWAITING',       'wait'),
  ('14:22:50', 'OCCUPANCY_PRED',  'Forecast +12% footfall PPM-03 17:00–19:00, staged AHU-3',  'STAGED',         'ok'),
  ('14:19:33', 'WORK_ORDER',      'Dispatched WO-2381 — elevator #4 vibration TRT-28',         'VENDOR ETA 38m', 'wait'),
  ('14:17:02', 'ESG_REPORTER',    'Compiled Q2 GRESB submission draft for portfolio',          'READY',          'ok'),
  ('14:12:48', 'SECURITY_VISION', 'Detected tailgating event AGB-01 Gate 3 — escalated',       'ESCALATED',      'alert'),
  ('14:09:17', 'ENERGY_FORECAST', 'Predicted PLN demand spike 16:30 — staged DG-2 standby',   'STAGED',         'wait'),
  ('14:05:52', 'VENDOR_SLA',      'Flagged PT Triguna over SLA on WO-2374 (cooling tower)',    'PENALTY',        'alert'),
  ('14:02:18', 'IAQ_MONITOR',     'CO₂ trending above 800ppm AGB-01 L24 — boosted OAU-2',      '−45ppm',         'ok');
