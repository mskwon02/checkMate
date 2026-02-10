import { useEffect, useState } from 'react';

// hooks/shared/bar-chart/useBarSegmentAnimation.ts
export const useBarSegmentAnimation = (
  hasAnimation: boolean,
  height: number,
) => {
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

  return { scaleY };
};
