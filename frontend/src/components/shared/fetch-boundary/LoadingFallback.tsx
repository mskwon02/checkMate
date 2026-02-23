import { Spinner } from '@/components/shared/';
import { cn } from '@/utils/shared/lib/utils';

export const LoadingFallback = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        'flex h-full w-full flex-col items-center justify-center gap-3',
        className,
      )}
    >
      <Spinner className="size-8" />
      <span className="body-medium-medium">데이터를 불러오는 중 입니다</span>
    </div>
  );
};
