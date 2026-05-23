// import { useFavorites } from "../store/contexts/favorite-context";
import { MEALS } from "../data/dummy-data";
import MealsList from "../components/MealsList/MealsList";

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { DrawerParamList, RootStackParamList } from "../configs/types";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { CompositeScreenProps } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import { useAppSelector } from "../store/redux/store";

type Props = CompositeScreenProps<
  DrawerScreenProps<DrawerParamList, "Favorites">,
  NativeStackScreenProps<RootStackParamList>
>;
const FavoriteScreen = ({ navigation }: Props) => {
  // const { favoriteMealIds } = useFavorites();
  const favoriteMealIds = useAppSelector((state) => state.favoriteMeals.ids);

  const favoriteMeals = MEALS.filter((meal) =>
    favoriteMealIds.includes(meal.id),
  );

  const pressHandler = (mealId: string) => {
    navigation.navigate("MealDetail", { mealId });
  };

  if (favoriteMeals.length === 0) {
    return (
      <View style={styles.rootContainer}>
        <Text style={styles.text}>You have no favorite meals yet.</Text>
      </View>
    );
  }

  return <MealsList meals={favoriteMeals} pressHandler={pressHandler} />;
};

export default FavoriteScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
});
