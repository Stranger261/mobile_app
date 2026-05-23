import { StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

export const gameScreen = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    alignItems: "center",
  },

  title: {
    textAlign: "center",
    color: COLORS.title,
    borderColor: COLORS.title,
    borderWidth: 2,
    padding: 12,
  },

  listContainer: {
    flex: 1,
    padding: 16,
  },
});
