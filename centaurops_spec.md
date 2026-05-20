# CENTAUROPS
## Intelligent Building & Asset Management Platform for Artha Graha Network

**Version:** 1.0 — Platform Specification
**Owner:** Artha Graha Network (AGN)
**Scope:** Portfolio-wide BMS, IoT telemetry, AI analytics, and asset intelligence across SCBD, Pacific Place, and affiliated AGN properties
**Spatial Layer:** Mapbox GL JS 3D Spatial Twin

---

## 1. Executive Summary

CentaurOps is a unified, AI-native Building Management and Asset Intelligence platform designed to consolidate the operations of Artha Graha Network's portfolio of commercial, retail, hospitality, and mixed-use properties into a single command surface. The platform fuses live IoT telemetry from building subsystems (HVAC, electrical, water, vertical transportation, security, fire-life-safety) with AI-driven analytics (predictive maintenance, energy optimization, anomaly detection, occupancy forecasting) and renders the entire portfolio on an interactive 3D spatial twin powered by Mapbox GL JS.

The platform is designed to serve three operational tiers simultaneously: executive (portfolio-level KPIs and ESG reporting), facility management (per-building operations and CMMS), and on-the-ground technicians (work orders, asset drill-down, real-time alarms).

## 2. Strategic Objectives

**Operational Excellence**
Reduce mean-time-to-resolution (MTTR) for building incidents by establishing a single pane of glass for all subsystems and replacing fragmented vendor consoles with one consolidated view.

**Energy & Cost Optimization**
Cut energy consumption by 12–20% across the portfolio through AI-driven HVAC optimization, demand forecasting, and peak-shaving recommendations, with measurable kWh and IDR savings tracked per building.

**Predictive Asset Management**
Shift from reactive and time-based maintenance to condition-based and predictive maintenance, extending asset lifetime, lowering CAPEX replacement cycles, and reducing unplanned downtime of critical assets such as chillers, lifts, and switchgear.

**Tenant Experience & Retention**
Improve occupant comfort (thermal, air quality, lighting), reduce service complaint resolution time, and provide tenant-facing transparency into building services — directly improving lease renewals and NOI.

**ESG & Regulatory Compliance**
Generate auditable reporting aligned to OJK sustainability disclosure standards, GBCI Greenship certification requirements, and Indonesian ESG reporting frameworks, with automatic carbon accounting (Scope 1, 2, and partial Scope 3).

**Portfolio Intelligence**
Give Artha Graha leadership a real-time, geospatial view of the portfolio's operational and financial performance, enabling data-driven CAPEX prioritization, leasing decisions, and acquisition due diligence.

## 3. Asset Portfolio Scope

The platform is architected to onboard the full Artha Graha property network. Initial Phase 1 properties:

| Property | Type | Notes |
|---|---|---|
| Pacific Place Mall | Retail | Multi-level mall, high-traffic |
| Pacific Place Residences | Residential | Serviced apartments |
| The Ritz-Carlton Jakarta Pacific Place | Hospitality | Luxury hotel |
| One Pacific Place | Office | Grade-A office tower |
| The Energy Building | Office | Grade-A office tower |
| Treasury Tower | Office | Grade-A office tower |
| Artha Graha Building | Office | HQ and tenant offices |
| SCBD Master Estate | Mixed-use | Estate-level infrastructure (district cooling, security, roads, signage) |

Each property is modeled as a hierarchical entity:
**Portfolio → Estate (SCBD) → Building → Floor → Zone → Space → Asset → Sensor**

## 4. System Architecture (Layered View)

### Layer 1 — Edge & IoT
- BACnet/IP and Modbus TCP gateways for legacy BMS controllers (Honeywell, Siemens Desigo, Johnson Controls Metasys, Schneider EcoStruxure)
- MQTT brokers (EMQX or HiveMQ) for sensor telemetry
- LoRaWAN gateways for low-power distributed sensors (water leak, occupancy PIR, environmental)
- Edge compute nodes (NVIDIA Jetson or industrial PCs) per building for local rule execution and CV inference
- Smart meters (electricity, water, BTU meters for district cooling) via Modbus/M-Bus

