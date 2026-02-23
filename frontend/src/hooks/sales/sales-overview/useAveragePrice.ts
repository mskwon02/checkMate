import { useQuery } from '@tanstack/react-query';

import { PERIOD_PRESET_KEYS, type PeriodType } from '@/constants/shared';
import { salesOptions } from '@/services/sales';
import type { GetAveragePriceResponseDto } from '@/types/sales';
import { getAveragePriceCardCode } from '@/utils/sales/';
import { formatDateForDto } from '@/utils/shared';

interface UseAveragePriceProps {
  periodType?: PeriodType<typeof PERIOD_PRESET_KEYS.dayWeekMonth>;
  startDate?: Date;
  endDate?: Date;
}

export const useAveragePrice = ({
  periodType,
  startDate,
  endDate,
}: UseAveragePriceProps) => {
  const averagePriceCardCode = getAveragePriceCardCode(periodType);

  const { isLoading, isFetching, data } = useQuery(
    salesOptions.averagePrice<GetAveragePriceResponseDto>({
      analysisCardCode: averagePriceCardCode,
      customPeriod: !periodType,
      from: formatDateForDto(startDate),
      to: formatDateForDto(endDate),
    }),
  );
  if (!data) {
    return {
      isLoading,
      isFetching,
      averageOrderAmount: 0,
      differenceAmount: 0,
    };
  }
  const { averageOrderAmount, differenceAmount } = data;

  return {
    isLoading,
    isFetching,
    averageOrderAmount,
    differenceAmount,
  };
};
