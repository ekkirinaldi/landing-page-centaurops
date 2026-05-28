import type { ComponentType, ReactNode } from 'react';
import { createElement, lazy } from 'react';
import {
  LayoutDashboard, Building2, Zap, Wrench, Users,
  Brain, Leaf, Sprout, Settings,
} from 'lucide-react';

import CommandCenter from '@/pages/CommandCenter';
const SpatialTwin = lazy(() => import('@/pages/SpatialTwin'));
import Portfolio from '@/pages/Portfolio';
import Energy from '@/pages/Energy';
import WorkOrders from '@/pages/WorkOrders';

import OverviewInsight from '@/pages/Overview';
import PortfolioInsight from '@/pages/Portfolio/Insight';
import OperationsInsight from '@/pages/Operations';
import MaintenanceInsight from '@/pages/Maintenance';
import TenantsInsight from '@/pages/Tenants';
import IntelligenceInsight from '@/pages/Intelligence';
import GovernanceInsight from '@/pages/Governance';
import AdminInsight from '@/pages/Admin';

import OperationsHVAC from '@/pages/Operations/HVAC';
import OperationsElectrical from '@/pages/Operations/Electrical';
import OperationsWater from '@/pages/Operations/WaterPlumbing';
import OperationsSpaceReader from '@/pages/Operations/SpaceReader';

import MaintenancePreventive from '@/pages/Maintenance/Preventive';
import MaintenanceInventory from '@/pages/Maintenance/Inventory';
import MaintenanceVendors from '@/pages/Maintenance/Vendors';

import PortfolioFloors from '@/pages/Portfolio/Floors';
import PortfolioAssets from '@/pages/Portfolio/Assets';

import TenantsDirectory from '@/pages/Tenants/Directory';
import TenantsServiceRequests from '@/pages/Tenants/ServiceRequests';
import TenantsUtilityRecharges from '@/pages/Tenants/UtilityRecharges';

import IntelligenceCopilot from '@/pages/Intelligence/Copilot';
import IntelligencePredictive from '@/pages/Intelligence/Predictive';
import IntelligenceAlarms from '@/pages/Intelligence/Alarms';
import IntelligenceReports from '@/pages/Intelligence/Reports';
const IntelligenceVideoAnalytic = lazy(() => import('@/pages/Intelligence/VideoAnalytic'));

import GovernanceESG from '@/pages/Governance/ESG';
import GovernanceCompliance from '@/pages/Governance/Compliance';

import AdminUsers from '@/pages/Admin/Users';
import AdminIntegrations from '@/pages/Admin/Integrations';
import AdminSystemHealth from '@/pages/Admin/SystemHealth';

import AgribisnisInsight from '@/pages/Agribisnis';
const AgribisnisAtlas = lazy(() => import('@/pages/Agribisnis/Atlas'));
import AgribisnisPlantations from '@/pages/Agribisnis/Plantations';
import AgribisnisMills from '@/pages/Agribisnis/Mills';
import AgribisnisYield from '@/pages/Agribisnis/Yield';
import AgribisnisSustainability from '@/pages/Agribisnis/Sustainability';

export interface NavItem {
  label: string;
  slug: string;
  path: string;
  component: ComponentType;
}

export interface NavCluster {
  id: string;
  label: string;
  icon: ReactNode;
  path: string;
  insight: ComponentType;
  items: NavItem[];
}

