import type { ReactNode } from 'react';

import type { WeatherForecastOneDayAmPm } from '@/types/weather';

import { WeatherForecastOneDayAmPmItem } from './WeatherForecastOneDayAmPmItem';

interface WeatherForecastWeeklyCardProps {
  oneDayAmPmForecastList: WeatherForecastOneDayAmPm[];
  headerText: string;
  onHeaderClick?: () => void;
  headerIcon?: ReactNode;
}

export const WeatherForecastWeeklyCard = ({
  oneDayAmPmForecastList,
  headerText,
  onHeaderClick,
  headerIcon,
}: WeatherForecastWeeklyCardProps) => {
  return (
    <article className="bg-special-card-bg rounded-400 h-57 w-full p-5 pb-9">
      <div className="flex flex-col">
        <div className="flex items-center" onClick={onHeaderClick}>
          <span className="body-medium-semibold text-gray-700">
            {headerText}
          </span>

          {headerIcon}
        </div>

        <div className="mt-6.5 flex justify-between">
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
      </div>
    </article>
  );
};
