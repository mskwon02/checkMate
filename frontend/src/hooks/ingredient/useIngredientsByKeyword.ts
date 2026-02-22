import { useQuery } from '@tanstack/react-query';

import { ingredientOptions } from '@/services/ingredient';

// 사용자가 등록한 식자재 중에서 특정 문자열로 사작하는 식자재 목록을 조회
export const useIngredientsByKeyword = (keyWord: string): string[] => {
  const { data } = useQuery(ingredientOptions.ingredientsByKeyword(keyWord));
  return data ?? [];
};
