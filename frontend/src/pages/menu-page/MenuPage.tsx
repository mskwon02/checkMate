import { BarChart } from '@/components/shared/bar-chart';
import { StackBar } from '@/components/shared/bar-chart/StachBar';
import { WEEKLY_DATA } from '@/constants/shared';

export const SALES_SOURCE = {
  SALE_TYPE: {
    // 홀, 배달, 포장
    DINE_IN: '홀',
    DELIVERY: '배달',
    TAKEOUT: '포장',
  },
  ORDER_METHOD: {
    POS: 'POS',
    KIOSK: '키오스크',
    DELIVERY_APP: '배달앱',
  },
  PAYMENT_METHOD: {
    CARD: '카드',
    CASH: '현금',
    MOBILE: '간편결제',
    ETC: '기타',
  },
} as const;

const SALES_SOURCE_COLORS = {
  [SALES_SOURCE.SALE_TYPE.DINE_IN]: 'var(--color-brand-500)',
  [SALES_SOURCE.SALE_TYPE.DELIVERY]: 'var(--color-grey-500)',
  [SALES_SOURCE.SALE_TYPE.TAKEOUT]: 'var(--color-brand-50)',
  [SALES_SOURCE.ORDER_METHOD.POS]: 'var(--color-brand-500)',
  [SALES_SOURCE.ORDER_METHOD.KIOSK]: 'var(--color-grey-500)',
  [SALES_SOURCE.ORDER_METHOD.DELIVERY_APP]: 'var(--color-brand-50)',
  [SALES_SOURCE.PAYMENT_METHOD.CARD]: 'var(--color-brand-500)',
  [SALES_SOURCE.PAYMENT_METHOD.CASH]: 'var(--color-grey-500)',
  [SALES_SOURCE.PAYMENT_METHOD.MOBILE]: 'var(--color-brand-200)',
  [SALES_SOURCE.PAYMENT_METHOD.ETC]: 'var(--color-brand-50)',
};
interface DoughnutChartItem {
  value: number;
  label: string;
  color?: string;
}

const BASE_SEGMENTS: DoughnutChartItem[] = [
  {
    label: '배달',
    value: 237,
    color: SALES_SOURCE_COLORS[SALES_SOURCE.SALE_TYPE.DELIVERY],
  },
  {
    label: '홀',
    value: 256,
    color: SALES_SOURCE_COLORS[SALES_SOURCE.SALE_TYPE.DINE_IN],
  },
  {
    label: '포장',
    value: 753,
    color: SALES_SOURCE_COLORS[SALES_SOURCE.SALE_TYPE.TAKEOUT],
  },
];
export const MenuPage = () => {
  return (
    <div>
      <BarChart
        viewBoxWidth={1060}
        viewBoxHeight={500}
        yGuideLineCount={5}
        barChartSeries={WEEKLY_DATA}
        hasGradient={true}
        showXGuideLine={true}
        hasXAxis={true}
        chartTitle="Menu Page Bar Chart"
        activeTooltip={true}
        chartDescription="This is a bar chart showing weekly data on the menu page."
      />
      <svg width={500} height={200}>
        <StackBar
          stackBarData={BASE_SEGMENTS}
          stackBarMiddleX={50}
          stackBarTopY={20}
          width={50}
          height={50}
        />
      </svg>
    </div>
  );
};
