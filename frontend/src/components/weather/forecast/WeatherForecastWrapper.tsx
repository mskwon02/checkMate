import {
  mockOneDayAmPmForecastList,
  mockTodayForecastData,
} from '@/mocks/weather';

import { WeatherForecastTodayCard } from './WeatherForecastTodayCard';
import { WeatherForecastTodayHourlyCard } from './WeatherForecastTodayHourlyCard';
import { WeatherForecastWeeklyCard } from './WeatherForecastWeeklyCard';

export const WeatherForecastWrapper = () => {
  return (
    <div className="flex w-[1060px] flex-col gap-4">
      <h3 className="title-medium-semibold flex items-center gap-2">
        날씨예보
        <span className="body-medium-medium text-gray-600">
          날씨를 보고 앞으로의 운영 전략을 짜보세요.
        </span>
      </h3>
      <section className="flex flex-col gap-5">
        <div className="flex gap-5">
          <WeatherForecastTodayCard todayForecastData={mockTodayForecastData} />
          <WeatherForecastTodayHourlyCard />
        </div>
        <WeatherForecastWeeklyCard
          oneDayAmPmForecastList={mockOneDayAmPmForecastList}
        />
      </section>
    </div>
  );
};
