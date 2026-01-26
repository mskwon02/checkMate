import { WeatherPrecipitationChange } from './WeatherPrecipitationChange';
import { WeatherPrecipitationInsightCard } from './WeatherPrecipitationInsightCard';
import { WeatherPrecipitationOrderTypeRatio } from './WeatherPrecipitationOrderTypeRatio';

export const WeatherPrecipitationWrapper = () => {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="title-medium-semibold flex items-center gap-2">
        강수영향도
        <span className="body-medium-medium text-gray-600">
          강수량에 따라 운영 전략을 짜보세요.
        </span>
      </h3>
      <section className="flex gap-5">
        <WeatherPrecipitationInsightCard />
        <WeatherPrecipitationOrderTypeRatio />
        <WeatherPrecipitationChange />
      </section>
    </div>
  );
};
