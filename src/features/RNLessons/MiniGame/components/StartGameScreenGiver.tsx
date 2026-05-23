import { View, TextInput } from "react-native";

import { Title } from "../components/Title";
import Card from "../components/Card";
import InstructionText from "../components/InstructionText";

import { mainScreenStyle } from "../styles/startGameScreen.style";
import { CustomButton } from "../../../../shared/components/ui/CustomButton";
import { useGuess } from "../contexts/GuessContext";

const StartGameScreenGiver = () => {
  const { enteredNumber, resetHandler, startHandler, updateEnteredNumber } =
    useGuess();
  return (
    <>
      <Title title="Guess the number" titleStyle={mainScreenStyle.titleProps} />
      <Card>
        <InstructionText>Enter a Number</InstructionText>
        <TextInput
          style={mainScreenStyle.numberInput}
          maxLength={2}
          keyboardType="numeric"
          value={enteredNumber}
          onChangeText={updateEnteredNumber}
        />

        <View style={mainScreenStyle.btnsContainer}>
          <View style={mainScreenStyle.btnContainer}>
            <CustomButton
              onPress={resetHandler}
              title="Back"
              propStyle={mainScreenStyle.btnStyle}
            />
          </View>

          <View style={mainScreenStyle.btnContainer}>
            <CustomButton
              onPress={startHandler}
              title="Confirm"
              propStyle={mainScreenStyle.btnStyle}
            />
          </View>
        </View>
      </Card>
    </>
  );
};

export default StartGameScreenGiver;
