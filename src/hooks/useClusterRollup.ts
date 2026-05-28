import { useMemo } from 'react';
import { usePortfolioData } from './usePortfolioData';
import { usePlantationData } from './usePlantationData';

export interface ClusterKPI {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  deltaKind?: 'good' | 'bad' | 'neutral';
}

export interface ClusterTopicStat {
  slug: string;
  primary: string;
  secondary: string;
  status: 'ok' | 'warn' | 'alert' | 'info';
}

export interface ClusterRollup {
  kpis: ClusterKPI[];
  topics: Partial<Record<string, ClusterTopicStat>>;
  headline: string;
}

const num = (n: number) => n.toLocaleString();

export function useClusterRollup(clusterId: string): ClusterRollup {
  const { buildings, kpis, workOrders, agentFeed, alertTicker } = usePortfolioData();
  const { plantations, kpis: agriKpis } = usePlantationData();

  return useMemo<ClusterRollup>(() => {
    switch (clusterId) {
      case 'overview': {
        const alerts = kpis.alerts;
        return {
          headline: 'Portfolio-wide situational picture',
          kpis: [
            { label: 'Buildings Online', value: String(buildings.length), unit: 'sites', delta: 'All connected', deltaKind: 'good' },
            { label: 'Occupancy', value: String(kpis.occPct), unit: '%', delta: 'Live blended', deltaKind: 'neutral' },
            { label: 'Active Alerts', value: String(alerts), delta: alerts > 5 ? 'Above threshold' : 'Normal', deltaKind: alerts > 5 ? 'bad' : 'good' },
            { label: 'Agent Actions', value: String(agentFeed.length), delta: 'Last 15 min', deltaKind: 'neutral' },
          ],
          topics: {
            'command-center': { slug: 'command-center', primary: `${alerts} alerts`, secondary: 'Executive view', status: alerts > 5 ? 'warn' : 'ok' },
            'spatial-twin':   { slug: 'spatial-twin',   primary: `${buildings.length} markers`, secondary: 'Map ready', status: 'info' },
          },
        };
      }
      case 'portfolio': {
        const office = buildings.filter(b => b.type === 'OFFICE').length;
        const retail = buildings.filter(b => b.type === 'RETAIL').length;
        const hotel  = buildings.filter(b => b.type === 'HOTEL').length;
        return {
          headline: 'Building, floor, and asset inventory',
          kpis: [
            { label: 'Buildings', value: String(buildings.length), delta: `${office} OFC / ${retail} RTL / ${hotel} HTL`, deltaKind: 'neutral' },
            { label: 'Gross Area', value: num(kpis.grossArea), unit: 'm²', delta: 'Total leasable', deltaKind: 'neutral' },
            { label: 'Tenants', value: String(kpis.tenants), delta: `${kpis.expSoon} exp ≤30d`, deltaKind: kpis.expSoon > 0 ? 'bad' : 'good' },
            { label: 'Occupancy', value: String(kpis.occPct), unit: '%', delta: 'Portfolio avg', deltaKind: 'neutral' },
          ],
          topics: {
            buildings: { slug: 'buildings', primary: `${buildings.length} active`, secondary: 'Live grid + cards', status: 'ok' },
            floors:    { slug: 'floors',    primary: `${buildings.reduce((s, b) => s + b.floors, 0)} floors`, secondary: 'Per-building stack', status: 'info' },
            assets:    { slug: 'assets',    primary: '342 assets', secondary: 'Registry coverage 94%', status: 'ok' },
          },
        };
      }
      case 'operations': {
        const hvacAlerts = buildings.reduce((s, b) => s + (b.floorAlerts?.filter(a => a.kind === 'hvac').length ?? 0), 0);
        const dailyMWh = parseFloat(kpis.energyMWh);
        return {
          headline: 'Energy, mechanical, electrical, and plumbing systems',
          kpis: [
            { label: 'Current Load', value: (kpis.energyKW / 1000).toFixed(1), unit: 'MW', delta: `${num(kpis.energyKW)} kW now`, deltaKind: 'neutral' },
            { label: 'Daily Consumption', value: String(dailyMWh), unit: 'MWh', delta: '24h estimate', deltaKind: 'neutral' },
            { label: 'Water Usage', value: num(kpis.water), unit: 'kL/h', delta: 'Across portfolio', deltaKind: 'neutral' },
            { label: 'HVAC Alerts', value: String(hvacAlerts), delta: hvacAlerts > 0 ? 'Requires review' : 'Nominal', deltaKind: hvacAlerts > 0 ? 'bad' : 'good' },
          ],
          topics: {
            energy:     { slug: 'energy',     primary: `${(kpis.energyKW / 1000).toFixed(1)} MW`, secondary: 'Demand profile + breakdown', status: 'ok' },
            hvac:       { slug: 'hvac',       primary: `${hvacAlerts} alerts`, secondary: 'Chillers, AHUs, FCUs', status: hvacAlerts > 0 ? 'warn' : 'ok' },
            electrical: { slug: 'electrical', primary: '14 panels', secondary: 'MSB + sub-distribution', status: 'ok' },
            water:      { slug: 'water',      primary: `${num(kpis.water)} kL/h`, secondary: 'Domestic + cooling tower', status: 'ok' },
          },
        };
      }
      case 'maintenance': {
        const open = workOrders.filter(w => w.stat !== 'CLOSED').length;
        const overdue = workOrders.filter(w => w.stat === 'OVERDUE').length;
        const p1 = workOrders.filter(w => w.pri === 'P1').length;
        return {
          headline: 'CMMS, PM scheduling, inventory, and vendor SLAs',
          kpis: [
            { label: 'Open Work Orders', value: String(open), delta: `${p1} P1 critical`, deltaKind: p1 > 0 ? 'bad' : 'good' },
            { label: 'Overdue', value: String(overdue), delta: overdue > 0 ? 'Escalation needed' : 'On track', deltaKind: overdue > 0 ? 'bad' : 'good' },
            { label: 'PM Compliance', value: '92', unit: '%', delta: 'Last 30d', deltaKind: 'good' },
            { label: 'Vendor SLA', value: '88', unit: '%', delta: '1 vendor at risk', deltaKind: 'neutral' },
          ],
          topics: {
            'work-orders': { slug: 'work-orders', primary: `${open} open`, secondary: 'Live CMMS queue', status: overdue > 0 ? 'warn' : 'ok' },
            preventive:    { slug: 'preventive',  primary: '92% on-time', secondary: 'Scheduled PM tasks', status: 'ok' },
            inventory:     { slug: 'inventory',   primary: '4 low-stock', secondary: 'Spares & consumables', status: 'warn' },
            vendors:       { slug: 'vendors',     primary: '12 active', secondary: 'Contracts & SLAs', status: 'ok' },
          },
        };
      }
      case 'tenants': {
        return {
          headline: 'Tenant experience, service desk, utility recharges',
          kpis: [
            { label: 'Active Tenants', value: String(kpis.tenants), delta: 'Across portfolio', deltaKind: 'neutral' },
            { label: 'Service Requests', value: '23', delta: '8 open today', deltaKind: 'neutral' },
            { label: 'CSAT', value: '4.6', unit: '/ 5', delta: 'Last 30d', deltaKind: 'good' },
            { label: 'Lease Renewals', value: String(kpis.expSoon), delta: 'Expiring ≤30d', deltaKind: kpis.expSoon > 0 ? 'bad' : 'good' },
          ],
          topics: {
            directory:           { slug: 'directory',          primary: `${kpis.tenants} tenants`, secondary: 'Roster + contracts', status: 'ok' },
            'service-requests':  { slug: 'service-requests',   primary: '23 active', secondary: '8 awaiting triage', status: 'warn' },
            'utility-recharges': { slug: 'utility-recharges',  primary: '142M IDR', secondary: 'Current cycle', status: 'info' },
          },
        };
      }
      case 'intelligence': {
        const sevAlerts = alertTicker.filter(a => a.sev === 'alert').length;
        return {
          headline: 'AI copilot, predictive analytics, alarms, BI reports',
          kpis: [
            { label: 'Agent Actions', value: String(agentFeed.length), delta: 'Last 15 min', deltaKind: 'neutral' },
            { label: 'Open Alarms', value: String(alertTicker.length), delta: `${sevAlerts} critical`, deltaKind: sevAlerts > 0 ? 'bad' : 'good' },
            { label: 'Model Accuracy', value: '94', unit: '%', delta: 'Energy forecast', deltaKind: 'good' },
            { label: 'Reports Ready', value: '7', delta: 'Awaiting review', deltaKind: 'neutral' },
          ],
          topics: {
            copilot:    { slug: 'copilot',    primary: `${agentFeed.length} actions`, secondary: 'Conversational ops', status: 'ok' },
            predictive: { slug: 'predictive', primary: '94% accuracy', secondary: 'Load + occupancy', status: 'ok' },
            alarms:     { slug: 'alarms',     primary: `${alertTicker.length} open`, secondary: 'Across all systems', status: sevAlerts > 0 ? 'alert' : 'ok' },
            reports:    { slug: 'reports',    primary: '7 ready', secondary: 'Scheduled + ad-hoc', status: 'info' },
          },
        };
      }
      case 'governance': {
        return {
          headline: 'ESG, sustainability targets, compliance, audit trails',
          kpis: [
            { label: 'ESG Score', value: String(kpis.esg), delta: 'GRESB methodology', deltaKind: 'good' },
            { label: 'CO₂ Intensity', value: (parseFloat(kpis.energyMWh) * 0.709).toFixed(1), unit: 'tCO₂', delta: 'Day estimate', deltaKind: 'neutral' },
            { label: 'Compliance', value: '98', unit: '%', delta: 'All cert. current', deltaKind: 'good' },
            { label: 'Open Findings', value: '3', delta: 'Audit cycle FY26', deltaKind: 'neutral' },
          ],
          topics: {
            esg:        { slug: 'esg',        primary: `Score ${kpis.esg}`, secondary: 'Energy, water, waste', status: 'ok' },
            compliance: { slug: 'compliance', primary: '98% current', secondary: 'BOMA, LEED, ISO 41001', status: 'ok' },
          },
        };
      }
      case 'agribisnis': {
        const palmSites = plantations.filter(p => p.commodity === 'PALM').length;
        const sugarSites = plantations.filter(p => p.commodity === 'SUGAR').length;
        const teaSites = plantations.filter(p => p.commodity === 'TEA').length;
        const livestockSites = plantations.filter(p => p.commodity === 'LIVESTOCK').length;
        const alertsHigh = agriKpis.totalAlerts > 5;
        return {
          headline: 'Artha Graha agriculture — palm, sugar, tea, livestock',
          kpis: [
            { label: 'Total Area',   value: num(Math.round(agriKpis.totalHa / 1000)), unit: 'kHa', delta: `${agriKpis.sites} sites`, deltaKind: 'neutral' },
            { label: 'Mills Active', value: String(agriKpis.mills),                                delta: 'Processing units',         deltaKind: 'good' },
            { label: 'CPO Output',   value: num(agriKpis.cpoTpd),                    unit: 't/day', delta: 'Palm oil refineries',      deltaKind: 'neutral' },
            { label: 'Avg ESG',      value: String(agriKpis.avgEsg),                               delta: agriKpis.avgEsg >= 75 ? 'Above target' : 'Below target', deltaKind: agriKpis.avgEsg >= 75 ? 'good' : 'bad' },
          ],
          topics: {
            atlas:          { slug: 'atlas',          primary: `${agriKpis.sites} markers`,        secondary: 'Indonesia-wide map',   status: 'info' },
            plantations:    { slug: 'plantations',    primary: `${palmSites + sugarSites + teaSites + livestockSites} estates`, secondary: 'Card grid + filters', status: 'ok' },
            mills:          { slug: 'mills',          primary: `${agriKpis.mills} mills`,          secondary: 'CPO · sugar · tea',    status: 'ok' },
            yield:          { slug: 'yield',          primary: `${num(agriKpis.totalThroughput)} tph`, secondary: 'Live throughput',  status: alertsHigh ? 'warn' : 'ok' },
            sustainability: { slug: 'sustainability', primary: `ESG ${agriKpis.avgEsg}`,           secondary: 'ISPO · RSPO · NDPE',   status: agriKpis.avgEsg >= 75 ? 'ok' : 'warn' },
          },
        };
      }
      case 'admin': {
        return {
          headline: 'Users, integrations, system health',
          kpis: [
            { label: 'Active Users', value: '142', delta: '18 admins', deltaKind: 'neutral' },
            { label: 'Integrations', value: '11', delta: 'All healthy', deltaKind: 'good' },
            { label: 'API Uptime', value: '99.98', unit: '%', delta: 'Last 30d', deltaKind: 'good' },
            { label: 'Storage', value: '64', unit: '%', delta: 'Time-series DB', deltaKind: 'neutral' },
          ],
          topics: {
            users:           { slug: 'users',          primary: '142 users', secondary: 'RBAC + SSO', status: 'ok' },
            integrations:    { slug: 'integrations',   primary: '11 connectors', secondary: 'BMS, IoT, ERP', status: 'ok' },
            'system-health': { slug: 'system-health',  primary: '99.98%', secondary: 'All services nominal', status: 'ok' },
          },
        };
      }
      default:
        return { headline: '', kpis: [], topics: {} };
    }
  }, [clusterId, buildings, kpis, workOrders, agentFeed, alertTicker, plantations, agriKpis]);
}
