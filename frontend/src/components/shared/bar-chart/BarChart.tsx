import { BAR_CHART } from '@/constants/shared';
import { useBarChart } from '@/hooks/shared/bar-chart/useBarChart';
import { useBarChartId } from '@/hooks/shared/bar-chart/useBarChartId';
import type { BarChartSeries } from '@/types/shared/bar-chart/barChart';

import { BarLabel } from './BarLabel';
import { BarSegment } from './BarSegment';
import { XAxis } from './XAxis';
import { XAxisLabel } from './XAxisLabel';
import { XGuideLine } from './XGuideLine';
import { YGuideLine } from './YGuideLine';

/**s
 * @description 막대 차트 컴포넌트 (자세한 사용법은 스토리북 문서 참고)
 */
interface BarChartProps {
  /**
   * 막대 차트의 너비
   */
  viewBoxWidth: number;
  /**
   * 막대 차트의 높이
   */
  viewBoxHeight: number;
  /**
   * X축과 X축 레이블 표시 여부
   */
  hasXAxis?: boolean;
  /**
   * 막대 차트의 그라데이션 표시 여부 (실시간 + 과거 데이터 표시 시 사용)
   */
  hasGradient?: boolean;
  /**
   * X축 가이드 라인 표시 여부 (X축과 수직으로 표시되는 점선, 개수는 x축 데이터와 동일)
   */
  showXGuideLine?: boolean;
  /**
   * Y축 가이드 라인 표시 여부 (Y축과 수평으로 표시되는 점선)
   */
  showYGuideLine?: boolean;
  /**
   * Y축 가이드 라인 개수 (Y축과 수평으로 표시되는 점선의 개수)
   */
  yGuideLineCount: number;
  /**
   * 막대 차트 첫 번쩨 데이터 (실시간 데이터 or 단일 데이터) - 차트의 색상은 primarySeries의 color 속성에 따라 자동으로 설정됨
   */
  barChartSeries: BarChartSeries;

  /**
   * 각 데이터의 툴팁 표시 여부
   */
  activeTooltip?: boolean;
  /**
   * 각 데이터의 툴팁 내용 표시 함수 (실시간 데이터와 평균 데이터의 값을 받아 표시 ex: (mainY, subY) => {mainY} {subY}))
   */
  tooltipContent?: (...args: string[]) => string;
  /**
   * 막대 차트 제목 (title 태그 내용: 스크린 리더 접근성 시 사용)
   */
  chartTitle?: string;
  /**
   * 막대 차트 설명 (desc 태그 내용: 스크린 리더 접근성 시 사용)
   */
  chartDescription?: string;
  /**
   * 각 막대 위에 레이블 표시 여부
   */
  hasBarLabel?: boolean;
}

export const BarChart = ({
  viewBoxWidth,
  viewBoxHeight,
  hasXAxis = false,
  hasGradient = false,
  showXGuideLine = false,
  showYGuideLine = false,
  barChartSeries,
  yGuideLineCount,
  activeTooltip = false,
  tooltipContent = (...args: string[]) => args.join(' '),
  chartTitle,
  chartDescription,
  hasBarLabel = true,
}: BarChartProps) => {
  const { titleId, descId } = useBarChartId();
  const {
    svgRect,
    adjustedHeight,
    xLabelList,
    xCoordinate,
    //lastXCoordinate,
    primaryCoordinate,
    svgRef,
    xAxisRef,
  } = useBarChart({
    barChartSeries,
    hasXAxis,
  });
  const { XAXIS_Y_OFFSET } = BAR_CHART;
  // 화면에 그려지는 바 그래프 개수 = x 좌표 개수
  const dataCount = xCoordinate.length;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      ref={svgRef}
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <g>
        <title id={titleId}>{chartTitle}</title>
        <desc id={descId}>{chartDescription}</desc>
      </g>

      {showYGuideLine && (
        <YGuideLine
          svgRect={svgRect}
          adjustedHeight={adjustedHeight}
          yGuideLineCount={yGuideLineCount}
        />
      )}
      {showXGuideLine && (
        <XGuideLine
          xCoordinate={xCoordinate}
          svgRect={svgRect}
          adjustedHeight={adjustedHeight}
        />
      )}
      {hasXAxis && (
        <>
          <XAxis
            viewBoxWidth={viewBoxWidth}
            viewBoxHeight={viewBoxHeight}
            ref={xAxisRef}
          />
          <XAxisLabel
            xLabelList={xLabelList}
            xCoordinate={xCoordinate}
            viewBoxHeight={viewBoxHeight}
          />
        </>
      )}
      {primaryCoordinate.map(([x, y], index) => {
        if (x !== null && y !== null) {
          const tooltipContentText = tooltipContent(
            `${barChartSeries.data.mainY[index].amount}`,
            `${barChartSeries.data.mainY[index].unit}`,
          );
          const barHeight = hasXAxis
            ? viewBoxHeight - XAXIS_Y_OFFSET - y // x축이 있을 때 바 높이는 y좌표 ~ x 축까지 거리
            : viewBoxHeight - y; // x축이 없을 떄  바 높이는 y좌표 ~ svg 최하단 까지 거리
          const barWidth = (viewBoxWidth / dataCount) * 0.5;
          return (
            <>
              {hasBarLabel && (
                <BarLabel
                  x={x}
                  y={y}
                  label={`${barChartSeries.data.mainY[index].amount} ${barChartSeries.data.mainY[index].unit}`}
                  textColor={BAR_CHART.DEFAULT_BAR_COLOR}
                />
              )}
              <BarSegment
                key={index}
                barMiddleX={x}
                barTopY={y}
                height={barHeight}
                width={barWidth} // 막대 너비는 막대 간격의 50%
                hasGradient={hasGradient}
                activeTooltip={activeTooltip}
                tooltipContentText={tooltipContentText}
              />
            </>
          );
        }
      })}
      {/* <Line
        coordinate={primaryCoordinate}
        color={primarySeries.color}
        hasGradient={hasGradient}
        gradientId={lineGradientId}
      />
      <Dots
        series={primarySeries}
        activeTooltip={activeTooltip}
        tooltipContent={tooltipContent}
        coordinate={primaryCoordinate}
        color={primarySeries.color}
      /> */}
    </svg>
  );
};
