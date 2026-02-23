import type { Meta, StoryObj } from '@storybook/react-vite';

import { BlurredLoadingOverlay } from './BlurredLoadingOverlay';

const meta: Meta<typeof BlurredLoadingOverlay> = {
  title: 'components/shared/blurred-loading-overlay/BlurredLoadingOverlay',
  component: BlurredLoadingOverlay,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    className: {
      control: 'text',
      description: '추가적인 스타일링을 위한 클래스명',
    },
  },
  // 부모 요소에 relative가 있어야 Overlay가 올바르게 위치합니다.
  decorators: [
    (Story) => (
      <div className="relative h-[200px] w-[400px] rounded-xl border-4 border-gray-200 p-6">
        <SampleContent />
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof BlurredLoadingOverlay>;

/**
 * 로딩 바닥에 깔릴 샘플 콘텐츠입니다.
 */
const SampleContent = () => (
  <div className="flex h-full w-full flex-col justify-between gap-3">
    <h3 className="text-lg font-semibold">내일은 강한 비바람이 예상돼요 ⛈️</h3>
    <p className="min-w-0 text-sm wrap-anywhere text-gray-600">
      저녁 매장 방문 고객은 줄고,
      <br /> 테이크아웃·배달 수요가 늘 가능성이 있어요.
      <br />
      재고 관리에 유의하세요!
    </p>
  </div>
);

export const Default: Story = {
  args: {
    className: 'h-[200px] w-[400px] ',
  },
};

export const HeavyBlur: Story = {
  args: {
    className: 'h-[200px] w-[400px]  backdrop-blur-[8px] bg-white/30',
  },
};
