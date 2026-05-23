import { Image, StyleSheet, Text, View } from "react-native";
import { Title } from "../components/Title";
import { COLORS } from "../constants/colors";
import { CustomButton } from "../../../../shared/components/ui/CustomButton";
import { mainScreenStyle } from "../styles/startGameScreen.style";
import { useGuess } from "../contexts/GuessContext";

const GameOverScreen = () => {
  const { guessCount, parsedNumber, role, resetHandler } = useGuess();

  const getMessage = () =>
    role === "giver" ? (
      <Text>
        Your phone needed <Text style={styles.highlight}>{guessCount}</Text>{" "}
        round(s) to guess the number{" "}
        <Text style={styles.highlight}>{parsedNumber}</Text>
      </Text>
    ) : (
      <Text>
        You needed <Text style={styles.highlight}>{guessCount}</Text> round(s)
        to guess the number <Text style={styles.highlight}>{parsedNumber}</Text>
      </Text>
    );

  return (
    <View style={styles.rootContainer}>
      <Title title="GAME OVER!!!" titleStyle={styles.title} />
      <View style={styles.imageContainer}>
        <Image
          source={require("../../../../../assets/images/success.png")}
          style={styles.image}
        />
      </View>
      <Text style={styles.summaryText}>{getMessage()}</Text>

      <CustomButton
        title="Start new game"
        onPress={resetHandler}
        propStyle={mainScreenStyle.btnStyle}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 3,
    borderColor: COLORS.primary800,
    overflow: "hidden",
    margin: 36,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  title: {
    textAlign: "center",
    color: COLORS.title,
    borderColor: COLORS.title,
    borderWidth: 2,
    padding: 12,
  },

  summaryText: {
    fontFamily: "open-sans",
    fontSize: 24,
    textAlign: "center",
    marginVertical: 24,
  },

  highlight: {
    fontFamily: "open-sans-bold",
    color: COLORS.primary500,
  },
});

export default GameOverScreen;
