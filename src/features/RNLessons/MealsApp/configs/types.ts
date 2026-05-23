export type CategoryGridTileType = {
  title: string;
  color: string;
  id: string;
};

export type RootStackParamList = {
  DrawerScreen: undefined;
  MealsOverview: { categoryId: string };
  MealDetail: { mealId: string };
};

export type DrawerParamList = {
  MealsCategories: undefined;
  Favorites: undefined;
};

export type MealItemType = {
  id: string;
  categoryIds: string[];
  title: string;
  affordability: "luxurious" | "affordable" | "pricey";
  complexity: "simple" | "hard" | "challenging";
  imageUrl: string;
  duration: number;
  ingredients: string[];
  steps: string[];
  isGlutenFree: boolean;
  isVegan: boolean;
  isVegetarian: boolean;
  isLactoseFree: boolean;
};
