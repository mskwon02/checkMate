import type { ReactElement } from 'react';

import { BarSegment } from './BarSegment';

export interface StackBarChartItem {
  value: number;
  label: string;
  color?: string;
}
export interface StackBarChartItemWithPercentage {
  percentage: number;
  label: string;
  color?: string;
}

const computeChartDataWithPercentage = (
  chartData: StackBarChartItem[],
): StackBarChartItemWithPercentage[] => {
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

export const StackBar = ({
  x,
  y,
  width,
  height,
  stackData,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  stackData: StackBarChartItem[];
}) => {
  // 데이터 %로 변환
  const stackDataPercentage = computeChartDataWithPercentage(stackData);

  const stackBars = stackDataPercentage.reduce<{
    percentage: number;
    bars: ReactElement[];
  }>(
    (acc, item, index) => {
      acc.bars.push(
        <BarSegment
          key={index}
          x={x}
          y={y - (acc.percentage / 100) * height}
          width={width}
          height={(item.percentage / 100) * height}
          bgColor={item.color}
        />,
      );
      acc.percentage += item.percentage;
      return acc;
    },
    { percentage: 0, bars: [] },
  );
  return <g>{stackBars.bars}</g>;
};