### Layer 2 — Ingestion & Data
- Stream ingestion: Apache Kafka or Redpanda
- Time-series database: TimescaleDB or InfluxDB for telemetry
- Operational database: PostgreSQL for asset registry, work orders, tenants
- Object storage: MinIO or S3 for CCTV clips, floor plans, 3D models
- Data lake / warehouse: ClickHouse or BigQuery for analytics

### Layer 3 — AI & Services
- Predictive maintenance models (anomaly detection, RUL estimation) using LSTM / Transformer / Isolation Forest
- Energy optimization engine (reinforcement learning or MPC for chiller plant)
- Computer vision pipeline (YOLO-based people counting, PPE detection, smoke detection)
- Natural language Copilot powered by Claude or Gemini for facility queries
- Rules and orchestration engine (Node-RED or custom in Go)

### Layer 4 — Application
- Frontend: React 18, Vite, TypeScript, Tailwind, shadcn/ui
- 3D Spatial Twin: Mapbox GL JS v3 with custom building models (glTF/GLB)
- Charts: Apache ECharts and D3.js
- Real-time UI updates: WebSockets via Socket.IO
- Mobile companion app: React Native (technician work orders, on-site QR scanning)

### Layer 5 — Integration
- ERP/finance integration (SAP, Oracle, or local) for cost posting
- HRIS for technician scheduling
- Tenant billing systems for utility recharges
- WhatsApp Business API for alerts and tenant notifications

## 5. The 3D Spatial Twin (Mapbox Layer)

The Spatial Twin is the platform's signature interface — a navigable 3D map of the AGN portfolio rendered in Mapbox GL JS.

### Visualization
- Base map: Mapbox Standard or custom dark style themed to AGN brand
- Buildings rendered as 3D extrusions from footprint data, with high-fidelity GLB models for hero assets (Pacific Place, Treasury Tower, The Energy Building) imported via Mapbox custom layers using Three.js
- Estate boundary (SCBD) drawn as a polygon overlay with translucent fill
- Streets, parks, and surrounding context inherited from Mapbox base tiles

### Interactive Behaviors
- Click building → fly-to camera animation, side panel opens with building dashboard
- Hover building → tooltip with name, occupancy %, energy intensity (kWh/m²), open alarm count
- Filter buildings by status (Healthy / Warning / Critical) — buildings recolor in real time
- Heatmap mode: overlay energy intensity, occupancy density, or fault severity across the estate
- Time-scrub: replay the last 24h or 7d of any metric across the portfolio
- Indoor mode: drill into a selected building, switch to floor-by-floor explorer with floor plans rendered as GeoJSON polygons

### Data Layers (Toggleable)
- Energy intensity heatmap
- IAQ status (CO₂, PM2.5, temperature, humidity)
- Open alarms (colored pins by severity)
- Occupancy density
- CCTV camera coverage zones
- Maintenance activity (active work orders pinned at asset location)
- Tenant occupancy by floor
- District cooling network (pipes and BTU meter readings)

## 6. Top-Level Menu Structure

The platform organizes functionality into eight clusters, exposed as a left navigation rail with collapsible groups.

```
CENTAUROPS
├── 🏠 OVERVIEW
│   ├── Command Center           (executive dashboard)
│   └── Spatial Twin             (3D Mapbox view)
│
├── 🏢 PORTFOLIO
│   ├── Buildings
│   ├── Floors & Spaces
│   ├── Asset Registry
│   └── BIM & Drawings
│
├── ⚙️ OPERATIONS
│   ├── Energy & Utilities
│   ├── HVAC & Mechanical
│   ├── Electrical & Power
│   ├── Water & Plumbing
│   ├── Fire & Life Safety
│   ├── Security & Access
│   ├── Vertical Transportation
│   ├── Parking & Mobility
│   └── Indoor Environment Quality
│
├── 🛠 MAINTENANCE (CMMS)
│   ├── Work Orders
│   ├── Preventive Maintenance
│   ├── Inventory & Spares
│   └── Vendors & Contracts
│
├── 👥 TENANTS
│   ├── Tenant Directory
│   ├── Occupancy & Leasing
│   ├── Service Requests
│   └── Utility Recharges
│
├── 🧠 INTELLIGENCE
│   ├── AI Copilot
│   ├── Predictive Analytics
│   ├── Alarms & Incidents
│   └── Reports & BI
│
├── 🌱 GOVERNANCE
│   ├── ESG & Sustainability
│   ├── Compliance & Audit
│   └── Risk Register
│
└── ⚙️ ADMINISTRATION
    ├── Users & Roles
    ├── Integrations
    ├── Audit Log
    └── System Health
```

