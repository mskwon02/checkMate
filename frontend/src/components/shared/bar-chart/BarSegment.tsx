import { useId, useMemo } from 'react';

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
  height?: number; // 위로 쌓이는 높이(양수)
  radius?: number; // top rounded 줄기 말지
  rotateDegree?: number; // 회전 각도 (도 단위)
  animate?: boolean; // 애니메이션 줄지 말지

  hasGradient?: boolean;
}

export const BarSegment = ({
  bgColor = 'red',
  x = 0,
  y = 0,
  width = 30,
  height = 200,
  radius = 0,
  rotateDegree,
  //animate = false,
  hasGradient = true,
}: BarSegmentProps) => {
  // 회전 중심 좌표
  const cx = x + width / 2;
  const cy = y - height / 2; // "아래에서 위로" 기준이면 중심은 이렇게 잡는 게 자연스러움

  const gradientId = useId();

  const { pathD } = useDrawBarSegmentPath({
    x,
    y,
    width,
    height,
    radius,
  });

  const transform = useMemo(() => {
    if (rotateDegree) {
      return `rotate(${rotateDegree} ${cx} ${cy})`;
    }
    return undefined;
  }, [rotateDegree, cx, cy]);

  const fill = hasGradient && gradientId ? `url(#${gradientId})` : bgColor;

  return (
    <>
      {hasGradient && (
        <defs>
          <clipPath id={clipId}>
            {/* 처음에는 높이가 0인 사각형이었다가, height만큼 위로 차오름 */}
            <rect x={x} y={y} width={width} height="0">
              <animate
                attributeName="height"
                from="0"
                to={height}
                dur="0.8s"
                fill="freeze"
                ease="ease-out"
              />
              <animate
                attributeName="y"
                from={y}
                to={y - height}
                dur="0.8s"
                fill="freeze"
              />
            </rect>
          </clipPath>
          {/* 아래 에서 위 방향으로 그라데이션 */}
          <linearGradient id={gradientId} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor={bgColor} stopOpacity={0.1} />
            <stop offset="100%" stopColor={bgColor} stopOpacity={0.4} />
          </linearGradient>
        </defs>
      )}

      <path d={pathD} fill={fill} transform={transform} />
    </>
  );
};
