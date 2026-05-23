import { View } from "react-native";

import { mainScreenStyle } from "../styles/startGameScreen.style";
import StartGameScreenGiver from "../components/StartGameScreenGiver";
import StartGameScreenGuessor from "../components/StartGameScreenGuessor";
import { useGuess } from "../contexts/GuessContext";

const StartGameScreen = () => {
  const { role } = useGuess();
  return (
    <View style={mainScreenStyle.rootContainer}>
      {role === "giver" ? <StartGameScreenGiver /> : <StartGameScreenGuessor />}
    </View>
  );
};

export default StartGameScreen;
