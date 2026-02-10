const computeChartDataWithPercentage = (
  chartData: StackBarItem[],
): StackBarItemWithPercentage[] => {
  const totalValue = chartData.reduce((sum, item) => sum + item.value, 0);

  if (totalValue === 0) {
    return chartData.map((item) => ({
      value: item.value,
      label: item.label,
      percentage: 0,
      color: item.color,
    }));
  }

  const mappedData = chartData.map((item) => ({
    value: item.value,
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

import { useBarSegmentAnimation } from '@/hooks/shared/bar-chart';
import type {
  StackBarItem,
  StackBarItemWithPercentage,
} from '@/types/shared/bar-chart';

import { BarSegment } from './BarSegment';

interface StackBarProps {
  stackBarData: StackBarItem[];
  stackBarMiddleX: number;
  stackBarTopY: number;
  width: number;
  height: number;
  hasAnimation?: boolean;
}

export const StackBar = ({
  stackBarData,
  stackBarMiddleX,
  stackBarTopY,
  width,
  height,
  hasAnimation = true,
}: StackBarProps) => {
  // y 크키 : 아래서 위로 차오르는 애니메이션용
  const { scaleY } = useBarSegmentAnimation(hasAnimation, height);

  const chartDataWithPercentage = computeChartDataWithPercentage(stackBarData);

  const stackBars = chartDataWithPercentage.reduce<{
    percentage: number;
    bars: ReactElement[];
  }>(
    (acc, item, index) => {
      const barY = stackBarTopY + (acc.percentage / 100) * height;
      const barHeight = (item.percentage / 100) * height;

      acc.bars.push(
        <BarSegment
          key={index}
          barMiddleX={stackBarMiddleX}
          barTopY={barY}
          width={width}
          height={barHeight}
          bgColor={item.color}
          hasAnimation={false}
          hasGradient={false}
          radius={index === 0 ? Math.min(barHeight, width) / 3 : 0} // 맨 위 막대만 둥글게
          activeTooltip={true}
          tooltipContentText={`${item.label}, ${item.value}건 (${item.percentage}%)`}
        />,
      );
      acc.percentage += item.percentage;
      return acc;
    },
    { percentage: 0, bars: [] },
  );

  return (
    <g
      style={{
        transformOrigin: `${stackBarMiddleX}px ${stackBarTopY + height}px`, // transform 기준점
        transform: `scaleY(${scaleY})`,
        transition: hasAnimation ? `transform 500ms ease-out` : undefined,
      }}
    >
      {stackBars.bars}
    </g>
  );
};
