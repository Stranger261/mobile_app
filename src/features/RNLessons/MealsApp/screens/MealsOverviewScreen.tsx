import { useLayoutEffect } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../configs/types";
import { CATEGORIES, MEALS } from "../data/dummy-data";
import MealsList from "../components/MealsList/MealsList";

type Props = NativeStackScreenProps<RootStackParamList, "MealsOverview">;

const MealsOverviewScreen = ({ route, navigation }: Props) => {
  const { categoryId } = route.params;
  const meals = MEALS.filter((m) => m.categoryIds.includes(categoryId));

  useLayoutEffect(() => {
    const categoryTitle = CATEGORIES.find((c) => c.id === categoryId)?.title;
    navigation.setOptions({ title: categoryTitle });
  }, [categoryId, navigation]);

  const pressHandler = (mealId: string) => {
    navigation.navigate("MealDetail", { mealId });
  };

  return <MealsList pressHandler={pressHandler} meals={meals} />;
};

export default MealsOverviewScreen;
