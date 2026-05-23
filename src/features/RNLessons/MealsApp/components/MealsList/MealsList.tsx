import { FlatList, ListRenderItem, StyleSheet, View } from "react-native";
import { MealItemType } from "../../configs/types";
import { MealItem } from "./MealItem";

type MealListType = {
  pressHandler: (mealId: string) => void;
  meals: MealItemType[];
};

const MealsList = ({ pressHandler, meals }: MealListType) => {
  const renderMealItem: ListRenderItem<MealItemType> = (itemData) => (
    <MealItem
      id={itemData.item.id}
      title={itemData.item.title}
      affordability={itemData.item.affordability}
      complexity={itemData.item.complexity}
      imageUrl={itemData.item.imageUrl}
      duration={itemData.item.duration}
      onPress={() => pressHandler(itemData.item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={meals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});

export default MealsList;
