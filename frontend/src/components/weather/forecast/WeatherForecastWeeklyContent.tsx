import type { WeatherForecastOneDayAmPm } from '@/types/weather';

import { WeatherForecastOneDayAmPmItem } from './WeatherForecastOneDayAmPmItem';

interface WeatherForecastWeeklyCardProps {
  oneDayAmPmForecastList: WeatherForecastOneDayAmPm[];
}

export const WeatherForecastWeeklyContent = ({
  oneDayAmPmForecastList,
}: WeatherForecastWeeklyCardProps) => {
  return (
    <div className="flex h-[600px] w-[1020px] justify-around bg-amber-600">
      {oneDayAmPmForecastList.map((oneDayAmPmForecast) => {
        return (
          <WeatherForecastOneDayAmPmItem
            key={oneDayAmPmForecast.date.toISOString()}
            date={oneDayAmPmForecast.date}
            am={oneDayAmPmForecast.am}
            pm={oneDayAmPmForecast.pm}
          />
        );
      })}
    </div>
  );
};
