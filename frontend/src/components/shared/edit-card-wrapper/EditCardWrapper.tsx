import { CircleCheck } from 'lucide-react';

import { cn } from '@/utils/shared';

import { PeriodTag } from './PeriodTag';
import { PlusIconButton } from './PlusIconButton';
import { TrashCanIconButton } from './TrashCanIconButton';

// 대시보드 편집 패널 카드로 만들어주는 wrapper 컴포넌트
// child에는 순수한 카드 내용만 넣어준다
interface EditCardWrapperProps {
  isAdded: boolean;
  children: React.ReactNode;
  className?: string; // 전체 wrapper 크기나 보더 등 스타일
  period?: string; // 오늘, 이번주, 이번달 등 문구
  onClickDeleteButton?: () => void; // 대시보드에서 삭제하는 버튼 클릭 헨들러
  onClickAddButton?: () => void; // 대시보드에 추가하는 버튼 클릭 핸들러
}

export const EditCardWrapper = ({
  isAdded,
  children,
  className,
  period,
  onClickDeleteButton,
  onClickAddButton,
}: EditCardWrapperProps) => {
  return (
    <div
      className={cn(
        'bg-special-card-bg rounded-400 relative flex min-h-[147.53px] min-w-55 flex-col justify-between p-3',
        className,
      )}
    >
      <div className="flex justify-between">
        <PeriodTag isAdded={isAdded} period={period || '기간 없음'} />
        {isAdded ? (
          <TrashCanIconButton onClickDeleteButton={onClickDeleteButton} />
        ) : (
          <PlusIconButton onClickAddButton={onClickAddButton} />
        )}
      </div>
      <div className={cn(isAdded ? 'opacity-10' : 'opacity-100', 'mt-4')}>
        {children}
      </div>
      {isAdded && (
        <div className="pointer-events-none absolute inset-[10px] flex items-center justify-center">
          <button
            className={cn(
              'caption-large-semibold rounded-unlimit flex gap-1 border border-gray-200 bg-gray-100 py-1 pr-2 pl-[10px] text-center text-gray-900',
            )}
          >
            대시보드 추가
            <CircleCheck className="size-4 fill-gray-900 text-gray-50" />
          </button>
        </div>
      )}
    </div>
  );
};
