import type { WeatherForecastToday } from '@/types/weather';

// 임시 더미 데이터 -> 오늘 날씨 예보에 들어가는 데이터
export const mockTodayForecastData: WeatherForecastToday = {
  hour: 16,
  mainText: '강한 비바람',
  subText:
    '저녁 매장 방문 고객은 줄고, 테이크아웃·배달 수요가 늘 가능성이 있어요',
  weatherAlert: { iconPath: '/assets/temp/rain.svg', message: '폭우주의' },
};
