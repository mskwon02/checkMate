import { useQuery } from '@tanstack/react-query';

import { PERIOD_PRESET_KEYS, type PeriodType } from '@/constants/shared';
import { salesOptions } from '@/services/sales';
import type { GetTotalSalesResponseDto } from '@/types/sales';
import { getTotalSalesCardCode } from '@/utils/sales/';
import { formatDateForDto } from '@/utils/shared';

interface UseTotalSalesProps {
  periodType?: PeriodType<typeof PERIOD_PRESET_KEYS.dayWeekMonth>;
  startDate?: Date;
  endDate?: Date;
}

export const useTotalSales = ({
  periodType,
  startDate,
  endDate,
}: UseTotalSalesProps) => {
  const totalSalesCardCode = getTotalSalesCardCode(periodType);

  const { data, isLoading, isFetching } = useQuery(
    salesOptions.totalSales<GetTotalSalesResponseDto>({
      analysisCardCode: totalSalesCardCode,
      customPeriod: !periodType,
      from: formatDateForDto(startDate),
      to: formatDateForDto(endDate),
    }),
  );
  if (!data) {
    // 캐싱된 데이터도 없다면 기본 값으로 렌더링
    return {
      isLoading,
      isFetching,
      grossAmount: 0,
      orderCount: 0,
    };
  }
  const { grossAmount, orderCount } = data;
  return {
    isFetching,
    isLoading,
    grossAmount,
    orderCount,
  };
};
