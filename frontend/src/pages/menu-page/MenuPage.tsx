import { BarChart } from '@/components/shared/bar-chart/BarChart';

const TIME_DATA = [
  { amount: '00:00', unit: '' },
  { amount: '02:00', unit: '' },
  { amount: '04:00', unit: '' },
  { amount: '06:00', unit: '' },
  { amount: '08:00', unit: '' },
  { amount: '10:00', unit: '' },
  { amount: '12:00', unit: '' },
  { amount: '14:00', unit: '' },
  { amount: '16:00', unit: '' },
  { amount: '18:00', unit: '' },
  { amount: '20:00', unit: '' },
  { amount: '22:00', unit: '' },
];
const SECONDARY_SERIES_MOCK = {
  color: 'var(--color-grey-400)',
  data: {
    mainX: TIME_DATA,
    mainY: [
      { amount: 18, unit: '건' },
      { amount: 32, unit: '건' },
      { amount: 14, unit: '건' },
      { amount: 41, unit: '건' },
      { amount: 37, unit: '건' },
      { amount: 46, unit: '건' },
      { amount: 53, unit: '건' },
      { amount: 49, unit: '건' },
      { amount: 43, unit: '건' },
      { amount: 39, unit: '건' },
      { amount: 25, unit: '건' },
      { amount: 12, unit: '건' },
    ],
    subX: TIME_DATA,
    subY: [
      { amount: '21.4', unit: '만' },
      { amount: 36.8, unit: '만' },
      { amount: 16.2, unit: '만' },
      { amount: 47.1, unit: '만' },
      { amount: 42.5, unit: '만' },
      { amount: 52.9, unit: '만' },
      { amount: 61.0, unit: '만' },
      { amount: 56.4, unit: '만' },
      { amount: 49.5, unit: '만' },
      { amount: 44.9, unit: '만' },
      { amount: 28.7, unit: '만' },
      { amount: 13.8, unit: '만' },
    ],
  },
};

export const MenuPage = () => {
  return (
    <div>
      <BarChart
        viewBoxWidth={1000}
        viewBoxHeight={156}
        hasXAxis={true}
        hasGradient={false}
        showXGuideLine={false}
        showYGuideLine={false}
        yGuideLineCount={4}
        primarySeries={SECONDARY_SERIES_MOCK}
        activeTooltip={false}
        tooltipContent={(mainY, subY) => `${mainY} (${subY})`}
        chartTitle="일별 매출 꺾은선 차트"
        chartDescription="일별 매출 꺾은선 차트 설명"
      />
    </div>
  );
};
