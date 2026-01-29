import type { PropsWithChildren } from 'react';
import { useState } from 'react';

import { ArrowLeft, Edit } from 'lucide-react';

import { SectionTitle } from '@/components/shared';
import {
  mockHourlyForecastList,
  mockOneDayAmPmForecastList,
  mockTodayForecastData,
} from '@/mocks/weather';

import { WeatherForecastTodayCard } from './WeatherForecastTodayCard';
import { WeatherForecastTodayHourlyCard } from './WeatherForecastTodayHourlyCard';
import { WeatherForecastWeeklyCard } from './WeatherForecastWeeklyCard';
import { WeatherForecastTodayContent } from './WeatherForecastTodayContent';
import { EditCardWrapper } from '@/components/shared/edit-card-wrapper/EditCardWrapper';
import { WeatherForecastWeeklyContent } from './WeatherForecastWeeklyContent';

export const WeatherForecastWrapper = () => {
  return (
    <section className="flex w-full flex-col gap-4">
      <SectionTitle
        title="날씨예보"
        description="날씨를 보고 앞으로의 운영 전략을 짜보세요."
      />

      <section className="flex flex-col gap-5">
        <div className="flex gap-5">
          {/* <WeatherForecastTodayCard
            mainText={mockTodayForecastData.mainText}
            subText={mockTodayForecastData.subText}
            weatherAlert={mockTodayForecastData.weatherAlert}
          /> */}
          <EditCardWrapper isAdded={false} period="오늘">
            <WeatherForecastTodayContent
              mainText={mockTodayForecastData.mainText}
              subText={mockTodayForecastData.subText}
              weatherAlert={mockTodayForecastData.weatherAlert}
            />
          </EditCardWrapper>

          <WeatherForecastTodayHourlyCard
            hourlyForecastList={mockHourlyForecastList}
          />
        </div>
        <EditCardWrapper isAdded={false} period="이번주">
          <WeatherForecastWeeklyContent
            oneDayAmPmForecastList={mockOneDayAmPmForecastList}
          />
        </EditCardWrapper>

        <MyWrapper isAdded={false}>
          <WeatherForecastWeeklyCard
            oneDayAmPmForecastList={mockOneDayAmPmForecastList}
            headerText="오늘 날씨 예보"
            headerIcon={<ArrowLeft />}
          />
        </MyWrapper>
      </section>
    </section>
  );
};

interface MyWrapperProps extends PropsWithChildren {
  isAdded?: boolean;
}

const MyWrapper = ({ children, isAdded }: MyWrapperProps) => {
  const [isAddeda, setIsAddeda] = useState(isAdded);

  return (
    <div style={{ opacity: isAddeda ? 0.5 : 1 }} className="relative">
      {children}
      <button
        className="absolute top-0 right-0"
        onClick={() => setIsAddeda(!isAddeda)}
      >
        Toggle
      </button>
    </div>
  );
};
