import { LoadingFallback } from '@/components/shared';
import { cn } from '@/utils/shared';

// 부모위에 반투명 하게 덮어 씌워지고 + 블러 효과가 있는 로딩 컴포넌트
export const BlurredLoadingOverlay = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <LoadingFallback
      className={cn(
        'bg-special-card-bg/50 absolute inset-0 h-50 w-103 backdrop-blur-[2px]',
        className,
      )}
    />
  );
};
