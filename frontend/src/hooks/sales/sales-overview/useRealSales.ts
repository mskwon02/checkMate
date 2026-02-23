import { useQuery } from '@tanstack/react-query';

import { PERIOD_PRESET_KEYS, type PeriodType } from '@/constants/shared';
import { salesOptions } from '@/services/sales';
import type { GetRealSalesResponseDto } from '@/types/sales';
import { getRealSalesCardCode } from '@/utils/sales';
import { formatDateForDto } from '@/utils/shared';

interface UseRealSalesProps {
  periodType?: PeriodType<typeof PERIOD_PRESET_KEYS.dayWeekMonth>;
  startDate?: Date;
  endDate?: Date;
}

export const useRealSales = ({
  periodType,
  startDate,
  endDate,
}: UseRealSalesProps) => {
  const realSalesCardCode = getRealSalesCardCode(periodType);

  const { data, isLoading, isFetching } = useQuery(
    salesOptions.realSales<GetRealSalesResponseDto>({
      analysisCardCode: realSalesCardCode,
      customPeriod: !periodType,
      from: formatDateForDto(startDate),
      to: formatDateForDto(endDate),
    }),
  );
  if (!data) {
    return {
      isLoading,
      isFetching,
      netAmount: 0,
      differenceAmount: 0,
    };
  }
  const { netAmount, differenceAmount } = data;

  return {
    isLoading,
    isFetching,
    netAmount,
    differenceAmount,
  };
};
