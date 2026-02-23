import { HttpResponse } from 'msw';

import { type SuccessResponse } from '@/services/shared';
import type { GetSettingMyStoreInfoResponseDto } from '@/types/setting';

import { mswHttp } from '../shared';

const getHandler = [
  mswHttp.get('/api/stores', () => {
    return HttpResponse.json<SuccessResponse<GetSettingMyStoreInfoResponseDto>>(
      {
        success: true,
        message: 'Success',
        data: {
          storeName: '복실복실',
          salesClosingHour: 20,
          businessHourResponses: [
            {
              dayOfWeek: 'MON',
              openTime: undefined,
              closeTime: undefined,
              closed: false,
              is24: true,
            },
            {
              dayOfWeek: 'TUE',
              openTime: '15:30',
              closeTime: '22:30',
              closed: false,
              is24: false,
            },
            {
              dayOfWeek: 'WED',
              openTime: undefined,
              closeTime: undefined,
              closed: true,
              is24: false,
            },
            {
              dayOfWeek: 'THU',
              openTime: undefined,
              closeTime: undefined,
              closed: false,
              is24: true,
            },
            {
              dayOfWeek: 'FRI',
              openTime: undefined,
              closeTime: undefined,
              closed: false,
              is24: true,
            },
            {
              dayOfWeek: 'SAT',
              openTime: '09:00',
              closeTime: '20:00',
              closed: false,
              is24: false,
            },
            {
              dayOfWeek: 'SUN',
              openTime: '09:00',
              closeTime: '20:00',
              closed: false,
              is24: false,
            },
          ],
        },
      },
      {
        status: 200,
      },
    );
  }),
];

export const settingHandler = [...getHandler];
