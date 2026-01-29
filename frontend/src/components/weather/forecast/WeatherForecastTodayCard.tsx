interface WeatherForecastTodayCardProps {
  mainText: string;
  subText: string;
  weatherAlert?: {
    iconPath: string;
    message: string;
  };
}
export const WeatherForecastTodayCard = ({
  mainText,
  subText,
  weatherAlert,
}: WeatherForecastTodayCardProps) => {
  return (
    <article className="bg-special-card-bg rounded-400 flex h-57 w-85 flex-col justify-between p-5">
      <div className="relative flex justify-between">
        <h4 className="body-medium-semibold gray-700">오늘 날씨 예보</h4>
        {/** 날씨 경보/특보 가 발동 되었을때만 관련 아이콘 보여져야함 */}
        {weatherAlert && (
          <div className="absolute top-0 right-0 flex flex-col items-center gap-px">
            <img src={weatherAlert.iconPath} className="size-15" />
            <span className="body-small-semibold text-gray-900">
              {weatherAlert.message}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-[6px]">
        <div className="title-large-semibold break-keep">{mainText}</div>
        <span className="body-small-medium pr-6 break-keep text-gray-600">
          {subText}
        </span>
      </div>
    </article>
  );
};