## 7. Module Specifications

### 7.1 Command Center

**Purpose:** The default landing screen — a portfolio-wide executive dashboard showing the health of all AGN assets at a glance.

**Layout:** Three-column grid. Left column: KPI tiles. Center: 3D Spatial Twin preview (click to expand). Right column: AI Copilot summary, top alarms, top opportunities.

**KPI Tiles**
- Portfolio Energy Use (kWh, today vs. yesterday delta, sparkline)
- Portfolio Energy Cost (IDR, MTD vs. budget)
- Carbon Emissions (tCO₂e, MTD)
- Active Alarms (count by severity)
- Open Work Orders (count by priority)
- Average Occupancy (% across all buildings)
- Tenant Satisfaction Score (rolling 30-day)
- Critical Asset Health Index (0–100 composite score)

**Widgets**
- Top 5 buildings by energy intensity (kWh/m²) — bar chart
- Top 5 anomalies detected by AI in last 24h
- Work order velocity (created vs. closed, last 14d) — area chart
- ESG progress ring (carbon, water, waste vs. annual targets)

**AI Copilot Summary**
A natural-language briefing generated each morning: *"Overnight, Treasury Tower chiller CH-02 showed early signs of bearing wear (vibration anomaly, 8.2σ above baseline). Pacific Place mall recorded 3% lower energy use vs. last Tuesday driven by cooler outdoor temperature. Two unacknowledged alarms in SCBD perimeter zone require attention."*

### 7.2 Spatial Twin (3D Mapbox)

Described in detail in Section 5. Acts as the primary navigation paradigm for spatial users.

### 7.3 Buildings

**Purpose:** List and drill-down view of every building in the portfolio.

**Features**
- Building cards in grid view with hero image, occupancy %, energy intensity, alarm count
- Per-building dashboard with: floor stack visualization, KPI tiles, real-time HVAC schematic, energy consumption breakdown by subsystem
- "Digital Twin" tab showing the building's 3D model with selectable floors and assets
- Photo gallery and document repository (drawings, O&M manuals, AS-built)
- Operating schedule (weekday/weekend/holiday calendar)
- Tenant list and floor occupancy stack

### 7.4 Floors & Spaces

**Purpose:** Floor-by-floor navigation with floor plans rendered as interactive vector layers.

**Features**
- Floor plan viewer (SVG or DWG-to-SVG converted) with overlay layers: assets, sensors, zones, tenants
- Click a zone to see IAQ, occupancy, lighting, HVAC setpoints
- Color-coded by thermal comfort score (cold/optimal/hot)
- Heatmaps: occupancy, temperature, CO₂, humidity
- Space booking integration for meeting rooms (optional)

### 7.5 Asset Registry

**Purpose:** A complete digital inventory of every managed asset across the portfolio.

**Asset Taxonomy**
- Mechanical: chillers, AHUs, FCUs, cooling towers, pumps, exhaust fans
- Electrical: transformers, LVMDP, generators, UPS, capacitor banks, lighting controllers
- Plumbing: pumps, water tanks, STP, WTP
- VT: elevators, escalators, travelators
- Fire & Safety: pumps, panels, sprinklers, smoke detectors, hydrants
- Security: CCTV cameras, access readers, intrusion sensors, barriers
- IT/OT: edge gateways, network switches, BMS controllers

**Asset Record Fields**
- Asset ID (AGN-XXX-NNNNN format), name, type, manufacturer, model, serial
- Location (building → floor → zone → coordinates)
- Commission date, warranty expiry, expected useful life
- Capital cost, depreciation, current book value
- Linked sensors and telemetry streams
- Linked work orders (history)
- Linked documents (manuals, certificates, photos)
- Health score (AI-computed, 0–100)
- Criticality tier (1 = mission-critical, 4 = low)
- QR code (printable, links to mobile asset view)

**Views**
- Tabular with filters (type, building, criticality, status, health)
- Card view with thumbnails
- Map view (assets pinned on floor plan)
- Hierarchy tree view

### 7.6 BIM & Drawings

**Purpose:** Central repository for floor plans, BIM models (IFC), and engineering drawings, with versioning.

### 7.7 Energy & Utilities