export const CLUSTERS: NavCluster[] = [
  {
    id: 'overview',
    label: 'OVERVIEW',
    icon: createElement(LayoutDashboard, { size: 16 }),
    path: '/overview',
    insight: OverviewInsight,
    items: [
      { label: 'Command Center', slug: 'command-center', path: '/overview/command-center', component: CommandCenter },
      { label: 'Spatial Twin',   slug: 'spatial-twin',   path: '/overview/spatial-twin',   component: SpatialTwin },
    ],
  },
  {
    id: 'portfolio',
    label: 'PORTFOLIO',
    icon: createElement(Building2, { size: 16 }),
    path: '/portfolio',
    insight: PortfolioInsight,
    items: [
      { label: 'Buildings',       slug: 'buildings', path: '/portfolio/buildings', component: Portfolio },
      { label: 'Floors & Spaces', slug: 'floors',    path: '/portfolio/floors',    component: PortfolioFloors },
      { label: 'Asset Registry',  slug: 'assets',    path: '/portfolio/assets',    component: PortfolioAssets },
    ],
  },
  {
    id: 'operations',
    label: 'OPERATIONS',
    icon: createElement(Zap, { size: 16 }),
    path: '/operations',
    insight: OperationsInsight,
    items: [
      { label: 'Energy & Utilities', slug: 'energy',       path: '/operations/energy',       component: Energy },
      { label: 'HVAC & Mechanical',  slug: 'hvac',         path: '/operations/hvac',         component: OperationsHVAC },
      { label: 'Electrical',         slug: 'electrical',   path: '/operations/electrical',   component: OperationsElectrical },
      { label: 'Water & Plumbing',   slug: 'water',        path: '/operations/water',        component: OperationsWater },
      { label: 'Space Reader',       slug: 'space-reader', path: '/operations/space-reader', component: OperationsSpaceReader },
    ],
  },
  {
    id: 'maintenance',
    label: 'MAINTENANCE',
    icon: createElement(Wrench, { size: 16 }),
    path: '/maintenance',
    insight: MaintenanceInsight,
    items: [
      { label: 'Work Orders',         slug: 'work-orders', path: '/maintenance/work-orders', component: WorkOrders },
      { label: 'Preventive Maint.',   slug: 'preventive',  path: '/maintenance/preventive',  component: MaintenancePreventive },
      { label: 'Inventory & Spares',  slug: 'inventory',   path: '/maintenance/inventory',   component: MaintenanceInventory },
      { label: 'Vendors & Contracts', slug: 'vendors',     path: '/maintenance/vendors',     component: MaintenanceVendors },
    ],
  },
  {
    id: 'tenants',
    label: 'TENANTS',
    icon: createElement(Users, { size: 16 }),
    path: '/tenants',
    insight: TenantsInsight,
    items: [
      { label: 'Tenant Directory',  slug: 'directory',         path: '/tenants/directory',         component: TenantsDirectory },
      { label: 'Service Requests',  slug: 'service-requests',  path: '/tenants/service-requests',  component: TenantsServiceRequests },
      { label: 'Utility Recharges', slug: 'utility-recharges', path: '/tenants/utility-recharges', component: TenantsUtilityRecharges },
    ],
  },
  {
    id: 'intelligence',
    label: 'INTELLIGENCE',
    icon: createElement(Brain, { size: 16 }),
    path: '/intelligence',
    insight: IntelligenceInsight,
    items: [
      { label: 'AI Copilot',           slug: 'copilot',    path: '/intelligence/copilot',    component: IntelligenceCopilot },
      { label: 'Predictive Analytics', slug: 'predictive', path: '/intelligence/predictive', component: IntelligencePredictive },
      { label: 'Alarms & Incidents',   slug: 'alarms',     path: '/intelligence/alarms',     component: IntelligenceAlarms },
      { label: 'Reports & BI',         slug: 'reports',        path: '/intelligence/reports',        component: IntelligenceReports },
      { label: 'Video Analytic',       slug: 'video-analytic', path: '/intelligence/video-analytic', component: IntelligenceVideoAnalytic },
    ],
  },
  {
    id: 'governance',
    label: 'GOVERNANCE',
    icon: createElement(Leaf, { size: 16 }),
    path: '/governance',
    insight: GovernanceInsight,
    items: [
      { label: 'ESG & Sustainability', slug: 'esg',        path: '/governance/esg',        component: GovernanceESG },
      { label: 'Compliance & Audit',   slug: 'compliance', path: '/governance/compliance', component: GovernanceCompliance },
    ],
  },
  {
    id: 'agribisnis',
    label: 'AGRIBISNIS',
    icon: createElement(Sprout, { size: 16 }),
    path: '/agribisnis',
    insight: AgribisnisInsight,
    items: [
      { label: 'Atlas',              slug: 'atlas',          path: '/agribisnis/atlas',          component: AgribisnisAtlas },
      { label: 'Plantations',        slug: 'plantations',    path: '/agribisnis/plantations',    component: AgribisnisPlantations },
      { label: 'Mills & Processing', slug: 'mills',          path: '/agribisnis/mills',          component: AgribisnisMills },
      { label: 'Production & Yield', slug: 'yield',          path: '/agribisnis/yield',          component: AgribisnisYield },
      { label: 'ESG & Sustainability', slug: 'sustainability', path: '/agribisnis/sustainability', component: AgribisnisSustainability },
    ],
  },
  {
    id: 'admin',
    label: 'ADMIN',
    icon: createElement(Settings, { size: 16 }),
    path: '/admin',
    insight: AdminInsight,
    items: [
      { label: 'Users & Roles', slug: 'users',         path: '/admin/users',         component: AdminUsers },
      { label: 'Integrations',  slug: 'integrations',  path: '/admin/integrations',  component: AdminIntegrations },
      { label: 'System Health', slug: 'system-health', path: '/admin/system-health', component: AdminSystemHealth },
    ],
  },
];

export function findClusterByPath(pathname: string): NavCluster | undefined {
  return CLUSTERS.find(c => pathname === c.path || pathname.startsWith(c.path + '/'));
}

export function findClusterById(id: string): NavCluster | undefined {
  return CLUSTERS.find(c => c.id === id);
}
