import type { WeatherForecastToday } from '@/types/weather';
import { formatKoreanHourLabel } from '@/utils/weather';

interface WeatherForecastTodayCardProps {
  todayForecastData: WeatherForecastToday;
}
export const WeatherForecastTodayCard = ({
  todayForecastData,
}: WeatherForecastTodayCardProps) => {
  return (
    <section className="bg-special-card-bg rounded-400 h-57 w-85 p-5">
      <div className="relative flex justify-between">
        <h4 className="body-medium-semibold gray-700">오늘 날씨 예보</h4>
        {todayForecastData.weatherAlert && (
          <div className="absolute top-0 right-0 flex flex-col items-center gap-px">
            <img
              src={todayForecastData.weatherAlert.iconPath}
              className="size-15"
            />
            <span className="body-small-semibold text-gray-900">
              {todayForecastData.weatherAlert.message}
            </span>
          </div>
        )}
      </div>
      <div className="title-large-semibold mt-10">
        {formatKoreanHourLabel(todayForecastData.hour)}부터 <br />
        <span className="title-large-bold text-brand-main">
          {todayForecastData.mainText}
        </span>
        이 예상돼요.
      </div>
      <span className="body-small-medium mt-[6px] pr-6 text-gray-600">
        {todayForecastData.subText}
      </span>
    </section>
  );
};
