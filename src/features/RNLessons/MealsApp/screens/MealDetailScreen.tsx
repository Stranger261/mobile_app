import { useLayoutEffect } from "react";
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../configs/types";
import { MEALS } from "../data/dummy-data";

import MealDetails from "../components/MealDetails";
import IconButton from "../components/IconButton";

import Subtitle from "../components/MealDetail/Subtitle";
import List from "../components/MealDetail/List";

import { useAppDispatch, useAppSelector } from "../store/redux/store";
import { addFavorite, removeFavorite } from "../store/redux/favorite-store";

// import { useFavorites } from "../store/contexts/favorite-context";

type MealDetailProp = NativeStackScreenProps<RootStackParamList, "MealDetail">;

const MealDetailScreen = ({ route, navigation }: MealDetailProp) => {
  // context
  // const { favoriteMealIds, addFavorite, removeFavorite } = useFavorites();
  // reducer
  const favoriteMealIds = useAppSelector((state) => state.favoriteMeals.ids);
  const dispatch = useAppDispatch();

  const { mealId } = route.params;

  const selectedMeal = MEALS.find((m) => m.id === mealId);

  const isMealFavorite = favoriteMealIds.includes(mealId);

  const favoriteHandler = () => {
    if (isMealFavorite) {
      dispatch(removeFavorite(mealId));
    } else {
      dispatch(addFavorite(mealId));
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          icon={isMealFavorite ? "star" : "star-outline"}
          color="#fff"
          onPress={favoriteHandler}
        />
      ),
    });
  }, [mealId, navigation, mealId, favoriteHandler]);

  return (
    <ScrollView
      style={styles.rootContainer}
      showsVerticalScrollIndicator={false}
    >
      <Image source={{ uri: selectedMeal?.imageUrl }} style={styles.image} />
      <Text style={styles.title}>{selectedMeal?.title}</Text>
      <MealDetails
        complexity={selectedMeal?.complexity}
        affordability={selectedMeal?.affordability}
        duration={selectedMeal?.duration}
        textStyle={styles.detailText}
      />
      <View style={styles.listOuterContainer}>
        <View style={styles.listContainer}>
          <Subtitle>Ingredients</Subtitle>
          <List data={selectedMeal?.ingredients} />
          <Subtitle>Steps</Subtitle>
          <List data={selectedMeal?.steps} />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    marginBottom: 32,
  },
  image: {
    width: "100%",
    height: 200,
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    margin: 8,
    textAlign: "center",
    color: "#fff",
  },
  detailText: { color: "#fff" },
  listOuterContainer: {
    alignItems: "center",
  },
  listContainer: {
    width: "80%",
  },
});

export default MealDetailScreen;
