import type { ReactNode } from 'react';
import { Panel } from '@/components/ui/Panel';

interface ChartCardProps {
  title: string;
  code?: string;
  action?: ReactNode;
  glow?: boolean;
  children: ReactNode;
}

export function ChartCard({ title, code, action, glow, children }: ChartCardProps) {
  return (
    <Panel title={title} code={code} action={action} glow={glow}>
      {children}
    </Panel>
  );
}
