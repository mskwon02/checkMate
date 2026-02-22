import { queryOptions } from '@tanstack/react-query';

import { getIngredientsByKeyword, getMenuIngredients } from './get';
import { ingredientKeys } from './keys';

export const ingredientOptions = {
  menuIngredients: (menuId: number) =>
    queryOptions({
      queryKey: ingredientKeys.menuIngredients(menuId),
      queryFn: () => getMenuIngredients({ menuId }),
      staleTime: 5 * 60 * 1000, // 이전에 프리패치한 데이터가 5분 이내의 데이터라면 서버에 재요청하지 않고 캐시된 데이터 사용
    }),

  ingredientsByKeyword: (keyWord: string) =>
    queryOptions({
      queryKey: ingredientKeys.ingredientsByKeyword(keyWord),
      queryFn: () => getIngredientsByKeyword({ keyWord }),
      enabled: keyWord.length > 0, // keyWord가 빈 문자열이 아닐 때만 쿼리 활성화
      // TODO 캐싱전략 생각
    }),
};
