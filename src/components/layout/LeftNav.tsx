import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { CLUSTERS, findClusterByPath } from '@/config/nav';

export function LeftNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const activeCluster = findClusterByPath(pathname);
  const [expanded, setExpanded] = useState<string | null>(activeCluster?.id ?? 'overview');
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (activeCluster) setExpanded(activeCluster.id);
  }, [activeCluster?.id]);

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
          const isActiveCluster = activeCluster?.id === cluster.id;
          return (
            <div key={cluster.id}>
              <button
                onClick={() => {
                  if (!hovered) {
                    navigate(cluster.path);
                  } else if (isOpen) {
                    navigate(cluster.path);
                  } else {
                    setExpanded(cluster.id);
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
                  color: isOpen || isActiveCluster ? 'var(--co-cyan-400)' : 'var(--co-text-muted)',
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

              {hovered && isOpen && cluster.items.map(item => {
                const itemActive = pathname === item.path || pathname.startsWith(item.path + '/');
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '6px 20px 6px 46px',
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-sm)',
                      color: itemActive ? 'var(--co-cyan-400)' : 'var(--co-text-muted)',
                      background: 'transparent',
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                      borderLeft: itemActive
                        ? '2px solid var(--co-cyan-400)'
                        : '2px solid transparent',
                      marginLeft: -2,
                      transition: 'color 150ms',
                    }}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
