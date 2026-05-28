import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingSlices } from '@/hooks/useDriftingChartData';
import { useAnimatedNumber, parseAnimatableValue } from '@/hooks/useAnimatedNumber';

export interface DonutData {
  name: string;
  value: number;
}

interface DonutProps {
  data: DonutData[];
  height?: number;
  innerRatio?: number;
  centerLabel?: string;
  centerValue?: string;
  animate?: boolean;
}

const PALETTE = ['#00D4FF', '#00FF88', '#FF8C00', '#9B30FF', '#FF4500', '#33D8FF', '#006F8A'];

function DonutCenterValue({ value, animate }: { value: string; animate: boolean }) {
  const parsed = parseAnimatableValue(value);
  const { display } = useAnimatedNumber(parsed?.numeric ?? 0, {
    enabled: animate && parsed != null,
    decimals: parsed?.decimals ?? 0,
  });
  const text = parsed && animate
    ? `${parsed.decimals <= 0 ? Math.round(display) : display.toFixed(parsed.decimals)}${parsed.suffix}`
    : value;

  return (
    <span style={{
      display: 'block',
      fontFamily: "'Chakra Petch', sans-serif",
      fontSize: 22,
      fontWeight: 600,
      color: '#E0F4FF',
      lineHeight: 1,
    }}>
      {text}
    </span>
  );
}

export function Donut({
  data, height = 200, innerRatio = 0.6, centerLabel, centerValue, animate = true,
}: DonutProps) {
  const driftedData = useDriftingSlices(data, { enabled: animate, jitter: 2 });

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: {
      orient: 'vertical', right: 4, top: 'middle',
      icon: 'circle', itemWidth: 8, itemHeight: 8,
      textStyle: { color: '#7ABBD0', fontSize: 9, fontFamily: "'JetBrains Mono'" },
    },
    series: [
      {
        type: 'pie',
        radius: [`${innerRatio * 50}%`, '70%'],
        center: ['32%', '50%'],
        avoidLabelOverlap: true,
        itemStyle: { borderColor: '#0A1628', borderWidth: 2 },
        label: { show: false },
        labelLine: { show: false },
        data: driftedData.map((d, i) => ({ ...d, itemStyle: { color: PALETTE[i % PALETTE.length] } })),
      },
    ],
  }), [driftedData, innerRatio, animate]);

  const showCenter = centerLabel || centerValue;

  return (
    <div style={{ position: 'relative', height }}>
      <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />
      {showCenter && (
        <div style={{
          position: 'absolute',
          left: '32%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          pointerEvents: 'none',
          zIndex: 10,
        }}>
          {centerValue && <DonutCenterValue value={centerValue} animate={animate} />}
          {centerLabel && (
            <span style={{
              display: 'block',
              marginTop: 4,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 9,
              color: '#3A5470',
            }}>
              {centerLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
