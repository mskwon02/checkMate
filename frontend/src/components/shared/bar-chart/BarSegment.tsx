import { useEffect, useId, useState } from 'react';

import { Tooltip, TooltipContent, TooltipTrigger } from '../shadcn-ui';

interface UseDrawBarSegmentPathProps {
  x: number;
  y: number; // bottom y
  width: number;
  height: number; // upward height
  radius?: number;
}

const useDrawBarSegmentPath = ({
  x, // 바의 상단 정중앙 x 좌표
  y, // 바의 하단 정중앙 y 좌표
  width,
  height,
  radius,
}: UseDrawBarSegmentPathProps) => {
  // bar의 바닥 y 좌표
  const bottomY = y + height;
  const leftX = x - width / 2;
  const rightX = x + width / 2;

  const pathD = radius
    ? `
      M ${x} ${y}
      H ${leftX + radius}
      Q ${leftX} ${y} ${leftX} ${y + radius}
      V ${bottomY}
      H ${rightX}
      V ${y + radius}
      Q ${rightX} ${y} ${rightX - radius} ${y}
      Z
    `
    : `
      M ${x} ${y}
      H ${leftX}
      V ${bottomY}
      H ${rightX}
      V ${y}
      Z
    `;

  return { pathD };
};

interface BarSegmentProps {
  bgColor?: string;
  x?: number; // 바 하단 정중앙 x 좌표
  y?: number; // 바 하단 정중앙 y 좌표
  width?: number;
  height?: number; // 바 높이
  radius?: number; // top rounded 줄지 말지
  hasAnimation?: boolean; // 애니메이션 줄지 말지
  animationDurationMs?: number; // 애니메이션 지속 시간

  hasGradient?: boolean; // 그라데이션 줄지말지
  activeTooltip?: boolean; // 툴팁 적용 여부
  tooltipContentText?: string;
}

export const BarSegment = ({
  bgColor = 'red',
  x = 0,
  y = 0,
  width = 30,
  height = 200,
  radius = 0,
  hasAnimation = true,
  hasGradient = false,
  animationDurationMs = 500,
  activeTooltip = false,
  tooltipContentText,
}: BarSegmentProps) => {
  // y 방향 크키 : 애니메이션용
  const [scaleY, setScaleY] = useState(hasAnimation ? 0 : 1);

  useEffect(() => {
    if (!hasAnimation) {
      return;
    }

    // 다음 프레임 직전에 실행될 동작 예약 (y방향 크기를 1로 변경)
    const raf = requestAnimationFrame(() => {
      //console.log('hasAnimation bar segment');
      setScaleY(1);
    });
    return () => cancelAnimationFrame(raf); // 컴포넌트 언마운트 시 raf 삭제
  }, [hasAnimation, height]); // height 바뀌면 다시 애니메이션 족용되도록

  const gradientId = useId();

  const { pathD } = useDrawBarSegmentPath({
    x,
    y,
    width,
    height,
    radius,
  });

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
          transformOrigin: `${x}px ${y + height}px`, // transform 기준점
          transform: `scaleY(${scaleY})`,
          transition: hasAnimation
            ? `transform ${animationDurationMs}ms ease-out`
            : undefined,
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
