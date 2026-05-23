import { FlatList, ListRenderItem, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { CompositeScreenProps } from "@react-navigation/native";

import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile";

import {
  CategoryGridTileType,
  DrawerParamList,
  RootStackParamList,
} from "../configs/types";
import { DrawerScreenProps } from "@react-navigation/drawer";

// type Props = NativeStackScreenProps<RootStackParamList, "MealsCategories">;

type Props = CompositeScreenProps<
  DrawerScreenProps<DrawerParamList, "MealsCategories">,
  NativeStackScreenProps<RootStackParamList>
>;

const CategoriesScreen = ({ navigation }: Props) => {
  const renderCategoryItem: ListRenderItem<CategoryGridTileType> = (
    itemData,
  ) => {
    const pressHandler = () => {
      navigation.navigate("MealsOverview", { categoryId: itemData.item.id });
    };

    return (
      <CategoryGridTile
        title={itemData.item.title}
        color={itemData.item.color}
        id={itemData.item.id}
        onPress={pressHandler}
      />
    );
  };

  return (
    <>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItem}
        numColumns={2}
        showsVerticalScrollIndicator={false}
      />
    </>
  );
};

export default CategoriesScreen;
