import type { WeatherForecastOneDayAmPm } from '@/types/weather';
import { cn } from '@/utils/shared/lib/utils';
import { formatDayLabel } from '@/utils/weather';

interface WeatherForecastOneDayAmPmProps {
  oneDayAmPmForecast: WeatherForecastOneDayAmPm;
}

export const WeatherForecastOneDayAmPmItem = ({
  oneDayAmPmForecast,
}: WeatherForecastOneDayAmPmProps) => {
  const { date, ...forecast } = oneDayAmPmForecast;
  const weekDayInfo = formatDayLabel(date);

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
        {Object.entries(forecast).map(([key, halfForecast]) => {
          const label = key === 'am' ? '오전' : '오후';

          return (
            <div
              key={key} // am 또는 pm이  키가 됨
              className="flex flex-col items-center gap-1"
            >
              <span className="caption-large-medium text-gray-600">
                {label}
              </span>
              <img src={halfForecast.iconPath} className="size-10" />
              <span className="body-small-medium">
                {halfForecast.temperature}°
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
