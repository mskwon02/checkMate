import { useSuspenseQuery } from '@tanstack/react-query';

import { getSettingMyStoreInfo, settingKeys } from '@/services/setting';

export const useSettingMyStoreInfo = () =>
  useSuspenseQuery({
    queryKey: settingKeys.myStoreInfo(),
    queryFn: getSettingMyStoreInfo,
    select: ({ storeName, salesClosingHour, businessHourResponses }) => ({
      storeName,
      salesClosingHour,
      businessHourResponses: businessHourResponses.map(
        ({ openTime, closeTime, ...rest }) => ({
          ...rest,
          openTime: openTime ?? '',
          closeTime: closeTime ?? '',
        }),
      ),
    }),
  });
