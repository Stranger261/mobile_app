import {
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useGuess } from "../contexts/GuessContext";

import StartGameScreen from "../screens/StartGameScreen";
import GameScreen from "../screens/GameScreen";
import GameOverScreen from "../screens/GameOverScreen";
import PickRoleScreen from "../screens/PickRoleScreen";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/colors";

const MiniGameContent = () => {
  const renderScreen = () => {
    const { screen } = useGuess();
    switch (screen) {
      case "start":
        return <StartGameScreen />;

      case "game":
        return <GameScreen />;

      case "over":
        return <GameOverScreen />;

      default:
        return <PickRoleScreen />;
    }
  };

  return (
    <LinearGradient
      colors={[COLORS.primary700, COLORS.accent500]}
      style={styles.rootScreen}
    >
      <ImageBackground
        source={require("../../../../../assets/images/background.png")}
        resizeMode="cover"
        style={styles.rootScreen}
        imageStyle={styles.backgroundImage}
      >
        <SafeAreaView edges={["top", "bottom"]} style={styles.rootScreen}>
          <KeyboardAvoidingView
            style={styles.rootScreen}
            behavior={Platform.OS === "android" ? "height" : "padding"}
          >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              {renderScreen()}
            </TouchableWithoutFeedback>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  rootScreen: { flex: 1 },
  backgroundImage: { opacity: 0.15 },
});

export default MiniGameContent;
