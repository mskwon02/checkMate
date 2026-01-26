import type { WeatherForecastOneDayAmPm } from '@/types/weather';

import { WeatherForecastOneDayAmPmItem } from './WeatherForecastOneDayAmPmItem';

interface WeatherForecastTodayCardProps {
  oneDayAmPmForecastList: WeatherForecastOneDayAmPm[];
}

export const WeatherForecastWeeklyCard = ({
  oneDayAmPmForecastList,
}: WeatherForecastTodayCardProps) => {
  return (
    <section className="bg-special-card-bg rounded-400 h-57 w-full p-5 pb-9">
      <div className="flex flex-col">
        <h4 className="body-medium-semibold gray-700">주간 날씨 예보</h4>
        <div className="mt-6.5 flex justify-between">
          {oneDayAmPmForecastList.map((oneDayAmPmForecast) => {
            return (
              <WeatherForecastOneDayAmPmItem
                key={oneDayAmPmForecast.date.getDate()}
                oneDayAmPmForecast={oneDayAmPmForecast}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
