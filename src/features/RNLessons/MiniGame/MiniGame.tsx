import { useEffect } from "react";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

import { GuessProvider } from "./contexts/GuessContext";
import MiniGameContent from "./components/MiniGameContent";
import { View } from "react-native";

const MiniGame = () => {
  const [fontsLoaded] = useFonts({
    "open-sans": require("../../../../assets/fonts/OpenSans-Regular.ttf"),
    "open-sans-bold": require("../../../../assets/fonts/OpenSans-Bold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  return (
    <GuessProvider>
      <MiniGameContent />
    </GuessProvider>
  );
};

export default MiniGame;
