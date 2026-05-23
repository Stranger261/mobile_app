import { StyleSheet, View } from "react-native";
import { Title } from "../components/Title";
import { COLORS } from "../constants/colors";
import { CustomButton } from "../../../../shared/components/ui/CustomButton";
import { useGuess } from "../contexts/GuessContext";

const PickRoleScreen = () => {
  const { choosingRoleHandler } = useGuess();
  return (
    <View style={style.rootContainer}>
      <View style={style.headerContainer}>
        <Title
          title="What would you like to choose?"
          titleStyle={style.title}
        />
      </View>

      <View style={style.btnsContainer}>
        <View style={style.btnContainer}>
          <CustomButton
            title="Give number"
            onPress={() => choosingRoleHandler("giver")}
            propStyle={[style.btnStyle, style.numberGiver]}
            textStyle={{ color: "black" }}
          />
        </View>
        <View style={style.btnContainer}>
          <CustomButton
            title="Guess the number"
            onPress={() => choosingRoleHandler("guessor")}
            propStyle={style.btnStyle}
          />
        </View>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  rootContainer: {
    flex: 1,
    padding: 12,
    gap: 20,
    justifyContent: "space-evenly",
  },
  headerContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
  },
  title: {
    borderWidth: 2,
    textAlign: "center",
    color: COLORS.title,
    borderColor: COLORS.title,
    padding: 12,
    fontFamily: "open-sans-bold",
    fontSize: 20,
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
  numberGiver: {
    backgroundColor: COLORS.accent500,
  },
});

export default PickRoleScreen;
