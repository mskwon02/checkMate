import type { WeatherForecastOneDayHalf } from '@/types/weather';
import { cn } from '@/utils/shared/lib/utils';
import { formatDayLabel } from '@/utils/weather';

interface WeatherForecastOneDayAmPmItemProps {
  date: Date;
  am: WeatherForecastOneDayHalf;
  pm: WeatherForecastOneDayHalf;
}

export const WeatherForecastOneDayAmPmItem = ({
  date,
  am,
  pm,
}: WeatherForecastOneDayAmPmItemProps) => {
  const weekDayInfo = formatDayLabel(date);
  const halfList = [
    { label: '오전', ...am },
    { label: '오후', ...pm },
  ] as const;

  return (
    <div className="flex w-27.5 flex-col items-center gap-2 text-gray-900">
      <span
        className={cn(
          weekDayInfo === '오늘' ? 'text-gray-900' : 'text - gray - 500',
          'body-small-bold',
        )}
      >
        {weekDayInfo}
      </span>
      <div className="flex gap-[6px]">
        {halfList.map(({ label, iconPath, temperature }) => {
          return (
            <div
              key={label} // 오전 또는 오후가  키가 됨
              className="flex flex-col items-center gap-1"
            >
              <span className="caption-large-medium text-gray-600">
                {label}
              </span>
              <img src={iconPath} className="size-10" />
              <span className="body-small-medium">{temperature}°</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
