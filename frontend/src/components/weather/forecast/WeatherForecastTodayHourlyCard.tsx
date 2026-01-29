import type { WeatherForecastHour } from '@/types/weather';

import { WeatherForecastHourItem } from './WeatherForecastHourItem';

interface WeatherForecastTodayHourlyCardProps {
  hourlyForecastList: WeatherForecastHour[];
}

export const WeatherForecastTodayHourlyCard = ({
  hourlyForecastList,
}: WeatherForecastTodayHourlyCardProps) => {
  return (
    <article className="bg-special-card-bg rounded-400 flex flex-1 flex-col p-5">
      <h4 className="body-medium-semibold gray-700">오늘 시간별 예보</h4>
      <div className="mt-4.5 flex flex-1">
        {hourlyForecastList.map((hourForecast) => {
          return (
            <WeatherForecastHourItem
              key={hourForecast.date.toISOString()}
              date={hourForecast.date}
              imgPath={hourForecast.imgPath}
              temperature={hourForecast.temperature}
            />
          );
        })}
      </div>
      <div>그래프</div>
    </article>
  );
};
