import { useQuery } from '@tanstack/react-query';

import { PERIOD_PRESET_KEYS, type PeriodType } from '@/constants/shared';
import { salesOptions } from '@/services/sales';
import type { GetDiscountAndCancellationResponseDto } from '@/types/sales';
import { getDiscountAndCancellationCardCode } from '@/utils/sales/';
import { formatDateForDto } from '@/utils/shared';

interface UseDiscountAndCancellationProps {
  periodType?: PeriodType<typeof PERIOD_PRESET_KEYS.dayWeekMonth>;
  startDate?: Date;
  endDate?: Date;
}

export const useDiscountAndCancellation = ({
  periodType,
  startDate,
  endDate,
}: UseDiscountAndCancellationProps) => {
  const discountAndCancellationCardCode =
    getDiscountAndCancellationCardCode(periodType);

  const { data, isLoading, isFetching } = useQuery(
    salesOptions.discountAndCancellation<GetDiscountAndCancellationResponseDto>(
      {
        analysisCardCode: discountAndCancellationCardCode,
        customPeriod: !periodType,
        from: formatDateForDto(startDate),
        to: formatDateForDto(endDate),
      },
    ),
  );
  if (!data) {
    return {
      isLoading,
      isFetching,
      discountAmount: 0,
      canceledAmount: 0,
      discountCount: 0,
      cancelCount: 0,
    };
  }
  const { discountAmount, canceledAmount, discountCount, cancelCount } = data;
  return {
    isLoading,
    isFetching,
    discountAmount,
    canceledAmount,
    discountCount,
    cancelCount,
  };
};
