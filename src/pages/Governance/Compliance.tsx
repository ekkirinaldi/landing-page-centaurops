import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function GovernanceCompliance() {
  return (
    <TopicScaffold
      title="COMPLIANCE & AUDIT"
      code="CERTIFICATIONS / FINDINGS / AUDIT TRAIL"
      kpis={[
        { label: 'Cert. Current', value: '98', unit: '%', delta: 'All major frameworks', deltaKind: 'good' },
        { label: 'Open Findings', value: '3',             delta: 'Audit cycle FY26',     deltaKind: 'neutral' },
        { label: 'Next Audit',    value: '38', unit: 'd', delta: 'ISO 41001 surveillance', deltaKind: 'neutral' },
        { label: 'Policies',      value: '24',            delta: '2 in review',           deltaKind: 'neutral' },
      ]}
      breakdownTitle="CERTIFICATIONS COVERAGE"
      breakdown={[
        { label: 'BOMA 360',     pct: 100, color: 'green' },
        { label: 'LEED PLATINUM', pct: 82, color: 'green' },
        { label: 'ISO 41001',    pct: 95, color: 'green' },
        { label: 'ISO 50001',    pct: 78, color: 'cyan'  },
        { label: 'WELL CERT.',   pct: 64, color: 'amber' },
      ]}
    />
  );
}
