import { View, Text, FlatList, TextInput, Keyboard } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { COLORS } from "../constants/colors";

import NumberContainer from "../components/NumberContainer";
import { Title } from "../components/Title";
import Card from "../components/Card";
import InstructionText from "../components/InstructionText";
import GuessLogItem from "../components/GuessLogItem";
import DirectionFeedback from "../components/DirectionFeedback";

import { CustomButton } from "../../../../shared/components/ui/CustomButton";

import { gameScreen } from "../styles/gameScreen.style";
import { mainScreenStyle } from "../styles/startGameScreen.style";
import { useGuess } from "../contexts/GuessContext";

const GameScreen = () => {
  const {
    currentGuess,
    guessRounds,
    enteredNumber,
    role,
    directionFeedback,
    updateEnteredNumber,
    nextGuessHandler,
    guessHandler,
  } = useGuess();
  const guessRoundLength = guessRounds.length;

  const submitHandler = () => {
    Keyboard.dismiss();
    guessHandler();
  };
  return (
    <View style={gameScreen.screen}>
      <View>
        <Title
          title={role === "giver" ? `Opponent's Guess` : `User's Guess`}
          titleStyle={gameScreen.title}
        />
        <View>
          <NumberContainer guessNumber={currentGuess} />
          {role === "guessor" && directionFeedback && (
            <DirectionFeedback direction={directionFeedback} />
          )}
        </View>
      </View>

      <Card>
        <InstructionText propStyle={{ marginBottom: 12 }}>
          Higher or Lower?
        </InstructionText>
        <View style={mainScreenStyle.btnsContainer}>
          {role === "giver" ? (
            <>
              <View style={mainScreenStyle.btnContainer}>
                <CustomButton
                  iconOnly
                  icon={<Ionicons name="add" size={24} color={COLORS.title} />}
                  propStyle={mainScreenStyle.btnStyle}
                  onPress={() => nextGuessHandler("higher")}
                />
              </View>
              <View style={mainScreenStyle.btnContainer}>
                <CustomButton
                  iconOnly
                  icon={
                    <Ionicons name="remove" size={24} color={COLORS.title} />
                  }
                  propStyle={mainScreenStyle.btnStyle}
                  onPress={() => nextGuessHandler("lower")}
                />
              </View>
            </>
          ) : (
            <View>
              <TextInput
                style={[mainScreenStyle.numberInput, { alignSelf: "center" }]}
                maxLength={2}
                keyboardType="numeric"
                value={enteredNumber}
                onChangeText={updateEnteredNumber}
              />

              <CustomButton
                title="Guess"
                propStyle={[mainScreenStyle.btnStyle]}
                onPress={submitHandler}
              />
            </View>
          )}
        </View>
      </Card>

      <View style={gameScreen.listContainer}>
        <FlatList
          data={guessRounds}
          renderItem={(itemData) => (
            <GuessLogItem
              guess={itemData.item}
              roundNumber={guessRoundLength - itemData.index}
              role={role}
            />
          )}
          keyExtractor={(item) => item.toString()}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default GameScreen;
