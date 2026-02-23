import { useQuery } from '@tanstack/react-query';

import { PERIOD_PRESET_KEYS, type PeriodType } from '@/constants/shared';
import { salesOptions } from '@/services/sales';
import type { GetOrderCountResponseDto } from '@/types/sales';
import { getOrderCountCardCode } from '@/utils/sales/';
import { formatDateForDto } from '@/utils/shared';

interface UseOrderCountProps {
  periodType?: PeriodType<typeof PERIOD_PRESET_KEYS.dayWeekMonth>;
  startDate?: Date;
  endDate?: Date;
}

export const useOrderCount = ({
  periodType,
  startDate,
  endDate,
}: UseOrderCountProps) => {
  const orderCountCardCode = getOrderCountCardCode(periodType);

  const { data, isLoading, isFetching } = useQuery(
    salesOptions.orderCount<GetOrderCountResponseDto>({
      analysisCardCode: orderCountCardCode,
      customPeriod: !periodType,
      from: formatDateForDto(startDate),
      to: formatDateForDto(endDate),
    }),
  );
  if (!data) {
    return {
      isLoading,
      isFetching,
      orderCount: 0,
      differenceOrderCount: 0,
    };
  }

  const { orderCount, differenceOrderCount } = data;
  return {
    isLoading,
    isFetching,
    orderCount,
    differenceOrderCount,
  };
};
