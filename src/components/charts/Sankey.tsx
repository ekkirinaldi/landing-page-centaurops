import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingSankeyLinks } from '@/hooks/useDriftingChartData';

interface SankeyProps {
  nodes: { name: string }[];
  links: { source: string; target: string; value: number }[];
  height?: number;
  animate?: boolean;
}

export function Sankey({ nodes, links, height = 240, animate = true }: SankeyProps) {
  const driftedLinks = useDriftingSankeyLinks(links, { enabled: animate, jitter: 3 });

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'item' },
    series: [{
      type: 'sankey',
      left: 12, right: 80, top: 12, bottom: 12,
      data: nodes.map(n => ({ name: n.name, itemStyle: { color: '#00D4FF' } })),
      links: driftedLinks,
      nodeAlign: 'left',
      nodeGap: 6,
      lineStyle: { color: 'gradient', curveness: 0.5, opacity: 0.35 },
      label: { color: '#7ABBD0', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      itemStyle: { borderColor: 'rgba(0,212,255,0.4)', borderWidth: 1 },
      emphasis: { focus: 'adjacency' },
    }],
  }), [nodes, driftedLinks, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
