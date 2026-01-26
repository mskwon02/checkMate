import { WeatherForecastWrapper } from '@/components/weather';
import { WeatherPrecipitationWrapper } from '@/components/weather/precipitation';

export const WeatherPage = () => {
  return (
    <div className="mt-30 flex w-full flex-col items-center gap-12">
      <WeatherForecastWrapper />
      <WeatherPrecipitationWrapper />
    </div>
  );
};
