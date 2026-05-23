import { StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

export const mainScreenStyle = StyleSheet.create({
  rootContainer: {
    flex: 1,
    marginTop: 100,
    alignItems: "center",
  },

  titleProps: {
    borderWidth: 2,
    textAlign: "center",
    color: COLORS.title,
    borderColor: COLORS.title,
    padding: 12,
    fontFamily: "open-sans-bold",
    fontSize: 24,
  },

  numberInput: {
    height: 57,
    width: 50,
    fontSize: 30,
    borderBottomColor: COLORS.accent500,
    borderBottomWidth: 2,
    color: COLORS.accent500,
    marginVertical: 8,
    fontFamily: "open-sans-bold",
    textAlign: "center",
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

  guessContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignContent: "center",
  },
});
