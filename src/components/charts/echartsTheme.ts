export const CENTAUROPS_THEME = {
  color: ['#00D4FF', '#00FF88', '#FF8C00', '#FF4500', '#9B30FF', '#33D8FF', '#006F8A'],
  backgroundColor: 'transparent',
  animation: true,
  animationDuration: 800,
  animationEasing: 'cubicOut',
  textStyle: {
    fontFamily: "'JetBrains Mono', monospace",
    color: '#7ABBD0',
  },
  title: {
    textStyle: { color: '#E0F4FF', fontFamily: "'Chakra Petch', sans-serif" },
    subtextStyle: { color: '#3A5470' },
  },
  line: {
    itemStyle: { borderWidth: 2 },
    lineStyle: { width: 2 },
    symbolSize: 4,
    smooth: true,
  },
  bar: {
    itemStyle: { borderRadius: [2, 2, 0, 0] },
  },
  grid: {
    left: '3%', right: '4%', bottom: '3%', top: '8%', containLabel: true,
  },
  categoryAxis: {
    axisLine: { lineStyle: { color: 'rgba(0,212,255,0.12)' } },
    axisTick: { show: false },
    axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono', monospace", fontSize: 10 },
    splitLine: { show: false },
  },
  valueAxis: {
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono', monospace", fontSize: 10 },
    splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
  },
  tooltip: {
    backgroundColor: '#0A1628',
    borderColor: 'rgba(0,212,255,0.25)',
    borderWidth: 1,
    textStyle: { color: '#E0F4FF', fontFamily: "'JetBrains Mono', monospace", fontSize: 11 },
  },
  legend: {
    textStyle: { color: '#7ABBD0', fontFamily: "'JetBrains Mono', monospace", fontSize: 10 },
  },
};
