import type { WeatherForecastHour } from '@/types/weather';
import { formatHourlyTimeLabel } from '@/utils/weather';

interface WeatherForecastHourItemProps {
  weatherForecastHour: WeatherForecastHour;
}

export const WeatherForecastHourItem = ({
  weatherForecastHour,
}: WeatherForecastHourItemProps) => {
  return (
    <div className="flex flex-1 flex-col items-center">
      <span>{formatHourlyTimeLabel(weatherForecastHour.date)}</span>
      <img src={weatherForecastHour.imgPath} className="size-10" />
      <span>{weatherForecastHour.temperature}°</span>
    </div>
  );
};
