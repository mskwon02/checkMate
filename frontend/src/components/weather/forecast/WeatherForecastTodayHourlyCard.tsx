import { mockHourlyForecastList } from '@/mocks/weather';

import { WeatherForecastHourItem } from './WeatherForecastHourItem';

export const WeatherForecastTodayHourlyCard = () => {
  return (
    <section className="bg-special-card-bg rounded-400 flex h-57 flex-1 flex-col p-5">
      <h4 className="body-medium-semibold gray-700">오늘 시간별 예보</h4>
      <div className="mt-4.5 flex flex-1">
        {mockHourlyForecastList.map((mockHourForecast, idx) => {
          return (
            <WeatherForecastHourItem
              key={idx}
              weatherForecastHour={mockHourForecast}
            />
          );
        })}
      </div>
      <div>그래프</div>
    </section>
  );
};
