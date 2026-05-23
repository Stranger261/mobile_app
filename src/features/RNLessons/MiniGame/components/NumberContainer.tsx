import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

const NumberContainer = ({ guessNumber }: { guessNumber: number }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.numberText}>{guessNumber}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 4,
    borderColor: COLORS.accent500,
    padding: 24,
    margin: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  numberText: {
    color: COLORS.accent500,
    fontSize: 36,
    fontFamily: "open-sans-bold",
  },
});

export default NumberContainer;
