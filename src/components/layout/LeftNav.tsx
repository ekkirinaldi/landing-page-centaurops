import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Building2, Zap, Wrench, Users,
  Brain, Leaf, Settings, ChevronDown, ChevronRight
} from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
}

interface NavCluster {
  id: string;
  icon: React.ReactNode;
  label: string;
  items: NavItem[];
  primaryPath: string;
}

const CLUSTERS: NavCluster[] = [
  {
    id: 'overview', icon: <LayoutDashboard size={16} />, label: 'OVERVIEW', primaryPath: '/command-center',
    items: [
      { label: 'Command Center', path: '/command-center' },
      { label: 'Spatial Twin',   path: '/spatial-twin' },
    ],
  },
  {
    id: 'portfolio', icon: <Building2 size={16} />, label: 'PORTFOLIO', primaryPath: '/portfolio',
    items: [
      { label: 'Buildings',       path: '/portfolio' },
      { label: 'Floors & Spaces', path: '/portfolio' },
      { label: 'Asset Registry',  path: '/portfolio' },
    ],
  },
  {
    id: 'operations', icon: <Zap size={16} />, label: 'OPERATIONS', primaryPath: '/energy',
    items: [
      { label: 'Energy & Utilities', path: '/energy' },
      { label: 'HVAC & Mechanical',  path: '/energy' },
      { label: 'Electrical',         path: '/energy' },
      { label: 'Water & Plumbing',   path: '/energy' },
    ],
  },
  {
    id: 'maintenance', icon: <Wrench size={16} />, label: 'MAINTENANCE', primaryPath: '/work-orders',
    items: [
      { label: 'Work Orders',          path: '/work-orders' },
      { label: 'Preventive Maint.',    path: '/work-orders' },
      { label: 'Inventory & Spares',   path: '/work-orders' },
      { label: 'Vendors & Contracts',  path: '/work-orders' },
    ],
  },
  {
    id: 'tenants', icon: <Users size={16} />, label: 'TENANTS', primaryPath: '/portfolio',
    items: [
      { label: 'Tenant Directory',    path: '/portfolio' },
      { label: 'Service Requests',    path: '/portfolio' },
      { label: 'Utility Recharges',   path: '/portfolio' },
    ],
  },
  {
    id: 'intelligence', icon: <Brain size={16} />, label: 'INTELLIGENCE', primaryPath: '/command-center',
    items: [
      { label: 'AI Copilot',          path: '/command-center' },
      { label: 'Predictive Analytics',path: '/command-center' },
      { label: 'Alarms & Incidents',  path: '/command-center' },
      { label: 'Reports & BI',        path: '/command-center' },
    ],
  },
  {
    id: 'governance', icon: <Leaf size={16} />, label: 'GOVERNANCE', primaryPath: '/command-center',
    items: [
      { label: 'ESG & Sustainability', path: '/command-center' },
      { label: 'Compliance & Audit',   path: '/command-center' },
    ],
  },
  {
    id: 'admin', icon: <Settings size={16} />, label: 'ADMIN', primaryPath: '/command-center',
    items: [
      { label: 'Users & Roles',   path: '/command-center' },
      { label: 'Integrations',    path: '/command-center' },
      { label: 'System Health',   path: '/command-center' },
    ],
  },
];

const ACTIVE_ROUTES = ['/command-center', '/spatial-twin', '/portfolio', '/energy', '/work-orders'];

export function LeftNav() {
  const [expanded, setExpanded] = useState<string | null>('overview');
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: hovered ? 220 : 64,
        flexShrink: 0,
        height: '100%',
        background: 'var(--co-bg-void)',
        borderRight: '1px solid var(--co-border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'width 200ms ease-in-out',
        zIndex: 10,
      }}
    >
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '8px 0' }}>
        {CLUSTERS.map(cluster => {
          const isOpen = expanded === cluster.id;
          return (
            <div key={cluster.id}>
              {/* Cluster header */}
              <button
                onClick={() => {
                  if (!hovered) {
                    navigate(cluster.primaryPath);
                  } else {
                    setExpanded(isOpen ? null : cluster.id);
                  }
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '9px 20px 9px 20px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: isOpen ? 'var(--co-cyan-400)' : 'var(--co-text-muted)',
                  transition: 'color 150ms',
                  whiteSpace: 'nowrap',
                  textAlign: 'left',
                }}
              >
                <span style={{ flexShrink: 0 }}>{cluster.icon}</span>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  letterSpacing: 'var(--tracking-wide)',
                  textTransform: 'uppercase',
                  flex: 1,
                  opacity: hovered ? 1 : 0,
                  transition: 'opacity 150ms',
                }}>
                  {cluster.label}
                </span>
                {hovered && (
                  <span style={{ flexShrink: 0, opacity: 0.5 }}>
                    {isOpen ? <ChevronDown size={10} /> : <ChevronRight size={10} />}
                  </span>
                )}
              </button>

              {/* Sub-items */}
              {hovered && isOpen && cluster.items.map(item => (
                <NavLink
                  key={item.path + item.label}
                  to={item.path}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    padding: '6px 20px 6px 46px',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    color: isActive && ACTIVE_ROUTES.includes(item.path)
                      ? 'var(--co-cyan-400)'
                      : 'var(--co-text-muted)',
                    background: 'transparent',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    borderLeft: isActive && ACTIVE_ROUTES.includes(item.path)
                      ? '2px solid var(--co-cyan-400)'
                      : '2px solid transparent',
                    marginLeft: -2,
                    transition: 'color 150ms',
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
