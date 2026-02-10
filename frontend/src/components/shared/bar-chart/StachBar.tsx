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

// const SALES_SOURCE_COLORS = {
//   [SALES_SOURCE.SALE_TYPE.DINE_IN]: 'var(--color-brand-500)',
//   [SALES_SOURCE.SALE_TYPE.DELIVERY]: 'var(--color-grey-500)',
//   [SALES_SOURCE.SALE_TYPE.TAKEOUT]: 'var(--color-brand-50)',
//   [SALES_SOURCE.ORDER_METHOD.POS]: 'var(--color-brand-500)',
//   [SALES_SOURCE.ORDER_METHOD.KIOSK]: 'var(--color-grey-500)',
//   [SALES_SOURCE.ORDER_METHOD.DELIVERY_APP]: 'var(--color-brand-50)',
//   [SALES_SOURCE.PAYMENT_METHOD.CARD]: 'var(--color-brand-500)',
//   [SALES_SOURCE.PAYMENT_METHOD.CASH]: 'var(--color-grey-500)',
//   [SALES_SOURCE.PAYMENT_METHOD.MOBILE]: 'var(--color-brand-200)',
//   [SALES_SOURCE.PAYMENT_METHOD.ETC]: 'var(--color-brand-50)',
// };
interface DoughnutChartItem {
  value: number;
  label: string;
  color?: string;
}
interface DoughtnutChartItemWithPercentage {
  percentage: number;
  label: string;
  color?: string;
}

const computeChartDataWithPercentage = (
  chartData: DoughnutChartItem[],
): DoughtnutChartItemWithPercentage[] => {
  const totalValue = chartData.reduce((sum, item) => sum + item.value, 0);
  if (totalValue === 0) {
    return chartData.map((item) => ({
      label: item.label,
      percentage: 0,
      color: item.color,
    }));
  }
  const mappedData = chartData.map((item) => ({
    label: item.label,
    color: item.color,
    percentage: Math.round((item.value / totalValue) * 100),
  }));

  // 백분율 합이 100이 되도록 조정
  const sumPercentage = mappedData.reduce(
    (sum, item) => sum + item.percentage,
    0,
  );
  if (sumPercentage < 100) {
    const difference = 100 - sumPercentage;
    for (let i = 0; i < difference; i++) {
      mappedData[i].percentage++;
    }
  } else if (sumPercentage > 100) {
    const difference = sumPercentage - 100;
    for (let i = 0; i < difference; i++) {
      if (mappedData[i].percentage > 0) {
        mappedData[i].percentage--;
      }
    }
  }
  return mappedData;
};
import type { ReactElement } from 'react';

import { BarSegment } from './BarSegment';

export const StackBar = ({
  stackBarData,
  x,
  y,
  width,
  height,
}: {
  stackBarData: DoughnutChartItem[];
  x: number;
  y: number;
  width: number;
  height: number;
}) => {
  const chartDataWithPercentage = computeChartDataWithPercentage(stackBarData);

  const stackBars = chartDataWithPercentage.reduce<{
    percentage: number;
    bars: ReactElement[];
  }>(
    (acc, item, index) => {
      const barY = y + (acc.percentage / 100) * height;
      const barHeight = (item.percentage / 100) * height;

      acc.bars.push(
        <BarSegment
          key={index}
          x={x}
          y={barY}
          width={width}
          height={barHeight}
          bgColor={item.color}
          radius={index === 0 ? Math.min(barHeight, width) / 3 : 0} // 맨 위 막대만 둥글게
          activeTooltip={true}
          tooltipContentText={`${item.percentage}%`}
        />,
      );
      acc.percentage += item.percentage;
      return acc;
    },
    { percentage: 0, bars: [] },
  );

  return <g>{stackBars.bars}</g>;
};
