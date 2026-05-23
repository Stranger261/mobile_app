import { StyleSheet, Text, View } from "react-native";
import { useGuess } from "../contexts/GuessContext";

import { Title } from "./Title";
import { COLORS } from "../constants/colors";
import { CustomButton } from "../../../../shared/components/ui/CustomButton";

const StartGameScreenGuessor = () => {
  const { startGuessingHandler, rollRandNum, resetHandler } = useGuess();

  return (
    <View style={styles.container}>
      <Title
        title="Are you ready to guess? Computer already picked a number"
        titleStyle={styles.title}
      />

      <View style={styles.numberContainer}>
        <Text style={styles.numberText}>??</Text>
      </View>

      <View style={styles.btnsContainer}>
        <View style={styles.btnContainer}>
          <CustomButton
            title="Back"
            onPress={resetHandler}
            propStyle={[
              styles.btnStyle,
              { backgroundColor: COLORS.primary800 },
            ]}
          />
        </View>

        <View style={styles.btnContainer}>
          <CustomButton
            title="Re-roll"
            onPress={rollRandNum}
            propStyle={[styles.btnStyle, { backgroundColor: COLORS.accent500 }]}
            textStyle={{ color: "#000" }}
          />
        </View>

        <View style={styles.btnContainer}>
          <CustomButton
            title="Start"
            onPress={startGuessingHandler}
            propStyle={styles.btnStyle}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    borderWidth: 2,
    textAlign: "center",
    color: COLORS.title,
    borderColor: COLORS.title,
    padding: 12,
    fontFamily: "open-sans-bold",
    fontSize: 24,
  },
  numberContainer: {
    borderWidth: 4,
    borderColor: COLORS.accent500,
    padding: 24,
    margin: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  numberText: {
    color: COLORS.accent500,
    fontSize: 36,
    fontFamily: "open-sans-bold",
  },

  btnsContainer: {
    flexDirection: "row",
  },
  btnContainer: {
    flex: 1,
  },

  btnStyle: {
    backgroundColor: COLORS.primary500,
    borderRadius: 28,
    paddingVertical: 8,
    paddingHorizontal: 16,
    elevation: 2,
    margin: 4,
  },
});

export default StartGameScreenGuessor;
