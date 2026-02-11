import { useEffect, useId, useLayoutEffect, useRef } from 'react';

import { BAR_CHART } from '@/constants/shared';
import { useDrawBarSegmentPath } from '@/hooks/shared/bar-chart';

import { Tooltip, TooltipContent, TooltipTrigger } from '../shadcn-ui';

interface BarSegmentProps {
  barMiddleX: number; // 바 정중앙 x 좌표
  barTopY: number; // 바 상단 y 좌표
  width?: number;
  height?: number; // 바 높이
  radius?: number; // top rounded 줄지 말지
  hasAnimation?: boolean; // 애니메이션 줄지 말지

  hasGradient?: boolean; // 그라데이션 줄지말지
  activeTooltip?: boolean; // 툴팁 적용 여부
  tooltipContentText?: string; //
  bgColor?: string;
}

export const BarSegment = ({
  barMiddleX,
  barTopY,
  width = 30,
  height = 200,
  radius = Math.min(height, width, 4),
  hasAnimation = true,
  hasGradient = true,
  activeTooltip = false,
  tooltipContentText,
  bgColor = BAR_CHART.DEFAULT_BAR_COLOR,
}: BarSegmentProps) => {
  const pathRef = useRef<SVGPathElement>(null);
  const barRef = useRef<SVGGElement>(null); // g 태그 조작을 위한 ref

  const { pathD } = useDrawBarSegmentPath({
    barMiddleX,
    barTopY,
    width,
    height,
    radius,
  });
  const gradientId = useId();
  const fill = hasGradient && gradientId ? `url(#${gradientId})` : bgColor;

  // 마운트 시 등장 애니메이션: 아래에서 위로 올라오기(scaley 0 -> 1)
  // paint 되기 전에 실행(scaleY 0 설정)되어야 하므로 useEffect 가 아닌 useLayoutEffect 사용
  useLayoutEffect(() => {
    if (!barRef.current || !hasAnimation) {
      return;
    }

    // 막대그래프의 초기 y 높이 0으로 설정 -> 안보이게
    barRef.current.style.transform = 'scaleY(0)';

    // 다음 프레임에서 높이를 1로 변경
    const raf = requestAnimationFrame(() => {
      if (barRef.current) {
        barRef.current.style.transition = `transform ${BAR_CHART.ANIMATION_DURATION_MS}ms ease-out`;
        barRef.current.style.transform = 'scaleY(1)';
      }
    });

    return () => cancelAnimationFrame(raf);
  }, []); // -> 처음 마운트 될 때만 실행

  // path 애니메이션: d 속성 변경 시 애니메이션 적용
  useEffect(() => {
    if (!pathRef.current || !hasAnimation) {
      return;
    }
    pathRef.current.style.transition = `d ${BAR_CHART.ANIMATION_DURATION_MS}ms ease-in-out, fill ${BAR_CHART.ANIMATION_DURATION_MS}ms`;
  }, [hasAnimation]);

  return (
    <>
      {hasGradient && (
        <defs>
          {/* 아래 에서 위 방향으로 그라데이션 */}
          <linearGradient id={gradientId} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor={bgColor} stopOpacity={0.1} />
            <stop offset="100%" stopColor={bgColor} stopOpacity={0.4} />
          </linearGradient>
        </defs>
      )}
      <g
        ref={barRef}
        style={{
          transformOrigin: `${barMiddleX}px ${barTopY + height}px`,
        }}
      >
        {activeTooltip ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <path ref={pathRef} d={pathD} fill={fill} />
            </TooltipTrigger>
            <TooltipContent
              side="left"
              className="bg-grey-800 transition-duration-200 px-250! text-gray-50 [&_svg]:invisible"
            >
              {tooltipContentText}
            </TooltipContent>
          </Tooltip>
        ) : (
          <path ref={pathRef} d={pathD} fill={fill} />
        )}
      </g>
    </>
  );
};
