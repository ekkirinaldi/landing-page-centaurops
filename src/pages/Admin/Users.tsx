import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function AdminUsers() {
  return (
    <TopicScaffold
      title="USERS & ROLES"
      code="RBAC / SSO / ACCESS POLICIES"
      kpis={[
        { label: 'Total Users',  value: '142',           delta: '18 admins',          deltaKind: 'neutral' },
        { label: 'Active Today', value: '94',            delta: '66% of base',        deltaKind: 'good' },
        { label: 'Pending Invites', value: '4',          delta: 'Awaiting SSO',       deltaKind: 'neutral' },
        { label: 'MFA Adoption', value: '96', unit: '%', delta: 'Org policy',         deltaKind: 'good' },
      ]}
      breakdownTitle="USERS BY ROLE"
      breakdown={[
        { label: 'OPERATIONS',     pct: 38, color: 'cyan'  },
        { label: 'MAINTENANCE',    pct: 22, color: 'cyan'  },
        { label: 'EXECUTIVE',      pct: 14, color: 'green' },
        { label: 'TENANT ADMIN',   pct: 16, color: 'green' },
        { label: 'SYSTEM ADMIN',   pct: 10, color: 'amber' },
      ]}
    />
  );
}
