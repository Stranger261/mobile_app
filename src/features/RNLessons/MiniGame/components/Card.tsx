import { ReactNode } from "react";
import { View, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

const Card = ({ children }: { children: ReactNode }) => {
  return <View style={styles.card}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 36,
    marginHorizontal: 24,
    padding: 6,
    backgroundColor: COLORS.primary700,
    borderRadius: 8,
    elevation: 8,
    // shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 8, height: 4 },
    shadowRadius: 6,
    shadowOpacity: 0.3,
  },
});

export default Card;
