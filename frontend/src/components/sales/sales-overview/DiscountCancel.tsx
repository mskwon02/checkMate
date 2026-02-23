import { BlurredLoadingOverlay, LoadingFallback } from '@/components/shared';
import { useDiscountAndCancellation } from '@/hooks/sales';

import { usePeriodTypeContext } from './period-type-provider';
import { SalesCountAndRevenue } from './shared';

export const DiscountCancel = () => {
  const { periodType, startDate, endDate } = usePeriodTypeContext();

  const {
    isLoading,
    isFetching,
    discountAmount,
    canceledAmount,
    discountCount,
    cancelCount,
  } = useDiscountAndCancellation({
    periodType,
    startDate,
    endDate,
  });
  if (isLoading) {
    return <LoadingFallback className="h-25 w-157" />;
  }

  return (
    <article className="card relative flex h-25 w-157 items-center justify-between p-7">
      <SalesCountAndRevenue
        title="할인"
        orderCount={discountCount}
        revenue={discountAmount}
      />
      <hr className="border-grey-200 mx-8 h-10 border" />

      <SalesCountAndRevenue
        title="취소"
        orderCount={cancelCount}
        revenue={canceledAmount}
      />
      {isFetching && <BlurredLoadingOverlay className="h-25 w-157" />}
    </article>
  );
};
