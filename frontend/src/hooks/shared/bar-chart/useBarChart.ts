import { useLayoutEffect, useMemo, useRef, useState } from 'react';

import type { LineChartSeries } from '@/types/shared';
import type { BarChartSeries } from '@/types/shared/bar-chart/barChart';
import { getCoordinate, getXCoordinate } from '@/utils/shared';

interface UseLineChartProps {
  barChartSeries: BarChartSeries;
  secondarySeries?: LineChartSeries;
  hasXAxis?: boolean;
}

export const useBarChart = ({
  barChartSeries,
  secondarySeries,
  hasXAxis = false,
}: UseLineChartProps) => {
  const [svgRect, setSvgRect] = useState<DOMRect | null>(null);
  const [adjustedHeight, setAdjustedHeight] = useState<number>(0);

  const svgRef = useRef<SVGSVGElement>(null);
  const xAxisRef = useRef<SVGPathElement>(null);

  const xLabelList = useMemo(() => {
    return barChartSeries.data.mainX.map((datum) => datum.amount ?? '');
  }, [barChartSeries.data.mainX]);

  const xCoordinate = useMemo(() => {
    if (svgRect === null) {
      return [];
    }
    return getXCoordinate({
      svgRect,
      xDataLength: barChartSeries.data.mainX.length,
    });
  }, [svgRect, barChartSeries.data.mainX.length]);

  const maximumY = useMemo(() => {
    const totalData = [
      ...barChartSeries.data.mainY.map((datum) => datum.amount),
      ...(secondarySeries?.data.mainY.map((datum) => datum.amount) ?? []),
    ].flat();

    const maximumAmount = Math.max(
      ...totalData.filter((amount) => amount !== null).map(Number),
    );

    const adjustedMaximumAmount =
      Math.ceil(Math.ceil(maximumAmount * 1.5) / 10) * 10;

    return adjustedMaximumAmount;
  }, [barChartSeries.data.mainY, secondarySeries?.data.mainY]);

  const primaryCoordinate = useMemo(() => {
    if (svgRect === null) {
      return [];
    }
    return getCoordinate({
      svgRect,
      adjustedHeight,
      series: barChartSeries,
      maximumY,
    });
  }, [svgRect, adjustedHeight, barChartSeries, maximumY]);

  const lastXCoordinate = useMemo(() => {
    const filteredCoordinate = primaryCoordinate.filter(
      (point): point is number[] => point[1] !== null,
    );

    if (filteredCoordinate.length === 0) {
      return 0;
    }

    return filteredCoordinate[filteredCoordinate.length - 1][0];
  }, [primaryCoordinate]);

  const secondaryCoordinate = useMemo(() => {
    if (svgRect === null || secondarySeries === undefined) {
      return [];
    }
    return getCoordinate({
      svgRect,
      adjustedHeight,
      series: secondarySeries,
      maximumY,
    });
  }, [svgRect, adjustedHeight, secondarySeries, maximumY]);

  useLayoutEffect(() => {
    if (!svgRef.current) {
      return;
    }
    setSvgRect(svgRef.current.getBoundingClientRect());
    setAdjustedHeight(svgRef.current.getBoundingClientRect().height);
    if (hasXAxis && xAxisRef.current) {
      setAdjustedHeight(
        xAxisRef.current.getBoundingClientRect().y -
          svgRef.current.getBoundingClientRect().y +
          xAxisRef.current.getBoundingClientRect().height / 2,
      );
    }
  }, [svgRef, xAxisRef, hasXAxis]);

  return {
    svgRect,
    adjustedHeight,
    xLabelList,
    xCoordinate,
    lastXCoordinate,
    primaryCoordinate,
    secondaryCoordinate,
    svgRef,
    xAxisRef,
  };
};
