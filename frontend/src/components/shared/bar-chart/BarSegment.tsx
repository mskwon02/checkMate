import { useId } from 'react';

import {
  useBarSegmentAnimation,
  useDrawBarSegmentPath,
} from '@/hooks/shared/bar-chart';

import { Tooltip, TooltipContent, TooltipTrigger } from '../shadcn-ui';

interface BarSegmentProps {
  bgColor?: string;
  barMiddleX: number; // 바 하단 정중앙 x 좌표
  barTopY: number; // 바 하단 정중앙 y 좌표
  width?: number;
  height?: number; // 바 높이
  radius?: number; // top rounded 줄지 말지
  hasAnimation?: boolean; // 애니메이션 줄지 말지

  hasGradient?: boolean; // 그라데이션 줄지말지
  activeTooltip?: boolean; // 툴팁 적용 여부
  tooltipContentText?: string;
}

export const BarSegment = ({
  bgColor = 'red',
  barMiddleX = 0,
  barTopY = 0,
  width = 30,
  height = 200,
  radius = 0,
  hasAnimation = true,
  hasGradient = true,
  activeTooltip = false,
  tooltipContentText,
}: BarSegmentProps) => {
  // y 크키 : 아래서 위로 차오르는 애니메이션용
  const { scaleY } = useBarSegmentAnimation(hasAnimation, height);
  // bar segment의 path
  const { pathD } = useDrawBarSegmentPath({
    barMiddleX,
    barTopY,
    width,
    height,
    radius,
  });

  const gradientId = useId();

  const fill = hasGradient && gradientId ? `url(#${gradientId})` : bgColor;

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
        style={{
          transformOrigin: `${barMiddleX}px ${barTopY + height}px`, // transform 기준점
          transform: `scaleY(${scaleY})`,
          transition: hasAnimation ? `transform 500ms ease-out` : undefined,
        }}
      >
        {activeTooltip ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <path d={pathD} fill={fill} />
            </TooltipTrigger>
            <TooltipContent
              side="left"
              className="bg-grey-800 transition-duration-200 px-250! text-gray-50 [&_svg]:invisible"
            >
              {tooltipContentText}
            </TooltipContent>
          </Tooltip>
        ) : (
          <path d={pathD} fill={fill} />
        )}
      </g>
    </>
  );
};
