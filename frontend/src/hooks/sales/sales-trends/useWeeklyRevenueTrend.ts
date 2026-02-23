import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { SALES_METRIC, SALES_TREND_DETAIL } from '@/constants/sales';
import {
  type PERIOD_PRESET_KEYS,
  PERIOD_PRESETS,
  type PeriodType,
} from '@/constants/shared';
import { salesOptions } from '@/services/sales';
import type { GetSalesTrendResponseDto } from '@/types/sales';
import { getWeeklyRevenueTrendCardCode } from '@/utils/sales';
import {
  createChartData,
  formatDateForDto,
  formatNumberInTenThousands,
} from '@/utils/shared';

interface UseWeeklyRevenueTrendProps {
  periodType?: PeriodType<typeof PERIOD_PRESET_KEYS.recentWeeks8_12>;
  startDate?: Date;
  endDate?: Date;
}

export const useWeeklyRevenueTrend = ({
  periodType,
  startDate,
  endDate,
}: UseWeeklyRevenueTrendProps) => {
  const { MAIN_Y_UNIT, SUB_Y_UNIT, X_UNIT, CHART_COLOR } = SALES_TREND_DETAIL;
  const weeklyRevenueTrendCardCode = getWeeklyRevenueTrendCardCode(periodType);
  const weeklyRevenueTrendLabel =
    SALES_METRIC.SALES_TREND.WEEKLY_SALES_TREND.label;

  const { data, isLoading, isFetching } = useQuery({
    placeholderData: keepPreviousData,
    ...salesOptions.weeklyRevenueTrend<GetSalesTrendResponseDto>({
      analysisCardCode: weeklyRevenueTrendCardCode,
      customPeriod: !periodType,
      from: formatDateForDto(startDate),
      to: formatDateForDto(endDate),
    }),
  });

  if (!data) {
    return {
      isLoading,
      isFetching,
      weeklyRevenueTrendData: {
        data: {
          mainX: [],
          mainY: [],
          subX: [],
          subY: [],
        },
        color: CHART_COLOR,
      },
      weeklyRevenueTrendLabel,
    };
  }

  const weeklyRevenueTrendData = {
    data: {
      mainX: createChartData(
        data.items,
        (item) =>
          periodType === PERIOD_PRESETS.recentWeeks8_12.recent12Weeks
            ? item.label.replaceAll('월 ', '.').replaceAll('일', '')
            : item.label,
        X_UNIT,
      ),
      mainY: createChartData(data.items, (item) => item.netAmount, MAIN_Y_UNIT),
      subX: createChartData(data.items, (item) => item.label, ''),
      subY: createChartData(data.items, (item) => item.orderCount, SUB_Y_UNIT),
    },
    color: CHART_COLOR,
  };

  const weeklyRevenueTrendTooltipContent = (
    mainY: string,
    mainYUnit: string,
    subY: string,
    subYUnit: string,
  ) => {
    return `${formatNumberInTenThousands(Number(mainY))}${mainYUnit}/${subY}${subYUnit}`;
  };

  return {
    weeklyRevenueTrendData,
    weeklyRevenueTrendLabel,
    weeklyRevenueTrendTooltipContent,
  };
};