**Purpose:** Comprehensive energy and utility monitoring, analysis, and optimization.

**Features**
- Real-time energy dashboard: kW load, kWh consumption, kVAr, power factor, voltage, current per main feed
- Sankey diagram showing energy flow from grid → building → subsystem → tenant
- Consumption breakdown by load type (HVAC, lighting, plug, lift, others)
- Demand profile chart (15-min interval) with forecast overlay
- Peak demand tracking against PLN tariff thresholds (LWBP/WBP)
- Tenant submetering with automatic billing data export
- Water consumption tracking (clean water, recycled, district cooling chilled water flow)
- Diesel/genset fuel monitoring and runtime tracking
- Solar PV monitoring (if installed) with self-consumption ratio

**AI/Analytics**
- Day-ahead load forecasting (XGBoost or LSTM)
- Anomaly detection on unusual consumption patterns
- Peak-shaving recommendations
- Tariff optimization (LWBP/WBP shifting suggestions)
- Carbon intensity by hour (using PLN grid factor)

### 7.8 HVAC & Mechanical

**Purpose:** Deep telemetry and control surface for HVAC subsystem — typically the largest energy consumer.

**Features**
- Chiller plant overview: animated piping diagram showing chillers, pumps, cooling towers, with live flow/temp/load
- Per-chiller view: kW/RT efficiency, COP, condenser/evaporator approach, vibration, refrigerant pressure
- AHU/FCU control panel: setpoints, supply/return temps, valve positions, damper positions, fan VFD speed
- Schedule management (start/stop times, holiday calendar, occupancy-driven scheduling)
- Setpoint override workflow with approval and audit trail
- Filter pressure differential tracking for filter change scheduling

**AI/Analytics**
- Chiller sequencing optimization (which chillers to run for given load)
- Free cooling opportunity detection
- Fault Detection & Diagnostics (FDD): simultaneous heating/cooling, stuck dampers, leaking valves, sensor drift
- Predictive maintenance for compressors (vibration + amperage + bearing temperature signatures)

### 7.9 Electrical & Power

**Purpose:** Monitor MV/LV electrical distribution, transformers, generators, UPS.

**Features**
- Single-line diagram (SLD) with live values overlaid
- Transformer load and temperature monitoring
- Generator status: ready/running, runtime, fuel level, last test date
- UPS status: load %, battery health, runtime remaining
- Power quality: THD, sag/swell events, flicker
- Breaker status and trip history
- Outage logging with auto-event capture

### 7.10 Water & Plumbing

**Purpose:** Track water supply, storage, distribution, and wastewater.

**Features**
- Tank level monitoring (clean, recycled, fire-reserve)
- Pump runtime and lead/lag rotation status
- Leak detection (AI on flow rate anomalies and acoustic leak sensors)
- STP/WTP performance: flow, BOD, COD, pH
- Per-floor water consumption (if metered)

### 7.11 Fire & Life Safety

**Purpose:** Monitor fire detection, suppression, and life-safety subsystems.

**Features**
- Live status of fire alarm panels (Notifier, Edwards, Honeywell)
- Sprinkler system pressure and pump status
- Smoke detector status by zone
- Hydrant and FACP inspection schedules
- Evacuation drill logs
- AI-based smoke/fire detection from CCTV (computer vision)

### 7.12 Security & Access

**Purpose:** Unified physical security and access control surface.

**Features**
- Live CCTV grid (configurable layouts) with PTZ control
- Access events stream (who, where, when, granted/denied)
- Visitor management integration (pre-registration, QR pass)
- Anti-passback and tailgating alerts
- AI-based: people counting, loitering detection, PPE compliance, license plate recognition (LPR) for parking
- Perimeter and intrusion sensor status
- Incident replay (timeline view of CCTV + access + alarm correlated)

### 7.13 Vertical Transportation

**Purpose:** Monitor elevators, escalators, travelators.

**Features**
- Per-lift status: floor position, direction, mode (normal/fire/inspection), door state
- Trip count, run-hours, energy use per lift
- Modernization candidate scoring (age, fault frequency, energy)
- AI-based predictive maintenance using brake current, motor temperature, door cycles

### 7.14 Parking & Mobility

**Purpose:** Manage parking inventory, occupancy, and revenue.

