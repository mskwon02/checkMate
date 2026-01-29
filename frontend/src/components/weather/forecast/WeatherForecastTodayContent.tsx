interface WeatherForecastTodayContentProps {
  mainText: string;
  subText: string;
  weatherAlert?: {
    iconPath: string;
    message: string;
  };
}

export const WeatherForecastTodayContent = ({
  mainText,
  subText,
}: WeatherForecastTodayContentProps) => {
  return (
    <div className="flex h-[200px] w-[300px] flex-col gap-[6px]">
      <div className="title-large-semibold break-keep">{mainText}</div>
      <span className="body-small-medium pr-6 break-keep text-gray-600">
        {subText}
      </span>
    </div>
  );
};
