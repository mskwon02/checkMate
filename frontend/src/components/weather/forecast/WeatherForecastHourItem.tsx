import { formatHourlyTimeLabel } from '@/utils/weather';

interface WeatherForecastHourItemProps {
  date: Date;
  imgPath: string;
  temperature: number;
}

export const WeatherForecastHourItem = ({
  date,
  imgPath,
  temperature,
}: WeatherForecastHourItemProps) => {
  return (
    <div className="flex flex-1 flex-col items-center">
      <span>{formatHourlyTimeLabel(date)}</span>
      <img src={imgPath} className="size-10" />
      <span>{temperature}°</span>
    </div>
  );
};