**Features**
- Real-time parking occupancy by zone (P1, P2, basement, VIP)
- LPR-based entry/exit logging
- EV charger status (if installed)
- Revenue dashboard
- Tenant parking allocation

### 7.15 Indoor Environment Quality (IAQ)

**Purpose:** Track and improve indoor air quality and occupant comfort.

**Features**
- Per-zone CO₂, PM2.5, PM10, TVOC, temperature, humidity, lux
- Comfort heatmaps by floor
- IAQ index (0–100) for WELL/Greenship reporting
- Auto-corrective actions (e.g., increase fresh air when CO₂ > 1000 ppm)

### 7.16 Work Orders

**Purpose:** Core CMMS — create, assign, track, and close maintenance tasks.

**Features**
- Work order lifecycle: Draft → Assigned → In Progress → Pending → Closed → Verified
- Auto-generation from alarms, AI predictions, tenant requests, or PM schedules
- Mobile-first technician interface with QR code scanning, photo capture, voice notes
- SLA tracking and escalation
- Parts/labor cost capture

### 7.17 Preventive Maintenance

**Purpose:** Schedule, execute, and track recurring maintenance.

**Features**
- PM library per asset class (with task checklists)
- Calendar-based and meter-based PM triggers
- Compliance dashboard (% PMs on time)
- Drift-to-predictive: surface assets where PMs could be replaced with condition-based maintenance based on telemetry quality

### 7.18 Inventory & Spares

**Purpose:** Track spare parts stock, consumption, and reorder.

### 7.19 Vendors & Contracts

**Purpose:** Manage service providers, contracts, SLAs, and performance scoring.

### 7.20 Tenant Directory & Occupancy

**Purpose:** Maintain tenant records, lease terms, contacts, and occupancy by floor/unit.

### 7.21 Service Requests

**Purpose:** Tenant-facing portal/app for raising complaints and service requests, integrated with work orders.

### 7.22 Utility Recharges

**Purpose:** Submeter-based billing for tenant electricity/water/chilled water consumption, exported to AR system.

### 7.23 AI Copilot

**Purpose:** Natural-language interface for facility managers to query the platform conversationally.

**Example Queries**
- "Which buildings have the highest energy intensity this month?"
- "Show me all chillers due for major overhaul in the next 90 days."
- "What was the root cause of the Pacific Place AHU-12 alarm yesterday?"
- "Generate a weekly energy report for Treasury Tower in Indonesian."
- "Compare Q3 vs Q2 carbon emissions across the portfolio."

**Implementation**
- LLM (Claude or Gemini) with tool-use over the platform API
- Retrieval over asset registry, work order history, telemetry summaries, and document repository
- Indonesian and English bilingual support

### 7.24 Predictive Analytics

**Purpose:** Surface AI-derived insights as actionable cards.

**Insight Types**
- Predicted failures (asset, probability, time window, recommended action)
- Energy savings opportunities (with expected kWh and IDR impact)
- Anomaly detections (with severity and confidence)
- Optimization recommendations (setpoint tuning, schedule changes)

### 7.25 Alarms & Incidents

**Purpose:** Central alarm management.

**Features**
- Alarm queue with filtering and grouping
- Severity: Critical, High, Medium, Low, Info
- Acknowledge / Assign / Comment / Close workflow with audit trail
- Alarm flood suppression and root-cause grouping (AI-based correlation)
- Notification rules: email, SMS, WhatsApp, mobile push, on-call rotation
- Incident post-mortem template

### 7.26 Reports & BI

**Purpose:** Pre-built and ad-hoc reporting.

**Pre-built Reports**
- Monthly portfolio operating report (board-ready PDF)
- Per-building energy report
- Tenant utility billing
- PM compliance
- Work order SLA performance
- Asset health summary

**Ad-hoc**
- Drag-and-drop report builder with chart library
- Scheduled email delivery

### 7.27 ESG & Sustainability

**Purpose:** Track and report environmental performance.

**Features**
- Carbon accounting: Scope 1 (genset diesel), Scope 2 (PLN electricity), partial Scope 3 (waste, water)
- Energy intensity (kWh/m²) and water intensity (m³/m²) benchmarks vs. similar buildings
- GBCI Greenship score tracking
- Waste-to-landfill diversion tracking
- ESG report generator (OJK POJK 51 aligned, GRI, TCFD)

