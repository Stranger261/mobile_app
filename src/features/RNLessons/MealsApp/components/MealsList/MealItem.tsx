import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { MealItemType } from "../../configs/types";
import MealDetails from "../MealDetails";

type MealItemProps = Pick<
  MealItemType,
  "id" | "title" | "affordability" | "complexity" | "duration" | "imageUrl"
> & { onPress: () => void };

export const MealItem = ({
  id,
  title,
  affordability,
  complexity,
  imageUrl,
  duration,
  onPress,
}: MealItemProps) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.mealItem, pressed && styles.pressed]}
      onPress={onPress}
    >
      <View style={styles.innerContainer}>
        <View>
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.title}>{title}</Text>
        </View>
        <MealDetails
          affordability={affordability}
          complexity={complexity}
          duration={duration}
        />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  mealItem: {
    margin: 16,
    borderRadius: 8,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
    backgroundColor: "#fff",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  innerContainer: {
    borderRadius: 8,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 200,
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 18,
    margin: 8,
  },
  pressed: {
    opacity: 0.5,
  },
});
