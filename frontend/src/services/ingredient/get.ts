import type {
  GetCategoryMenusResponseDto,
  GetIngredientsByKeywordResponseDto,
  GetMenuIngredientsResponseDto,
} from '@/types/ingredient';

import { authorizedApi } from '../shared';

// 매장에 등록된 메뉴 조회
export const getRegisteredMenus = async () => {
  const { data } =
    await authorizedApi.get<GetCategoryMenusResponseDto>('/api/menus');

  return data;
};

interface GetMenuIngredientsParams {
  menuId: number;
}
// 각 메뉴 별 등록된 식자재 조회
export const getMenuIngredients = async ({
  menuId,
}: GetMenuIngredientsParams) => {
  const { data } = await authorizedApi.get<GetMenuIngredientsResponseDto>(
    `/api/menus/${menuId}/recipe`,
  );

  return data;
};

// 사용자가 등록한 식자재 중에서 특정 문자열로 사작하는 식자재 목록을 조회하는 api
interface GetIngredientsByKeywordParams {
  keyWord: string;
}
// 각 메뉴 별 등록된 식자재 조회
export const getIngredientsByKeyword = async ({
  keyWord,
}: GetIngredientsByKeywordParams) => {
  const { data } = await authorizedApi.get<GetIngredientsByKeywordResponseDto>(
    `/api/ingredients?keyword=${keyWord}`,
  );

  return data;
};