### 7.28 Compliance & Audit

**Purpose:** Track regulatory and certification compliance.

**Features**
- Permit and certificate registry (Andalalin, IPAL, K3, lift permits, fire safety)
- Expiry alerts
- Inspection schedules
- Audit trail of all setpoint changes, manual overrides, user actions

### 7.29 Risk Register

**Purpose:** Operational and asset risk tracking.

### 7.30 Administration

- Users & Roles (RBAC)
- Integrations (API keys, webhook config)
- Audit Log
- System Health (ingest lag, model freshness, gateway uptime)

## 8. AI Capability Matrix

| AI Capability | Technique | Input Data | Business Outcome |
|---|---|---|---|
| Chiller predictive maintenance | LSTM Autoencoder, Isolation Forest | Vibration, amperage, temperatures, refrigerant pressure | Avoid catastrophic failures; extend chiller life |
| Energy demand forecasting | XGBoost + Prophet | Historical kWh, weather, occupancy, calendar | Tariff optimization, peak avoidance |
| Chiller plant optimization | Model Predictive Control (MPC) or RL | Real-time load, outdoor wet bulb, chiller curves | 8–15% chiller plant energy reduction |
| Fault Detection & Diagnostics (FDD) | Rule + ML hybrid (ASHRAE Guideline 36 patterns) | HVAC setpoints, sensor readings | Catch hidden inefficiencies (simultaneous heating/cooling, stuck dampers) |
| Occupancy prediction | Time-series ML | PIR sensors, access events, calendar | HVAC/lighting scheduling, space optimization |
| People counting | YOLOv8 + ByteTrack | CCTV feeds | Real-time occupancy, retail traffic |
| Smoke/fire vision detection | CNN classifier on CCTV | Camera frames | Early fire warning supplement to detectors |
| LPR for parking | OCR + plate detector | Camera at entries | Automated access, billing |
| Anomaly detection on energy | Statistical + Isolation Forest | Submetered loads | Tenant overconsumption alerts, leak detection |
| Water leak detection | Flow rate ML + acoustic | Flow meters, acoustic sensors | Reduce water loss |
| Natural language Copilot | Claude/Gemini with RAG + tool use | Asset DB, telemetry, docs | Faster decision-making for FM teams |
| Alarm correlation & noise reduction | Graph-based clustering | Alarm stream | Reduce alarm fatigue by ~70% |

## 9. IoT Infrastructure

**Communication Protocols**
- BACnet/IP — primary BMS integration
- Modbus TCP / RTU — meters, VFDs, gensets
- MQTT — modern IoT sensors, edge nodes
- LoRaWAN — distributed wireless sensors (occupancy, leak, environmental)
- OPC-UA — selected industrial controllers
- ONVIF / RTSP — CCTV
- Wiegand / OSDP — access readers

**Sensor Categories to Deploy (per building)**
- Smart electricity submeters (per panel, per tenant, per major load)
- BTU meters (chilled water consumption)
- Flow meters (water)
- IAQ sensors (CO₂, PM2.5, TVOC, T, RH) — 1 per ~200 m²
- Occupancy PIR / CO₂-based people counting
- Vibration sensors on critical rotating equipment (chillers, large pumps, lift motors)
- Acoustic leak sensors on water mains
- Door open/close sensors on critical rooms (electrical, server, chiller)

**Edge Strategy**
Each building gets at least one industrial edge gateway running:
- Protocol translation (BACnet/Modbus → MQTT)
- Local rule execution (latency-sensitive alerts)
- CV inference (where cameras are local)
- Store-and-forward buffer for connectivity loss

## 10. Integration Layer

- **ERP/Finance** — post utility costs, maintenance costs, asset depreciation
- **HRIS** — technician availability and shift schedules
- **Tenant billing AR** — submetered utility recharges
- **WhatsApp Business API** — alerts to FM teams, tenant notifications
- **Email/SMS gateways** — notifications
- **PLN portal scraping or API** — tariff and outage data
- **Weather API** (BMKG or OpenWeather) — for load forecasting
- **External access control / visitor systems** — Lenel, HID, Suprema bridges

## 11. Security & Compliance Architecture

