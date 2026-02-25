import type { ChartDatum } from '@/types/shared';
import type { ChartDatumWithLabel } from '@/types/shared';

export const createChartData = <T>(
  items: T[],
  pick: (item: T) => string | number,
  unit: string,
): ChartDatum[] => {
  return items.map((item) => ({
    amount: pick(item),
    unit,
  }));
};

export const createChartDataGroupedBy = <T, U>(
  items: T[],
  pickList: (item: T) => U[],
  pickAmount: (item: U) => string | number,
  pickLabel: (item: U) => string,
  unit: string,
): ChartDatumWithLabel[][] => {
  return items.map((item) => {
    const chartData = pickList(item).map((menu) => ({
      amount: pickAmount(menu),
      unit,
      label: pickLabel(menu),
    }));

    // 내부 배열의 개수가 4(현재 백엔드에서 보내주는 스택바 내 최대 바 조각 개수)보다 작으면 amount가 0인 데이터 추가
    while (chartData.length < 4) {
      chartData.push({
        amount: 0,
        unit,
        label: '',
      });
    }

    return chartData;
  });
};
