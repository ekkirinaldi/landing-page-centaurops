import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { RankedBar } from '@/components/charts/RankedBar';
import { StackedArea } from '@/components/charts/StackedArea';
import { mockTrend, mockMultiSeries } from '@/design-system/data';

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
      charts={(
        <>
          <ChartCard title="ACTIVE USERS" code="DAU · 30D">
            <TrendLine
              series={[{ name: 'Active', data: mockTrend(30, 88, 8, 191), color: '#00D4FF' }]}
              labels={Array.from({ length: 30 }, (_, i) => `D-${29 - i}`)}
              height={200}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="ROLE DISTRIBUTION" code="ALL USERS">
            <Donut
              data={[
                { name: 'OPERATIONS', value: 54 },
                { name: 'MAINTENANCE', value: 31 },
                { name: 'TENANT ADMIN', value: 23 },
                { name: 'EXECUTIVE', value: 20 },
                { name: 'SYS ADMIN', value: 14 },
              ]}
              centerLabel="USERS"
              centerValue="142"
              height={200}
            />
          </ChartCard>
          <ChartCard title="MFA ADOPTION" code="OVERALL %">
            <GaugeChart
              value={96}
              max={100}
              label="MFA COVERED"
              unit="%"
              thresholds={[[0.8, '#FF8C00'], [0.92, '#00D4FF'], [1, '#00FF88']]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="LOGIN GEOGRAPHY" code="SESSIONS · 7D">
            <RankedBar
              items={[
                { label: 'SINGAPORE', value: 62, color: '#00D4FF' },
                { label: 'KUALA LUMPUR', value: 28, color: '#00D4FF' },
                { label: 'JAKARTA', value: 14, color: '#00FF88' },
                { label: 'BANGKOK', value: 9, color: '#00FF88' },
                { label: 'OTHER', value: 4, color: '#FF8C00' },
              ]}
              unit=" sessions"
              height={200}
            />
          </ChartCard>
          <ChartCard title="LOGIN ACTIVITY" code="HOUR × ROLE · 7D">
            {(() => {
              const data = mockMultiSeries(3, 14, 20, 6, 192);
              return (
                <StackedArea
                  series={[
                    { name: 'OPS', data: data[0], color: '#00D4FF' },
                    { name: 'MAINT', data: data[1], color: '#00FF88' },
                    { name: 'ADMIN', data: data[2], color: '#FF8C00' },
                  ]}
                  labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
                  height={200}
                />
              );
            })()}
          </ChartCard>
        </>
      )}
    />
  );
}