- Network segmentation: OT (BMS/IoT) and IT zones with industrial DMZ (Purdue Model)
- Zero-trust architecture for OT access
- Encrypted MQTT (TLS 1.3) and BACnet Secure Connect
- Role-Based Access Control + attribute-based (e.g., building-scoped roles)
- Audit logging of all manual overrides and setpoint changes
- Data residency: all customer data stored in Indonesia (Jakarta or Cibitung DC) per OJK and PDP Law
- SOC 2 alignment and ISO 27001 readiness
- Threat detection on OT traffic (integrate with existing SOC tooling)

## 12. User Roles & Permission Model

| Role | Scope | Typical Permissions |
|---|---|---|
| Portfolio Executive | All buildings, read-only on operational data | KPIs, reports, ESG, financial summaries |
| Building GM | Single building | Full operational control on their building |
| FM Operations Manager | One or more buildings | Work orders, setpoints, alarms |
| HVAC Engineer | Subsystem-scoped | HVAC control, FDD, schedules |
| Electrical Engineer | Subsystem-scoped | Electrical monitoring, generator control |
| Security Manager | Security subsystem | CCTV, access, incidents |
| Technician | Mobile-only, asset-scoped | Work orders assigned to them, QR scan |
| Tenant Admin | Their tenant unit only | Service requests, utility usage |
| Vendor / Contractor | Their work orders only | Assigned WOs |
| Auditor | Read-only across modules | Reports, audit log |
| System Administrator | Full | Users, integrations, system settings |

## 13. Technology Stack Recommendation

**Frontend**
- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Mapbox GL JS v3 (3D twin)
- Three.js (custom 3D building models via Mapbox custom layers)
- Apache ECharts (operational charts)
- D3.js (custom visualizations like Sankey)
- Socket.IO client for real-time
- React Query for data fetching

**Backend**
- Go (Gin or Fiber) for high-throughput ingestion and APIs, or
- Python (FastAPI) for AI/ML services
- Celery / RQ for async tasks (or Go workers with Asynq)

**Data**
- PostgreSQL 16 for operational data
- TimescaleDB for time-series telemetry
- Redis for cache and pub/sub
- MinIO/S3 for object storage
- ClickHouse for analytics queries

**IoT/Edge**
- EMQX or HiveMQ MQTT broker
- Node-RED for low-code flows
- Industrial gateways: Advantech, Moxa, or Siemens IOT2050

**AI/ML**
- Python with PyTorch / scikit-learn / XGBoost / LightGBM
- MLflow for experiment and model registry
- Triton Inference Server or BentoML for serving
- Claude / Gemini API for LLM Copilot

**DevOps**
- Kubernetes (on-prem or hybrid)
- GitLab CI/CD
- Prometheus + Grafana
- Loki for logs

## 14. Phased Rollout

**Phase 0 — Foundation (Month 1–2)**
- Architecture finalization, vendor selection
- Pilot building selected (recommendation: Treasury Tower or One Pacific Place)
- BMS audit and integration feasibility per subsystem

**Phase 1 — Pilot (Month 3–6)**
- Single-building deployment: ingestion, asset registry, energy + HVAC + alarms + work orders + Spatial Twin (single building model)
- AI: energy forecasting, basic anomaly detection
- 30 IoT IAQ sensors, 10 vibration sensors deployed

**Phase 2 — Portfolio Expansion (Month 7–12)**
- Onboard Pacific Place mall, Energy Building, Artha Graha Building
- 3D twin expanded to full SCBD estate view
- Predictive maintenance models in production for chillers
- AI Copilot beta

**Phase 3 — Full Portfolio & ESG (Month 13–18)**
- All AGN properties onboarded
- ESG reporting module live
- Tenant portal and recharge automation
- Mobile app GA

**Phase 4 — Optimization (Month 19–24)**
- RL-based chiller plant optimization in production
- Computer vision rolled out across security
- Vendor SLA scoring and contract optimization

## 15. Key Performance Indicators for the Platform Itself

- IoT data ingestion uptime ≥ 99.9%
- Telemetry latency (sensor → dashboard) < 5 seconds
- Predictive maintenance true positive rate ≥ 80%
- False alarm reduction ≥ 60% vs. baseline BMS
- Portfolio energy savings ≥ 12% by end of Year 2
- Mean Time To Acknowledge alarms < 5 minutes
- Mean Time To Resolve critical work orders reduced 30%
- Tenant complaint resolution time reduced 40%

---

*End of Specification v1.0*
