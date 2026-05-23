import { ReactNode } from "react";
import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";
import { COLORS } from "../constants/colors";

type InstructionTextProp = {
  children: ReactNode;
  propStyle?: StyleProp<TextStyle>;
};

const InstructionText = ({ children, propStyle }: InstructionTextProp) => {
  return <Text style={[styles.instructionText, propStyle]}>{children}</Text>;
};

const styles = StyleSheet.create({
  instructionText: {
    color: COLORS.accent500,
    fontSize: 24,
    fontFamily: "open-sans",
  },
});

export default InstructionText;
