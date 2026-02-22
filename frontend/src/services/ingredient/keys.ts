export const ingredientKeys = {
  all: ['ingredient'] as const,
  registeredMenus: () => [...ingredientKeys.all, 'registeredMenus'] as const,
  // 각 메뉴 별 등록된 식자재 조회 키
  menuIngredients: (menuId: number) =>
    [...ingredientKeys.all, 'menuIngredients', menuId] as const,
  // 특정 문자열로 시작하는 식자재 목록 조회 키
  ingredientsByKeyword: (keyWord: string) =>
    [...ingredientKeys.all, 'ingredientSuggestions', keyWord] as const,
};
